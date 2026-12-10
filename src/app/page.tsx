import type { Metadata } from "next";
import { Suspense } from "react";
import { BrowseOptions, CreatorSpotlight, Hero, HomeReviews } from "@/components/home/home";
import { RecommendationShelf } from "@/components/home/recommendations";
import { ComparisonTray } from "@/components/phone/actions";
import { SectionHeader } from "@/components/ui/sections";
import { homeTitle, pageMetadata } from "@/lib/site";

export const metadata: Metadata = { ...pageMetadata(homeTitle, "/"), title: { absolute: homeTitle } };

export default function Home() {
  return <div className="wrap home">
    <Hero />
    <section className="section review-section" id="sedang-dibahas">
      <SectionHeader title="Sedang Dibahas Kreator" href="/trending" action="Lihat semua ulasan" />
      <Suspense fallback={<div className="skeleton review-skeleton" role="status">Memuat ulasan kreator…</div>}><HomeReviews /></Suspense>
    </section>
    <RecommendationShelf />
    <BrowseOptions />
    <CreatorSpotlight />
    <ComparisonTray />
  </div>;
}
