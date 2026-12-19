"use client";

import { useCopy, useLocale } from "@/components/layout/locale";
import { useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X, SearchX } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Empty } from "@/components/ui/sections";
import { phones } from "@/lib/data/catalog";
import { activeSort, defaultSort, filterKeys, filterPhones, hasRelevance, parseFilters, parseSort, prioritiesOf, type Filters } from "@/lib/data/filters";
import { matchReasons, type Answers, type Preferences } from "@/lib/finder/recommend";
import { CatalogFinder, priorityText, type FinderView } from "@/components/finder/finder";
import { localize, type Locale } from "@/lib/i18n";
import { budgets, englishBudgets, needLabelsFor, formatPrice, formatNumber } from "@/lib/data/labels";
import { brands, type Need } from "@/lib/data/schema";
import { needIcons } from "@/components/home/need-icons";
import { PhoneSearch } from "./search";
import { PhoneCard, priceNote } from "./card";
import { ComparisonTray } from "./actions";

const present = <T extends number | string>(values: (T | null)[]) => [...new Set(values.filter((v): v is T => v !== null))];
type FilterField = { name: keyof Filters; label: string; kind: "chips" | "select"; columns?: number; icons?: boolean; options: [string, string][] };
const filterOptionsFor = (locale: Locale): FilterField[] => [
  { name: "budget", kind: "chips", columns: 2, label: localize(locale, ["Rentang budget", "Budget range"]), options: Object.entries(budgets).map(([key, budget]): [string, string] => [key, locale === "id" ? budget.label : englishBudgets[key as keyof typeof budgets]]) },
  { name: "brand", kind: "select", label: localize(locale, ["Merek", "Brand"]), options: brands.map((brand): [string, string] => [brand, brand]) },
  { name: "need", kind: "chips", columns: 2, icons: true, label: localize(locale, ["Kebutuhan", "Use case"]), options: Object.entries(needLabelsFor(locale)) },
  { name: "chipset", kind: "select", label: "Chipset", options: present(phones.map((phone) => phone.specs.chipset)).sort().map((value): [string, string] => [value, value]) },
  { name: "ram", kind: "chips", columns: 3, label: localize(locale, ["RAM fisik", "Physical RAM"]), options: present(phones.map((phone) => phone.specs.ramGb)).sort((a, b) => a - b).map((v): [string, string] => [String(v), v + " GB"]) },
  { name: "storage", kind: "chips", columns: 2, label: localize(locale, ["Penyimpanan minimal", "Minimum storage"]), options: present(phones.map((phone) => phone.specs.storageGb)).sort((a, b) => a - b).map((v): [string, string] => [String(v), v + " GB"]) },
  { name: "battery", kind: "select", label: localize(locale, ["Baterai minimal", "Minimum battery"]), options: [4500, 5000, 5500, 6000, 6500].map((v): [string, string] => [String(v), formatNumber(v, locale) + " mAh"]) },
  { name: "refresh", kind: "chips", columns: 3, label: localize(locale, ["Refresh rate minimal", "Minimum refresh rate"]), options: [90, 120, 144].map((v): [string, string] => [String(v), v + " Hz"]) },
  { name: "year", kind: "chips", columns: 2, label: localize(locale, ["Tahun rilis", "Release year"]), options: present(phones.map((phone) => phone.releaseDate?.slice(0, 4) ?? null)).sort().reverse().map((v): [string, string] => [v, v]) },
];

function ChipGroup({ field, value }: { field: FilterField; value: string }) {
  const [current, setCurrent] = useState(value);
  return (
    <fieldset className="filter-group">
      <legend>{field.label}</legend>
      <div className="filter-chips" style={{ "--chip-columns": field.columns ?? 2 } as CSSProperties}>
        {field.options.map(([key, text]) => {
          const Icon = field.icons ? needIcons[key as Need] : null;
          return <button key={key} type="button" className="filter-chip" aria-pressed={current === key}
            onClick={() => setCurrent(current === key ? "" : key)}>{Icon && <Icon size={16} aria-hidden="true" />}{text}</button>;
        })}
      </div>
      <input type="hidden" name={field.name} value={current} />
    </fieldset>
  );
}

