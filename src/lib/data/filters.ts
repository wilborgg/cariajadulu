import { z } from "zod";
import { demoSlugs, searchPhones } from "./catalog";
import { budgets, type Budget } from "./labels";
import { brands, needKeys, type Phone } from "./schema";

const integer = z.coerce.number().int().positive().max(100_000_000).optional().catch(undefined);
const optionalQuery = z.string().trim().max(100).optional().catch(undefined);
const budgetKeys = Object.keys(budgets) as [Budget, ...Budget[]];
const demoSet = new Set<string>(demoSlugs);
const schema = z.object({
  q: optionalQuery,
  brand: z.enum(brands).optional().catch(undefined),
  budget: z.enum(budgetKeys).optional().catch(undefined),
  need: z.enum(needKeys).optional().catch(undefined),
  chipset: optionalQuery,
  maxPrice: integer, ram: integer, storage: integer, battery: integer, refresh: integer, year: integer,
  sort: z.enum(["name", "price-asc", "price-desc", "newest"]).default("name").catch("name"),
});
export type Filters = z.infer<typeof schema>;
export const filterKeys = Object.keys(schema.shape) as (keyof Filters)[];
export const parseFilters = (params: { get(name: string): string | null }) =>
  schema.parse(Object.fromEntries(filterKeys.map((key) => [key, params.get(key) || undefined])));

export function filterPhones(catalog: Phone[], filters: Filters) {
  const range = filters.budget ? budgets[filters.budget] : undefined;
  const result = searchPhones(filters.q ?? "", catalog).filter((p) =>
    (!range || p.priceIdr !== null && p.priceIdr >= range.min && p.priceIdr <= range.max) &&
    (!filters.maxPrice || p.priceIdr !== null && p.priceIdr <= filters.maxPrice) &&
    (!filters.brand || p.brand === filters.brand) &&
    (!filters.need || p.needs.includes(filters.need) &&
      (filters.need !== "battery-life" || p.specs.batteryMah !== null && p.specs.batteryMah >= 6000)) &&
    (!filters.chipset || p.specs.chipset === filters.chipset) &&
    (!filters.ram || p.specs.ramGb === filters.ram) &&
    (!filters.storage || p.specs.storageGb === filters.storage) &&
    (!filters.battery || p.specs.batteryMah !== null && p.specs.batteryMah >= filters.battery) &&
    (!filters.refresh || p.specs.refreshHz !== null && p.specs.refreshHz >= filters.refresh) &&
    (!filters.year || p.releaseDate?.startsWith(String(filters.year))),
  );
  return result.sort((a, b) => {
    if (filters.sort === "price-asc") return (a.priceIdr ?? Infinity) - (b.priceIdr ?? Infinity);
    if (filters.sort === "price-desc") return (b.priceIdr ?? -Infinity) - (a.priceIdr ?? -Infinity);
    if (filters.sort === "newest") return (b.releaseDate ?? "").localeCompare(a.releaseDate ?? "");
    // With a use-case or minimum specification selected, show the strongest
    // matching specifications first. Explicit price/date sorts still win.
    const descending = (left: number | null, right: number | null) => (right ?? -Infinity) - (left ?? -Infinity);
    const ascending = (left: number | null, right: number | null) => (left ?? Infinity) - (right ?? Infinity);
    let relevance = 0;
    if (filters.need === "battery-life" || filters.battery) relevance = descending(a.specs.batteryMah, b.specs.batteryMah);
    else if (filters.need === "compact") relevance = ascending(a.specs.weightG, b.specs.weightG);
    else if (filters.need === "gaming") relevance = descending(a.specs.ramGb, b.specs.ramGb) || descending(a.specs.refreshHz, b.specs.refreshHz);
    else if (filters.need === "content-creator") relevance = descending(a.specs.storageGb, b.specs.storageGb);
    else if (filters.need === "daily-driver") relevance = descending(a.specs.batteryMah, b.specs.batteryMah);
    else if (filters.need === "best-value") relevance = ascending(a.priceIdr, b.priceIdr);
    else if (filters.refresh) relevance = descending(a.specs.refreshHz, b.specs.refreshHz);
    else if (filters.ram) relevance = descending(a.specs.ramGb, b.specs.ramGb);
    else if (filters.storage) relevance = descending(a.specs.storageGb, b.specs.storageGb);
    if (relevance) return relevance;
    const demoOrder = Number(demoSet.has(b.slug)) - Number(demoSet.has(a.slug));
    if (demoOrder) return demoOrder;
    if ((a.priceIdr === null) !== (b.priceIdr === null)) return a.priceIdr === null ? 1 : -1;
    return a.name.localeCompare(b.name, "id");
  });
}
