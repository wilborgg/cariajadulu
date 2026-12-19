import { describe, expect, it } from "vitest";
import { getPhone, recommendations } from "@/lib/data/catalog";
import { categoryPicks, categoryRange, priceFit, sourcePeriod } from "@/lib/data/recommendation-range";

describe("kategori rekomendasi kreator", () => {
  it("membaca rentang harga dari label video", () => {
    expect(categoryRange("Rp1–1,5 juta")).toEqual({ min: 1_000_000, max: 1_500_000 });
    expect(categoryRange("Rp2,5–3 juta")).toEqual({ min: 2_500_000, max: 3_000_000 });
    expect(categoryRange("Rp20 juta ke atas")).toEqual({ min: 20_000_000, max: Infinity });
    expect(categoryRange("Tanpa angka")).toBeNull();
    for (const category of recommendations.categories) expect(categoryRange(category.label), category.label).not.toBeNull();
  });

  it("menandai harga katalog yang keluar dari rentang kreator", () => {
    expect(priceFit(3_099_000, "Rp2,5–3 juta")).toBe("above");
    expect(priceFit(1_399_000, "Rp2–2,5 juta")).toBe("below");
    expect(priceFit(2_999_000, "Rp2,5–3 juta")).toBe("within");
    expect(priceFit(null, "Rp2,5–3 juta")).toBeNull();
  });

  it("memakai periode dari judul video dan memisahkan pilihan utama", () => {
    expect(sourcePeriod(recommendations.source)).toBe("Oktober 2026");
    expect(sourcePeriod({ ...recommendations.source, title: "Rekomendasi HP" })).toBe("Desember 2026");
    const category = recommendations.categories.find((item) => item.id === "2-25")!;
    const { main, others } = categoryPicks(category);
    expect(main.map((pick) => pick.slug)).toEqual(["advan-x1", "samsung-galaxy-a07"]);
    expect(others.every((pick) => pick.role !== "utama")).toBe(true);
    expect(main.every((pick) => getPhone(pick.slug))).toBe(true);
  });
});
