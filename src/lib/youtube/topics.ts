import { getPhone } from "@/lib/data/catalog";
import type { Review } from "./adapter";

// Kanal kreator juga mengunggah video di luar HP (jam, TV, mobil, aksesori).
// Aturan di bawah memisahkan video yang membahas HP tanpa memanggil API tambahan.

type BrandRule = { brand: string; pattern: RegExp; phoneOnly: boolean };

// Urutan menentukan merek ketika beberapa merek muncul di posisi yang sama.
const brandRules: BrandRule[] = [
  { brand: "iQOO", pattern: /\biqoo\b/i, phoneOnly: true },
  { brand: "POCO", pattern: /\bpoco\b/i, phoneOnly: true },
  { brand: "Redmi", pattern: /\bredmi\b/i, phoneOnly: true },
  { brand: "Xiaomi", pattern: /\bxiaomi\b/i, phoneOnly: false },
  { brand: "Samsung", pattern: /\bsamsung\b|\bgalaxy\b/i, phoneOnly: false },
  { brand: "Apple", pattern: /\biphone\b|\bapple\b/i, phoneOnly: false },
  { brand: "Google Pixel", pattern: /\bpixel\s?\d/i, phoneOnly: false },
  { brand: "OPPO", pattern: /\boppo\b|\breno\s?\d|\bfind\s?x\d/i, phoneOnly: false },
  { brand: "Vivo", pattern: /\bvivo\b/i, phoneOnly: true },
  { brand: "Realme", pattern: /\brealme\b/i, phoneOnly: true },
  { brand: "Infinix", pattern: /\binfinix\b/i, phoneOnly: true },
  { brand: "Tecno", pattern: /\btecno\b|\b(spark|camon|pova)\s?\d/i, phoneOnly: true },
  { brand: "Itel", pattern: /\bitel\b/i, phoneOnly: true },
  { brand: "Motorola", pattern: /\bmotorola\b|\bmoto\s?(g|e|edge|razr)\b|\brazr\b/i, phoneOnly: true },
  { brand: "OnePlus", pattern: /\bone\s?plus\b/i, phoneOnly: true },
  { brand: "Nubia", pattern: /\bnubia\b|\bred\s?magic\b/i, phoneOnly: true },
  { brand: "Honor", pattern: /\bhonor\s+(magic|x\d|\d{2,3}|play)/i, phoneOnly: false },
  { brand: "Nothing", pattern: /\b(nothing|cmf)\s+phone\b/i, phoneOnly: false },
  { brand: "ASUS", pattern: /\basus\b|\brog\s+phone\b|\bzenfone\b/i, phoneOnly: false },
  { brand: "Huawei", pattern: /\bhuawei\b|\b(mate|pura)\s?\d{2}\b/i, phoneOnly: false },
  { brand: "Advan", pattern: /\badvan\b/i, phoneOnly: false },
];

// Pola model yang hampir pasti HP. Pola ini mengalahkan kata pengecualian.
const modelPatterns = [
  /\biphone\b/i,
  /\bgalaxy\s+(s|a|m|f|note)\s?\d{1,3}\b/i,
  /\b(galaxy\s+)?z\s?(fold|flip)\s?\d*\b/i,
  /\bpixel\s?\d{1,2}a?\b/i,
  /\bxiaomi\s+\d{1,2}[a-z]?\b/i,
  /\bredmi\s+(note\s+)?\d{1,2}[a-z]?\b|\bredmi\s+[ak]\d/i,
  /\bpoco\s+[xfmc]\d/i,
  /\b(reno|find\s?x)\s?\d/i,
  /\bvivo\s+[xvyt]\s?\d/i,
  /\biqoo\s+(z|neo)?\s?\d/i,
  /\brealme\s+(gt\s?)?\d|\brealme\s+(c|p|narzo)\s?\d/i,
  /\binfinix\s+(hot|note|zero|gt|smart)\b/i,
  /\b(spark|camon|pova|phantom)\s?\d{1,2}\b/i,
  /\bmotorola\s+(edge|razr|signature|g\d)|\bmoto\s?g\d/i,
  /\b(nothing|cmf)\s+phone\b/i,
  /\brog\s+phone\b|\bzenfone\b/i,
  /\bhonor\s+(magic|x\d|\d{2,3})/i,
  /\b(mate|pura)\s?\d{2}\b/i,
  /\bxperia\b/i,
  /\bone\s?plus\s+(\d|nord|ace)/i,
  /\bitel\s+[aps]\d/i,
  /\bred\s?magic\s?\d/i,
];

