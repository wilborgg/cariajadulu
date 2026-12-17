"use client";

import { useCopy, useLocale } from "@/components/layout/locale";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Empty } from "@/components/ui/sections";
import { phones } from "@/lib/data/catalog";
import { filterKeys, filterPhones, parseFilters, type Filters } from "@/lib/data/filters";
import { localize, type Locale } from "@/lib/i18n";
import { budgets, englishBudgets, needLabelsFor, formatPrice, formatNumber } from "@/lib/data/labels";
import { brands } from "@/lib/data/schema";
import { PhoneSearch } from "./search";
import { PhoneCard, priceNote } from "./card";
import { ComparisonTray } from "./actions";

const present = <T extends number | string>(values: (T | null)[]) => [...new Set(values.filter((v): v is T => v !== null))];
const filterOptionsFor = (locale: Locale) => [
  { name: "budget", label: localize(locale, ["Rentang budget", "Budget range"]), options: Object.entries(budgets).map(([key, budget]): [string, string] => [key, locale === "id" ? budget.label : englishBudgets[key as keyof typeof budgets]]) },
  { name: "brand", label: localize(locale, ["Merek", "Brand"]), options: brands.map((brand): [string, string] => [brand, brand]) },
  { name: "need", label: localize(locale, ["Kebutuhan", "Use case"]), options: Object.entries(needLabelsFor(locale)) },
  { name: "chipset", label: "Chipset", options: present(phones.map((phone) => phone.specs.chipset)).sort().map((value): [string, string] => [value, value]) },
  { name: "ram", label: localize(locale, ["RAM fisik", "Physical RAM"]), options: present(phones.map((phone) => phone.specs.ramGb)).sort((a, b) => a - b).map((v): [string, string] => [String(v), v + " GB"]) },
  { name: "storage", label: localize(locale, ["Penyimpanan", "Storage"]), options: present(phones.map((phone) => phone.specs.storageGb)).sort((a, b) => a - b).map((v): [string, string] => [String(v), v + " GB"]) },
  { name: "battery", label: localize(locale, ["Baterai minimal", "Minimum battery"]), options: [4500, 5000, 5500, 6000, 6500].map((v): [string, string] => [String(v), formatNumber(v, locale) + " mAh"]) },
  { name: "refresh", label: localize(locale, ["Refresh rate minimal", "Minimum refresh rate"]), options: [90, 120, 144].map((v): [string, string] => [String(v), v + " Hz"]) },
  { name: "year", label: localize(locale, ["Tahun rilis", "Release year"]), options: present(phones.map((phone) => phone.releaseDate?.slice(0, 4) ?? null)).sort().reverse().map((v): [string, string] => [v, v]) },
] as const;

