import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Battery, Check, Cpu, Play, Smartphone } from "lucide-react";
import { PhoneSearch } from "@/components/phone/search";
import { CompareIcon } from "@/components/ui/icons";
import { creators, getPhone, phones } from "@/lib/data/catalog";
import { formatNumber, formatPrice, needLabels } from "@/lib/data/labels";
import { recommend } from "@/lib/finder/recommend";
import type { Feed, Review } from "@/lib/youtube/adapter";
import { isFallback } from "@/lib/youtube/filter";
import { splitByTopic } from "@/lib/youtube/topics";
import { CreatorPicks } from "./recommendations";
import { VideoRail } from "./reviews";
import { StartPicker } from "./start-picker";

const monthYear = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" });
const millions = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2, roundingMode: "trunc" });

function priceChecked() {
  const months = [...new Set(phones.flatMap((phone) => phone.priceSource ? [monthYear.format(new Date(phone.priceSource.checkedAt))] : []))];
  return months.length === 1 ? months[0] : null;
}

function HeroVisual({ video }: { video: Review | undefined }) {
  const finder = recommend(phones, { budget: 5_000_000, need: "gaming", brand: "", priorities: [], storage: 0 }).slice(0, 3);
  const phone = getPhone("samsung-galaxy-s26-ultra") ?? phones.find((item) => item.needs.includes("gaming") && item.priceIdr !== null);
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="float-card float-finder">
        <div className="float-top"><span className="float-tag">Smart Finder</span><span>Langkah 3 dari 3</span></div>
        <div><p className="float-heading">Rekomendasi untukmu</p><p className="float-sub">Budget {formatPrice(5_000_000)} · Gaming</p></div>
        <ul className="float-list">
          {finder.map(({ phone: match }) => (
            <li key={match.slug}><Smartphone size={18} /><div><strong>{match.name}</strong><small>{formatPrice(match.priceIdr)}</small></div>
              <span className="float-check"><Check size={14} strokeWidth={2.5} /></span></li>
          ))}
        </ul>
      </div>
      {video && <div className="float-card float-video">
        <div className="video-thumb">
          {video.thumbnail && <Image src={video.thumbnail} alt="" fill unoptimized sizes="212px" />}
          <span className="video-play"><Play size={14} fill="currentColor" /></span>
        </div>
        <p className="video-meta"><span className="video-creator">{video.creator}</span><span>· {shortDate.format(new Date(video.publishedAt))}</span></p>
        <p className="float-title">{video.title}</p>
        {video.views !== null && <p className="float-sub">{formatNumber(video.views)} tayangan</p>}
      </div>}
      {phone && <div className="float-card float-phone">
        <div className="float-row"><strong>{phone.name}</strong>
          {phone.priceIdr !== null && <span className="float-price">Rp{millions.format(phone.priceIdr / 1_000_000)} jt</span>}</div>
        <ul>
          {phone.specs.chipset && <li><Cpu size={15} />{phone.specs.chipset}</li>}
          {phone.specs.batteryMah !== null && <li><Battery size={15} />{formatNumber(phone.specs.batteryMah)} mAh{phone.specs.storageGb !== null && " · " + phone.specs.storageGb + " GB"}</li>}
        </ul>
        <div className="float-tags">{phone.needs.slice(0, 2).map((need) => <span key={need}>{needLabels[need]}</span>)}</div>
      </div>}
      <div className="float-note"><span><CompareIcon size={17} /></span>Bandingkan sampai 3 HP berdampingan</div>
    </div>
  );
}

const examples = ["samsung-galaxy-s26-ultra", "apple-iphone-17", "apple-iphone-duo", "samsung-galaxy-s26-plus"];

function Hero({ video }: { video: Review | undefined }) {
  const checked = priceChecked();
  const tries = examples.flatMap((slug) => { const phone = getPhone(slug); return phone ? [phone] : []; });
  return (
    <section className="wrap home-hero" aria-labelledby="hero-title">
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="hero-badge"><span className="hero-badge-dot" aria-hidden="true" />
            {phones.length} HP · {creators.length} kreator{checked && " · harga dicek " + checked}</p>
          <h1 className="hero-title" id="hero-title">HP viral belum tentu paling cocok.</h1>
          <p className="hero-lead">Bandingkan spesifikasi, tonton ulasan kreator, dan temukan HP yang pas dengan budget dan kebutuhanmu.</p>
          <div className="hero-search"><PhoneSearch mode="hero" /></div>
          {tries.length > 0 && <p className="hero-try"><span>Coba cari:</span>
            {tries.map((phone) => <Link key={phone.slug} className="hero-chip" href={"/explore?" + new URLSearchParams({ q: phone.name })}>{phone.name}</Link>)}
          </p>}
          <div className="hero-actions">
            <Link className="pill-cta" href="/smart-finder">Coba Smart Finder<span className="pill-cta-icon"><ArrowRight size={17} aria-hidden="true" /></span></Link>
            <Link className="ghost-cta" href="/trending">Lihat yang lagi dibahas</Link>
          </div>
        </div>
        <HeroVisual video={video} />
      </div>
    </section>
  );
}

