import { z } from "zod";
import { searchPhones } from "./catalog";
import { budgets, type Budget } from "./labels";
import { brands, needKeys, type Phone } from "./schema";

const integer = z.coerce.number().int().positive().max(100_000_000).optional().catch(undefined);
const optionalQuery = z.string().trim().max(100).optional().catch(undefined);
const budgetKeys = Object.keys(budgets) as [Budget, ...Budget[]];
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
    (!filters.need || p.needs.includes(filters.need)) &&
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
    if ((a.priceIdr === null) !== (b.priceIdr === null)) return a.priceIdr === null ? 1 : -1;
    return a.name.localeCompare(b.name, "id");
  });
}