function FilterForm({ filters, onApply, onReset }: { filters: Filters; onApply: (form: FormData) => void; onReset: () => void }) {
  const t = useCopy();
  const options = filterOptionsFor(useLocale());
  const renderFilter = ({ name, label, options }: ReturnType<typeof filterOptionsFor>[number]) => (
    <label className="field" key={name}>{label}
      <select name={name} defaultValue={filters[name] ?? ""}><option value="">{t("Semua", "All")}</option>
        {options.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
  );
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply(new FormData(event.currentTarget));
  }
  return (
    <form className="filter-form" onSubmit={submit}>
      {renderFilter(options[0])}
      <label className="field">{t("Budget maksimal (Rp)", "Maximum budget (Rp)")}
        <input name="maxPrice" type="number" min={1} max={100000000} step={1} inputMode="numeric" placeholder={t("Mis. 3000000", "e.g. 3000000")} defaultValue={filters.maxPrice ?? ""} />
      </label>
      {options.slice(1, 3).map(renderFilter)}
      <details open={options.slice(3).some(({ name }) => filters[name] !== undefined) || undefined}>
        <summary>{t("Filter spesifikasi", "Specification filters")}</summary>
        <div className="filter-extra">{options.slice(3).map(renderFilter)}</div>
      </details>
      <Button type="submit" variant="primary">{t("Terapkan filter", "Apply filters")}</Button>
      <Button type="button" variant="ghost" onClick={onReset}>{t("Reset filter", "Reset filters")}</Button>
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

  function replace(values: Partial<Filters>, reset = false) {
    const params = new URLSearchParams();
    for (const key of filterKeys) {
      const value = key in values ? values[key] : reset ? undefined : filters[key];
      if (value && !(key === "sort" && value === "name")) params.set(key, String(value));
    }
    window.history.pushState(null, "", "/explore" + (params.size ? "?" + params.toString() : ""));
    setVisible(9);
    setChanged(true);
  }
  function apply(data: FormData) {
    const values = Object.fromEntries(data.entries());
    const parsed = parseFilters({ get: (key) => values[key]?.toString() ?? null });
    replace({ ...parsed, q: filters.q, sort: filters.sort }, true);
    setDialog(false);
  }
  function reset() {
    replace({}, true);
    setDialog(false);
  }

  const paramsKey = search.toString();
  const chips = filterKeys.flatMap((key) => {
    const value = filters[key];
    if (!value || key === "sort") return [];
    const field = filterOptionsFor(locale).find((option) => option.name === key);
    const label = field?.options.find(([option]) => option === String(value))?.[1] ??
      (key === "maxPrice" ? t("Maks. ", "Max. ") + formatPrice(Number(value), locale) : String(value));
    return [{ key, label }];
  });

  return (
    <div className="catalog-layout">
      <aside className="filter-sidebar" aria-label={t("Filter smartphone", "Phone filters")}>
        <h2><SlidersHorizontal size={19} /> Filter</h2>
        <FilterForm key={paramsKey} filters={filters} onApply={apply} onReset={reset} />
      </aside>
      <div className="catalog-results">
        <h2 className="sr-only">{t("Hasil katalog", "Catalog results")}</h2>
        <div className="catalog-toolbar">
          <PhoneSearch key={filters.q ?? ""} initial={filters.q} onQuery={(q) => replace({ q })} />
          <label className="field">{t("Urutkan", "Sort by")}
            <select value={filters.sort} onChange={(event) => replace({ sort: parseFilters({ get: () => event.target.value }).sort })}>
              <option value="name">{t("Nama A–Z", "Name A–Z")}</option><option value="price-asc">{t("Harga terendah", "Lowest price")}</option>
              <option value="price-desc">{t("Harga tertinggi", "Highest price")}</option><option value="newest">{t("Rilis terbaru", "Newest release")}</option>
            </select>
          </label>
          <div className="mobile-filter">
            <Dialog open={dialog} onOpenChange={setDialog}>
              <DialogTrigger asChild><Button><SlidersHorizontal size={17} /> Filter</Button></DialogTrigger>
              <DialogContent title={t("Filter smartphone", "Phone filters")} description={t("Saring katalog berdasarkan budget, kebutuhan, dan spesifikasi.", "Filter by budget, use case, and specifications.")} sheet>
                <FilterForm key={paramsKey} filters={filters} onApply={apply} onReset={reset} />
                <DialogClose asChild><Button variant="ghost">{t("Kembali ke katalog", "Back to the catalog")}</Button></DialogClose>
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
              <PhoneCard phone={phone} />
            </motion.div>))}
          </div>
          {visible < result.length && <div className="center mt-7"><Button onClick={() => setVisible((count) => count + 9)}>{t("Muat lebih banyak", "Load more")}</Button></div>}
        </> : <Empty title={t("Belum ada smartphone yang cocok", "No matching phones")} icon={SearchX} action={<Button onClick={reset}>{t("Reset filter", "Reset filters")}</Button>}>
          {t("Kurangi jumlah filter atau gunakan kata kunci yang lebih pendek.", "Remove some filters or try a shorter search term.")}
        </Empty>}
        <ComparisonTray />
      </div>
    </div>
  );
}
