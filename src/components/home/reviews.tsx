"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, Play, Radio } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { creators, getPhone } from "@/lib/data/catalog";
import { formatNumber, formatTime } from "@/lib/data/labels";
import type { Phone } from "@/lib/data/schema";
import type { Feed, Review } from "@/lib/youtube/adapter";
import { feedReference, filterVideos, isFallback } from "@/lib/youtube/filter";
import { countBrands, splitByTopic, type TopicVideo } from "@/lib/youtube/topics";

const zone = "Asia/Jakarta";
const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: zone });
const weekday = new Intl.DateTimeFormat("id-ID", { weekday: "long", timeZone: zone });
const dayKey = (time: number) => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: zone }).format(time);

const newestFirst = <T extends Review>(videos: T[]) => [...videos].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

const stateLabels: Record<Feed["state"], string> = {
  Connected: "Terhubung",
  Stale: "Data tersimpan",
  Unavailable: "Belum bisa dimuat",
  "Not Configured": "Belum terhubung",
};
const stateDescriptions: Record<Feed["state"], string> = {
  Connected: "Video diambil langsung dari kanal kreator.",
  Stale: "Menampilkan data tersimpan karena pembaruan berikutnya belum tersedia.",
  Unavailable: "Video terbaru dari YouTube belum bisa diambil.",
  "Not Configured": "Koneksi ke YouTube belum disiapkan.",
};

// Waktu browser baru dipakai setelah hydration, jadi HTML server dan browser tetap sama.
let pageTime: number | null = null;
const subscribeNothing = () => () => {};
const readPageTime = () => (pageTime ??= Date.now());
const readServerTime = () => null;
const useNow = () => useSyncExternalStore(subscribeNothing, readPageTime, readServerTime);

export function VideoCard({ review, brand, layout = "vertical", showDate = true }:
  { review: Review; brand?: string | null; layout?: "vertical" | "horizontal"; showDate?: boolean }) {
  return (
    <article className={"video-card" + (layout === "horizontal" ? " video-card-h" : "")}>
      <div className="video-thumb">
        {review.thumbnail && <Image src={review.thumbnail} alt="" fill unoptimized
          sizes={layout === "horizontal" ? "232px" : "(min-width: 1024px) 300px, 80vw"} />}
        <span className="video-play" aria-hidden="true"><Play size={15} fill="currentColor" /></span>
      </div>
      <div className="video-body">
        <p className="video-meta">
          <span className="video-creator">{review.creator}</span>
          {brand && <span className="brand-tag">{brand}</span>}
          {showDate && <span>· {shortDate.format(new Date(review.publishedAt))}</span>}
        </p>
        <h3 className="video-title">
          <a href={review.url} target="_blank" rel="noopener noreferrer">{review.title}<span className="sr-only"> (buka di YouTube)</span></a>
        </h3>
        <p className="video-foot">
          <span>{review.views !== null ? formatNumber(review.views) + " tayangan" : review.curatedAt ? "Pilihan tim" : ""}</span>
          <span className="yt-cue" aria-hidden="true">Tonton di YouTube<ArrowUpRight size={14} /></span>
        </p>
      </div>
    </article>
  );
}

function FeedStatus({ feed }: { feed: Feed }) {
  const fallback = isFallback(feed);
  if (feed.state === "Connected" && !feed.partial) return null;
  return (
    <p className="status-note">
      <span className="state-badge" data-state={feed.state}><Radio size={13} aria-hidden="true" />{stateLabels[feed.state]}</span>
      <span>
        {stateDescriptions[feed.state]}
        {fallback && " Sementara ini kami tampilkan video pilihan tim. Periode dan urutan tayangan tersedia saat YouTube terhubung."}
        {feed.partial && " Sebagian kanal belum bisa dimuat."}
      </span>
    </p>
  );
}

function PeriodToggle({ value, onChange }: { value: "7" | "30"; onChange: (value: "7" | "30") => void }) {
  return (
    <div className="segmented" role="group" aria-label="Periode unggahan">
      <button type="button" aria-pressed={value === "7"} onClick={() => onChange("7")}>7 hari</button>
      <button type="button" aria-pressed={value === "30"} onClick={() => onChange("30")}>30 hari</button>
    </div>
  );
}

