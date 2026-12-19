"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { needIcons } from "@/components/home/need-icons";
import { ComparisonTray } from "@/components/phone/actions";
import { PhoneCard, priceNote } from "@/components/phone/card";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { phones } from "@/lib/data/catalog";
import { formatPrice, needLabels } from "@/lib/data/labels";
import { brands, needKeys } from "@/lib/data/schema";
import { cheapestFirst, recommend, type Preferences } from "@/lib/finder/recommend";

const initial: Preferences = { budget: 3_000_000, need: "daily-driver", brand: "", priorities: [], storage: 0 };
const priorities = [["gaming", "Gaming"], ["camera", "Kamera"], ["battery", "Baterai"], ["display", "Layar"]] as const;
const limits = [2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000, 25_000_000];
const storages = [0, 64, 128, 256, 512];
// Jumlah hasil yang tampil sebelum tombol Tampilkan semua.
const firstResults = 5;
const steps = [
  { title: "Budget maksimal", hint: "Batas harga, atau ketik angkamu sendiri.", question: "Berapa budget maksimalmu?" },
  { title: "Kebutuhan utama", hint: "Gaming, kamera, baterai, atau buat sehari-hari.", question: "Apa kebutuhan utamamu?" },
  { title: "Preferensi tambahan", hint: "Merek, penyimpanan minimal, dan prioritas. Boleh dilewati.", question: "Ada preferensi tambahan?" },
];

const storageText = (value: number) => value ? "Min. " + value + " GB" : "Bebas";
const priorityText = (values: Preferences["priorities"]) =>
  values.length ? priorities.filter(([key]) => values.includes(key)).map(([, label]) => label).join(", ") : "Tidak ada";

