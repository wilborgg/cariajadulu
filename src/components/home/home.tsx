import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, Camera, Gamepad2, GitCompareArrows, Play, Scan, Smartphone, Sparkles, Video, WalletCards } from "lucide-react";
import { PhoneSearch } from "@/components/phone/search";
import { PhoneCard } from "@/components/phone/card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/sections";
import { creators, curated, getPhone } from "@/lib/data/catalog";
import { budgets, needLabels } from "@/lib/data/labels";
import { needKeys } from "@/lib/data/schema";
import { curatedReviews, getFeed } from "@/lib/youtube/server";
import { ReviewShelf } from "./reviews";

const needIcons = {
  gaming: Gamepad2, photography: Camera, "content-creator": Video, "daily-driver": Smartphone,
  "battery-life": BatteryCharging, flagship: Sparkles, "best-value": WalletCards, compact: Scan,
};

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Sebelum Beli HP,<br /><span>Cari Aja Dulu.</span></h1>
        <p>Temukan HP yang sedang dibahas, lihat review dari kreator favoritmu, dan pilih smartphone yang paling sesuai dengan kebutuhanmu.</p>
        <PhoneSearch mode="hero" />
        <div className="hero-actions">
          <Button asChild variant="primary"><Link href="#sedang-dibahas">Lihat yang Sedang Dibahas <ArrowDown size={17} /></Link></Button>
          <Button asChild><Link href="/compare"><GitCompareArrows size={17} /> Bandingkan HP</Link></Button>
        </div>
      </div>
      <figure className="hero-art">
        <Image src="/images/hero-editorial.webp" alt="Ilustrasi editorial dua smartphone tanpa merek" fill preload
          sizes="(min-width: 1100px) 650px, (min-width: 800px) 52vw, 94vw" />
      </figure>
    </section>
  );
}

export async function HomeReviews() {
  return <ReviewShelf feed={await getFeed()} curated={curatedReviews} />;
}

export function TeamPicks() {
  return (
    <section className="section">
      <SectionHeader title="Sorotan Tim" text="Pilihan untuk menjelajahi spesifikasi dan rentang harga yang berbeda." href="/explore" action="Jelajahi katalog" />
      <div className="product-grid home-products">
        {curated.phones.map((pick) => {
          const phone = getPhone(pick.slug);
          return phone && <PhoneCard key={pick.slug} phone={phone} reason={pick.reason} date={pick.updatedAt} />;
        })}
      </div>
    </section>
  );
}

export function CreatorSpotlight() {
  return (
    <section className="section">
      <SectionHeader title="Kenali Kreatornya" text="Kanal teknologi yang menjadi sumber ulasan Cari Aja Dulu." />
      <div className="creator-grid">
        {creators.map((creator) => <a href={creator.url} key={creator.handle} target="_blank" rel="noopener noreferrer" className="creator-link">
          <Play size={20} aria-hidden="true" /><span><strong>{creator.name}</strong><small>{creator.handle}</small></span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>)}
      </div>
    </section>
  );
}

export function BrowseOptions() {
  return (
    <div className="section browse-layout">
      <section className="browse-panel">
        <SectionHeader title="Cari sesuai budget" text="Langsung lihat pilihan di rentang harga yang kamu inginkan." />
        <div className="budget-links">
          {Object.entries(budgets).map(([key, budget]) => <Link className="browse-link" href={"/explore?budget=" + key} key={key}>
            <span>{budget.label}</span><ArrowRight size={17} aria-hidden="true" />
          </Link>)}
        </div>
      </section>
      <section className="browse-panel">
        <SectionHeader title="Cari sesuai kebutuhan" text="Mulai dari cara kamu memakai HP sehari-hari." />
        <div className="needs-links">
          {needKeys.map((key) => {
            const Icon = needIcons[key];
            return <Link className="browse-link" key={key} href={"/explore?need=" + key}><Icon size={19} aria-hidden="true" /><span>{needLabels[key]}</span></Link>;
          })}
        </div>
      </section>
    </div>
  );
}
