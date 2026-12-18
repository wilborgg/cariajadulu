import { Text } from "@/components/layout/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PhoneCard, PhonePrice } from "@/components/phone/card";
import { Gallery } from "@/components/phone/gallery";
import { ComparisonTray, PhoneActions } from "@/components/phone/actions";
import { Button } from "@/components/ui/button";
import { Highlights, PhoneFacts, Specifications } from "@/components/phone/specifications";
import { VideoCard } from "@/components/home/reviews";
import { creators, curated, getPhone, phones, recommendations } from "@/lib/data/catalog";
import { sourcePeriod } from "@/lib/data/recommendation-range";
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

  const mention = recommendations.categories.flatMap((category) => category.picks
    .filter((pick) => pick.slug === phone.slug).map((pick) => ({ category, pick })))
    .sort((a, b) => Number(b.pick.role === "utama") - Number(a.pick.role === "utama"))[0];
  const roles = { utama: "Pilihan utama", alternatif: "Alternatif", disinggung: "Disinggung" } as const;

  return <div className="wrap page detail-page">
    <nav className="breadcrumb" aria-label="Jejak halaman">
      <ol>
        <li><Link href="/explore">Katalog</Link></li>
        <li><Link href={"/explore?" + new URLSearchParams({ brand: phone.brand })}>{phone.brand}</Link></li>
        <li aria-current="page">{phone.name}</li>
      </ol>
    </nav>
    <div className="detail-hero">
      <Gallery phone={phone} />
      <div className="detail-copy">
        <PhoneFacts phone={phone} />
        <div className="price-panel"><PhonePrice phone={phone} source /></div>
        <Highlights specs={phone.specs} />
        <div className="detail-actions">
          <PhoneActions phone={phone} labeled />
          {similar.length > 0 && <Button asChild variant="secondary"><a href="#serupa">Lihat HP serupa</a></Button>}
        </div>
      </div>
    </div>
    {mention && <section className="mention-card" aria-labelledby="mention-title">
      <span className="creator-avatar creator-avatar-large" aria-hidden="true">{recommendations.source.creator.match(/[A-Z]/g)?.slice(0, 2).join("")}</span>
      <div>
        <h2 id="mention-title">Disebut {recommendations.source.creator} · {sourcePeriod(recommendations.source)}</h2>
        <p>{roles[mention.pick.role]} di rentang {mention.category.label}. {mention.pick.note}</p>
      </div>
      <Link className="more-link" href={"/trending/rekomendasi#rentang-" + mention.category.id}>Lihat rentang {mention.category.label} <ArrowRight size={16} aria-hidden="true" /></Link>
    </section>}
    <section className="section">
      <div className="block-head">
        <div>
          <h2>Spesifikasi lengkap</h2>
          <p>Sumber: <a className="inline-link" href={phone.specSource.url} target="_blank" rel="noopener noreferrer">{phone.specSource.name}<ArrowUpRight size={14} aria-hidden="true" /></a> · Dicek {formatDate(phone.specSource.checkedAt)}</p>
        </div>
      </div>
      <Specifications specs={phone.specs} />
    </section>
    <section className="section" aria-labelledby="ulasan-title">
      <div className="block-head"><div><h2 id="ulasan-title">Ulasan terkait</h2></div></div>
      {related.length ? <div className="video-grid">{related.map((review) => <VideoCard review={review} key={review.id} />)}</div> :
        <div className="empty-note">
          <h3>Belum ada ulasan yang cocok untuk varian ini</h3>
          <p>Kami cek video baru dari {creators.length} kanal kreator secara berkala. Ulasan {phone.name} akan muncul di sini kalau sudah ada.</p>
          <Link className="more-link" href="/trending">Lihat yang lagi dibahas <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>}
      {tiktok.map((video) => <p key={video.url} className="link-list">
        <a className="text-link" href={video.url} target="_blank" rel="noopener noreferrer">{video.title} <ArrowUpRight size={14} /></a>
        <span className="muted"> · <Text copy={["Kurasi tim", "Team picks"]} /> <Text copy={[formatDate(video.curatedAt), formatDate(video.curatedAt, "en")]} /> · TikTok</span>
      </p>)}
    </section>
    {!!similar.length && <section className="section" id="serupa" aria-labelledby="serupa-title">
      <div className="block-head"><div><h2 id="serupa-title">HP serupa</h2><p>Merek atau kategori penggunaan yang sama.</p></div></div>
      <div className="product-grid home-products">{similar.map(({ phone }) => <PhoneCard phone={phone} key={phone.slug} />)}</div>
    </section>}
    <ComparisonTray />
  </div>;
}
