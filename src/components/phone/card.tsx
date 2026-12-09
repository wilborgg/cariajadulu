import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Battery, Cpu, HardDrive } from "lucide-react";
import type { Phone } from "@/lib/data/schema";
import { formatDate, formatPrice, formatSpec } from "@/lib/data/labels";
import { PhoneActions } from "./actions";
import { Button } from "@/components/ui/button";

export function PhoneImage({ phone, back = false, className = "" }: { phone: Phone; back?: boolean; className?: string }) {
  return <Image className={className} src={back ? "/images/phone-neutral-back.svg" : phone.image.src}
    alt={back ? "Ilustrasi netral punggung smartphone" : phone.image.alt} width={320} height={260} />;
}

export function PhonePrice({ phone, source = false }: { phone: Phone; source?: boolean }) {
  const info = phone.priceSource;
  return (
    <div className="phone-price">
      <strong data-known={phone.priceIdr !== null}>{formatPrice(phone.priceIdr)}</strong>
      {source && info && <>
        <p className="muted">Harga per {formatDate(info.checkedAt)}, dapat berubah</p>
        <p><a className="text-link" href={info.url} target="_blank" rel="noopener noreferrer">{info.name} <ArrowUpRight size={13} /></a>
          {info.note && <span className="muted"> · {info.note}</span>}</p>
      </>}
      {source && !info && <p className="muted">Harga Indonesia belum terverifikasi.</p>}
    </div>
  );
}

export function PhoneCard({ phone, reason, date, watchlist = false }: { phone: Phone; reason?: string; date?: string; watchlist?: boolean }) {
  return (
    <article className="phone-card">
      <Link className="phone-art" href={"/phones/" + phone.slug} tabIndex={-1} aria-hidden="true">
        <PhoneImage phone={phone} />
        <span aria-hidden="true">Ilustrasi</span>
      </Link>
      <div className="phone-body">
        <div className="phone-card-meta"><span>{phone.brand}</span><span>{phone.dataStatus}</span></div>
        <h3><Link href={"/phones/" + phone.slug}>{phone.name}</Link></h3>
        <PhonePrice phone={phone} />
        <ul className="spec-snippets">
          {phone.specs.chipset && <li><Cpu size={15} />{phone.specs.chipset}</li>}
          {phone.specs.batteryMah && <li><Battery size={15} />{formatSpec(phone.specs.batteryMah, "mAh")}</li>}
          {phone.specs.storageGb && <li><HardDrive size={15} />{phone.specs.storageGb} GB</li>}
        </ul>
        {reason && <p className="card-reason">{reason}{date && <span className="muted block text-xs mt-2">Kurasi tim · {formatDate(date)}</span>}</p>}
        <div className="phone-card-actions">
          <Button asChild variant="ghost"><Link href={"/phones/" + phone.slug} aria-label={"Detail " + phone.name}>Detail <ArrowUpRight size={14} /></Link></Button>
          <PhoneActions phone={phone} removeLabel={watchlist} />
        </div>
      </div>
    </article>
  );
}
