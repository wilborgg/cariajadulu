import { formatNumber, formatPrice, needLabelsFor } from "@/lib/data/labels";
import { localize, type Locale } from "@/lib/i18n";
import type { Need, Phone } from "@/lib/data/schema";

export type Preferences = {
  budget: number;
  need: Need;
  brand: string;
  priorities: ("gaming" | "camera" | "battery" | "display")[];
  storage: number;
};

// Hasil berisi semua HP dalam budget yang masuk kurasi kebutuhan yang dipilih. Jika skornya sama, HP dengan
// harga paling dekat ke budget tampil lebih dulu; khusus Hemat, yang termurah lebih dulu.
export const cheapestFirst = (input: Preferences) => input.need === "best-value";

export function recommend(phones: Phone[], input: Preferences, locale: Locale = "id") {
  const t = (id: string, en: string) => localize(locale, [id, en]);
  const priceOrder = cheapestFirst(input) ? 1 : -1;
  return phones.flatMap((phone) => {
    if (phone.priceIdr === null || phone.priceIdr > input.budget || phone.dataStatus === "contoh") return [];
    if (!phone.needs.includes(input.need)) return [];
    const reasons = [t("Sesuai anggaran maksimal ", "Within your maximum budget of ") + formatPrice(input.budget, locale)];
    let score = 0;
    const add = (condition: boolean, weight: number, reason: string) => {
      if (!condition) return;
      score += weight;
      reasons.push(reason);
    };
    const specs = phone.specs;
    add(phone.needs.includes(input.need), 6, t("Masuk kurasi kebutuhan ", "Included in picks for ") + needLabelsFor(locale)[input.need].toLowerCase());
    add(Boolean(input.brand) && phone.brand === input.brand, 3, t("Sesuai merek pilihanmu", "Matches your preferred brand"));
    add(input.priorities.includes("gaming") && specs.chipset !== null && phone.needs.includes("gaming"), 4,
      "Chipset " + specs.chipset + t(" pada perangkat berlabel gaming", " on a phone listed for gaming"));
    add(input.priorities.includes("camera") && specs.rearCamera !== null && phone.needs.includes("photography"), 4,
      t("Punya konfigurasi kamera terdata dan masuk kurasi fotografi", "Camera specifications are available and this phone is listed for photography"));
    add(input.priorities.includes("battery") && specs.batteryMah !== null && specs.batteryMah >= 5_000, 3,
      t("Kapasitas baterai ", "Battery capacity of ") + formatNumber(specs.batteryMah ?? 0, locale) + " mAh");
    add(input.priorities.includes("display") && specs.refreshHz !== null && specs.refreshHz >= 120, 3,
      t("Refresh rate sampai ", "Refresh rate up to ") + specs.refreshHz + " Hz");
    add(input.storage > 0 && specs.storageGb !== null && specs.storageGb >= input.storage, 4,
      t("Penyimpanan ", "Storage of ") + specs.storageGb + t(" GB memenuhi preferensimu", " GB meets your preference"));
    return [{ phone, score, reasons }];
  }).sort((a, b) =>
    b.score - a.score || priceOrder * ((a.phone.priceIdr ?? 0) - (b.phone.priceIdr ?? 0)) || a.phone.slug.localeCompare(b.phone.slug),
  );
}
