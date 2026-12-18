"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Battery, Cpu, HardDrive } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { ComparisonTray, PhoneActions } from "@/components/phone/actions";
import { PhoneImage, PhonePrice } from "@/components/phone/card";
import { Button } from "@/components/ui/button";
import { recommendations } from "@/lib/data/catalog";
import { formatDate, formatNumber } from "@/lib/data/labels";
import { categoryPicks, featuredPicks, picksWithPhone, priceFit, sourcePeriod } from "@/lib/data/recommendation-range";
import type { Phone, Recommendations } from "@/lib/data/schema";

type Category = Recommendations["categories"][number];
type Pick = Category["picks"][number];

const { source, categories, defaultCategory } = recommendations;
const period = sourcePeriod(source);
const initials = (name: string) => (name.match(/[A-Z]/g)?.slice(0, 2).join("") || name.slice(0, 2)).toUpperCase();
const roleLabels = { utama: "Pilihan utama", alternatif: "Alternatif", disinggung: "Disinggung" } as const;
const fitLabels = { above: "Di atas kategori kreator", below: "Di bawah kategori kreator" } as const;
const priceNote = "*Harga dari katalog dan bisa berubah sewaktu-waktu. Kategori harga mengikuti video kreator, jadi bisa beda dengan harga katalog sekarang.";
const rangeHash = (id: string) => "rentang-" + id;

function SourceAvatar({ large = false }: { large?: boolean }) {
  return <span className={"creator-avatar" + (large ? " creator-avatar-large" : "")} aria-hidden="true">{initials(source.creator)}</span>;
}

export function PickCard({ pick, phone, category, layout = "vertical", level = 3 }:
  { pick: Pick; phone: Phone; category: Category; layout?: "vertical" | "horizontal"; level?: 3 | 4 }) {
  const fit = priceFit(phone.priceIdr, category.label);
  const Heading = level === 3 ? "h3" : "h4";
  const { specs } = phone;
  return (
    <article className={"pick-card" + (layout === "horizontal" ? " pick-card-h" : "")}>
      <div className="pick-art"><PhoneImage phone={phone} /></div>
      <div className="pick-body">
        <p className="pick-source"><SourceAvatar />
          <span>{roleLabels[pick.role]} {source.creator}{layout === "vertical" && <> di{" "}
            <Link className="inline-link" href={"/trending/rekomendasi#" + rangeHash(category.id)}>{category.label}</Link></>}</span>
        </p>
        <div>
          {layout === "horizontal" && <p className="pick-brand">{phone.brand}</p>}
          <Heading className="pick-name">{phone.name}</Heading>
        </div>
        <PhonePrice phone={phone} />
        {fit && fit !== "within" && <p className="fit-badge" data-fit={fit}>{fitLabels[fit]}</p>}
        {layout === "horizontal" && <p className="pick-specs">
          {specs.chipset && <span><Cpu size={15} aria-hidden="true" />{specs.chipset}</span>}
          {specs.batteryMah !== null && <span><Battery size={15} aria-hidden="true" />{formatNumber(specs.batteryMah)} mAh</span>}
          {specs.storageGb !== null && <span><HardDrive size={15} aria-hidden="true" />{specs.storageGb} GB</span>}
        </p>}
        <p className="pick-note"><strong>Catatan {source.creator}:</strong> {pick.note}</p>
        <div className="pick-actions">
          <Button asChild variant="secondary"><Link href={"/phones/" + phone.slug} aria-label={"Detail " + phone.name}>Detail</Link></Button>
          <PhoneActions phone={phone} labeled />
        </div>
      </div>
    </article>
  );
}

const featured = featuredPicks();

export function CreatorPicks() {
  return (
    <section className="wrap home-section" aria-labelledby="picks-title">
      <div className="block-head">
        <div>
          <h2 id="picks-title">Rekomendasi kreator</h2>
          <p>Dari video rekomendasi {source.creator}, {period}.{" "}
            <a className="inline-link" href={source.url} target="_blank" rel="noopener noreferrer">
              Tonton videonya<span className="sr-only"> di YouTube</span><ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </p>
        </div>
        <Link className="more-link" href="/trending/rekomendasi">Lihat semua {categories.length} kategori <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="pick-grid">
        {featured.map(({ category, pick, phone }) => <PickCard key={category.id + pick.slug} category={category} pick={pick} phone={phone} />)}
      </div>
      <p className="footnote">{priceNote}</p>
    </section>
  );
}