function FilterForm({ filters, onApply, onReset }: { filters: Filters; onApply: (form: FormData) => void; onReset: () => void }) {
  const t = useCopy();
  const options = filterOptionsFor(useLocale());
  const render = (field: FilterField) => field.kind === "chips"
    ? <ChipGroup key={field.name} field={field} value={String(filters[field.name] ?? "")} />
    : <label className="field" key={field.name}>{field.label}
      <select name={field.name} defaultValue={String(filters[field.name] ?? "")}>
        <option value="">{field.name === "brand" ? t("Semua merek", "All brands") : t("Semua", "All")}</option>
        {field.options.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply(new FormData(event.currentTarget));
  }
  const extra = options.slice(3);
  return (
    <form className="filter-form" onSubmit={submit}>
      {render(options[0])}
      <label className="field">{t("Budget maksimal (Rp)", "Maximum budget (Rp)")}
        <input name="maxPrice" type="number" min={1} max={100000000} step={1} inputMode="numeric" placeholder={t("Mis. 3000000", "e.g. 3000000")} defaultValue={filters.maxPrice ?? ""} />
      </label>
      {options.slice(1, 3).map(render)}
      <details open={extra.some(({ name }) => filters[name] !== undefined) || undefined}>
        <summary>{t("Filter spesifikasi", "Specification filters")}<ChevronDown size={17} aria-hidden="true" /></summary>
        <div className="filter-extra">{extra.map(render)}</div>
      </details>
      <div className="filter-actions">
        <Button type="button" variant="secondary" onClick={onReset}>{t("Reset filter", "Reset filters")}</Button>
        <Button type="submit" variant="primary">{t("Terapkan filter", "Apply filters")}</Button>
      </div>
    </form>
  );
}

