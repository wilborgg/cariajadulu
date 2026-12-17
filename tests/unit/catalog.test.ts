import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { creators, curated, getModel3d, getPhone, matchVideoPhone, models3d, phones, recommendations, searchPhones } from "@/lib/data/catalog";
import { filterPhones, parseFilters } from "@/lib/data/filters";
import { brands, creatorSchema, curatedSchema, phoneSchema, recommendationSchema } from "@/lib/data/schema";
import { recommend, type Preferences } from "@/lib/finder/recommend";
import phoneRows from "@/data/phones.json";
import creatorRows from "@/data/creators.json";
import curatedRows from "@/data/curated.json";
import recommendationRows from "@/data/recommendations.json";

describe("Katalog JSON", () => {
  it("memvalidasi katalog, sumber, pilihan tim, ID dan merek", () => {
    expect(phoneRows.every((row) => phoneSchema.safeParse(row).success)).toBe(true);
    expect(creatorRows.every((row) => creatorSchema.safeParse(row).success)).toBe(true);
    expect(curatedSchema.safeParse(curatedRows).success).toBe(true);
    expect(phones).toHaveLength(75);
    expect(new Set(phones.map((phone) => phone.slug)).size).toBe(phones.length);
    expect(new Set(phones.map((phone) => phone.brand))).toEqual(new Set(brands));
    expect(creators).toHaveLength(7);
    expect(curated.phones.every((pick) => getPhone(pick.slug))).toBe(true);
    expect(curated.videos.every((video) => !video.phoneSlug || getPhone(video.phoneSlug))).toBe(true);
  });

  it("memvalidasi rekomendasi GadgetIn, aset 3D berlisensi, dan foto GSMArena sementara", () => {
    expect(recommendationSchema.safeParse(recommendationRows).success).toBe(true);
    expect(recommendations.categories).toHaveLength(12);
    const picks = recommendations.categories.flatMap((category) => category.picks);
    expect(picks).toHaveLength(50);
    expect(new Set(picks.map((pick) => pick.slug)).size).toBe(48);
    expect(picks.every((pick) => getPhone(pick.slug))).toBe(true);
    expect(recommendations.categories[0].picks).toEqual([]);
    expect(new Set(models3d.map((model) => model.slug)).size).toBe(models3d.length);
    expect(models3d.every((model) => getPhone(model.slug) && model.license === "CC BY 4.0" && existsSync("public" + model.poster) && (!model.front || existsSync("public" + model.front)))).toBe(true);
    expect(getModel3d("apple-iphone-18-pro-max")?.author).toBe("Ranguel");
    expect(getModel3d("poco-x7-pro-5g")).toBeUndefined();
    const photos = phones.filter((phone) => phone.image.src.startsWith("https://"));
    expect(photos.length).toBeGreaterThan(60);
    expect(photos.every((phone) => phone.image.credit === "Foto: GSMArena" && phone.image.sourceUrl?.startsWith("https://www.gsmarena.com/"))).toBe(true);
    expect(phones.filter((phone) => !phone.image.src.startsWith("https://")).every((phone) => phone.image.src === "/images/phone-neutral.svg")).toBe(true);
  });

  it("urutan default Nama A–Z menaruh HP tanpa harga di akhir", () => {
    const result = filterPhones(phones, parseFilters(new URLSearchParams("")));
    const firstUnknown = result.findIndex((phone) => phone.priceIdr === null);
    expect(firstUnknown).toBeGreaterThan(0);
    expect(result.slice(firstUnknown).every((phone) => phone.priceIdr === null)).toBe(true);
    const names = (list: typeof result) => list.map((phone) => phone.name);
    const sorted = (list: typeof result) => names(list).toSorted((a, b) => a.localeCompare(b, "id"));
    expect(names(result.slice(0, firstUnknown))).toEqual(sorted(result.slice(0, firstUnknown)));
    expect(names(result.slice(firstUnknown))).toEqual(sorted(result.slice(firstUnknown)));
  });

  it("menemukan alias, membedakan varian, dan menahan judul ambigu", () => {
    expect(searchPhones("S25U")[0].slug).toBe("samsung-galaxy-s25-ultra");
    expect(matchVideoPhone("Review POCO X7 Pro Indonesia")).toBe("poco-x7-pro-5g");
    expect(matchVideoPhone("Apple iPhone 16 Plus review")).toBeNull();
    expect(matchVideoPhone("Apple iPhone 16 Pro Max review")).toBeNull();
    expect(matchVideoPhone("Review iPhone 16e")).toBe("apple-iphone-16e");
    expect(matchVideoPhone("POCO X7 vs POCO X7 Pro 5G")).toBeNull();
    expect(matchVideoPhone("POCO X7 Pro dan Samsung S25 Ultra")).toBeNull();
    expect(matchVideoPhone("Redmi Note 14 5G")).toBe("redmi-note-14-5g");
    expect(getPhone("../private")).toBeUndefined();
  });

  it("menggabungkan filter URL, membatasi budget, dan mengabaikan parameter invalid", () => {
    const params = new URLSearchParams("need=gaming&maxPrice=3000000&brand=nope&sort=price-asc&ram=invalid");
    const filters = parseFilters(params);
    const result = filterPhones(phones, filters);
    expect(filters.brand).toBeUndefined();
    expect(filters.ram).toBeUndefined();
    expect(result.length).toBeGreaterThanOrEqual(3);
    expect(result.every((phone) => phone.priceIdr !== null && phone.priceIdr <= 3000000 && phone.needs.includes("gaming"))).toBe(true);
    expect(result.map((phone) => phone.priceIdr)).toEqual(result.map((phone) => phone.priceIdr).toSorted((a, b) => a! - b!));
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
});
