import { Text } from "@/components/layout/locale";
import type { Metadata } from "next";
import { Suspense } from "react";
import { BrowseOptions, Hero, HomeReviews } from "@/components/home/home";
import { RecommendationShelf } from "@/components/home/recommendations";
import { ComparisonTray } from "@/components/phone/actions";
import { SectionHeader } from "@/components/ui/sections";
import { homeTitle, pageMetadata } from "@/lib/site";

export const metadata: Metadata = { ...pageMetadata(homeTitle, "/"), title: { absolute: homeTitle } };

export default function Home() {
  return <div className="wrap home">
    <Hero />
    <section className="section review-section" id="sedang-dibahas">
      <SectionHeader title={["Sedang Dibahas Kreator", "What creators are discussing"]} href="/trending" action={["Lihat semua ulasan", "See all reviews"]} />
      <Suspense fallback={<div className="skeleton review-skeleton" role="status"><Text copy={["Memuat ulasan kreator…", "Loading creator reviews…"]} /></div>}><HomeReviews /></Suspense>
    </section>
    <RecommendationShelf />
    <BrowseOptions />
    <ComparisonTray />
  </div>;
}