export function ExploreCatalog() {
  const t = useCopy();
  const locale = useLocale();
  const search = useSearchParams();
  const filters = parseFilters(search);
  const [dialog, setDialog] = useState(false);
  const [visible, setVisible] = useState(9);
  const [changed, setChanged] = useState(false);
  const reduced = useReducedMotion();
  const result = filterPhones(phones, filters);
  // Panel Smart Finder: pertanyaan (finder=1), ringkasan jawaban (finder=hasil), atau bar ringkas saat ditutup.
  const finderView: FinderView = filters.finder === "1" ? "wizard" : filters.finder === "hasil" ? "summary" : "closed";
  const answers: Answers = { budget: filters.maxPrice, need: filters.need, brand: filters.brand, priorities: prioritiesOf(filters), storage: filters.storage };
  const hasAnswers = Boolean(filters.maxPrice && filters.need);
  // Elemen yang difokuskan setelah URL berubah, supaya fokus keyboard tidak hilang saat panel berganti tampilan.
  const focusNext = useRef<string | null>(null);

  function replace(values: Partial<Filters>, reset = false) {
    const next = Object.fromEntries(filterKeys.map((key) => [key, key in values ? values[key] : reset ? undefined : filters[key]])) as Filters;
    const params = new URLSearchParams();
    for (const key of filterKeys) {
      const value = next[key];
      if (value && !(key === "sort" && value === defaultSort(next))) params.set(key, String(value));
    }
    window.history.pushState(null, "", "/explore" + (params.size ? "?" + params.toString() : ""));
    setVisible(9);
    setChanged(true);
  }
  function apply(data: FormData) {
    const values = Object.fromEntries(data.entries());
    const parsed = parseFilters({ get: (key) => values[key]?.toString() ?? null });
    // Prioritas dan panel Smart Finder tidak ada di form filter, jadi dipertahankan.
    replace({ ...parsed, q: filters.q, sort: filters.sort, priority: filters.priority, finder: filters.finder }, true);
    setDialog(false);
  }
  function finder(view: Filters["finder"], focus: string) {
    focusNext.current = focus;
    replace({ finder: view });
  }
  function applyFinder(input: Preferences) {
    focusNext.current = "smart-finder-title";
    replace({
      budget: undefined, maxPrice: input.budget, need: input.need, brand: (input.brand || undefined) as Filters["brand"],
      storage: input.storage || undefined, priority: input.priorities.join(",") || undefined, sort: undefined, finder: "hasil",
    });
  }
  function reset() {
    replace({}, true);
    setDialog(false);
  }

  const paramsKey = search.toString();
  useEffect(() => {
    if (!focusNext.current) return;
    document.getElementById(focusNext.current)?.focus();
    focusNext.current = null;
  }, [paramsKey]);
  const chips = filterKeys.flatMap((key): { key: keyof Filters; label: string }[] => {
    const value = filters[key];
    if (!value || key === "sort" || key === "finder") return [];
    if (key === "priority") return [{ key, label: t("Prioritas: ", "Priority: ") + priorityText(prioritiesOf(filters)) }];
    if (key === "storage") return [{ key, label: t("Min. ", "Min. ") + value + " GB" }];
    const field = filterOptionsFor(locale).find((option) => option.name === key);
    const label = field?.options.find(([option]) => option === String(value))?.[1] ??
      (key === "maxPrice" ? t("Maks. ", "Max. ") + formatPrice(Number(value), locale) : String(value));
    return [{ key, label }];
  });

  return (<>
    <CatalogFinder view={finderView} answers={answers} hasAnswers={hasAnswers} ordered={activeSort(filters) === "relevance"}
      onOpen={() => finder(hasAnswers ? "hasil" : "1", "smart-finder-title")} onApply={applyFinder}
      onSkip={() => finder(undefined, "smart-finder-open")} onCancel={() => finder("hasil", "smart-finder-title")}
      onEdit={() => finder("1", "smart-finder-title")} onClose={() => finder(undefined, "smart-finder-open")} />
    <div className="catalog-layout">
      <aside className="filter-sidebar" aria-label={t("Filter smartphone", "Phone filters")}>
        <div className="filter-head"><h2>Filter</h2><span>{t("Pilih lalu terapkan", "Choose, then apply")}</span></div>
        <FilterForm key={paramsKey} filters={filters} onApply={apply} onReset={reset} />
      </aside>
      <div className="catalog-results">
        <h2 className="sr-only">{t("Hasil katalog", "Catalog results")}</h2>
        <div className="catalog-toolbar">
          <PhoneSearch key={filters.q ?? ""} initial={filters.q} onQuery={(q) => replace({ q })} />
          <label className="field catalog-sort">{t("Urutkan", "Sort by")}
            <select value={activeSort(filters)} onChange={(event) => replace({ sort: parseSort(event.target.value) })}>
              {hasRelevance(filters) && <option value="relevance">{t("Paling relevan", "Most relevant")}</option>}
              <option value="name">{t("Nama A–Z", "Name A–Z")}</option><option value="price-asc">{t("Harga terendah", "Lowest price")}</option>
              <option value="price-desc">{t("Harga tertinggi", "Highest price")}</option><option value="newest">{t("Rilis terbaru", "Newest release")}</option>
            </select>
          </label>
          <div className="mobile-filter">
            <Dialog open={dialog} onOpenChange={setDialog}>
              <DialogTrigger asChild><Button variant="secondary"><SlidersHorizontal size={17} aria-hidden="true" /> Filter{chips.length > 0 && <span className="filter-count">{chips.length}</span>}</Button></DialogTrigger>
              <DialogContent title={t("Filter smartphone", "Phone filters")} description={t("Saring katalog berdasarkan budget, kebutuhan, dan spesifikasi.", "Filter by budget, use case, and specifications.")} sheet>
                <FilterForm key={paramsKey} filters={filters} onApply={apply} onReset={reset} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        {chips.length > 0 && <div className="active-chips" aria-label={t("Filter aktif", "Active filters")}>
          <AnimatePresence initial={false} mode="popLayout">
            {chips.map(({ key, label }) => <motion.span key={key} className="chip-motion" layout={reduced ? false : "position"}
              initial={reduced ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.92 }} transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}>
              <Button onClick={() => replace({ [key]: undefined })} aria-label={t("Hapus filter ", "Remove filter ") + label}>{label}<X size={13} /></Button>
            </motion.span>)}
          </AnimatePresence>
          <Button variant="ghost" onClick={reset}>{t("Reset semua", "Reset all")}</Button>
        </div>}
        <p className="results-count" role="status">{result.length} {t("smartphone", result.length === 1 ? "phone" : "phones")} <span>· {result.length ? t(...priceNote) : t("Ubah filter untuk mencari lagi", "Adjust the filters to search again")}</span></p>
        {result.length ? <>
          <div className="product-grid" key={paramsKey}>{result.slice(0, visible).map((phone, index) => (
            <motion.div className="grid-cell" key={phone.slug} animate={{ opacity: 1, y: 0 }}
              initial={!reduced && (changed || index >= 9) ? { opacity: 0, y: 10 } : false}
              transition={{ duration: 0.24, delay: (index % 9) * 0.035, ease: [0.23, 1, 0.32, 1] }}>
              <PhoneCard phone={phone} reasons={finderView === "summary" ? matchReasons(phone, answers, locale) : undefined} />
            </motion.div>))}
          </div>
          {visible < result.length && <div className="load-more"><Button variant="secondary" onClick={() => setVisible((count) => count + 9)}>{t("Muat lebih banyak", "Load more")}</Button></div>}
        </> : <Empty title={t("Nggak ada HP yang cocok", "No matching phones")} icon={SearchX}
          action={<div className="actions center"><Button variant="primary" onClick={reset}>{t("Reset filter", "Reset filters")}</Button>
            {finderView === "closed" && <Button variant="secondary" onClick={() => finder("1", "smart-finder-title")}>{t("Coba Smart Finder", "Try Smart Finder")}</Button>}</div>}>
          {t("Coba longgarkan budget atau hapus salah satu filter.", "Loosen the budget or remove one of the filters.")}
        </Empty>}
        <ComparisonTray />
      </div>
    </div>
  </>);
}
