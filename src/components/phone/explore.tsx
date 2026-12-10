"use client";

import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Empty } from "@/components/ui/sections";
import { phones } from "@/lib/data/catalog";
import { filterKeys, filterPhones, parseFilters, type Filters } from "@/lib/data/filters";
import { budgets, needLabels, formatPrice, formatNumber } from "@/lib/data/labels";
import { brands } from "@/lib/data/schema";
import { PhoneSearch } from "./search";
import { PhoneCard, priceNote } from "./card";
import { ComparisonTray } from "./actions";

const present = <T extends number | string>(values: (T | null)[]) => [...new Set(values.filter((v): v is T => v !== null))];
const filterOptions = [
  { name: "budget", label: "Rentang budget", options: Object.entries(budgets).map(([key, budget]): [string, string] => [key, budget.label]) },
  { name: "brand", label: "Merek", options: brands.map((brand): [string, string] => [brand, brand]) },
  { name: "need", label: "Kebutuhan", options: Object.entries(needLabels) },
  { name: "chipset", label: "Chipset", options: present(phones.map((phone) => phone.specs.chipset)).sort().map((value): [string, string] => [value, value]) },
  { name: "ram", label: "RAM fisik", options: present(phones.map((phone) => phone.specs.ramGb)).sort((a, b) => a - b).map((v): [string, string] => [String(v), v + " GB"]) },
  { name: "storage", label: "Penyimpanan", options: present(phones.map((phone) => phone.specs.storageGb)).sort((a, b) => a - b).map((v): [string, string] => [String(v), v + " GB"]) },
  { name: "battery", label: "Baterai minimal", options: [4500, 5000, 5500, 6000, 6500].map((v): [string, string] => [String(v), formatNumber(v) + " mAh"]) },
  { name: "refresh", label: "Refresh rate minimal", options: [90, 120, 144].map((v): [string, string] => [String(v), v + " Hz"]) },
  { name: "year", label: "Tahun rilis", options: present(phones.map((phone) => phone.releaseDate?.slice(0, 4) ?? null)).sort().reverse().map((v): [string, string] => [v, v]) },
] as const;

function FilterForm({ filters, onApply, onReset }: { filters: Filters; onApply: (form: FormData) => void; onReset: () => void }) {
  const renderFilter = ({ name, label, options }: typeof filterOptions[number]) => (
    <label className="field" key={name}>{label}
      <select name={name} defaultValue={filters[name] ?? ""}><option value="">Semua</option>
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
      {renderFilter(filterOptions[0])}
      <label className="field">Budget maksimal (Rp)
        <input name="maxPrice" type="number" min={1} max={100000000} step={1} inputMode="numeric" placeholder="Mis. 3000000" defaultValue={filters.maxPrice ?? ""} />
      </label>
      {filterOptions.slice(1, 3).map(renderFilter)}
      <details open={filterOptions.slice(3).some(({ name }) => filters[name] !== undefined) || undefined}>
        <summary>Filter spesifikasi</summary>
        <div className="filter-extra">{filterOptions.slice(3).map(renderFilter)}</div>
      </details>
      <Button type="submit" variant="primary">Terapkan filter</Button>
      <Button type="button" variant="ghost" onClick={onReset}>Reset filter</Button>
    </form>
  );
}

export function ExploreCatalog() {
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
    const field = filterOptions.find((option) => option.name === key);
    const label = field?.options.find(([option]) => option === String(value))?.[1] ??
      (key === "maxPrice" ? "Maks. " + formatPrice(Number(value)) : String(value));
    return [{ key, label }];
  });

  return (
    <div className="catalog-layout">
      <aside className="filter-sidebar" aria-label="Filter smartphone">
        <h2><SlidersHorizontal size={19} /> Filter</h2>
        <FilterForm key={paramsKey} filters={filters} onApply={apply} onReset={reset} />
      </aside>
      <div className="catalog-results">
        <h2 className="sr-only">Hasil katalog</h2>
        <div className="catalog-toolbar">
          <PhoneSearch key={filters.q ?? ""} initial={filters.q} onQuery={(q) => replace({ q })} />
          <label className="field">Urutkan
            <select value={filters.sort} onChange={(event) => replace({ sort: parseFilters({ get: () => event.target.value }).sort })}>
              <option value="name">Nama A–Z</option><option value="price-asc">Harga terendah</option>
              <option value="price-desc">Harga tertinggi</option><option value="newest">Rilis terbaru</option>
            </select>
          </label>
          <div className="mobile-filter">
            <Dialog open={dialog} onOpenChange={setDialog}>
              <DialogTrigger asChild><Button><SlidersHorizontal size={17} /> Filter</Button></DialogTrigger>
              <DialogContent title="Filter smartphone" description="Saring katalog berdasarkan budget, kebutuhan, dan spesifikasi." sheet>
                <FilterForm key={paramsKey} filters={filters} onApply={apply} onReset={reset} />
                <DialogClose asChild><Button variant="ghost">Kembali ke katalog</Button></DialogClose>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        {chips.length > 0 && <div className="active-chips" aria-label="Filter aktif">
          <AnimatePresence initial={false} mode="popLayout">
            {chips.map(({ key, label }) => <motion.span key={key} className="chip-motion" layout={reduced ? false : "position"}
              initial={reduced ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.92 }} transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}>
              <Button onClick={() => replace({ [key]: undefined })} aria-label={"Hapus filter " + label}>{label}<X size={13} /></Button>
            </motion.span>)}
          </AnimatePresence>
          <Button variant="ghost" onClick={reset}>Reset semua</Button>
        </div>}
        <p className="results-count" role="status">{result.length} smartphone <span>· {result.length ? priceNote : "Ubah filter untuk mencari lagi"}</span></p>
        {result.length ? <>
          <div className="product-grid" key={paramsKey}>{result.slice(0, visible).map((phone, index) => (
            <motion.div className="grid-cell" key={phone.slug} animate={{ opacity: 1, y: 0 }}
              initial={!reduced && (changed || index >= 9) ? { opacity: 0, y: 10 } : false}
              transition={{ duration: 0.24, delay: (index % 9) * 0.035, ease: [0.23, 1, 0.32, 1] }}>
              <PhoneCard phone={phone} />
            </motion.div>))}
          </div>
          {visible < result.length && <div className="center mt-7"><Button onClick={() => setVisible((count) => count + 9)}>Muat lebih banyak</Button></div>}
        </> : <Empty title="Belum ada smartphone yang cocok" icon={SearchX} action={<Button onClick={reset}>Reset filter</Button>}>
          Kurangi jumlah filter atau gunakan kata kunci yang lebih pendek.
        </Empty>}
        <ComparisonTray />
      </div>
    </div>
  );
}
