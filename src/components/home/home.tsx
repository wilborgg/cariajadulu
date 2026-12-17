import Link from "next/link";
import { ArrowDown, ArrowRight, BatteryCharging, Camera, Gamepad2, Scan, Smartphone, Sparkles, Video, WalletCards } from "lucide-react";
import { PhoneSearch } from "@/components/phone/search";
import { OpenComparisonButton } from "@/components/phone/actions";
import { Text } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/sections";
import { budgetShortLabels, budgets, englishBudgets, englishNeeds, englishShortBudgets, needLabels, type Budget } from "@/lib/data/labels";
import { needKeys } from "@/lib/data/schema";
import { curatedReviews, getFeed } from "@/lib/youtube/server";
import { ReviewShelf } from "./reviews";

const needIcons = {
  gaming: Gamepad2, photography: Camera, "content-creator": Video, "daily-driver": Smartphone,
  "battery-life": BatteryCharging, flagship: Sparkles, "best-value": WalletCards, compact: Scan,
};

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <h1 id="hero-title"><Text copy={["Sebelum Beli HP,", "Before You Buy,"]} /><br /><span>Cari Aja Dulu.</span></h1>
      <p><Text copy={["Temukan HP yang sedang dibahas, lihat review dari kreator favoritmu, dan pilih smartphone yang paling sesuai dengan kebutuhanmu.",
        "Discover the phones people are talking about, watch reviews from your favorite creators, and choose one that fits your needs."]} /></p>
      <PhoneSearch mode="hero" />
      <div className="hero-start">
        <p className="hero-start-label" id="hero-budget-label"><Text copy={["Atau mulai dari budget", "Or start with a budget"]} /></p>
        <div className="hero-budget-grid" role="group" aria-labelledby="hero-budget-label">
          {(Object.keys(budgets) as Budget[]).map((key) => <Button asChild key={key}>
            <Link href={"/explore?budget=" + key}><Text copy={[budgetShortLabels[key], englishShortBudgets[key]]} /></Link>
          </Button>)}
        </div>
      </div>
      <div className="hero-actions">
        <Button asChild variant="primary"><Link href="#sedang-dibahas"><Text copy={["Lihat yang Sedang Dibahas", "See What’s Trending"]} /> <ArrowDown size={17} aria-hidden="true" /></Link></Button>
        <OpenComparisonButton />
      </div>
    </div>
    <aside className="hero-finder" aria-labelledby="hero-finder-title">
      <span className="hero-finder-icon"><Sparkles size={25} aria-hidden="true" /></span>
      <h2 id="hero-finder-title"><Text copy={["Belum tahu mau beli apa?", "Unsure which phone to buy?"]} /></h2>
      <p><Text copy={["Pilih budget dan kebutuhanmu untuk menemukan HP yang cocok.", "Choose your budget and how you use your phone to find a match."]} /></p>
      <Button asChild variant="primary"><Link href="/smart-finder"><Text copy={["Coba Smart Finder", "Try Smart Finder"]} /><ArrowRight size={17} aria-hidden="true" /></Link></Button>
    </aside>
  </section>;
}

export async function HomeReviews() {
  return <ReviewShelf feed={await getFeed()} curated={curatedReviews} />;
}

export function BrowseOptions() {
  return <div className="section browse-layout">
    <section className="browse-panel">
      <SectionHeader title={["Cari sesuai budget", "Browse by budget"]} text={["Langsung lihat pilihan di rentang harga yang kamu inginkan.", "See phones in your price range."]} />
      <div className="budget-links">
        {(Object.keys(budgets) as Budget[]).map((key) => <Link className="browse-link" href={"/explore?budget=" + key} key={key}>
          <span><Text copy={[budgets[key].label, englishBudgets[key]]} /></span><ArrowRight size={17} aria-hidden="true" />
        </Link>)}
      </div>
    </section>
    <section className="browse-panel">
      <SectionHeader title={["Cari sesuai kebutuhan", "Browse by needs"]} text={["Mulai dari cara kamu memakai HP sehari-hari.", "Start with the way you use your phone."]} />
      <div className="needs-links">
        {needKeys.map((key) => {
          const Icon = needIcons[key];
          return <Link className="browse-link" key={key} href={"/explore?need=" + key}><Icon size={19} aria-hidden="true" /><span><Text copy={[needLabels[key], englishNeeds[key]]} /></span></Link>;
        })}
      </div>
    </section>
  </div>;
}
