import { Text } from "@/components/layout/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PhoneCard, PhonePrice } from "@/components/phone/card";
import { Gallery } from "@/components/phone/gallery";
import { ComparisonTray, PhoneActions } from "@/components/phone/actions";
import { SectionHeader } from "@/components/ui/sections";
import { Highlights, PhoneFacts, Specifications } from "@/components/phone/specifications";
import { VideoCard } from "@/components/home/reviews";
import { curated, getPhone, phones } from "@/lib/data/catalog";
import { formatDate } from "@/lib/data/labels";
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

  return <div className="wrap page detail-page">
    <Link className="back-link" href="/explore"><ArrowLeft size={17} /> <Text copy={["Kembali ke katalog", "Back to the catalog"]} /></Link>
    <div className="detail-hero">
      <Gallery phone={phone} />
      <div className="detail-copy">
        <PhoneFacts phone={phone} />
        <PhonePrice phone={phone} source />
        <PhoneActions phone={phone} labeled />
        <Highlights specs={phone.specs} />
      </div>
    </div>
    <section className="section">
      <SectionHeader title={["Spesifikasi lengkap", "Full specifications"]} text={["Buka kelompok yang ingin kamu lihat.", "Open a group to see its details."]} />
      <Specifications specs={phone.specs} />
      <p className="attribution"><Text copy={["Sumber spesifikasi", "Specification source"]} /> <a className="text-link" href={phone.specSource.url} target="_blank" rel="noopener noreferrer">
        {phone.specSource.name} <ArrowUpRight size={14} /></a> · <Text copy={["Dicek", "Checked"]} /> <Text copy={[formatDate(phone.specSource.checkedAt), formatDate(phone.specSource.checkedAt, "en")]} />.</p>
    </section>
    <section className="section">
      <SectionHeader title={["Review terkait", "Related reviews"]} text={["Sumber YouTube · " + feed.state, "YouTube source · " + feed.state]} />
      {related.length ? <div className="video-grid">{related.map((review) => <VideoCard review={review} key={review.id} />)}</div> :
        <p className="muted"><Text copy={["Belum ada ulasan yang cocok untuk varian ini.", "No matching reviews for this variant."]} /></p>}
      {tiktok.map((video) => <p key={video.url} className="link-list">
        <a className="text-link" href={video.url} target="_blank" rel="noopener noreferrer">{video.title} <ArrowUpRight size={14} /></a>
        <span className="muted"> · <Text copy={["Kurasi tim", "Team picks"]} /> <Text copy={[formatDate(video.curatedAt), formatDate(video.curatedAt, "en")]} /> · TikTok</span>
      </p>)}
    </section>
    {!!similar.length && <section className="section"><SectionHeader title={["Smartphone serupa", "Similar phones"]} text={["Memiliki merek atau kategori penggunaan yang sama.", "These phones share a brand or a common use case."]} />
      <div className="product-grid home-products">{similar.map(({ phone }) => <PhoneCard phone={phone} key={phone.slug} />)}</div>
    </section>}
    <ComparisonTray />
  </div>;
}
