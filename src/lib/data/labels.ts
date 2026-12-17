import type { Locale } from "@/lib/i18n";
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

export const englishNeeds: Record<Need, string> = {
  gaming: "Gaming", photography: "Photography", "content-creator": "Content creation",
  "daily-driver": "Everyday use", "battery-life": "Long battery life", flagship: "Flagship",
  "best-value": "Best value", compact: "Compact phones",
};
export const needLabelsFor = (locale: Locale) => locale === "id" ? needLabels : englishNeeds;
export const englishBudgets: Record<Budget, string> = {
  "under-2": "Under Rp2 million", "2-3": "Rp2–3 million", "3-5": "Rp3–5 million",
  "5-8": "Rp5–8 million", "8-12": "Rp8–12 million", "over-12": "Over Rp12 million",
};
export const englishShortBudgets: Record<Budget, string> = {
  "under-2": "< Rp2 million", "2-3": "Rp2–3 million", "3-5": "Rp3–5 million", "5-8": "Rp5–8 million", "8-12": "Rp8–12 million", "over-12": "> Rp12 million",
};

const intlLocale = (locale: Locale) => locale === "id" ? "id-ID" : "en-GB";
export const formatNumber = (value: number, locale: Locale = "id") => new Intl.NumberFormat(intlLocale(locale)).format(value);
export const formatPrice = (value: number | null, locale: Locale = "id") =>
  value === null ? (locale === "id" ? "Harga belum tersedia" : "Price unavailable") : "Rp" + formatNumber(value, locale);
export const formatDate = (value: string, locale: Locale = "id") =>
  new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" })
    .format(new Date(value));
export const formatTime = (value: string, locale: Locale = "id") =>
  new Intl.DateTimeFormat(intlLocale(locale), {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta",
  }).format(new Date(value)) + " WIB";

export function dataStatusLabel(status: Phone["dataStatus"], locale: Locale) {
  if (locale === "id") return status;
  return ({ terverifikasi: "Verified", "perlu verifikasi": "Needs verification", contoh: "Sample" })[status] ?? status;
}

const priceNoteTerms = [
  ["Harga normal toko resmi; varian tidak dirinci pada harga tampil", "Regular official store price. The listing does not specify a variant."],
  ["Harga normal toko resmi", "Regular official store price"],
  ["Harga mulai, basis katalog", "Starting price, catalog configuration"],
  ["Harga mulai, varian termurah", "Starting price, lowest-priced variant"],
  ["Harga mulai saat peluncuran", "Starting price at launch"],
  ["Harga perkenalan · saat peluncuran", "Introductory launch price"],
  ["Harga peluncuran", "Launch price"],
  ["Harga halaman produk", "Product page price"],
  ["Harga toko resmi", "Official store price"],
  ["Harga tampil", "Listed price"],
  ["Harga katalog", "Catalog price"],
  ["Harga resmi", "Official price"],
  ["eksklusif online", "online exclusive"],
  ["GB fisik", "GB physical RAM"],
] as const;

export const formatPriceNote = (note: string, locale: Locale) => locale === "id" ? note :
  priceNoteTerms.reduce((value, [id, en]) => value.replaceAll(id, en), note);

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

export function formatSpec(value: Specs[keyof Specs], unit?: string, locale: Locale = "id"): string {
  if (value === null) return locale === "id" ? "Data belum tersedia" : "Data unavailable";
  return typeof value === "number"
    ? [formatNumber(value, locale), unit].filter(Boolean).join(" ")
    : value;
}

const englishSpecTitles = ["Performance and storage", "Display", "Cameras", "Battery and connectivity", "Design and durability"];
const englishSpecFields: Partial<Record<keyof Specs, string>> = {
  ramGb: "Physical RAM", storageGb: "Storage", os: "Operating system", resolution: "Resolution",
  refreshHz: "Refresh rate (max.)", rearCamera: "Rear camera", frontCamera: "Front camera",
  batteryMah: "Battery (typical)", chargingW: "Wired charging (max.)", connectivity: "Connectivity", weightG: "Weight",
};
export const specGroupsFor = (locale: Locale): typeof specGroups => locale === "id" ? specGroups :
  specGroups.map(({ fields }, index) => ({
    title: englishSpecTitles[index],
    fields: fields.map(([key, label, unit]) => [key, englishSpecFields[key] ?? label, unit]),
  }));
