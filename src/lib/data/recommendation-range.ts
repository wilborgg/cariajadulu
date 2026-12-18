import { getPhone, recommendations } from "./catalog";
import type { Phone, Recommendations } from "./schema";

const million = 1_000_000;
const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const amount = (value: string) => Math.round(Number(value.replace(",", ".")) * million);

// Label kategori mengikuti video kreator, misalnya "Rp2–2,5 juta" atau "Rp20 juta ke atas".
export function categoryRange(label: string): { min: number; max: number } | null {
  const between = /Rp\s?([\d,]+)\s?[–-]\s?([\d,]+)\s?juta/i.exec(label);
  if (between) return { min: amount(between[1]), max: amount(between[2]) };
  const above = /Rp\s?([\d,]+)\s?juta ke atas/i.exec(label);
  return above ? { min: amount(above[1]), max: Infinity } : null;
}

export type PriceFit = "below" | "within" | "above";

export function priceFit(price: number | null, label: string): PriceFit | null {
  const range = categoryRange(label);
  if (price === null || !range) return null;
  if (price < range.min) return "below";
  return price > range.max ? "above" : "within";
}

// Periode rekomendasi diambil dari judul video, misalnya "Rekomendasi HP TERBAIK buat OKTOBER 2026!".
export function sourcePeriod(source: Recommendations["source"]) {
  const pattern = new RegExp("\\b(" + months.join("|") + ")\\s+(\\d{4})\\b", "i");
  const found = pattern.exec(source.title);
  if (found) {
    const month = months.find((name) => name.toLowerCase() === found[1].toLowerCase())!;
    return month + " " + found[2];
  }
  const [year, month] = source.summarizedAt.split("-");
  return months[Number(month) - 1] + " " + year;
}

export function categoryPicks(category: Recommendations["categories"][number]) {
  const main = category.picks.filter((pick) => pick.role === "utama");
  return { main, others: category.picks.filter((pick) => pick.role !== "utama") };
}

type Category = Recommendations["categories"][number];
type Pick = Category["picks"][number];

export const picksWithPhone = (picks: Pick[]) => picks.flatMap((pick) => {
  const phone = getPhone(pick.slug);
  return phone ? [{ pick, phone }] : [];
});

// Empat pilihan utama dari rentang harga yang berbeda untuk Beranda.
export function featuredPicks(preferred = ["25-3", "4-5", "6-8", "8-10"], size = 4) {
  const { categories } = recommendations;
  const chosen: { category: Category; pick: Pick; phone: Phone }[] = [];
  const ordered = [...preferred.flatMap((id) => categories.filter((item) => item.id === id)), ...categories];
  for (const category of ordered) {
    if (chosen.length === size) break;
    if (chosen.some((item) => item.category.id === category.id)) continue;
    const [first] = picksWithPhone(categoryPicks(category).main);
    if (first) chosen.push({ category, ...first });
  }
  return chosen;
}