// Topik lain yang sering muncul di kanal yang sama.
const otherTopics = new RegExp([
  "watch", "smartwatch", "jam tangan", "smart ?band", "mi band", "galaxy fit", "ring",
  "tws", "earbuds?", "buds", "airpods", "headphones?", "headset", "earphones?", "speaker", "soundbar",
  "tv", "televisi", "monitor", "proyektor", "projector",
  "laptop", "notebook", "macbook", "chromebook", "inbook", "megabook", "ipad", "tablet", "tab ?s?\\d*", "pad",
  "power ?bank", "charger", "kabel", "casing", "case", "tempered glass", "anti ?gores",
  "kursi", "chair", "meja", "desk", "mobil", "car", "motor", "ev", "scooter", "sepeda",
  "drone", "mirrorless", "dslr", "gopro", "action ?cam",
  "konsol", "console", "ps5", "nintendo", "xbox", "router", "printer", "vacuum", "robot",
  "keyboard", "mouse", "kulkas", "smart ?home",
].map((word) => "\\b" + word + "\\b").join("|"), "i");

const phoneWords = /\b(hp|hape|handphone|ponsel|smartphones?|phones?|foldable)\b/i;
const phoneSoftware = /\b(one\s?ui|hyperos|coloros|funtouch|originos|xos|hios|ios\s?\d{2}|android|dynamic island|live notification|notifikasi|snapdragon|dimensity|helio|exynos|tensor\s?g?\d|unisoc|kirin|bionic)\b/i;

export type VideoTopic = { phone: boolean; brand: string | null };

function firstBrand(title: string) {
  let found: { brand: string; index: number; phoneOnly: boolean } | null = null;
  for (const rule of brandRules) {
    const match = rule.pattern.exec(title);
    if (match && (!found || match.index < found.index)) found = { brand: rule.brand, index: match.index, phoneOnly: rule.phoneOnly };
  }
  return found;
}

export function classifyVideo(title: string, phoneSlug: string | null = null): VideoTopic {
  const matched = phoneSlug ? getPhone(phoneSlug) : undefined;
  const brand = firstBrand(title);
  if (matched) return { phone: true, brand: matched.brand };
  if (modelPatterns.some((pattern) => pattern.test(title))) return { phone: true, brand: brand?.brand ?? null };
  if (otherTopics.test(title)) return { phone: false, brand: null };
  const phone = phoneWords.test(title) || phoneSoftware.test(title) || Boolean(brand?.phoneOnly);
  return { phone, brand: phone ? brand?.brand ?? null : null };
}

export type TopicVideo = Review & { brand: string | null };

export function splitByTopic(videos: Review[]) {
  const shown: TopicVideo[] = [];
  const hidden: Review[] = [];
  for (const video of videos) {
    const topic = classifyVideo(video.title, video.phoneSlug);
    if (topic.phone) shown.push({ ...video, brand: topic.brand });
    else hidden.push(video);
  }
  return { shown, hidden };
}

export function countBrands(videos: TopicVideo[]) {
  const counts = new Map<string, number>();
  for (const video of videos) {
    if (video.brand) counts.set(video.brand, (counts.get(video.brand) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "id"))
    .map(([brand, count]) => ({ brand, count }));
}
