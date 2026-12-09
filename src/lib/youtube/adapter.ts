import { z } from "zod";
import { matchVideoPhone } from "@/lib/data/catalog";
import { videoIdSchema, type Creator } from "@/lib/data/schema";

const channels = z.object({
  items: z.array(z.object({ contentDetails: z.object({ relatedPlaylists: z.object({ uploads: z.string() }) }) })),
});
const playlist = z.object({ items: z.array(z.object({ contentDetails: z.object({ videoId: videoIdSchema }) })) });
const thumbnail = z.object({ url: z.url({ protocol: /^https$/, hostname: /^i\.ytimg\.com$/ }) });
const videos = z.object({
  items: z.array(z.object({
    id: videoIdSchema,
    snippet: z.object({
      title: z.string(), channelTitle: z.string(), publishedAt: z.iso.datetime(),
      thumbnails: z.object({ default: thumbnail.optional(), medium: thumbnail.optional(), high: thumbnail.optional() }),
    }),
    statistics: z.object({ viewCount: z.coerce.number().int().nonnegative().optional() }).optional(),
  })),
});

export type Review = {
  id: string;
  title: string;
  creator: string;
  url: string;
  thumbnail: string | null;
  views: number | null;
  publishedAt: string;
  phoneSlug: string | null;
  curatedAt: string | null;
};
export type Feed = { state: "Connected" | "Not Configured" | "Unavailable" | "Stale"; updatedAt: string | null; partial: boolean; videos: Review[] };
export type VideoBatch = { videos: Review[]; updatedAt: string; partial: boolean };

async function request<T>(transport: typeof fetch, key: string, path: string,
  params: Record<string, string>, schema: z.ZodType<T>): Promise<T> {
  const url = "https://www.googleapis.com/youtube/v3/" + path + "?" + new URLSearchParams(params);
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await transport(url, {
      headers: { "x-goog-api-key": key },
      signal: AbortSignal.timeout(2400),
      cache: "no-store",
    }).catch(() => null);
    if (response?.ok) return schema.parse(await response.json());
    if (response && (response.status < 500 && response.status !== 429)) throw new Error("YouTube menolak permintaan.");
  }
  throw new Error("YouTube tidak merespons.");
}

export async function fetchVideoBatch(key: string, creators: Creator[], transport: typeof fetch = fetch, now = new Date()): Promise<VideoBatch> {
  if (!key.trim()) throw new Error("Kunci YouTube belum dikonfigurasi.");
  const lists = await Promise.allSettled(creators.map(async (creator) => {
    const result = await request(transport, key, "channels", {
      part: "contentDetails", ...(creator.channelId ? { id: creator.channelId } : { forHandle: creator.handle }),
    }, channels);
    const uploads = result.items[0]?.contentDetails.relatedPlaylists.uploads;
    if (!uploads) throw new Error("Playlist kreator belum tersedia.");
    const entries = await request(transport, key, "playlistItems", { part: "contentDetails", playlistId: uploads, maxResults: "20" }, playlist);
    return entries.items.map((item) => item.contentDetails.videoId);
  }));
  const successfulLists = lists.filter((result) => result.status === "fulfilled");
  if (!successfulLists.length) throw new Error("Daftar unggahan tidak tersedia.");
  const ids = [...new Set(successfulLists.flatMap((result) => result.value))];
  const chunks: string[][] = [];
  for (let offset = 0; offset < ids.length; offset += 50) chunks.push(ids.slice(offset, offset + 50));
  const batches = await Promise.all(chunks.map((chunk) =>
    request(transport, key, "videos", { part: "snippet,statistics", id: chunk.join(",") }, videos),
  ));
  return {
    updatedAt: now.toISOString(),
    partial: successfulLists.length !== creators.length,
    videos: batches.flatMap((batch) => batch.items.map(({ id, snippet, statistics }) => ({
      id, title: snippet.title, creator: snippet.channelTitle, url: "https://www.youtube.com/watch?v=" + id,
      thumbnail: (snippet.thumbnails.high ?? snippet.thumbnails.medium ?? snippet.thumbnails.default)?.url ?? null,
      views: statistics?.viewCount ?? null, publishedAt: snippet.publishedAt,
      phoneSlug: matchVideoPhone(snippet.title), curatedAt: null,
    }))),
  };
}

export function feedFromBatch(batch: VideoBatch | null, configured: boolean, seconds: number, now = Date.now()): Feed {
  const age = batch ? now - Date.parse(batch.updatedAt) : Infinity;
  if (!batch || age >= 30 * 86_400_000) {
    return { state: configured ? "Unavailable" : "Not Configured", updatedAt: null, partial: false, videos: [] };
  }
  return { ...batch, state: age > seconds * 1000 ? "Stale" : "Connected" };
}
