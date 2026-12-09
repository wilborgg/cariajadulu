import { describe, expect, it } from "vitest";
import { creators, curated, getPhone, matchVideoPhone, phones, searchPhones } from "@/lib/data/catalog";
import { filterPhones, parseFilters } from "@/lib/data/filters";
import { brands, creatorSchema, curatedSchema, phoneSchema } from "@/lib/data/schema";
import { recommend, type Preferences } from "@/lib/finder/recommend";
import phoneRows from "@/data/phones.json";
import creatorRows from "@/data/creators.json";
import curatedRows from "@/data/curated.json";

describe("Katalog JSON", () => {
  it("memvalidasi katalog, sumber, pilihan tim, ID dan merek", () => {
    expect(phoneRows.every((row) => phoneSchema.safeParse(row).success)).toBe(true);
    expect(creatorRows.every((row) => creatorSchema.safeParse(row).success)).toBe(true);
    expect(curatedSchema.safeParse(curatedRows).success).toBe(true);
    expect(phones).toHaveLength(30);
    expect(new Set(phones.map((phone) => phone.slug)).size).toBe(phones.length);
    expect(new Set(phones.map((phone) => phone.brand))).toEqual(new Set(brands));
    expect(creators).toHaveLength(7);
    expect(curated.phones.every((pick) => getPhone(pick.slug))).toBe(true);
    expect(curated.videos.every((video) => !video.phoneSlug || getPhone(video.phoneSlug))).toBe(true);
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
