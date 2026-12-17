"use client";

import { useCopy, useLocale } from "@/components/layout/locale";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { PhoneCard, PriceNote } from "@/components/phone/card";
import { getPhone, recommendations } from "@/lib/data/catalog";
import { formatDate } from "@/lib/data/labels";

const roleLabels = { utama: ["Pilihan utama", "Top pick"], alternatif: ["Alternatif", "Alternative"], disinggung: ["Disinggung", "Mentioned"] } as const;

export function RecommendationShelf() {
  const t = useCopy();
  const locale = useLocale();
  const { source, categories, defaultCategory } = recommendations;
  const [active, setActive] = useState(defaultCategory);
  const [changed, setChanged] = useState(false);
  const reduced = useReducedMotion();
  const category = categories.find((item) => item.id === active) ?? categories[0];
  const picks = category.picks.flatMap((pick) => {
    const phone = getPhone(pick.slug);
    return phone ? [{ ...pick, phone }] : [];
  });
  const main = picks.filter((pick) => pick.role === "utama");
  const others = picks.filter((pick) => pick.role !== "utama");

  return (
    <section className="section recommendation-section" aria-labelledby="rekomendasi-title">
      <div className="section-header">
        <div>
          <h2 id="rekomendasi-title">{t("Rekomendasi", "Recommendations")}</h2>
          <p className="recommendation-source">{t("Rekomendasi", "Recommendations from")} {source.creator} · {t("Oktober", "October")} 2026</p>
          <p className="muted">
            {t("Dirangkum tim pada", "Summarized by our team on")} {formatDate(source.summarizedAt, locale)} {t("dari video", "from the video")}{" "}
            <a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">
              &ldquo;{source.title}&rdquo; <ArrowUpRight size={13} aria-hidden="true" />
            </a>. {t("Kategori harga mengikuti video. Harga di kartu adalah harga resmi dari katalog.", "Price categories follow the video. Cards show official prices from the catalog.")}
          </p>
        </div>
        <Link className="button button-ghost" href="/explore">{t("Jelajahi katalog", "Browse the catalog")} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="recommendation-tabs" role="group" aria-label={t("Kategori harga rekomendasi", "Recommendation price categories")}>
        {categories.map((item) => (
          <button key={item.id} type="button" className="button button-secondary" aria-pressed={item.id === category.id}
            onClick={() => { setActive(item.id); setChanged(true); }}>
            {t(item.label, item.labelEn)}
          </button>
        ))}
      </div>
      <motion.div key={category.id} className="recommendation-body" role="region" aria-label={t("Rekomendasi " + category.label, "Recommendations " + category.labelEn)}
        initial={changed && !reduced ? { opacity: 0, y: 8 } : false} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}>
        {category.note && <p className="recommendation-note">{t(category.note, category.noteEn ?? category.note)}</p>}
        {main.length > 0 && <>
          <PriceNote className="grid-note" />
          <div className="product-grid">
            {main.map((pick) => <PhoneCard key={pick.slug} phone={pick.phone} reason={t(pick.note, pick.noteEn)} meta={t("Catatan ", "Notes from ") + source.creator} />)}
          </div>
        </>}
        {others.length > 0 && <div className="recommendation-others">
          <h3>{t("Juga disebut di kategori ini", "Also mentioned in this category")}</h3>
          <ul>
            {others.map((pick) => (
              <li key={pick.slug + pick.role}>
                <div><Link className="text-link" href={"/phones/" + pick.slug}>{pick.phone.name}</Link>
                  <span className="recommendation-role" data-role={pick.role}>{t(roleLabels[pick.role][0], roleLabels[pick.role][1])}</span></div>
                <p className="muted">{t(pick.note, pick.noteEn)}</p>
              </li>
            ))}
          </ul>
        </div>}
      </motion.div>
    </section>
  );
}
