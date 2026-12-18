"use client";

import Link from "next/link";
import { ArrowRight, Target, WalletCards } from "lucide-react";
import { useState } from "react";
import { phones } from "@/lib/data/catalog";
import { filterPhones, parseFilters } from "@/lib/data/filters";
import { budgets, needLabels, type Budget } from "@/lib/data/labels";
import { needKeys, type Need } from "@/lib/data/schema";
import { needIcons } from "./need-icons";

const budgetKeys = Object.keys(budgets) as Budget[];

export function StartPicker() {
  const [budget, setBudget] = useState<Budget | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const params = new URLSearchParams();
  if (budget) params.set("budget", budget);
  if (need) params.set("need", need);
  const chosen = Boolean(budget || need);
  const count = filterPhones(phones, parseFilters(params)).length;
  const summary = [budget && budgets[budget].label, need && needLabels[need]].filter(Boolean).join(" · ");

  return (
    <>
      <div className="start-grid">
        <section className="start-card" aria-labelledby="start-budget">
          <div className="start-card-head">
            <span className="start-icon"><WalletCards size={21} aria-hidden="true" /></span>
            <div><h3 id="start-budget">Cari sesuai budget</h3><p>Rentang harga di katalog</p></div>
          </div>
          <div className="budget-grid" role="group" aria-labelledby="start-budget">
            {budgetKeys.map((key) => (
              <button key={key} type="button" className="choice-chip" aria-pressed={budget === key}
                onClick={() => setBudget(budget === key ? null : key)}>{budgets[key].label}</button>
            ))}
          </div>
        </section>
        <section className="start-card" aria-labelledby="start-need">
          <div className="start-card-head">
            <span className="start-icon"><Target size={21} aria-hidden="true" /></span>
            <div><h3 id="start-need">Cari sesuai kebutuhan</h3><p>Mulai dari cara kamu pakai HP</p></div>
          </div>
          <div className="need-grid" role="group" aria-labelledby="start-need">
            {needKeys.map((key) => {
              const Icon = needIcons[key];
              return (
                <button key={key} type="button" className="choice-chip need-tile" aria-pressed={need === key}
                  onClick={() => setNeed(need === key ? null : key)}>
                  <Icon size={22} aria-hidden="true" />{needLabels[key]}
                </button>
              );
            })}
          </div>
        </section>
      </div>
      <div className="start-summary">
        <span className="summary-label">Pilihanmu</span>
        <span className="summary-text" aria-live="polite">
          {!chosen ? "Belum ada. Pilih budget, kebutuhan, atau keduanya."
            : count ? summary + " · " + count + " HP"
              : summary + " · belum ada HP yang cocok, coba ganti salah satu pilihan."}
        </span>
        <Link className="pill-cta" href={chosen && count ? "/explore?" + params : "/explore"}>
          {chosen && count ? "Lihat HP yang cocok" : "Lihat semua HP"}
          <span className="pill-cta-icon"><ArrowRight size={17} aria-hidden="true" /></span>
        </Link>
      </div>
    </>
  );
}
