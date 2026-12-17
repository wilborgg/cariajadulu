"use client";

import { Battery, ChevronDown, Cpu, HardDrive, Monitor } from "lucide-react";
import { useCopy, useLocale } from "@/components/layout/locale";
import { dataStatusLabel, formatDate, formatSpec, needLabelsFor, specGroupsFor } from "@/lib/data/labels";
import type { Phone } from "@/lib/data/schema";
import Link from "next/link";

export function PhoneFacts({ phone }: { phone: Phone }) {
  const locale = useLocale();
  const t = useCopy();
  return <>
    <div className="detail-meta"><span className="eyebrow">{phone.brand}</span><span className="status-badge status-muted">{dataStatusLabel(phone.dataStatus, locale)}</span></div>
    <h1>{phone.name}</h1>
    <p className="muted">{phone.releaseDate ? t("Rilis ", "Released ") + formatDate(phone.releaseDate, locale) : t("Rilis belum terverifikasi", "Release date unverified")}</p>
    <div className="detail-needs">{phone.needs.map((need) => <Link key={need} href={"/explore?need=" + need}>{needLabelsFor(locale)[need]}</Link>)}</div>
  </>;
}

export function Highlights({ specs }: { specs: Phone["specs"] }) {
  const locale = useLocale();
  const t = useCopy();
  const highlights = [
    [Cpu, "Chipset", specs.chipset],
    [Monitor, t("Layar", "Display"), specs.display],
    [Battery, t("Baterai", "Battery"), specs.batteryMah, "mAh"],
    [HardDrive, t("Penyimpanan", "Storage"), specs.storageGb, "GB"],
  ] as const;
  return <dl className="highlight-grid">{highlights.map(([Icon, label, value, unit]) => <div key={label}>
    <dt><Icon size={17} aria-hidden="true" />{label}</dt><dd>{formatSpec(value, unit, locale)}</dd>
  </div>)}</dl>;
}

export function Specifications({ specs }: { specs: Phone["specs"] }) {
  const locale = useLocale();
  return <div className="spec-details">{specGroupsFor(locale).map(({ title, fields }, index) =>
    <details key={fields[0][0]} open={index === 0 || undefined}><summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>
      <dl>{fields.map(([key, label, unit]) => <div key={key}>
        <dt>{label}</dt><dd>{formatSpec(specs[key], unit, locale)}</dd>
      </div>)}</dl>
    </details>)}</div>;
}