export function VideoRail({ feed, curated }: { feed: Feed; curated: Review[] }) {
  const fallback = isFallback(feed);
  const [period, setPeriod] = useState<"7" | "30">("7");
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const videos = useMemo(() => {
    const { shown } = splitByTopic(fallback ? curated : feed.videos);
    const list = fallback ? newestFirst(shown) : filterVideos(shown, { period, sort: "newest", creator: "" }, feedReference(feed.updatedAt));
    return list.slice(0, 10);
  }, [fallback, curated, feed, period]);

  const measure = useCallback(() => {
    const element = rail.current;
    if (!element) return;
    setEdges({ start: element.scrollLeft <= 4, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [measure, videos]);

  function move(direction: -1 | 1) {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : element.clientWidth * .8;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <section className="wrap home-section" aria-labelledby="video-title">
      <div className="block-head">
        <div>
          <h2 id="video-title">Sedang dibahas kreator</h2>
          <p>Ulasan terbaru dari {creators.length} kanal YouTube yang kami pantau.</p>
        </div>
        <div className="rail-tools">
          {!fallback && <PeriodToggle value={period} onChange={(value) => { setPeriod(value); rail.current?.scrollTo({ left: 0 }); }} />}
          {videos.length > 1 && <>
            <button type="button" className="rail-nav" aria-label="Video sebelumnya" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
            <button type="button" className="rail-nav" aria-label="Video berikutnya" disabled={edges.end} onClick={() => move(1)}><ArrowRight size={18} /></button>
          </>}
        </div>
      </div>
      {fallback && <p className="rail-status">Video terbaru belum bisa diambil dari YouTube, jadi kami tampilkan video pilihan tim.</p>}
      {videos.length
        ? <ul className="video-rail" ref={rail} onScroll={measure} aria-label="Video ulasan HP terbaru">
          {videos.map((video) => <li key={video.id}><VideoCard review={video} /></li>)}
        </ul>
        : <Empty title="Belum ada ulasan HP baru minggu ini" icon={Clock3}
          action={<Button variant="secondary" onClick={() => setPeriod("30")}>Lihat 30 hari terakhir</Button>}>
          Kreator yang kami pantau belum mengunggah ulasan HP dalam 7 hari terakhir.
        </Empty>}
      <Link className="more-link" href="/trending">Lihat semua video <ArrowRight size={16} aria-hidden="true" /></Link>
    </section>
  );
}

type DayGroup = { key: string; title: string; detail: string; videos: TopicVideo[] };

function groupByDay(videos: TopicVideo[], now: number | null): DayGroup[] {
  const groups = new Map<string, DayGroup>();
  const today = now === null ? null : dayKey(now);
  const yesterday = now === null ? null : dayKey(now - 86_400_000);
  for (const video of videos) {
    const time = Date.parse(video.publishedAt);
    const key = dayKey(time);
    let group = groups.get(key);
    if (!group) {
      const day = weekday.format(time);
      const name = day.charAt(0).toUpperCase() + day.slice(1);
      const date = shortDate.format(time);
      const recent = now !== null && now - time < 6 * 86_400_000;
      group = key === today ? { key, title: "Hari ini", detail: name + ", " + date, videos: [] }
        : key === yesterday ? { key, title: "Kemarin", detail: name + ", " + date, videos: [] }
          : now === null || recent ? { key, title: name, detail: date, videos: [] }
            : { key, title: date, detail: name, videos: [] };
      groups.set(key, group);
    }
    group.videos.push(video);
  }
  return [...groups.values()];
}

const pageSize = 12;

export function VideoBrowser({ feed, curated }: { feed: Feed; curated: Review[] }) {
  const fallback = isFallback(feed);
  const now = useNow();
  const [period, setPeriod] = useState<"7" | "30">("7");
  const [sort, setSort] = useState<"newest" | "views">("newest");
  const [creator, setCreator] = useState("");
  const [brand, setBrand] = useState("");
  const [showHidden, setShowHidden] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const creatorId = useId();
  const sortId = useId();
  const hiddenId = useId();
  const source = fallback ? curated : feed.videos;
  const reference = feedReference(feed.updatedAt);
  const { shown, hidden } = useMemo(() => splitByTopic(source), [source]);
  const creatorNames = [...new Set(source.map((video) => video.creator))].sort((a, b) => a.localeCompare(b, "id"));
  const scope = fallback
    ? newestFirst(shown.filter((video) => !creator || video.creator === creator))
    : filterVideos(shown, { period, sort, creator }, reference);
  const hiddenScope = fallback
    ? hidden.filter((video) => !creator || video.creator === creator)
    : filterVideos(hidden, { period, sort: "newest", creator }, reference);
  const brands = countBrands(scope);
  const activeBrand = brands.some((item) => item.brand === brand) ? brand : "";
  const visible = activeBrand ? scope.filter((video) => video.brand === activeBrand) : scope;
  const page = visible.slice(0, limit);
  const discussed = [...new Set(visible.flatMap((video) => video.phoneSlug ? [video.phoneSlug] : []))]
    .flatMap((slug) => { const phone = getPhone(slug); return phone ? [phone] : []; });
  const update = (change: () => void) => { change(); setLimit(pageSize); };

  return (
    <>
      <h2 className="sr-only">Saring video</h2>
      <div className="filter-card">
        <div className="filter-row">
          {!fallback && <div className="filter-field filter-period"><span aria-hidden="true">Periode</span>
            <PeriodToggle value={period} onChange={(value) => update(() => setPeriod(value))} /></div>}
          <span className="spacer" />
          <div className="filter-field"><label htmlFor={creatorId}>Kreator</label>
            <select id={creatorId} value={creator} onChange={(event) => update(() => setCreator(event.target.value))}>
              <option value="">Semua kreator</option>
              {creatorNames.map((name) => <option key={name}>{name}</option>)}
            </select>
          </div>
          <div className="filter-field"><label htmlFor={sortId}>Urutkan</label>
            <select id={sortId} value={sort} disabled={fallback} onChange={(event) => update(() => setSort(event.target.value === "views" ? "views" : "newest"))}>
              <option value="newest">Terbaru</option>
              <option value="views">Tayangan terbanyak</option>
            </select>
          </div>
        </div>
        {brands.length > 0 && <div className="brand-filter">
          <p className="brand-filter-head"><span>Merek yang dibahas</span>
            <span aria-live="polite">{visible.length} video{activeBrand ? " membahas " + activeBrand : ""}</span></p>
          <div className="brand-chips" role="group" aria-label="Saring menurut merek">
            <button type="button" className="brand-chip" aria-pressed={!activeBrand} onClick={() => update(() => setBrand(""))}>
              Semua <span>{scope.length}</span></button>
            {brands.map((item) => (
              <button key={item.brand} type="button" className="brand-chip" aria-pressed={activeBrand === item.brand}
                onClick={() => update(() => setBrand(activeBrand === item.brand ? "" : item.brand))}>
                {item.brand} <span>{item.count}</span>
              </button>
            ))}
          </div>
        </div>}
      </div>
      <FeedStatus feed={feed} />
      {hiddenScope.length > 0 && <div className="hidden-note">
        <p><strong>{hiddenScope.length} video di luar topik HP</strong> disembunyikan, misalnya jam tangan, TV, atau aksesori.{" "}
          <button type="button" aria-expanded={showHidden} aria-controls={hiddenId} onClick={() => setShowHidden(!showHidden)}>
            {showHidden ? "Sembunyikan lagi" : "Lihat daftarnya"}
          </button>
        </p>
        {showHidden && <ul className="hidden-list" id={hiddenId}>
          {hiddenScope.map((video) => <li key={video.id}><b>{video.creator}</b>
            <a className="inline-link" href={video.url} target="_blank" rel="noopener noreferrer">{video.title}</a></li>)}
        </ul>}
      </div>}
      {page.length ? (sort === "views" && !fallback
        ? <section className="day-group" aria-labelledby="by-views">
          <h2 className="day-title" id="by-views">Tayangan terbanyak<span>{period} hari terakhir</span></h2>
          <div className="video-list">{page.map((video) => <VideoCard key={video.id} review={video} brand={video.brand} layout="horizontal" />)}</div>
        </section>
        : groupByDay(page, now).map((group) => (
          <section className="day-group" key={group.key} aria-labelledby={"hari-" + group.key}>
            <h2 className="day-title" id={"hari-" + group.key}>{group.title}<span>{group.detail}</span></h2>
            <div className="video-list">{group.videos.map((video) => <VideoCard key={video.id} review={video} brand={video.brand} layout="horizontal" showDate={false} />)}</div>
          </section>
        )))
        : <div className="day-group"><Empty title="Belum ada ulasan HP untuk pilihan ini" icon={Clock3}
          action={!fallback && period === "7"
            ? <Button variant="secondary" onClick={() => update(() => setPeriod("30"))}>Lihat 30 hari terakhir</Button>
            : <Button variant="secondary" onClick={() => update(() => { setCreator(""); setBrand(""); })}>Tampilkan semua kreator</Button>}>
          Coba periode yang lebih panjang atau tampilkan semua kreator.
        </Empty></div>}
      {visible.length > page.length && <div className="load-more">
        <Button variant="secondary" onClick={() => setLimit(limit + pageSize)}>Muat lebih banyak video</Button>
      </div>}
      {discussed.length > 0 && <DiscussedPhones phones={discussed} />}
      <p className="channels-note">
        Kanal yang dipantau: {creators.map((item) => item.name).join(", ")}.
        {feed.updatedAt && " Data terakhir diambil " + formatTime(feed.updatedAt) + "."}
      </p>
    </>
  );
}

function DiscussedPhones({ phones }: { phones: Phone[] }) {
  return (
    <section className="discussed" aria-labelledby="discussed-title">
      <div>
        <h2 id="discussed-title">HP di katalog yang ikut dibahas</h2>
        <p>Disebut di ulasan pada daftar ini. Buka untuk cek spesifikasi dan harga.</p>
      </div>
      <div className="discussed-links">
        {phones.map((phone) => <Link key={phone.slug} href={"/phones/" + phone.slug}>{phone.name}<ArrowRight size={15} aria-hidden="true" /></Link>)}
      </div>
    </section>
  );
}
