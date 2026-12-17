import { Text } from "@/components/layout/locale";
import { ArrowUpRight } from "lucide-react";
import { RecommendationShelf } from "@/components/home/recommendations";
import { ReviewShelf } from "@/components/home/reviews";
import { PageIntro } from "@/components/ui/sections";
import { curated } from "@/lib/data/catalog";
import { formatDate } from "@/lib/data/labels";
import { pageMetadata } from "@/lib/site";
import { curatedReviews, getFeed } from "@/lib/youtube/server";

export const metadata = pageMetadata("Trending", "/trending");

export default async function TrendingPage() {
  const tiktok = curated.videos.filter((video) => video.platform === "TikTok");
  return <div className="wrap page">
    <PageIntro title={["Sedang Dibahas Kreator", "What creators are discussing"]} label="Trending"
      description={["Ikuti ulasan dari kreator yang dipilih. Cakupan video mengikuti kanal yang dikonfigurasi dan periode unggahan.", "Browse reviews from selected creators and filter by upload date."]} />
    <ReviewShelf feed={await getFeed()} curated={curatedReviews} mode="trending" />
    <RecommendationShelf />
    {tiktok.length > 0 && <section className="section">
      <h2><Text copy={["Video pilihan dari TikTok", "Selected TikTok videos"]} /></h2>
      <ul className="link-list">{tiktok.map((video) => <li key={video.url}>
        <a href={video.url} target="_blank" rel="noopener noreferrer">{video.title} <ArrowUpRight size={15} /></a>
        <p className="muted"><Text copy={["Kurasi tim", "Team picks"]} /> · {video.creator} · <Text copy={[formatDate(video.curatedAt), formatDate(video.curatedAt, "en")]} /></p>
      </li>)}</ul>
    </section>}
  </div>;
}
