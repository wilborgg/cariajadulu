"use client";

import { useCopy, useLocale } from "@/components/layout/locale";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, Play, Radio } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { getPhone } from "@/lib/data/catalog";
import { formatDate, formatNumber, formatTime } from "@/lib/data/labels";
import { localize } from "@/lib/i18n";
import type { Feed, Review } from "@/lib/youtube/adapter";
import { filterVideos } from "@/lib/youtube/filter";

const stateDescriptions = {
  Connected: ["Data berasal dari kreator yang dipilih.", "Data comes from selected creators."],
  "Not Configured": ["Koneksi YouTube belum dikonfigurasi.", "The YouTube connection is not configured."],
  Unavailable: ["Sumber video sedang tidak dapat diakses.", "The video source is currently unavailable."],
  Stale: ["Menampilkan data tersimpan. Pembaruan berikutnya belum tersedia.", "Showing cached data. An update is currently unavailable."],
} as const;

export function VideoCard({ review, compact = false }: { review: Review; compact?: boolean }) {
  const t = useCopy();
  const locale = useLocale();
  const phone = review.phoneSlug ? getPhone(review.phoneSlug) : undefined;
  return (
    <article className={compact ? "review-card review-compact" : "review-card review-feature"}>
      <a href={review.url} target="_blank" rel="noopener noreferrer" className="review-image" aria-label={t("Tonton ", "Watch ") + review.title + t(" di YouTube", " on YouTube")}>
        {review.thumbnail && <Image src={review.thumbnail} alt="" fill unoptimized sizes={compact ? "160px" : "(min-width: 900px) 550px, 90vw"} />}
        <span className="play-icon"><Play size={compact ? 16 : 22} fill="currentColor" aria-hidden="true" /></span>
      </a>
      <div className="review-body">
        <p className="review-meta"><span>{review.creator}</span><span>{formatDate(review.publishedAt, locale)}</span>
          {review.views !== null && <span>{formatNumber(review.views, locale)} {t("tayangan", "views")}</span>}</p>
        <h3><a href={review.url} target="_blank" rel="noopener noreferrer">{review.title}<ArrowUpRight size={14} aria-hidden="true" /></a></h3>
        {phone && <Link className="review-phone" href={"/phones/" + phone.slug}>{phone.name}<ArrowRight size={13} aria-hidden="true" /></Link>}
        {review.curatedAt && <p className="muted text-xs mt-1">{t("Kurasi tim", "Team picks")} · {formatDate(review.curatedAt, locale)}</p>}
      </div>
    </article>
  );
}

export function ReviewShelf({ feed, curated, mode = "home" }: { feed: Feed; curated: Review[]; mode?: "home" | "trending" }) {
  const t = useCopy();
  const locale = useLocale();
  const [period, setPeriod] = useState<"7" | "30">("7");
  const [sort, setSort] = useState<"newest" | "views">("newest");
  const [creator, setCreator] = useState("");
  const creatorId = useId();
  const sortId = useId();
  const fallback = feed.state === "Unavailable" || feed.state === "Not Configured";
  const available = fallback ? curated : feed.videos;
  const creators = [...new Set(available.map((video) => video.creator))].sort();
  const filtered = fallback
    ? available.filter((video) => !creator || creator === video.creator).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    : filterVideos(available, { period, sort, creator });
  const [featured, ...rest] = filtered.slice(0, mode === "home" ? 4 : 18);

  return (
    <>
      <div className="review-controls">
        <div className="data-status">
          <span className={"status-badge" + (fallback ? " status-muted" : "")}><Radio size={14} aria-hidden="true" />{feed.state}</span>
          <span>{localize(locale, stateDescriptions[feed.state])} {fallback && t("Menampilkan pilihan tim.", "Showing team picks.")} {fallback && mode === "trending" && t("Periode dan urutan tayangan tersedia saat YouTube terhubung.", "Upload date and view count filters are available when YouTube is connected.")} {feed.partial && t("Sebagian kreator belum tersedia.", "Some creator feeds are unavailable.")}</span>
        </div>
        {(!fallback || mode === "trending") && <div className="review-filters">
          {!fallback && <div className="segmented" role="group" aria-label={t("Periode unggahan", "Upload period")}>
            <button type="button" aria-pressed={period === "7"} onClick={() => setPeriod("7")}>{t("7 hari", "7 days")}</button>
            <button type="button" aria-pressed={period === "30"} onClick={() => setPeriod("30")}>{t("30 hari", "30 days")}</button>
          </div>}
          {mode === "trending" && <div className="inline-label"><label htmlFor={creatorId}>{t("Kreator", "Creator")}</label><select id={creatorId} value={creator} onChange={(event) => setCreator(event.target.value)}>
            <option value="">{t("Semua kreator", "All creators")}</option>{creators.map((name) => <option key={name}>{name}</option>)}
          </select></div>}
          <div className="inline-label"><label htmlFor={sortId}>{t("Urutkan", "Sort by")}</label><select id={sortId} value={sort} onChange={(event) => setSort(event.target.value === "views" ? "views" : "newest")}>
            <option value="newest">{t("Terbaru", "Latest")}</option><option value="views" disabled={fallback}>{t("Tayangan", "Views")}</option>
          </select></div>
        </div>}
      </div>
      {mode === "trending" && <h2 className="sr-only">{t("Daftar ulasan", "Review list")}</h2>}
      {featured ? <div className="review-layout">
        <VideoCard review={featured} />
        <div className="review-list">{rest.slice(0, 3).map((video) => <VideoCard key={video.id} review={video} compact />)}</div>
      </div> : <Empty title={t("Belum ada ulasan untuk pilihan ini", "No reviews match these filters")} icon={Clock3}
        action={<Button onClick={() => { setPeriod("30"); setCreator(""); setSort("newest"); }}>{t("Lihat periode 30 hari", "See the last 30 days")}</Button>}>
        {t("Pilih periode yang lebih panjang atau tampilkan semua kreator.", "Choose a longer period or show all creators.")}
      </Empty>}
      {rest.length > 3 && <div className="video-grid">{rest.slice(3).map((video) => <VideoCard key={video.id} review={video} />)}</div>}
      <p className="attribution">{t("Sumber YouTube", "Source: YouTube")} {feed.updatedAt ? t("· Diperbarui ", "· Updated ") + formatTime(feed.updatedAt, locale) : t("· Tautan video pilihan tim", "· Videos selected by the team")}</p>
      {mode === "trending" && (() => {
        const discussed = [...new Set(filtered.map((video) => video.phoneSlug).filter(Boolean))].flatMap((slug) => slug && getPhone(slug) ? [getPhone(slug)!] : []);
        return discussed.length ? <section className="section">
          <h2>{t("HP dalam ulasan ini", "Phones in these reviews")}</h2>
          <div className="actions mt-4">{discussed.map((phone) => <Button asChild key={phone.slug}><Link href={"/phones/" + phone.slug}>{phone.name}<ArrowRight size={14} aria-hidden="true" /></Link></Button>)}</div>
        </section> : null;
      })()}
    </>
  );
}
