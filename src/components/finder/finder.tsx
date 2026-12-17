"use client";

import { useCopy, useLocale } from "@/components/layout/locale";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { ComparisonTray } from "@/components/phone/actions";
import { PhoneCard, priceNote } from "@/components/phone/card";
import { phones } from "@/lib/data/catalog";
import { formatPrice, needLabelsFor } from "@/lib/data/labels";
import { brands, needKeys } from "@/lib/data/schema";
import { recommend, type Preferences } from "@/lib/finder/recommend";

const initial: Preferences = { budget: 3_000_000, need: "daily-driver", brand: "", priorities: [], storage: 0 };
const priorities = [["gaming", "Gaming", "Gaming"], ["camera", "Kamera", "Camera"], ["battery", "Baterai", "Battery"], ["display", "Layar", "Display"]] as const;
const limits = [2_000_000, 3_000_000, 5_000_000, 8_000_000, 12_000_000, 25_000_000];

export function Finder() {
  const t = useCopy();
  const locale = useLocale();
  const steps = ["Budget", t("Kebutuhan", "Use case"), t("Preferensi", "Preferences")];
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [input, setInput] = useState<Preferences>(initial);
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const complete = step === steps.length;
  const results = complete ? recommend(phones, input, locale) : [];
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
      <ol className="finder-steps" aria-label={t("Langkah Smart Finder", "Smart Finder steps")}>
        {steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined}
          className={index <= step ? "step-active" : undefined}><span>{index + 1}</span>{label}</li>)}
      </ol>
      {complete ? <motion.section key="result" className="finder-result" initial={enter} animate={settle}>
        <div className="section-header">
          <div><h2 tabIndex={-1} ref={heading}>{t("Rekomendasi untukmu", "Recommendations for you")}</h2><p className="muted">
            {formatPrice(input.budget, locale)} · {needLabelsFor(locale)[input.need]}. {t("Spesifikasi yang belum tersedia tidak dihitung.", "Recommendations use the specs we have on record.")} {t(...priceNote)}
          </p></div>
          <div className="actions"><Button onClick={() => jump(0)}>{t("Ubah pilihan", "Change preferences")}</Button><Button variant="ghost" onClick={reset}><RotateCcw size={16} /> Reset</Button></div>
        </div>
        {results.length ? <div className="product-grid finder-grid">
          {results.map(({ phone, reasons }) => <div className="finder-match" key={phone.slug}>
            <PhoneCard phone={phone} />
            <ul className="finder-reasons" aria-label={t("Alasan merekomendasikan ", "Reasons for recommending ") + phone.name}>
              {reasons.map((reason) => <li key={reason}><Sparkles size={14} aria-hidden="true" />{reason}</li>)}
            </ul>
          </div>)}
        </div> : <Empty title={t("Belum ada kandidat di dalam budget", "No matches within your budget")} action={<Button onClick={() => jump(0)}>{t("Ubah budget", "Change budget")}</Button>}>
          {t("Naikkan batas harga untuk melihat lebih banyak pilihan yang memiliki harga referensi.", "Raise the budget to see more phones with reference prices.")}
        </Empty>}
        <ComparisonTray />
      </motion.section> : <form className="finder-panel" onSubmit={(event) => { event.preventDefault(); jump(step + 1); }}>
        <p className="eyebrow">{t("Langkah", "Step")} {step + 1} {t("dari", "of")} {steps.length}</p>
        <motion.h2 key={"judul-" + step} tabIndex={-1} ref={heading} initial={enter} animate={settle}>
          {[t("Berapa budget maksimalmu?", "What’s your maximum budget?"), t("Apa kebutuhan utamamu?", "How will you use your phone?"), t("Ada preferensi tambahan?", "Any other preferences?")][step]}
        </motion.h2>
        <div className="finder-progress" role="progressbar" aria-label={t("Progres Smart Finder", "Smart Finder progress")} aria-valuemin={1} aria-valuemax={steps.length}
          aria-valuenow={step + 1} aria-valuetext={t("Langkah ", "Step ") + (step + 1) + t(" dari ", " of ") + steps.length}>
          <span style={{ width: ((step + 1) / steps.length) * 100 + "%" }} />
        </div>
        <motion.div key={"isi-" + step} className="finder-step" initial={enter} animate={settle}>
        {step === 0 && <>
          <div className="choice-grid" role="group" aria-label={t("Pilihan budget maksimal", "Maximum budget options")}>
            {limits.map((value) => <Button key={value} type="button" aria-pressed={input.budget === value}
              onClick={() => setInput({ ...input, budget: value })}>{formatPrice(value, locale)}</Button>)}
          </div>
          <label className="field">{t("Masukkan budget maksimal (Rp)", "Enter your maximum budget (Rp)")}
            <input type="number" inputMode="numeric" min={500000} max={100000000} step={1} required
              value={input.budget || ""} onChange={(event) => setInput({ ...input, budget: Number(event.target.value) })} />
          </label>
        </>}
        {step === 1 && <div className="choice-grid" role="group" aria-label={t("Kebutuhan utama", "Primary use")}>
          {needKeys.map((need) => <Button key={need} type="button" aria-pressed={input.need === need}
            onClick={() => setInput({ ...input, need })}>{needLabelsFor(locale)[need]}</Button>)}
        </div>}
        {step === 2 && <>
          <div className="finder-fields">
            <label className="field">{t("Merek pilihan", "Preferred brand")}
              <select value={input.brand} onChange={(event) => setInput({ ...input, brand: event.target.value })}>
                <option value="">{t("Semua merek", "Any brand")}</option>{brands.map((brand) => <option key={brand}>{brand}</option>)}
              </select>
            </label>
            <label className="field">{t("Penyimpanan yang diinginkan", "Preferred storage")}
              <select value={input.storage} onChange={(event) => setInput({ ...input, storage: Number(event.target.value) })}>
                <option value={0}>{t("Bebas", "Any")}</option>{[64, 128, 256, 512].map((value) => <option key={value} value={value}>{t("Minimal", "At least")} {value} GB</option>)}
              </select>
            </label>
          </div>
          <fieldset className="finder-priorities">
            <legend>{t("Prioritas tambahan (opsional)", "Additional priorities (optional)")}</legend>
            <div className="choice-grid">
              {priorities.map(([value, id, en]) => <Button key={value} type="button" aria-pressed={input.priorities.includes(value)}
                onClick={() => setInput({ ...input, priorities: input.priorities.includes(value)
                  ? input.priorities.filter((item) => item !== value) : [...input.priorities, value] })}>{t(id, en)}</Button>)}
            </div>
          </fieldset>
        </>}
        </motion.div>
        <div className="finder-nav">
          {step > 0 ? <Button type="button" onClick={() => jump(step - 1)}><ArrowLeft size={17} /> {t("Kembali", "Back")}</Button> :
            <Button asChild variant="ghost"><Link href="/explore">{t("Lihat katalog", "See all phones")}</Link></Button>}
          {step > 0 && <Button type="button" variant="ghost" onClick={reset}>Reset</Button>}
          <Button variant="primary" type="submit">{step === steps.length - 1 ? t("Lihat rekomendasi", "See recommendations") : t("Lanjut", "Next")} <ArrowRight size={17} /></Button>
        </div>
      </form>}
    </div>
  );
}
