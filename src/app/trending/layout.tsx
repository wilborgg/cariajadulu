import type { ReactNode } from "react";
import { Clock3 } from "lucide-react";
import { TrendingTabs } from "@/components/home/trending-tabs";
import { creators } from "@/lib/data/catalog";
import { formatTime } from "@/lib/data/labels";
import { getFeed } from "@/lib/youtube/server";

export default async function TrendingLayout({ children }: { children: ReactNode }) {
  const feed = await getFeed();
  return (
    <div className="wrap">
      <header className="trending-head">
        <div>
          <h1>Lagi dibahas kreator</h1>
          <p>Ulasan HP terbaru dari {creators.length} kanal YouTube, plus rekomendasi kreator per rentang harga.</p>
        </div>
        {feed.updatedAt && <p className="trending-fresh"><Clock3 size={16} aria-hidden="true" />Diperbarui {formatTime(feed.updatedAt)}</p>}
      </header>
      <TrendingTabs />
      <div className="trending-body">{children}</div>
    </div>
  );
}
