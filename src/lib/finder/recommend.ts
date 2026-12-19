import { formatNumber, formatPrice, needLabelsFor } from "@/lib/data/labels";
import { localize, type Locale } from "@/lib/i18n";
import type { Need, Phone } from "@/lib/data/schema";

export const priorityKeys = ["gaming", "camera", "battery", "display"] as const;
export type Priority = (typeof priorityKeys)[number];

export type Preferences = {
  budget: number;
  need: Need;
  brand: string;
  priorities: Priority[];
  storage: number;
};

// Jawaban Smart Finder untuk menjelaskan kecocokan. Di Katalog, tiap jawaban bisa dihapus lewat chip filter,
// jadi semuanya opsional di sini.
export type Answers = { budget?: number; need?: Need; brand?: string; priorities: readonly Priority[]; storage?: number };

// Bobot prioritas tambahan. Spesifikasi yang belum tersedia tidak dihitung.
const priorityRules: Record<Priority, { weight: number; matches: (phone: Phone) => boolean }> = {
  gaming: { weight: 4, matches: (phone) => phone.specs.chipset !== null && phone.needs.includes("gaming") },
  camera: { weight: 4, matches: (phone) => phone.specs.rearCamera !== null && phone.needs.includes("photography") },
  battery: { weight: 3, matches: (phone) => phone.specs.batteryMah !== null && phone.specs.batteryMah >= 5_000 },
  display: { weight: 3, matches: (phone) => phone.specs.refreshHz !== null && phone.specs.refreshHz >= 120 },
};

export const priorityScore = (phone: Phone, priorities: readonly Priority[]) =>
  priorities.reduce((score, key) => score + (priorityRules[key].matches(phone) ? priorityRules[key].weight : 0), 0);

// Hemat dimulai dari harga terendah; kebutuhan lain dari harga yang paling dekat ke budget.
export const cheapestFirst = (need: Need | undefined) => need === "best-value";

// Alasan yang ditampilkan di kartu HP saat Smart Finder aktif.
export function matchReasons(phone: Phone, answers: Answers, locale: Locale = "id") {
  const t = (id: string, en: string) => localize(locale, [id, en]);
  const specs = phone.specs;
  const reasons: string[] = [];
  const add = (condition: boolean, reason: () => string) => { if (condition) reasons.push(reason()); };
  const { budget, need, brand, priorities, storage } = answers;
  add(budget !== undefined && phone.priceIdr !== null && phone.priceIdr <= budget,
    () => t("Sesuai anggaran maksimal ", "Within your maximum budget of ") + formatPrice(budget ?? null, locale));
  add(need !== undefined && phone.needs.includes(need),
    () => t("Masuk kurasi kebutuhan ", "Included in picks for ") + needLabelsFor(locale)[need!].toLowerCase());
  add(Boolean(brand) && phone.brand === brand, () => t("Sesuai merek pilihanmu", "Matches your preferred brand"));
  add(priorities.includes("gaming") && priorityRules.gaming.matches(phone),
    () => "Chipset " + specs.chipset + t(" pada perangkat berlabel gaming", " on a phone listed for gaming"));
  add(priorities.includes("camera") && priorityRules.camera.matches(phone),
    () => t("Punya konfigurasi kamera terdata dan masuk kurasi fotografi", "Camera specifications are available and this phone is listed for photography"));
  add(priorities.includes("battery") && priorityRules.battery.matches(phone),
    () => t("Kapasitas baterai ", "Battery capacity of ") + formatNumber(specs.batteryMah ?? 0, locale) + " mAh");
  add(priorities.includes("display") && priorityRules.display.matches(phone),
    () => t("Refresh rate sampai ", "Refresh rate up to ") + specs.refreshHz + " Hz");
  add(Boolean(storage) && specs.storageGb !== null && specs.storageGb >= (storage ?? 0),
    () => t("Penyimpanan ", "Storage of ") + specs.storageGb + t(" GB memenuhi preferensimu", " GB meets your preference"));
  return reasons;
}

// Rekomendasi ringkas untuk contoh di Beranda. Smart Finder di Katalog memakai aturan yang sama lewat filter
// dan urutan Paling relevan (src/lib/data/filters.ts).
export function recommend(phones: Phone[], input: Preferences, locale: Locale = "id") {
  const priceOrder = cheapestFirst(input.need) ? 1 : -1;
  return phones.flatMap((phone) => {
    if (phone.priceIdr === null || phone.priceIdr > input.budget || phone.dataStatus === "contoh") return [];
    if (!phone.needs.includes(input.need)) return [];
    const score = 6 + (input.brand && phone.brand === input.brand ? 3 : 0) + priorityScore(phone, input.priorities) +
      (input.storage > 0 && phone.specs.storageGb !== null && phone.specs.storageGb >= input.storage ? 4 : 0);
    return [{ phone, score, reasons: matchReasons(phone, input, locale) }];
  }).sort((a, b) =>
    b.score - a.score || priceOrder * ((a.phone.priceIdr ?? 0) - (b.phone.priceIdr ?? 0)) || a.phone.slug.localeCompare(b.phone.slug),
  );
}
