import type { Need, Phone } from "./schema";

export const needLabels: Record<Need, string> = {
  gaming: "Gaming",
  photography: "Fotografi",
  "content-creator": "Kreator konten",
  "daily-driver": "Harian",
  "battery-life": "Baterai besar",
  flagship: "Flagship",
  "best-value": "Hemat",
  compact: "HP ringkas",
};

export const budgets = {
  "under-2": { label: "Di bawah Rp2 juta", min: 0, max: 1_999_999 },
  "2-3": { label: "Rp2–3 juta", min: 2_000_000, max: 2_999_999 },
  "3-5": { label: "Rp3–5 juta", min: 3_000_000, max: 4_999_999 },
  "5-8": { label: "Rp5–8 juta", min: 5_000_000, max: 7_999_999 },
  "8-12": { label: "Rp8–12 juta", min: 8_000_000, max: 12_000_000 },
  "over-12": { label: "Di atas Rp12 juta", min: 12_000_001, max: Infinity },
} as const;
export type Budget = keyof typeof budgets;
export const budgetShortLabels: Record<Budget, string> = {
  "under-2": "< Rp2 juta", "2-3": "Rp2–3 juta", "3-5": "Rp3–5 juta", "5-8": "Rp5–8 juta", "8-12": "Rp8–12 juta", "over-12": "> Rp12 juta",
};

export const formatNumber = new Intl.NumberFormat("id-ID").format;
export const formatPrice = (value: number | null) =>
  value === null ? "Harga belum tersedia" : "Rp" + formatNumber(value);
export const formatDate = (value: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" })
    .format(new Date(value));
export const formatTime = (value: string) =>
  new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta",
  }).format(new Date(value)) + " WIB";

type Specs = Phone["specs"];
export const specGroups: { title: string; fields: [keyof Specs, string, string?][] }[] = [
  { title: "Performa dan penyimpanan", fields: [
    ["chipset", "Chipset"], ["cpu", "CPU"], ["gpu", "GPU"], ["ramGb", "RAM fisik", "GB"],
    ["storageGb", "Penyimpanan", "GB"], ["os", "Sistem operasi"],
  ] },
  { title: "Layar", fields: [
    ["display", "Panel"], ["resolution", "Resolusi"], ["refreshHz", "Refresh rate (maks.)", "Hz"],
  ] },
  { title: "Kamera", fields: [["rearCamera", "Kamera belakang"], ["frontCamera", "Kamera depan"]] },
  { title: "Baterai dan konektivitas", fields: [
    ["batteryMah", "Baterai (tipikal)", "mAh"], ["chargingW", "Pengisian kabel (maks.)", "W"], ["connectivity", "Konektivitas"],
  ] },
  { title: "Desain dan ketahanan", fields: [["weightG", "Berat", "g"], ["ipRating", "IP rating"]] },
];

export function formatSpec(value: Specs[keyof Specs], unit?: string): string {
  if (value === null) return "Data belum tersedia";
  return typeof value === "number"
    ? [formatNumber(value), unit].filter(Boolean).join(" ")
    : value;
}
