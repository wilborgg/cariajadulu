"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Battery, Box, Check, Cpu, HardDrive } from "lucide-react";
import type { Model3d, Phone } from "@/lib/data/schema";
import { getModel3d } from "@/lib/data/catalog";
import { formatDate, formatPrice, formatPriceNote, formatSpec } from "@/lib/data/labels";
import { useCopy, useLocale } from "@/components/layout/locale";
import type { Locale } from "@/lib/i18n";
import { PhoneActions } from "./actions";
import { Button } from "@/components/ui/button";

// Foto GSMArena hanya dipakai untuk HP yang belum punya model 3D, dan dihapus setelah penilaian.
export const isPhoto = (phone: Phone) => !getModel3d(phone.slug) && phone.image.src.startsWith("https://");

export const imageLabel = (phone: Phone, locale: Locale) => getModel3d(phone.slug)
  ? (locale === "id" ? "Pratinjau model 3D" : "3D model preview")
  : isPhoto(phone)
    ? (locale === "id" ? "Foto: GSMArena" : "Photo: GSMArena")
    : (locale === "id" ? "Ilustrasi netral · 3D belum tersedia" : "Generic illustration · 3D unavailable");

export function PhoneImage({ phone, view = "back" }: { phone: Phone; view?: "front" | "back" }) {
  const model = getModel3d(phone.slug);
  const locale = useLocale();
  if (isPhoto(phone)) {
    return <Image src={phone.image.src} alt={locale === "id" ? phone.image.alt : "Product photo of " + phone.name}
      width={160} height={212} unoptimized data-photo="" />;
  }
  if (model) {
    const front = view === "front" && model.front;
    const side = !model.front ? "" : front ? (locale === "id" ? " · tampak depan" : " · front view") : (locale === "id" ? " · tampak belakang" : " · back view");
    return <Image src={front ? model.front! : model.poster} alt={imageLabel(phone, locale) + " · " + phone.name + side}
      width={480} height={640} sizes="(min-width: 1024px) 400px, 85vw" data-render="" />;
  }
  return <Image src="/images/phone-neutral.svg" alt={imageLabel(phone, locale)} width={480} height={360} sizes="(min-width: 1024px) 400px, 85vw" />;
}

export function ModelCredit({ model }: { model: Model3d }) {
  const t = useCopy();
  return <span className="model-credit">
    <a className="text-link" href={model.modelUrl} target="_blank" rel="noopener noreferrer">{model.title}</a>
    {" "}{t("oleh", "by")}{" "}
    <a className="text-link" href={model.authorUrl} target="_blank" rel="noopener noreferrer">{model.author}</a>
    {" · "}<a className="text-link" href={model.licenseUrl} target="_blank" rel="noopener noreferrer">{model.license}</a>
    {" · Sketchfab"}
  </span>;
}

export const priceNote = ["*Harga dapat berubah sewaktu-waktu.", "*Prices may change at any time."] as const;

export function PriceNote({ className = "" }: { className?: string }) {
  const t = useCopy();
  return <p className={("price-note " + className).trim()}>{t(...priceNote)}</p>;
}

export function PhonePrice({ phone, source = false }: { phone: Phone; source?: boolean }) {
  const info = phone.priceSource;
  const t = useCopy();
  const locale = useLocale();
  return <div className="phone-price">
    <strong data-known={phone.priceIdr !== null}>{formatPrice(phone.priceIdr, locale)}</strong>
    <p className="price-date">{info ? t("Harga per ", "Price as of ") + formatDate(info.checkedAt, locale) + "*" : t("Harga Indonesia belum terverifikasi.", "Indonesian price unverified.")}</p>
    {source && info && <>
      <p><a className="text-link" href={info.url} target="_blank" rel="noopener noreferrer">{info.name} <ArrowUpRight size={13} /></a>
        {info.note && <span className="muted"> · {formatPriceNote(info.note, locale)}</span>}</p>
      <PriceNote />
    </>}
  </div>;
}

export function PhoneCard({ phone, reason, meta, reasons }: { phone: Phone; reason?: string; meta?: string; reasons?: string[] }) {
  const t = useCopy();
  const locale = useLocale();
  const model = getModel3d(phone.slug);
  const { specs } = phone;
  return <article className="phone-card">
    <div className="phone-media">
      <Link className={"phone-art" + (isPhoto(phone) ? " phone-art-photo" : "")} href={"/phones/" + phone.slug} tabIndex={-1} aria-hidden="true">
        <PhoneImage phone={phone} />
        {model && <span className="art-badge"><Box size={14} aria-hidden="true" />3D</span>}
        <span className="art-label">{imageLabel(phone, locale)}</span>
      </Link>
    </div>
    <div className="phone-body">
      <div>
        <p className="phone-brand">{phone.brand}</p>
        <h3><Link href={"/phones/" + phone.slug}>{phone.name}</Link></h3>
      </div>
      <PhonePrice phone={phone} />
      <ul className="phone-specs">
        <li className="card-chipset"><Cpu size={15} aria-hidden="true" />{specs.chipset ?? t("Chipset belum terdata", "Chipset not listed")}</li>
        <li data-missing={!specs.batteryMah || undefined}><Battery size={15} aria-hidden="true" />{specs.batteryMah ? formatSpec(specs.batteryMah, "mAh", locale) : t("Baterai belum terdata", "Battery not listed")}</li>
        <li data-missing={!specs.storageGb || undefined}><HardDrive size={15} aria-hidden="true" />{specs.storageGb ? specs.storageGb + " GB" : t("Penyimpanan belum terdata", "Storage not listed")}</li>
      </ul>
      {model ? <ModelCredit model={model} /> : <p className="sr-only">{imageLabel(phone, locale)}</p>}
      {reasons && reasons.length > 0 && <ul className="card-reasons" aria-label={t("Alasan merekomendasikan ", "Reasons for recommending ") + phone.name}>
        {reasons.map((item) => <li key={item}><Check size={14} strokeWidth={2.5} aria-hidden="true" />{item}</li>)}
      </ul>}
      {reason && <p className="card-reason">{reason}{meta && <span className="muted block text-xs mt-2">{meta}</span>}</p>}
    </div>
    <div className="phone-card-actions">
      <Button asChild variant="secondary" className="phone-detail">
        <Link href={"/phones/" + phone.slug} aria-label={t("Lihat detail ", "Details for ") + phone.name}>{t("Lihat detail", "View details")}</Link>
      </Button>
      <PhoneActions phone={phone} labeled />
    </div>
  </article>;
}
