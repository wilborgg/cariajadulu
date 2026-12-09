import { z } from "zod";
import { slugSchema } from "@/lib/data/schema";

export const compareLimit = 3;
export const uniqueSlugs = (values: string[]) => [...new Set(values.filter((slug) => slugSchema.safeParse(slug).success))];
export const compareSlugs = (values: string[]) => uniqueSlugs(values).slice(0, compareLimit);

export function toggleCompared(current: string[], slug: string): { selected: string[]; status: "added" | "removed" | "limited" } {
  const selected = compareSlugs(current);
  if (selected.includes(slug)) return { selected: selected.filter((item) => item !== slug), status: "removed" } as const;
  if (selected.length >= compareLimit || !slugSchema.safeParse(slug).success) return { selected, status: "limited" } as const;
  return { selected: [...selected, slug], status: "added" } as const;
}

export function toggleSaved(current: string[], slug: string) {
  const unique = uniqueSlugs(current);
  return unique.includes(slug) ? unique.filter((item) => item !== slug) : uniqueSlugs([...unique, slug]);
}

export const storageSchema = z.object({
  compared: z.array(z.string()).catch([]).transform(compareSlugs),
  saved: z.array(z.string()).catch([]).transform(uniqueSlugs),
  recent: z.array(z.string().min(1).max(100)).catch([]).transform((values) => [...new Set(values)].slice(0, 6)),
});
export type Selections = z.infer<typeof storageSchema>;
export const emptySelections: Selections = { compared: [], saved: [], recent: [] };

export function parseSelections(raw: string | null): Selections {
  if (!raw) return emptySelections;
  try {
    const result = storageSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : emptySelections;
  } catch {
    return emptySelections;
  }
}

export function rememberSearch(current: string[], value: string) {
  const query = value.trim().slice(0, 100);
  return query ? [query, ...current.filter((item) => item.toLowerCase() !== query.toLowerCase())].slice(0, 6) : current;
}
