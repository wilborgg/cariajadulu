"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { needIcons } from "@/components/home/need-icons";
import { Button } from "@/components/ui/button";
import { phones } from "@/lib/data/catalog";
import { formatPrice, needLabels } from "@/lib/data/labels";
import { brands, needKeys } from "@/lib/data/schema";
import { cheapestFirst, type Answers, type Preferences, type Priority } from "@/lib/finder/recommend";

// Smart Finder kini menjadi panel di atas Katalog. Jawabannya diterapkan sebagai filter Katalog biasa, jadi
// hasilnya tampil di daftar katalog yang sama dan bisa diubah lewat sidebar filter.

const initial: Preferences = { budget: 3_000_000, need: "daily-driver", brand: "", priorities: [], storage: 0 };
export const priorityLabels: Record<Priority, string> = { gaming: "Gaming", camera: "Kamera", battery: "Baterai", display: "Layar" };
const priorities = Object.entries(priorityLabels) as [Priority, string][];
const limits = [2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000, 25_000_000];
const storages = [0, 64, 128, 256, 512];
const steps = [
  { title: "Budget maksimal", hint: "Batas harga, atau ketik angkamu sendiri.", question: "Berapa budget maksimalmu?" },
  { title: "Kebutuhan utama", hint: "Gaming, kamera, baterai, atau buat sehari-hari.", question: "Apa kebutuhan utamamu?" },
  { title: "Preferensi tambahan", hint: "Merek, penyimpanan minimal, dan prioritas. Boleh dilewati.", question: "Ada preferensi tambahan?" },
];

const storageText = (value: number) => value ? "Min. " + value + " GB" : "Bebas";
export const priorityText = (values: readonly Priority[]) =>
  values.length ? priorities.filter(([key]) => values.includes(key)).map(([, label]) => label).join(", ") : "Tidak ada";

export type FinderView = "wizard" | "summary" | "closed";

type FinderProps = {
  view: FinderView;
  answers: Answers;
  // Benar jika jawaban sebelumnya masih terpasang sebagai filter, sehingga tombol di kepala panel menjadi "Batal".
  hasAnswers: boolean;
  // Kalimat urutan hanya tampil saat daftar memakai urutan Paling relevan.
  ordered: boolean;
  onOpen: () => void;
  onApply: (answers: Preferences) => void;
  onSkip: () => void;
  onCancel: () => void;
  onEdit: () => void;
  onClose: () => void;
};

export function CatalogFinder({ view, answers, hasAnswers, ordered, onOpen, onApply, onSkip, onCancel, onEdit, onClose }: FinderProps) {
  if (view === "closed") {
    return <section className="catalog-finder catalog-finder-bar" aria-labelledby="smart-finder-title">
      <div>
        <h2 id="smart-finder-title"><Sparkles size={20} aria-hidden="true" />Smart Finder</h2>
        <p>Smart Finder menyaring katalog sesuai jawabanmu dan menjelaskan kenapa tiap HP cocok.</p>
      </div>
      <Button id="smart-finder-open" variant="secondary" onClick={onOpen}>Coba Smart Finder</Button>
    </section>;
  }
  if (view === "summary") {
    const order = !ordered ? "" : (answers.priorities.length ? "Hasil diurutkan dari prioritasmu, lalu " : "Hasil diurutkan dari ") +
      (cheapestFirst(answers.need) ? "harga terendah. " : "harga yang paling dekat dengan budget. ");
    return <section className="catalog-finder catalog-finder-bar" aria-labelledby="smart-finder-title">
      <div>
        <h2 id="smart-finder-title" tabIndex={-1}><Sparkles size={20} aria-hidden="true" />Smart Finder</h2>
        <p>{order}Jawabanmu tampil sebagai filter aktif di bawah.</p>
      </div>
      <div className="catalog-finder-actions">
        <Button variant="secondary" onClick={onEdit}>Ubah jawaban</Button>
        <Button variant="ghost" onClick={onClose}>Tutup</Button>
      </div>
    </section>;
  }
  return <section className="catalog-finder" aria-labelledby="smart-finder-title">
    <div className="catalog-finder-head">
      <div>
        <h2 id="smart-finder-title" tabIndex={-1}><Sparkles size={20} aria-hidden="true" />Smart Finder</h2>
        <p>Jawab tiga langkah singkat. Kami saring dari {phones.length} HP di katalog sesuai budget dan prioritasmu.</p>
      </div>
      <Button variant="ghost" onClick={hasAnswers ? onCancel : onSkip}>{hasAnswers ? "Batal" : "Lewati, lihat semua HP"}</Button>
    </div>
    <Wizard answers={answers} onApply={onApply} />
  </section>;
}

function Wizard({ answers, onApply }: { answers: Answers; onApply: (answers: Preferences) => void }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
  // Jawaban sebelumnya diambil dari filter yang sedang aktif.
  const [input, setInput] = useState<Preferences>(() => ({
    budget: answers.budget ?? initial.budget, need: answers.need ?? initial.need, brand: answers.brand ?? initial.brand,
    priorities: [...answers.priorities], storage: answers.storage ?? initial.storage,
  }));
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const enter = direction === 0 || reduced ? false : { opacity: 0, y: 8 };
  const settle = { opacity: 1, y: 0, transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] as const } };
  const summaries = [formatPrice(input.budget), needLabels[input.need],
    [input.brand || "Semua merek", storageText(input.storage), priorityText(input.priorities)].join(" · ")];

  function jump(next: number) {
    if (next === steps.length) {
      onApply(input);
      return;
    }
    setDirection(next > step ? 1 : -1);
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function reset() {
    setInput(initial);
    jump(0);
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
                  {step > 0 && <Button type="button" variant="secondary" onClick={() => jump(step - 1)}><ArrowLeft size={17} aria-hidden="true" /> Kembali</Button>}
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
          <h3>Pilihanmu</h3>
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
