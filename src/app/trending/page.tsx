import { ArrowUpRight } from "lucide-react";
import { VideoBrowser } from "@/components/home/reviews";
import { curated } from "@/lib/data/catalog";
import { formatDate } from "@/lib/data/labels";
import { pageMetadata } from "@/lib/site";
import { curatedReviews, getFeed } from "@/lib/youtube/server";

export const metadata = pageMetadata("Trending", "/trending");

export default async function TrendingPage() {
  const tiktok = curated.videos.filter((video) => video.platform === "TikTok");
  return <>
    <VideoBrowser feed={await getFeed()} curated={curatedReviews} />
    {tiktok.length > 0 && <section className="section">
      <h2>Video pilihan dari TikTok</h2>
      <ul className="link-list">{tiktok.map((video) => <li key={video.url}>
        <a href={video.url} target="_blank" rel="noopener noreferrer">{video.title} <ArrowUpRight size={15} aria-hidden="true" /></a>
        <p className="muted">Kurasi tim · {video.creator} · {formatDate(video.curatedAt)}</p>
      </li>)}</ul>
    </section>}
  </>;
}
