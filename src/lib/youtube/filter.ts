import { z } from "zod";
import type { Review } from "./adapter";

export const videoFilters = z.object({
  period: z.enum(["7", "30"]).catch("7"),
  sort: z.enum(["newest", "views"]).catch("newest"),
  creator: z.string().max(100).catch(""),
});

export function filterVideos(videos: Review[], input: z.infer<typeof videoFilters>, now = Date.now()) {
  return videos.filter((video) => {
    const elapsed = now - Date.parse(video.publishedAt);
    return elapsed >= 0 && elapsed <= Number(input.period) * 86_400_000 &&
      (!input.creator || video.creator === input.creator);
  }).sort((a, b) => {
    const byDate = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
    if (input.sort === "newest") return byDate;
    return (b.views ?? -1) - (a.views ?? -1) || byDate;
  });
}
