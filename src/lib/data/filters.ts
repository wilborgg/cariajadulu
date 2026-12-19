import { z } from "zod";
import { searchPhones } from "./catalog";
import { budgets, type Budget } from "./labels";
import { brands, needKeys, type Need, type Phone } from "./schema";
import { cheapestFirst, priorityKeys, priorityScore, type Priority } from "@/lib/finder/recommend";

const integer = z.coerce.number().int().positive().max(100_000_000).optional().catch(undefined);
const optionalQuery = z.string().trim().max(100).optional().catch(undefined);
const budgetKeys = Object.keys(budgets) as [Budget, ...Budget[]];
export const sortKeys = ["relevance", "name", "price-asc", "price-desc", "newest"] as const;
export type Sort = (typeof sortKeys)[number];
const sortSchema = z.enum(sortKeys).optional().catch(undefined);
// Prioritas Smart Finder disimpan sebagai daftar dipisah koma, misalnya "camera,battery".
const prioritySchema = z.string().optional().catch(undefined).transform((value) => {
  const chosen = (value ?? "").split(",");
  const list = priorityKeys.filter((key) => chosen.includes(key));
  return list.length ? list.join(",") : undefined;
});
const schema = z.object({
  q: optionalQuery,
  brand: z.enum(brands).optional().catch(undefined),
  budget: z.enum(budgetKeys).optional().catch(undefined),
  need: z.enum(needKeys).optional().catch(undefined),
  chipset: optionalQuery,
  maxPrice: integer, ram: integer, storage: integer, battery: integer, refresh: integer, year: integer,
  priority: prioritySchema,
  sort: sortSchema,
  // Tampilan panel Smart Finder: "1" menampilkan pertanyaan, "hasil" menampilkan ringkasan jawaban.
  finder: z.enum(["1", "hasil"]).optional().catch(undefined),
});
export type Filters = z.infer<typeof schema>;
export const filterKeys = Object.keys(schema.shape) as (keyof Filters)[];
export const parseFilters = (params: { get(name: string): string | null }) =>
  schema.parse(Object.fromEntries(filterKeys.map((key) => [key, params.get(key) || undefined])));
export const parseSort = (value: string) => sortSchema.parse(value);
export const prioritiesOf = (filters: Filters) => (filters.priority?.split(",") ?? []) as Priority[];

// Batas "Baterai besar": HP berlabel ini harus punya baterai minimal 5.000 mAh.
export const bigBatteryMah = 5000;

// Kebutuhan yang punya urutan spesifikasi sendiri. Fotografi dan Flagship tetap urut nama, kecuali ada budget
// maksimal atau prioritas Smart Finder.
const relevanceNeeds = new Set<Need>(["battery-life", "compact", "gaming", "content-creator", "daily-driver", "best-value"]);
export const hasRelevance = (filters: Filters) =>
  Boolean((filters.need && relevanceNeeds.has(filters.need)) || filters.battery || filters.refresh || filters.ram || filters.storage ||
    filters.maxPrice || filters.priority);
export const defaultSort = (filters: Filters): Sort => hasRelevance(filters) ? "relevance" : "name";
// Urutan yang benar-benar dipakai, sehingga label di pilihan Urutkan selalu sesuai isi daftar.
export function activeSort(filters: Filters): Sort {
  if (!filters.sort) return defaultSort(filters);
  return filters.sort === "relevance" && !hasRelevance(filters) ? "name" : filters.sort;
}

const descending = (left: number | null, right: number | null) => (right ?? -Infinity) - (left ?? -Infinity);
const ascending = (left: number | null, right: number | null) => (left ?? Infinity) - (right ?? Infinity);

// "Paling relevan" memakai aturan Smart Finder: skor prioritas lebih dulu, lalu harga yang paling dekat ke budget
// maksimal (Hemat: termurah dulu), lalu spesifikasi yang paling sesuai dengan kebutuhan atau filter minimal.
function compareRelevance(a: Phone, b: Phone, filters: Filters) {
  const priorities = prioritiesOf(filters);
  const byPriority = priorityScore(b, priorities) - priorityScore(a, priorities);
  if (byPriority) return byPriority;
  if (filters.maxPrice) {
    const byBudget = cheapestFirst(filters.need) ? ascending(a.priceIdr, b.priceIdr) : descending(a.priceIdr, b.priceIdr);
    if (byBudget) return byBudget;
  }
  if (filters.need === "battery-life" || filters.battery) return descending(a.specs.batteryMah, b.specs.batteryMah);
  if (filters.need === "compact") return ascending(a.specs.weightG, b.specs.weightG);
  if (filters.need === "gaming") return descending(a.specs.ramGb, b.specs.ramGb) || descending(a.specs.refreshHz, b.specs.refreshHz);
  if (filters.need === "content-creator") return descending(a.specs.storageGb, b.specs.storageGb);
  if (filters.need === "daily-driver") return descending(a.specs.batteryMah, b.specs.batteryMah);
  if (filters.need === "best-value") return ascending(a.priceIdr, b.priceIdr);
  if (filters.refresh) return descending(a.specs.refreshHz, b.specs.refreshHz);
  if (filters.ram) return descending(a.specs.ramGb, b.specs.ramGb);
  if (filters.storage) return descending(a.specs.storageGb, b.specs.storageGb);
  return 0;
}

export function filterPhones(catalog: Phone[], filters: Filters) {
  const range = filters.budget ? budgets[filters.budget] : undefined;
  const sort = activeSort(filters);
  const result = searchPhones(filters.q ?? "", catalog).filter((p) =>
    (!range || p.priceIdr !== null && p.priceIdr >= range.min && p.priceIdr <= range.max) &&
    (!filters.maxPrice || p.priceIdr !== null && p.priceIdr <= filters.maxPrice) &&
    (!filters.brand || p.brand === filters.brand) &&
    (!filters.need || p.needs.includes(filters.need) &&
      (filters.need !== "battery-life" || p.specs.batteryMah !== null && p.specs.batteryMah >= bigBatteryMah)) &&
    (!filters.chipset || p.specs.chipset === filters.chipset) &&
    (!filters.ram || p.specs.ramGb === filters.ram) &&
    (!filters.storage || p.specs.storageGb !== null && p.specs.storageGb >= filters.storage) &&
    (!filters.battery || p.specs.batteryMah !== null && p.specs.batteryMah >= filters.battery) &&
    (!filters.refresh || p.specs.refreshHz !== null && p.specs.refreshHz >= filters.refresh) &&
    (!filters.year || p.releaseDate?.startsWith(String(filters.year))),
  );
  return result.sort((a, b) => {
    if (sort === "price-asc") return (a.priceIdr ?? Infinity) - (b.priceIdr ?? Infinity);
    if (sort === "price-desc") return (b.priceIdr ?? -Infinity) - (a.priceIdr ?? -Infinity);
    if (sort === "newest") return (b.releaseDate ?? "").localeCompare(a.releaseDate ?? "");
    const relevance = sort === "relevance" ? compareRelevance(a, b, filters) : 0;
    if (relevance) return relevance;
    if ((a.priceIdr === null) !== (b.priceIdr === null)) return a.priceIdr === null ? 1 : -1;
    return a.name.localeCompare(b.name, "id");
  });
}