export function Finder() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [input, setInput] = useState<Preferences>(initial);
  const [expanded, setExpanded] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = step === steps.length;
  const results = complete ? recommend(phones, input) : [];
  const enter = direction === 0 || reduced ? false : { opacity: 0, y: 8 };
  const settle = { opacity: 1, y: 0, transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] as const } };
  const summaries = [formatPrice(input.budget), needLabels[input.need],
    [input.brand || "Semua merek", storageText(input.storage), priorityText(input.priorities)].join(" · ")];

  function jump(next: number) {
    setExpanded(false);
    setDirection(next > step ? 1 : -1);
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function showAll() {
    setExpanded(true);
    // Fokus pindah ke hasil pertama yang baru muncul, karena tombolnya hilang setelah diklik.
    requestAnimationFrame(() => grid.current?.querySelectorAll(".finder-match")[firstResults]?.querySelector<HTMLElement>("a, button")?.focus());
  }
  function reset() {
    setInput(initial);
    jump(0);
  }

  if (complete) {
    return (
      <motion.section className="finder-result" initial={enter} animate={settle} aria-labelledby="finder-result-title">
        <Button variant="ghost" className="finder-back" onClick={() => jump(0)}><ArrowLeft size={17} aria-hidden="true" /> Ubah pilihan</Button>
        <h2 id="finder-result-title" tabIndex={-1} ref={heading}>Rekomendasi untukmu</h2>
        <div className="finder-chips">
          <span>Budget maks. {formatPrice(input.budget)}</span><span>{needLabels[input.need]}</span>
          <span>{input.brand || "Semua merek"}</span><span>{input.storage ? "Penyimpanan min. " + input.storage + " GB" : "Penyimpanan bebas"}</span>
          {input.priorities.length > 0 && <span>Prioritas: {priorityText(input.priorities)}</span>}
          <Button variant="ghost" size="small" onClick={reset}><RotateCcw size={15} aria-hidden="true" /> Reset</Button>
        </div>
        <p className="finder-count"><strong>{results.length} HP cocok</strong>, diurutkan dari skor kecocokan tertinggi, lalu {cheapestFirst(input) ? "harga terendah" : "harga yang paling dekat dengan budget-mu"}. Spesifikasi yang belum tersedia tidak dihitung. {priceNote[0]}</p>
        {results.length ? <>
          <div className="product-grid finder-grid" ref={grid}>
            {(expanded ? results : results.slice(0, firstResults)).map(({ phone, reasons }) => <div className="finder-match" key={phone.slug}><PhoneCard phone={phone} reasons={reasons} /></div>)}
          </div>
          {!expanded && results.length > firstResults && <div className="load-more">
            <Button variant="secondary" onClick={showAll}>Tampilkan semua {results.length} HP</Button>
          </div>}
        </> : <Empty title="Belum ada kandidat di dalam budget" action={<Button onClick={() => jump(0)}>Ubah budget</Button>}>
          Naikkan batas harga untuk melihat lebih banyak pilihan yang memiliki harga referensi.
        </Empty>}
        <ComparisonTray />
      </motion.section>
    );
  }

  return (
    <div className="finder-layout">
      <div className="finder-main">
        <div className="finder-progress-row">
          <p>Langkah {step + 1} dari {steps.length}</p>
          <div className="finder-progress" role="progressbar" aria-label="Progres Smart Finder" aria-valuemin={1} aria-valuemax={steps.length}
            aria-valuenow={step + 1} aria-valuetext={"Langkah " + (step + 1) + " dari " + steps.length}>
            <span style={{ width: ((step + 1) / steps.length) * 100 + "%" }} />
          </div>
        </div>
        <ol className="finder-stepper">
          {steps.map((item, index) => {
            const state = index < step ? "done" : index === step ? "current" : "todo";
            return <li key={item.title} className="step-card" data-state={state} aria-current={state === "current" ? "step" : undefined}>
              <div className="step-card-head">
                <span className="step-number" aria-hidden="true">{state === "done" ? <Check size={16} strokeWidth={2.5} /> : index + 1}</span>
                <div>
                  <p className="step-title">{item.title}</p>
                  <p className="step-hint">{state === "done" ? summaries[index] : item.hint}</p>
                </div>
                {state === "done" && <Button variant="secondary" size="small" onClick={() => jump(index)} aria-label={"Ubah " + item.title.toLowerCase()}>Ubah</Button>}
              </div>
              {state === "current" && <form className="step-body" onSubmit={(event) => { event.preventDefault(); jump(step + 1); }}>
                <motion.h3 key={"judul-" + step} tabIndex={-1} ref={heading} initial={enter} animate={settle}>{item.question}</motion.h3>
                <motion.div key={"isi-" + step} className="finder-step" initial={enter} animate={settle}>
                  {step === 0 && <>
                    <div className="finder-choices" role="group" aria-label="Pilihan budget maksimal">
                      {limits.map((value) => <button key={value} type="button" className="filter-chip finder-chip" aria-pressed={input.budget === value}
                        onClick={() => setInput({ ...input, budget: value })}>{formatPrice(value)}</button>)}
                    </div>
                    <label className="field">Atau ketik budget sendiri (Rp)
                      <input type="number" inputMode="numeric" min={500000} max={100000000} step={1} required
                        value={input.budget || ""} onChange={(event) => setInput({ ...input, budget: Number(event.target.value) })} />
                    </label>
                  </>}
                  {step === 1 && <div className="finder-needs" role="group" aria-label="Kebutuhan utama">
                    {needKeys.map((need) => {
                      const Icon = needIcons[need];
                      return <button key={need} type="button" className="choice-chip need-tile" aria-pressed={input.need === need}
                        onClick={() => setInput({ ...input, need })}><Icon size={22} aria-hidden="true" />{needLabels[need]}</button>;
                    })}
                  </div>}
                  {step === 2 && <>
                    <label className="field">Merek pilihan
                      <select value={input.brand} onChange={(event) => setInput({ ...input, brand: event.target.value })}>
                        <option value="">Semua merek</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}
                      </select>
                    </label>
                    <fieldset className="filter-group">
                      <legend>Penyimpanan yang diinginkan</legend>
                      <div className="finder-row">{storages.map((value) => <button key={value} type="button" className="filter-chip finder-chip"
                        aria-pressed={input.storage === value} onClick={() => setInput({ ...input, storage: value })}>{storageText(value)}</button>)}</div>
                    </fieldset>
                    <fieldset className="filter-group">
                      <legend>Prioritas tambahan (opsional, boleh lebih dari satu)</legend>
                      <div className="finder-row">{priorities.map(([value, label]) => <button key={value} type="button" className="filter-chip finder-chip"
                        aria-pressed={input.priorities.includes(value)} onClick={() => setInput({ ...input, priorities: input.priorities.includes(value)
                          ? input.priorities.filter((item) => item !== value) : [...input.priorities, value] })}>{label}</button>)}</div>
                    </fieldset>
                  </>}
                </motion.div>
                <div className="finder-nav">
                  {step > 0 ? <Button type="button" variant="secondary" onClick={() => jump(step - 1)}><ArrowLeft size={17} aria-hidden="true" /> Kembali</Button>
                    : <Link className="more-link" href="/explore">Lihat katalog dulu</Link>}
                  <span className="spacer" />
                  {step === steps.length - 1 && <Button type="button" variant="ghost" onClick={reset}>Reset</Button>}
                  <Button variant="primary" type="submit">{step === steps.length - 1 ? "Lihat rekomendasi" : "Lanjut"} <ArrowRight size={17} aria-hidden="true" /></Button>
                </div>
              </form>}
            </li>;
          })}
        </ol>
      </div>
      <aside className="finder-aside" aria-label="Ringkasan pilihan">
        <div className="finder-summary">
          <h2>Pilihanmu</h2>
          <dl>
            <div><dt>Budget</dt><dd>{formatPrice(input.budget)}</dd></div>
            <div><dt>Kebutuhan</dt><dd>{needLabels[input.need]}</dd></div>
            <div><dt>Merek</dt><dd>{input.brand || "Semua merek"}</dd></div>
            <div><dt>Penyimpanan</dt><dd>{storageText(input.storage)}</dd></div>
            <div><dt>Prioritas</dt><dd>{priorityText(input.priorities)}</dd></div>
          </dl>
          <p>Kamu bisa balik ke langkah mana pun lewat tombol Ubah.</p>
        </div>
        <div className="finder-method">
          <h3><Info size={16} aria-hidden="true" />Cara kami mencocokkan</h3>
          <p>HP disaring dari budget maksimal dan daftar kurasi per kebutuhan. Spesifikasi yang belum tersedia tidak dihitung.</p>
          <Link className="inline-link" href="/methodology">Tentang Data</Link>
        </div>
      </aside>
    </div>
  );
}
