import { formatNumber, formatPrice, needLabels } from "@/lib/data/labels";
import type { Need, Phone } from "@/lib/data/schema";

export type Preferences = {
  budget: number;
  need: Need;
  brand: string;
  priorities: ("gaming" | "camera" | "battery" | "display")[];
  storage: number;
};

export function recommend(phones: Phone[], input: Preferences) {
  return phones.flatMap((phone) => {
    if (phone.priceIdr === null || phone.priceIdr > input.budget || phone.dataStatus === "contoh") return [];
    const reasons = ["Sesuai anggaran maksimal " + formatPrice(input.budget)];
    let score = 0;
    const add = (condition: boolean, weight: number, reason: string) => {
      if (!condition) return;
      score += weight;
      reasons.push(reason);
    };
    const specs = phone.specs;
    add(phone.needs.includes(input.need), 6, "Masuk kurasi kebutuhan " + needLabels[input.need].toLowerCase());
    add(Boolean(input.brand) && phone.brand === input.brand, 3, "Sesuai merek pilihanmu");
    add(input.priorities.includes("gaming") && specs.chipset !== null && phone.needs.includes("gaming"), 4,
      "Chipset " + specs.chipset + " pada perangkat berlabel gaming");
    add(input.priorities.includes("camera") && specs.rearCamera !== null && phone.needs.includes("photography"), 4,
      "Punya konfigurasi kamera terdata dan masuk kurasi fotografi");
    add(input.priorities.includes("battery") && specs.batteryMah !== null && specs.batteryMah >= 5_000, 3,
      "Kapasitas baterai " + formatNumber(specs.batteryMah ?? 0) + " mAh");
    add(input.priorities.includes("display") && specs.refreshHz !== null && specs.refreshHz >= 120, 3,
      "Refresh rate sampai " + specs.refreshHz + " Hz");
    add(input.storage > 0 && specs.storageGb !== null && specs.storageGb >= input.storage, 4,
      "Penyimpanan " + specs.storageGb + " GB memenuhi preferensimu");
    return [{ phone, score, reasons }];
  }).sort((a, b) =>
    b.score - a.score || (a.phone.priceIdr ?? 0) - (b.phone.priceIdr ?? 0) || a.phone.slug.localeCompare(b.phone.slug),
  ).slice(0, 5);
}
