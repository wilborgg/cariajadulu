import { z } from "zod";
import phoneRows from "@/data/phones.json";
import creatorRows from "@/data/creators.json";
import curatedRows from "@/data/curated.json";
import recommendationRows from "@/data/recommendations.json";
import modelRows from "@/data/models-3d.json";
import { creatorSchema, curatedSchema, model3dSchema, phoneSchema, recommendationSchema, slugSchema, type Phone } from "./schema";

export const allPhones = z.array(phoneSchema).min(70).max(120).parse(phoneRows);
// Satu sumber untuk semua fitur yang menampilkan pilihan HP selama demo.
export const demoSlugs = [
  "apple-iphone-duo",
  "apple-iphone-18-pro-max",
  "apple-iphone-18-pro",
  "apple-iphone-17-pro-max",
  "apple-iphone-17-pro",
  "apple-iphone-17",
  "samsung-galaxy-s26-ultra",
  "samsung-galaxy-s26-plus",
  "samsung-galaxy-s26",
  "samsung-galaxy-s26-fe",
] as const;
const demoSet = new Set<string>(demoSlugs);
export const phones = allPhones.filter((phone) => demoSet.has(phone.slug));
if (phones.length !== demoSlugs.length) throw new Error("Ada HP demo yang belum tersedia di katalog.");
export const creators = z.array(creatorSchema).parse(creatorRows);
const allCurated = curatedSchema.parse(curatedRows);
export const curated = {
  ...allCurated,
  phones: allCurated.phones.filter((pick) => demoSet.has(pick.slug)),
  videos: allCurated.videos.filter((video) => video.phoneSlug !== null && demoSet.has(video.phoneSlug)),
};
const allRecommendations = recommendationSchema.parse(recommendationRows);
export const recommendations = {
  ...allRecommendations,
  categories: allRecommendations.categories.map((category) => ({
    ...category, picks: category.picks.filter((pick) => demoSet.has(pick.slug)),
  })),
};
export const models3d = z.array(model3dSchema).parse(modelRows).filter((model) => demoSet.has(model.slug));
const bySlug = new Map(phones.map((phone) => [phone.slug, phone]));
const modelsBySlug = new Map(models3d.map((model) => [model.slug, model]));

export function getPhone(slug: string) {
  return slugSchema.safeParse(slug).success ? bySlug.get(slug) : undefined;
}

export function getModel3d(slug: string) {
  return modelsBySlug.get(slug);
}

export const normalize = (value: string) =>
  value.normalize("NFKD").toLowerCase().replace(/\+/g, " plus ").replace(/[^a-z0-9]+/g, " ").trim();

function aliases(phone: Phone) {
  return [...new Set([phone.name, ...phone.aliases].map(normalize))];
}

export function searchPhones(query: string, catalog: Phone[] = phones) {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return catalog;
  return catalog
    .map((phone) => ({ phone, names: aliases(phone) }))
    .filter(({ names }) => names.some((name) => words.every((word) => name.includes(word))))
    .sort((left, right) => Number(right.names.includes(words.join(" "))) - Number(left.names.includes(words.join(" "))))
    .map(({ phone }) => phone);
}

// A shorter alias cannot be emitted when a suffix specifies a different variant.
const variant = /^(plus|pro|ultra|max|mini|lite|fe|fold|edge|se|5g|4g)\b/;

export function matchVideoPhone(title: string, catalog: Phone[] = phones) {
  const normalized = " " + normalize(title) + " ";
  const matches = new Set<string>();
  for (const phone of catalog) {
    for (const alias of aliases(phone)) {
      if (alias.length < 4) continue;
      const term = " " + alias + " ";
      let position = normalized.indexOf(term);
      while (position >= 0) {
        const remainder = normalized.slice(position + term.length);
        if (!variant.test(remainder)) matches.add(phone.slug);
        position = normalized.indexOf(term, position + term.length - 1);
      }
    }
  }
  return matches.size === 1 ? [...matches][0] : null;
}
