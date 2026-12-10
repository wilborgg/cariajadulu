import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Battery, Box, ChevronDown, Cpu, HardDrive, Monitor } from "lucide-react";
import { PhoneCard, PhonePrice } from "@/components/phone/card";
import { Gallery } from "@/components/phone/gallery";
import { ComparisonTray, PhoneActions } from "@/components/phone/actions";
import { SectionHeader } from "@/components/ui/sections";
import { Button } from "@/components/ui/button";
import { VideoCard } from "@/components/home/reviews";
import { curated, getModel3d, getPhone, phones } from "@/lib/data/catalog";
import { formatDate, formatSpec, needLabels, specGroups } from "@/lib/data/labels";
import { pageMetadata } from "@/lib/site";
import { curatedReviews, getFeed } from "@/lib/youtube/server";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return phones.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const phone = getPhone((await params).slug);
  if (!phone) return { title: "HP tidak ditemukan", robots: { index: false, follow: false } };
  return pageMetadata(phone.name, "/phones/" + phone.slug, "Spesifikasi, harga referensi, dan review kreator untuk " + phone.name + ".");
}

export default async function DetailPage({ params }: Props) {
  const phone = getPhone((await params).slug);
  if (!phone) notFound();
  const feed = await getFeed();
  const related = [...feed.videos, ...curatedReviews].filter((video, index, list) =>
    video.phoneSlug === phone.slug && list.findIndex((other) => other.id === video.id) === index).slice(0, 4);
  const tiktok = curated.videos.filter((video) => video.platform === "TikTok" && video.phoneSlug === phone.slug);
  const similar = phones.filter((p) => p.slug !== phone.slug).map((p) => ({
    phone: p,
    overlap: p.needs.filter((need) => phone.needs.includes(need)).length + Number(p.brand === phone.brand),
  })).filter((p) => p.overlap > 0).sort((a, b) => b.overlap - a.overlap).slice(0, 3);
  const highlights = [
    [Cpu, "Chipset", phone.specs.chipset ?? "Data belum tersedia"],
    [Monitor, "Layar", phone.specs.display ?? "Data belum tersedia"],
    [Battery, "Baterai", formatSpec(phone.specs.batteryMah, "mAh")],
    [HardDrive, "Penyimpanan", formatSpec(phone.specs.storageGb, "GB")],
  ] as const;

  return <div className="wrap page detail-page">
    <Link className="back-link" href="/explore"><ArrowLeft size={17} /> Kembali ke Explore</Link>
    <div className="detail-hero">
      <Gallery phone={phone} />
      <div className="detail-copy">
        <div className="detail-meta"><span className="eyebrow">{phone.brand}</span><span className="status-badge status-muted">{phone.dataStatus}</span></div>
        <h1>{phone.name}</h1>
        <p className="muted">Rilis {phone.releaseDate ? formatDate(phone.releaseDate) : "belum terverifikasi"}</p>
        <div className="detail-needs">{phone.needs.map((need) => <Link key={need} href={"/explore?need=" + need}>{needLabels[need]}</Link>)}</div>
        <PhonePrice phone={phone} source />
        <PhoneActions phone={phone} labeled />
        {getModel3d(phone.slug) && <Button asChild variant="secondary" className="view-3d">
          <Link href={"/phones/" + phone.slug + "/3d"}><Box size={17} aria-hidden="true" /> Lihat 3D <ArrowRight size={16} aria-hidden="true" /></Link>
        </Button>}
        <dl className="highlight-grid">{highlights.map(([Icon, label, value]) => <div key={label}>
          <dt><Icon size={17} aria-hidden="true" />{label}</dt><dd>{value}</dd>
        </div>)}</dl>
      </div>
    </div>
    <section className="section">
      <SectionHeader title="Spesifikasi lengkap" text="Buka kelompok yang ingin kamu lihat." />
      <div className="spec-details">{specGroups.map(({ title, fields }, index) =>
        <details key={title} open={index === 0 || undefined}><summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>
          <dl>{fields.map(([key, label, unit]) => <div key={key}>
            <dt>{label}</dt><dd>{formatSpec(phone.specs[key], unit)}</dd>
          </div>)}</dl>
        </details>)}</div>
      <p className="attribution">Sumber spesifikasi <a className="text-link" href={phone.specSource.url} target="_blank" rel="noopener noreferrer">
        {phone.specSource.name} <ArrowUpRight size={14} /></a> · Dicek {formatDate(phone.specSource.checkedAt)}.</p>
    </section>
    <section className="section">
      <SectionHeader title="Review terkait" text={"Sumber YouTube · " + feed.state} />
      {related.length ? <div className="video-grid">{related.map((review) => <VideoCard review={review} key={review.id} />)}</div> :
        <p className="muted">Belum ada ulasan yang cocok untuk varian ini.</p>}
      {tiktok.map((video) => <p key={video.url} className="link-list">
        <a className="text-link" href={video.url} target="_blank" rel="noopener noreferrer">{video.title} <ArrowUpRight size={14} /></a>
        <span className="muted"> · Kurasi tim {formatDate(video.curatedAt)} · TikTok</span>
      </p>)}
    </section>
    {!!similar.length && <section className="section"><SectionHeader title="Smartphone serupa" text="Memiliki merek atau kategori penggunaan yang sama." />
      <div className="product-grid home-products">{similar.map(({ phone }) => <PhoneCard phone={phone} key={phone.slug} />)}</div>
    </section>}
    <ComparisonTray />
  </div>;
}
