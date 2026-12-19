import { z } from "zod";
import type { Feed, Review } from "./adapter";

export const videoFilters = z.object({
  sort: z.enum(["newest", "views"]).catch("newest"),
  creator: z.string().max(100).catch(""),
});

// Daftar video selalu memakai unggahan 30 hari terakhir; pilihan 7/30 hari sudah dihapus.
export const periodDays = 30;

export function filterVideos<T extends Review>(videos: T[], input: z.infer<typeof videoFilters>, now = Date.now()): T[] {
  return videos.filter((video) => {
    const elapsed = now - Date.parse(video.publishedAt);
    return elapsed >= 0 && elapsed <= periodDays * 86_400_000 &&
      (!input.creator || video.creator === input.creator);
  }).sort((a, b) => {
    const byDate = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
    if (input.sort === "newest") return byDate;
    return (b.views ?? -1) - (a.views ?? -1) || byDate;
  });
}

// Periode dihitung dari waktu data terakhir diambil, sehingga hasil di server dan browser sama.
export const feedReference = (updatedAt: string | null) => updatedAt ? Date.parse(updatedAt) : Date.now();

// Saat YouTube belum terhubung atau gagal, halaman memakai video pilihan tim.
export const isFallback = (feed: Feed) => feed.state === "Unavailable" || feed.state === "Not Configured";
