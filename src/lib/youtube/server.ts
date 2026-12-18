import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { z } from "zod";
import { creators, curated, demoSlugs } from "@/lib/data/catalog";
import { feedFromBatch, fetchVideoBatch, type Feed, type Review } from "./adapter";

const key = z.string().trim().min(1).safeParse(process.env.YOUTUBE_API_KEY);
const seconds = z.coerce.number().int().min(60).max(86400).catch(21600).parse(process.env.YOUTUBE_REVALIDATE_SECONDS);
const cachedBatch = unstable_cache(
  () => fetchVideoBatch(key.success ? key.data : "", creators),
  ["cari-aja-dulu:youtube-uploads-v2"],
  { revalidate: seconds },
);

export const curatedReviews: Review[] = curated.videos.filter((video) => video.platform === "YouTube").map((video) => ({
  ...video,
  id: video.videoId ?? video.url,
  views: null,
  thumbnail: video.videoId ? "https://i.ytimg.com/vi/" + video.videoId + "/hqdefault.jpg" : null,
}));

// cache() membuat layout dan halaman Trending memakai satu hasil yang sama dalam satu render.
export const getFeed = cache(async (): Promise<Feed> => {
  if (!key.success) return feedFromBatch(null, false, seconds);
  const batch = await cachedBatch().catch(() => null);
  const feed = feedFromBatch(batch, true, seconds);
  const demoSet = new Set<string>(demoSlugs);
  return { ...feed, videos: feed.videos.filter((video) => video.phoneSlug !== null && demoSet.has(video.phoneSlug)) };
});