function FinderTeaser() {
  return (
    <section className="wrap home-section" aria-labelledby="finder-title">
      <div className="block-head block-head-center">
        <div>
          <h2 id="finder-title">Bingung pilih? Jawab 3 pertanyaan.</h2>
          <p>Smart Finder menyaring katalog sesuai jawabanmu dan menjelaskan kenapa tiap HP cocok.</p>
        </div>
      </div>
      <ol className="finder-teaser">
        <li className="teaser-step">
          <div className="teaser-step-head"><span className="step-number" aria-hidden="true">1</span><h3>Budget maksimal</h3></div>
          <p>Pilih batas harga, atau ketik angkamu sendiri.</p>
          <div className="teaser-sample" aria-hidden="true">
            {["Rp2 jt", "Rp3 jt", "Rp5 jt", "Rp8 jt", "Rp12 jt", "Rp25 jt"].map((label) => <span key={label} className="sample-chip" data-on={label === "Rp5 jt" || undefined}>{label}</span>)}
            <span className="sample-chip sample-wide">Atau ketik budget, misalnya 4.500.000</span>
          </div>
        </li>
        <li className="teaser-step">
          <div className="teaser-step-head"><span className="step-number" aria-hidden="true">2</span><h3>Kebutuhan utama</h3></div>
          <p>Gaming, kamera, baterai, atau buat sehari-hari.</p>
          <div className="teaser-sample teaser-sample-grid" aria-hidden="true">
            {["Gaming", "Fotografi", "Harian", "Baterai besar"].map((label) => <span key={label} className="sample-chip" data-on={label === "Gaming" || undefined}>{label}</span>)}
          </div>
        </li>
        <li className="teaser-step">
          <div className="teaser-step-head"><span className="step-number" aria-hidden="true">3</span><h3>Preferensi tambahan</h3></div>
          <p>Merek, penyimpanan minimal, dan prioritas. Boleh dilewati.</p>
          <div className="teaser-sample" aria-hidden="true">
            <span className="sample-chip sample-row">Merek <b>Semua merek</b></span>
            <span className="sample-chip sample-row">Penyimpanan <b>Min. 128 GB</b></span>
            {["Kamera", "Baterai", "Layar"].map((label) => <span key={label} className="sample-chip sample-pill" data-on={label === "Kamera" || undefined}>{label}</span>)}
          </div>
        </li>
      </ol>
      <div className="teaser-cta">
        <Link className="pill-cta pill-cta-primary" href="/smart-finder">Mulai Smart Finder<span className="pill-cta-icon"><ArrowRight size={17} aria-hidden="true" /></span></Link>
      </div>
    </section>
  );
}

function ClosingBand() {
  return (
    <section className="wrap home-section" aria-labelledby="closing-title">
      <div className="cta-band">
        <h2 id="closing-title">Masih bingung? Cari aja dulu.</h2>
        <p>Jawab 3 pertanyaan singkat, kami saring dari {phones.length} HP di katalog.</p>
        <div className="hero-actions">
          <Link className="pill-cta" href="/smart-finder">Mulai Smart Finder<span className="pill-cta-icon"><ArrowRight size={17} aria-hidden="true" /></span></Link>
          <Link className="ghost-cta" href="/explore">Buka katalog</Link>
        </div>
      </div>
    </section>
  );
}

export function HomePage({ feed, curated }: { feed: Feed; curated: Review[] }) {
  const { shown } = splitByTopic(isFallback(feed) ? curated : feed.videos);
  const latest = [...shown].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))[0];
  return (
    <div className="home">
      <Hero video={latest} />
      <section className="wrap home-section" aria-labelledby="start-title">
        <div className="block-head">
          <div>
            <h2 id="start-title">Mau mulai dari budget atau kebutuhan?</h2>
            <p>Pilih salah satu, atau dua-duanya. Hasilnya langsung tersaring di katalog.</p>
          </div>
        </div>
        <StartPicker />
      </section>
      <VideoRail feed={feed} curated={curated} />
      <CreatorPicks />
      <FinderTeaser />
      <ClosingBand />
    </div>
  );
}
