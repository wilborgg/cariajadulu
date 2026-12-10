import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Battery, Cpu, HardDrive } from "lucide-react";
import type { Phone } from "@/lib/data/schema";
import { formatDate, formatPrice, formatSpec } from "@/lib/data/labels";
import { PhoneActions } from "./actions";
import { Button } from "@/components/ui/button";

export const isPhoto = (phone: Phone) => phone.image.src.startsWith("https://");
export const imageLabel = (phone: Phone) => isPhoto(phone) ? "Foto: GSMArena" : "Ilustrasi";

export function PhoneImage({ phone, back = false, className = "" }: { phone: Phone; back?: boolean; className?: string }) {
  if (isPhoto(phone) && !back) {
    return <Image className={className} src={phone.image.src} alt={phone.image.alt} width={160} height={212} unoptimized data-photo="" />;
  }
  return <Image className={className} src={back ? "/images/phone-neutral-back.svg" : phone.image.src}
    alt={back ? "Ilustrasi netral punggung smartphone" : phone.image.alt} width={320} height={260} />;
}

export const priceNote = "*Harga dapat berubah sewaktu-waktu.";

export function PriceNote({ className = "" }: { className?: string }) {
  return <p className={("price-note " + className).trim()}>{priceNote}</p>;
}

export function PhonePrice({ phone, source = false }: { phone: Phone; source?: boolean }) {
  const info = phone.priceSource;
  return (
    <div className="phone-price">
      <strong data-known={phone.priceIdr !== null}>{formatPrice(phone.priceIdr)}</strong>
      <p className="price-date">{info ? "Harga per " + formatDate(info.checkedAt) + "*" : "Harga Indonesia belum terverifikasi."}</p>
      {source && info && <>
        <p><a className="text-link" href={info.url} target="_blank" rel="noopener noreferrer">{info.name} <ArrowUpRight size={13} /></a>
          {info.note && <span className="muted"> · {info.note}</span>}</p>
        <PriceNote />
      </>}
    </div>
  );
}

export function PhoneCard({ phone, reason, meta, watchlist = false }: { phone: Phone; reason?: string; meta?: string; watchlist?: boolean }) {
  return (
    <article className="phone-card">
      <Link className={"phone-art" + (isPhoto(phone) ? " phone-art-photo" : "")} href={"/phones/" + phone.slug} tabIndex={-1} aria-hidden="true">
        <PhoneImage phone={phone} />
        <span aria-hidden="true">{imageLabel(phone)}</span>
      </Link>
      <div className="phone-body">
        <div className="phone-card-meta"><span>{phone.brand}</span><span>{phone.dataStatus}</span></div>
        <h3><Link href={"/phones/" + phone.slug}>{phone.name}</Link></h3>
        <PhonePrice phone={phone} />
        {phone.specs.chipset && <p className="card-chipset"><Cpu size={15} aria-hidden="true" />{phone.specs.chipset}</p>}
        {(phone.specs.batteryMah || phone.specs.storageGb) && <ul className="spec-snippets">
          {phone.specs.batteryMah && <li><Battery size={15} aria-hidden="true" />{formatSpec(phone.specs.batteryMah, "mAh")}</li>}
          {phone.specs.storageGb && <li><HardDrive size={15} aria-hidden="true" />{phone.specs.storageGb} GB</li>}
        </ul>}
        {reason && <p className="card-reason">{reason}{meta && <span className="muted block text-xs mt-2">{meta}</span>}</p>}
        <div className="phone-card-actions">
          <Button asChild variant="ghost"><Link href={"/phones/" + phone.slug} aria-label={"Detail " + phone.name}>Detail <ArrowRight size={14} aria-hidden="true" /></Link></Button>
          <PhoneActions phone={phone} removeLabel={watchlist} />
        </div>
      </div>
    </article>
  );
}
