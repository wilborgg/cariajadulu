import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { creators, curated, getModel3d, getPhone, matchVideoPhone, models3d, phones, recommendations, searchPhones } from "@/lib/data/catalog";
import { activeSort, bigBatteryMah, filterPhones, parseFilters, prioritiesOf } from "@/lib/data/filters";
import { budgets, formatPriceNote } from "@/lib/data/labels";
import { brands, creatorSchema, curatedSchema, phoneSchema, recommendationSchema } from "@/lib/data/schema";
import { priorityScore, recommend, type Preferences } from "@/lib/finder/recommend";
import phoneRows from "@/data/phones.json";
import creatorRows from "@/data/creators.json";
import curatedRows from "@/data/curated.json";
import recommendationRows from "@/data/recommendations.json";

const filtered = (query: string) => filterPhones(phones, parseFilters(new URLSearchParams(query)));

describe("Katalog JSON", () => {
  it("memvalidasi katalog, sumber, pilihan tim, ID dan merek", () => {
    expect(phoneRows.every((row) => phoneSchema.safeParse(row).success)).toBe(true);
    expect(creatorRows.every((row) => creatorSchema.safeParse(row).success)).toBe(true);
    expect(curatedSchema.safeParse(curatedRows).success).toBe(true);
    expect(phones).toHaveLength(79);
    expect(getPhone("advan-x1")?.name).toBe("Advan X1");
    expect(new Set(phones.map((phone) => phone.slug)).size).toBe(phones.length);
    expect(new Set(phones.map((phone) => phone.brand))).toEqual(new Set(brands));
    expect(creators).toHaveLength(7);
    expect(curated.phones.every((pick) => getPhone(pick.slug))).toBe(true);
    expect(curated.videos.every((video) => !video.phoneSlug || getPhone(video.phoneSlug))).toBe(true);
  });

  it("memvalidasi rekomendasi GadgetIn, aset 3D berlisensi, dan sumber foto", () => {
    expect(recommendationSchema.safeParse(recommendationRows).success).toBe(true);
    expect(recommendations.categories).toHaveLength(12);
    const picks = recommendations.categories.flatMap((category) => category.picks);
    expect(picks).toHaveLength(50);
    expect(picks.every((pick) => getPhone(pick.slug))).toBe(true);
    expect(recommendations.categories[0].picks).toEqual([]);
    expect(models3d).toHaveLength(7);
    expect(new Set(models3d.map((model) => model.slug)).size).toBe(models3d.length);
    expect(models3d.every((model) => getPhone(model.slug) && model.license === "CC BY 4.0" && existsSync("public" + model.poster) && (!model.front || existsSync("public" + model.front)))).toBe(true);
    expect(getModel3d("apple-iphone-18-pro-max")?.author).toBe("Ranguel");
    expect(getModel3d("poco-x7-pro-5g")).toBeUndefined();
    // HP yang punya model 3D tetap punya foto GSMArena, sama seperti HP lain.
    expect(models3d.every((model) => getPhone(model.slug)?.image.src.startsWith("https://fdn2.gsmarena.com/"))).toBe(true);
    // Semua HP punya foto. Kredit dan tautannya mengikuti asal foto: GSMArena, atau situs resmi Advan
    // untuk HP Advan yang tidak ada di GSMArena.
    expect(phones.every((phone) => phone.image.src.startsWith("https://"))).toBe(true);
    for (const phone of phones) {
      const advan = phone.image.src.startsWith("https://advandigital.com/");
      expect(phone.image.credit, phone.slug).toBe(advan ? "Foto: Advan" : "Foto: GSMArena");
      expect(phone.image.sourceUrl?.startsWith(advan ? "https://advandigital.com/" : "https://www.gsmarena.com/"), phone.slug).toBe(true);
      expect(!advan || phone.brand === "Advan", phone.slug).toBe(true);
    }
  });

  it("10 HP flagship terbaru memiliki spesifikasi lengkap, harga bersumber, dan foto GSMArena", () => {
    const flagships = ["apple-iphone-duo", "apple-iphone-18-pro-max", "apple-iphone-18-pro",
      "apple-iphone-17-pro-max", "apple-iphone-17-pro", "apple-iphone-17",
      "samsung-galaxy-s26-ultra", "samsung-galaxy-s26-plus", "samsung-galaxy-s26", "samsung-galaxy-s26-fe"];
    for (const slug of flagships) {
      const phone = getPhone(slug);
      expect(phone?.priceIdr, slug).toBeGreaterThan(0);
      expect(phone?.priceSource?.url, slug).toMatch(/^https:\/\//);
      expect(phone?.image.src, slug).toMatch(/^https:\/\/fdn2\.gsmarena\.com\/vv\/bigpic\//);
      expect(phone?.specSource.url, slug).toBe(phone?.image.sourceUrl);
      expect(Object.entries(phone?.specs ?? {}).filter(([, value]) => value === null), slug).toEqual([]);
    }
  });

  it("label rentang budget memakai simbol tanpa mengubah batas harga", () => {
    expect(budgets["under-2"]).toEqual({ label: "< Rp2 juta", min: 0, max: 1_999_999 });
    expect(budgets["over-12"]).toEqual({ label: "> Rp12 juta", min: 12_000_001, max: Infinity });
  });

  it("menerjemahkan catatan harga tanpa memotong frasa yang lebih panjang", () => {
    expect(formatPriceNote("Harga mulai · 8 GB / 256 GB", "en")).toBe("Starting price · 8 GB / 256 GB");
    expect(formatPriceNote("Harga mulai, varian termurah 4 GB / 64 GB", "en")).toBe("Starting price, lowest-priced variant 4 GB / 64 GB");
    expect(formatPriceNote("Harga tercantum · 8 GB fisik / 128 GB", "en")).toBe("Listed price · 8 GB physical RAM / 128 GB");
    expect(formatPriceNote("256 GB; daftar harga 8 Desember 2026", "en")).toBe("256 GB; price list of 8 December 2026");
    const notes = phones.map((phone) => phone.priceSource?.note ?? "").join("\n");
    for (const odd of ["Harga tampil", "basis katalog", "tidak dirinci", "; daftar 8 Desember"]) expect(notes).not.toContain(odd);
  });

  it("urutan default Nama A–Z menaruh HP tanpa harga di akhir", () => {
    const filters = parseFilters(new URLSearchParams(""));
    expect(activeSort(filters)).toBe("name");
    const result = filterPhones(phones, filters);
    const firstUnknown = result.findIndex((phone) => phone.priceIdr === null);
    expect(firstUnknown).toBeGreaterThan(0);
    expect(result.slice(firstUnknown).every((phone) => phone.priceIdr === null)).toBe(true);
    const names = (list: typeof result) => list.map((phone) => phone.name);
    const sorted = (list: typeof result) => names(list).toSorted((a, b) => a.localeCompare(b, "id"));
    expect(names(result.slice(0, firstUnknown))).toEqual(sorted(result.slice(0, firstUnknown)));
    expect(names(result.slice(firstUnknown))).toEqual(sorted(result.slice(firstUnknown)));
  });

  it("menemukan alias, membedakan varian, dan menahan judul ambigu", () => {
    expect(searchPhones("S25U")[0]?.slug).toBe("samsung-galaxy-s25-ultra");
    expect(matchVideoPhone("Review POCO X7 Pro Indonesia")).toBe("poco-x7-pro-5g");
    expect(matchVideoPhone("Apple iPhone 16 Plus review")).toBeNull();
    expect(matchVideoPhone("Apple iPhone 16 Pro Max review")).toBeNull();
    expect(matchVideoPhone("Review iPhone 16e")).toBe("apple-iphone-16e");
    expect(matchVideoPhone("POCO X7 vs POCO X7 Pro 5G")).toBeNull();
    expect(matchVideoPhone("POCO X7 Pro dan Samsung S25 Ultra")).toBeNull();
    expect(matchVideoPhone("Redmi Note 14 5G")).toBe("redmi-note-14-5g");
    expect(getPhone("../private")).toBeUndefined();
    for (const [query, slug] of [
      ["iphone duo", "apple-iphone-duo"],
      ["iphone 17 pro max", "apple-iphone-17-pro-max"],
      ["samsung s26 +", "samsung-galaxy-s26-plus"],
      ["samsung s26", "samsung-galaxy-s26"],
    ]) expect(searchPhones(query)[0]?.slug).toBe(slug);
  });

  it("menggabungkan filter URL, membatasi budget, dan mengabaikan parameter invalid", () => {
    const filters = parseFilters(new URLSearchParams("need=gaming&maxPrice=3000000&brand=nope&sort=price-asc&ram=invalid"));
    const result = filterPhones(phones, filters);
    expect(filters.brand).toBeUndefined();
    expect(filters.ram).toBeUndefined();
    expect(result.length).toBeGreaterThanOrEqual(3);
    expect(result.every((phone) => phone.priceIdr !== null && phone.priceIdr <= 3000000 && phone.needs.includes("gaming"))).toBe(true);
    expect(result.map((phone) => phone.priceIdr)).toEqual(result.map((phone) => phone.priceIdr).toSorted((a, b) => a! - b!));
  });

  it("Baterai besar minimal 5.000 mAh dan urutan Paling relevan hanya aktif saat dibutuhkan", () => {
    expect(activeSort(parseFilters(new URLSearchParams("need=battery-life")))).toBe("relevance");
    const results = filtered("need=battery-life");
    expect(results).toHaveLength(41);
    expect(results.every((phone) => phone.specs.batteryMah !== null && phone.specs.batteryMah >= bigBatteryMah)).toBe(true);
    for (const slug of ["redmi-note-14", "oppo-reno13-5g", "vivo-y19s", "realme-c75x"]) {
      expect(results.some((phone) => phone.slug === slug), slug).toBe(true);
    }
    expect(results.map((phone) => phone.specs.batteryMah)).toEqual(results.map((phone) => phone.specs.batteryMah).toSorted((a, b) => b! - a!));
    expect(results[0].specs.batteryMah).toBe(10000);

    // Urutan yang dipilih sendiri tetap dipakai, termasuk Nama A–Z.
    expect(activeSort(parseFilters(new URLSearchParams("need=battery-life&sort=name")))).toBe("name");
    const byName = filtered("need=battery-life&sort=name").filter((phone) => phone.priceIdr !== null).map((phone) => phone.name);
    expect(byName).toEqual(byName.toSorted((a, b) => a.localeCompare(b, "id")));
    const byPrice = filtered("need=battery-life&sort=price-asc").map((phone) => phone.priceIdr ?? Infinity);
    expect(byPrice).toEqual(byPrice.toSorted((a, b) => a - b));

    // Tanpa filter kebutuhan atau spesifikasi yang relevan, pilihan Paling relevan kembali ke nama.
    expect(activeSort(parseFilters(new URLSearchParams("sort=relevance")))).toBe("name");
    expect(activeSort(parseFilters(new URLSearchParams("need=photography")))).toBe("name");
    expect(activeSort(parseFilters(new URLSearchParams("refresh=144")))).toBe("relevance");
    expect(filtered("need=photography").some((phone) => phone.slug === "samsung-galaxy-s26-ultra")).toBe(true);
  });

  it("menghasilkan rekomendasi deterministik dan mengabaikan spesifikasi kosong", () => {
    const input: Preferences = { budget: 3000000, need: "gaming", brand: "POCO", priorities: ["gaming", "display"], storage: 256 };
    const results = recommend(phones, input);
    expect(results.map((entry) => entry.phone.slug)).toEqual(recommend([...phones].reverse(), input).map((entry) => entry.phone.slug));
    expect(results[0].phone.slug).toBe("poco-m7-pro-5g");
    const fixture = { ...phones[0], priceIdr: 2000000, needs: ["gaming"] as const,
      specs: { ...phones[0].specs, chipset: null, batteryMah: null, refreshHz: null, storageGb: null } };
    const [result] = recommend([{ ...fixture, needs: [...fixture.needs] }], { ...input, brand: "", priorities: ["gaming", "display", "battery"] });
    expect(result.score).toBe(6);
    expect(result.reasons).toHaveLength(2);
  });

  it("Smart Finder di Katalog memakai filter biasa, penyimpanan minimal, prioritas, dan urutan dekat budget", () => {
    // Penyimpanan sekarang minimal, sama seperti di Smart Finder.
    const storage = filtered("storage=256");
    expect(storage.length).toBeGreaterThan(0);
    expect(storage.every((phone) => (phone.specs.storageGb ?? 0) >= 256)).toBe(true);
    expect(storage.some((phone) => (phone.specs.storageGb ?? 0) > 256)).toBe(true);
    // Prioritas yang tidak dikenal dibuang dan urutannya dirapikan.
    expect(parseFilters(new URLSearchParams("priority=battery,foo,gaming,battery")).priority).toBe("gaming,battery");
    expect(parseFilters(new URLSearchParams("priority=foo")).priority).toBeUndefined();
    expect(parseFilters(new URLSearchParams("finder=hasil")).finder).toBe("hasil");
    expect(parseFilters(new URLSearchParams("finder=lain")).finder).toBeUndefined();
    // Budget maksimal mengaktifkan Paling relevan, dengan harga paling dekat ke budget lebih dulu.
    expect(activeSort(parseFilters(new URLSearchParams("maxPrice=3000000")))).toBe("relevance");
    const flagship = filtered("maxPrice=30000000&need=flagship");
    const prices = flagship.map((phone) => phone.priceIdr!);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    expect(prices).toEqual(recommend(phones, { budget: 30_000_000, need: "flagship", brand: "", priorities: [], storage: 0 }).map(({ phone }) => phone.priceIdr!));
    expect(flagship.slice(0, 5).some((phone) => phone.brand === "Apple")).toBe(true);
    // Hemat tetap dimulai dari harga terendah.
    const value = filtered("maxPrice=6000000&need=best-value").map((phone) => phone.priceIdr!);
    expect(value).toEqual([...value].sort((a, b) => a - b));
    // Prioritas menentukan urutan lebih dulu.
    const camera = parseFilters(new URLSearchParams("maxPrice=8000000&need=gaming&priority=camera"));
    const scores = filterPhones(phones, camera).map((phone) => priorityScore(phone, prioritiesOf(camera)));
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(scores[0]).toBeGreaterThan(0);
  });

  it("Smart Finder hanya memuat HP sesuai kebutuhan dan mendahulukan harga yang dekat dengan budget", () => {
    const base = { brand: "", priorities: [], storage: 0 };
    const flagship = recommend(phones, { ...base, budget: 30_000_000, need: "flagship" });
    const expected = phones.filter((phone) => phone.needs.includes("flagship") && phone.priceIdr !== null && phone.priceIdr <= 30_000_000);
    expect(flagship).toHaveLength(expected.length);
    expect(flagship.length).toBeGreaterThan(5);
    const prices = flagship.map(({ phone }) => phone.priceIdr!);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    // Keluhan awal: tidak ada iPhone di lima teratas untuk Flagship dengan budget 30 juta.
    expect(flagship.slice(0, 5).some(({ phone }) => phone.brand === "Apple")).toBe(true);
    // HP di luar kebutuhan tidak lagi mengisi sisa hasil.
    expect(recommend(phones, { ...base, budget: 12_000_000, need: "flagship" }).every(({ phone }) => phone.needs.includes("flagship"))).toBe(true);
    // Hemat tetap dimulai dari harga terendah.
    const value = recommend(phones, { ...base, budget: 6_000_000, need: "best-value" }).map(({ phone }) => phone.priceIdr!);
    expect(value.length).toBeGreaterThan(1);
    expect(value).toEqual([...value].sort((a, b) => a - b));
  });
});
