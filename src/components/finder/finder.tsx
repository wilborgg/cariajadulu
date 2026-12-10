"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { ComparisonTray } from "@/components/phone/actions";
import { PhoneCard, priceNote } from "@/components/phone/card";
import { phones } from "@/lib/data/catalog";
import { formatPrice, needLabels } from "@/lib/data/labels";
import { brands, needKeys } from "@/lib/data/schema";
import { recommend, type Preferences } from "@/lib/finder/recommend";

const steps = ["Budget", "Kebutuhan", "Preferensi"];
const initial: Preferences = { budget: 3_000_000, need: "daily-driver", brand: "", priorities: [], storage: 0 };
const priorities = [["gaming", "Gaming"], ["camera", "Kamera"], ["battery", "Baterai"], ["display", "Layar"]] as const;
const limits = [2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000, 25_000_000];

export function Finder() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [input, setInput] = useState<Preferences>(initial);
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const complete = step === steps.length;
  const results = complete ? recommend(phones, input) : [];
  const enter = direction === 0 || reduced ? false : { opacity: 0, x: direction * 18 };
  const settle = { opacity: 1, x: 0, transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] as const } };
  function jump(next: number) {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function reset() {
    setInput(initial);
    jump(0);
  }
  return (
    <div className="finder-workspace">
      <ol className="finder-steps" aria-label="Langkah Smart Finder">
        {steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined}
          className={index <= step ? "step-active" : undefined}><span>{index + 1}</span>{label}</li>)}
      </ol>
      {complete ? <motion.section key="result" className="finder-result" initial={enter} animate={settle}>
        <div className="section-header">
          <div><h2 tabIndex={-1} ref={heading}>Rekomendasi untukmu</h2><p className="muted">
            {formatPrice(input.budget)} · {needLabels[input.need]}. Spesifikasi yang belum tersedia tidak dihitung. {priceNote}
          </p></div>
          <div className="actions"><Button onClick={() => jump(0)}>Ubah pilihan</Button><Button variant="ghost" onClick={reset}><RotateCcw size={16} /> Reset</Button></div>
        </div>
        {results.length ? <div className="product-grid finder-grid">
          {results.map(({ phone, reasons }) => <div className="finder-match" key={phone.slug}>
            <PhoneCard phone={phone} />
            <ul className="finder-reasons" aria-label={"Alasan merekomendasikan " + phone.name}>
              {reasons.map((reason) => <li key={reason}><Sparkles size={14} aria-hidden="true" />{reason}</li>)}
            </ul>
          </div>)}
        </div> : <Empty title="Belum ada kandidat di dalam budget" action={<Button onClick={() => jump(0)}>Ubah budget</Button>}>
          Naikkan batas harga untuk melihat lebih banyak pilihan yang memiliki harga referensi.
        </Empty>}
        <ComparisonTray />
      </motion.section> : <form className="finder-panel" onSubmit={(event) => { event.preventDefault(); jump(step + 1); }}>
        <p className="eyebrow">Langkah {step + 1} dari {steps.length}</p>
        <motion.h2 key={"judul-" + step} tabIndex={-1} ref={heading} initial={enter} animate={settle}>
          {["Berapa budget maksimalmu?", "Apa kebutuhan utamamu?", "Ada preferensi tambahan?"][step]}
        </motion.h2>
        <div className="finder-progress" role="progressbar" aria-label="Progres Smart Finder" aria-valuemin={1} aria-valuemax={steps.length}
          aria-valuenow={step + 1} aria-valuetext={"Langkah " + (step + 1) + " dari " + steps.length}>
          <span style={{ width: ((step + 1) / steps.length) * 100 + "%" }} />
        </div>
        <motion.div key={"isi-" + step} className="finder-step" initial={enter} animate={settle}>
        {step === 0 && <>
          <div className="choice-grid" role="group" aria-label="Pilihan budget maksimal">
            {limits.map((value) => <Button key={value} type="button" aria-pressed={input.budget === value}
              onClick={() => setInput({ ...input, budget: value })}>{formatPrice(value)}</Button>)}
          </div>
          <label className="field">Masukkan budget maksimal (Rp)
            <input type="number" inputMode="numeric" min={500000} max={100000000} step={1} required
              value={input.budget || ""} onChange={(event) => setInput({ ...input, budget: Number(event.target.value) })} />
          </label>
        </>}
        {step === 1 && <div className="choice-grid" role="group" aria-label="Kebutuhan utama">
          {needKeys.map((need) => <Button key={need} type="button" aria-pressed={input.need === need}
            onClick={() => setInput({ ...input, need })}>{needLabels[need]}</Button>)}
        </div>}
        {step === 2 && <>
          <div className="finder-fields">
            <label className="field">Merek pilihan
              <select value={input.brand} onChange={(event) => setInput({ ...input, brand: event.target.value })}>
                <option value="">Semua merek</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}
              </select>
            </label>
            <label className="field">Penyimpanan yang diinginkan
              <select value={input.storage} onChange={(event) => setInput({ ...input, storage: Number(event.target.value) })}>
                <option value={0}>Bebas</option>{[64, 128, 256, 512].map((value) => <option key={value} value={value}>Minimal {value} GB</option>)}
              </select>
            </label>
          </div>
          <fieldset className="finder-priorities">
            <legend>Prioritas tambahan (opsional)</legend>
            <div className="choice-grid">
              {priorities.map(([value, label]) => <Button key={value} type="button" aria-pressed={input.priorities.includes(value)}
                onClick={() => setInput({ ...input, priorities: input.priorities.includes(value)
                  ? input.priorities.filter((item) => item !== value) : [...input.priorities, value] })}>{label}</Button>)}
            </div>
          </fieldset>
        </>}
        </motion.div>
        <div className="finder-nav">
          {step > 0 ? <Button type="button" onClick={() => jump(step - 1)}><ArrowLeft size={17} /> Kembali</Button> :
            <Button asChild variant="ghost"><Link href="/explore">Lihat katalog</Link></Button>}
          {step > 0 && <Button type="button" variant="ghost" onClick={reset}>Reset</Button>}
          <Button variant="primary" type="submit">{step === steps.length - 1 ? "Lihat rekomendasi" : "Lanjut"} <ArrowRight size={17} /></Button>
        </div>
      </form>}
    </div>
  );
}