// Rentang yang dipilih disimpan di hash URL supaya halaman tetap statis dan tautannya bisa dibagikan.
const hashListeners = new Set<() => void>();
function subscribeHash(listener: () => void) {
  hashListeners.add(listener);
  window.addEventListener("hashchange", listener);
  return () => {
    hashListeners.delete(listener);
    window.removeEventListener("hashchange", listener);
  };
}
const readHash = () => window.location.hash;
const readServerHash = () => "";
function writeHash(id: string) {
  const url = new URL(window.location.href);
  url.hash = id === defaultCategory ? "" : rangeHash(id);
  window.history.replaceState(window.history.state, "", url);
  hashListeners.forEach((listener) => listener());
}

function rangeSummary(main: number, others: number) {
  if (!main && !others) return "Tidak ada HP yang direkomendasikan di rentang ini.";
  if (!others) return main + " pilihan utama dari " + source.creator + ".";
  if (!main) return others + " HP yang ikut disebut " + source.creator + ".";
  return main + " pilihan utama dan " + others + " HP lain yang ikut disebut " + source.creator + ".";
}

export function RecommendationBrowser() {
  const hash = useSyncExternalStore(subscribeHash, readHash, readServerHash);
  const [changed, setChanged] = useState(false);
  const reduced = useReducedMotion();
  const requested = hash.startsWith("#" + rangeHash("")) ? hash.slice(rangeHash("").length + 1) : "";
  const category = categories.find((item) => item.id === requested)
    ?? categories.find((item) => item.id === defaultCategory) ?? categories[0];
  const next = categories[categories.indexOf(category) + 1];
  const { main, others } = categoryPicks(category);
  const mainPhones = picksWithPhone(main);
  const otherPhones = picksWithPhone(others);
  const choose = (id: string) => { setChanged(true); writeHash(id); };

  return (
    <>
      <section className="source-card" aria-labelledby="source-title">
        <SourceAvatar large />
        <div className="source-copy">
          <h2 id="source-title">Rekomendasi {source.creator} · {period}</h2>
          <p>Dirangkum tim Cari Aja Dulu pada {formatDate(source.summarizedAt)} dari video{" "}
            <a className="inline-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<ArrowUpRight size={14} aria-hidden="true" /></a>.
            {" "}Rentang harga mengikuti video, sedangkan harga di kartu diambil dari katalog.</p>
        </div>
        <div className="actions">
          <Button asChild variant="secondary">
            <a href={source.url} target="_blank" rel="noopener noreferrer">Tonton videonya<span className="sr-only"> di YouTube</span><ArrowUpRight size={16} aria-hidden="true" /></a>
          </Button>
          <Button asChild variant="primary"><Link href="/explore">Jelajahi katalog</Link></Button>
        </div>
      </section>
      <h2 className="range-title" id="range-title">Rentang harga dari kreator</h2>
      <div className="range-nav" role="group" aria-labelledby="range-title">
        {categories.map((item) => (
          <button key={item.id} type="button" className="range-chip" aria-pressed={item.id === category.id} onClick={() => choose(item.id)}>{item.label}</button>
        ))}
      </div>
      <motion.section key={category.id} aria-labelledby="range-heading" initial={changed && !reduced ? { opacity: 0, y: 8 } : false}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}>
        <div className="range-head">
          <div>
            <h2 id="range-heading">{category.label}</h2>
            <p>{rangeSummary(mainPhones.length, otherPhones.length)}</p>
          </div>
          {next && <button type="button" className="range-next" onClick={() => choose(next.id)}>
            Rentang berikutnya: {next.label}<ArrowRight size={16} aria-hidden="true" />
          </button>}
        </div>
        {mainPhones.length > 0 && <>
          <h3 className="range-subtitle">Pilihan utama</h3>
          <div className="pick-list">
            {mainPhones.map(({ pick, phone }) => <PickCard key={pick.slug} pick={pick} phone={phone} category={category} layout="horizontal" level={4} />)}
          </div>
        </>}
        {otherPhones.length > 0 && <>
          <h3 className="range-subtitle">Juga disebut di rentang ini</h3>
          <ul className="also-list">
            {otherPhones.map(({ pick, phone }) => (
              <li key={pick.slug + pick.role}>
                <div>
                  <p className="also-name">{phone.name}<span className="role-badge" data-role={pick.role}>{roleLabels[pick.role]}</span></p>
                  <p>{pick.note}</p>
                </div>
                <Link className="inline-link" href={"/phones/" + phone.slug} aria-label={"Detail " + phone.name}>Detail<ArrowRight size={15} aria-hidden="true" /></Link>
              </li>
            ))}
          </ul>
        </>}
        {category.note && (mainPhones.length + otherPhones.length > 0
          ? <p className="range-note"><strong>Catatan:</strong> {category.note}</p>
          : <p className="range-empty">{category.note}</p>)}
        {mainPhones.length + otherPhones.length > 0 && <p className="footnote">{priceNote}</p>}
      </motion.section>
      <ComparisonTray />
    </>
  );
}
