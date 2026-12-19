import { describe, expect, it, vi } from "vitest";
import { creators } from "@/lib/data/catalog";
import { feedFromBatch, fetchVideoBatch } from "@/lib/youtube/adapter";
import { filterVideos } from "@/lib/youtube/filter";

const first = creators.slice(0, 1);
const videoId = "gqAuP7ffoOQ";
const date = new Date("2025-02-22T00:00:00Z");

describe("YouTube Data API dengan mock", () => {
  it("mengurai playlist, memvalidasi video dan memakai tayangan asli", async () => {
    const transport = vi.fn<typeof fetch>().mockImplementation(async (url, options) => {
      expect(options?.headers).toEqual({ "x-goog-api-key": "fixture" });
      const endpoint = new URL(String(url));
      expect(endpoint.searchParams.get("key")).toBeNull();
      if (endpoint.pathname.endsWith("/channels")) {
        expect(endpoint.searchParams.get("forHandle")).toBe("@GadgetIn");
        return Response.json({ items: [{ contentDetails: { relatedPlaylists: { uploads: "uploads-fixture" } } }] });
      }
      if (endpoint.pathname.endsWith("/playlistItems")) return Response.json({ items: [{ contentDetails: { videoId } }] });
      expect(endpoint.searchParams.get("id")).toBe(videoId);
      return Response.json({ items: [{ id: videoId, snippet: {
        title: "Review POCO X7 Pro Indonesia", channelTitle: "GadgetIn", publishedAt: "2025-02-20T00:00:00Z",
        thumbnails: { high: { url: "https://i.ytimg.com/vi/gqAuP7ffoOQ/hqdefault.jpg" } },
      }, statistics: { viewCount: "49" } }] });
    });
    const batch = await fetchVideoBatch("fixture", first, transport, date);
    expect(transport).toHaveBeenCalledTimes(3);
    expect(batch.videos[0]).toMatchObject({ id: videoId, views: 49, phoneSlug: "poco-x7-pro-5g" });
    expect(feedFromBatch(batch, true, 21600, date.valueOf())).toMatchObject({ state: "Connected" });
    expect(feedFromBatch(batch, true, 21600, date.valueOf() + 21601000)).toMatchObject({ state: "Stale" });
    expect(feedFromBatch(batch, true, 21600, date.valueOf() + 30 * 86_400_000)).toMatchObject({ state: "Unavailable" });
    expect(filterVideos(batch.videos, { sort: "views", creator: "" }, date.valueOf())).toHaveLength(1);
    expect(filterVideos(batch.videos, { sort: "newest", creator: "Kreator lain" }, date.valueOf())).toHaveLength(0);
    // Periode tetap 30 hari: video berumur 2 hari masih tampil, video yang lewat 30 hari tidak.
    expect(filterVideos(batch.videos, { sort: "newest", creator: "" }, date.valueOf() + 27 * 86_400_000)).toHaveLength(1);
    expect(filterVideos(batch.videos, { sort: "newest", creator: "" }, date.valueOf() + 29 * 86_400_000)).toHaveLength(0);
  });

  it("retry terbatas pada error sementara dan tidak mengulangi kuota habis", async () => {
    const unavailable = vi.fn<typeof fetch>().mockImplementation(async () => new Response(null, { status: 503 }));
    await expect(fetchVideoBatch("fixture", first, unavailable)).rejects.toThrow();
    expect(unavailable).toHaveBeenCalledTimes(2);
    const quota = vi.fn<typeof fetch>().mockImplementation(async () => Response.json({ error: { errors: [{ reason: "quotaExceeded" }] } }, { status: 403 }));
    await expect(fetchVideoBatch("fixture", first, quota)).rejects.toThrow();
    expect(quota).toHaveBeenCalledTimes(1);
    expect(feedFromBatch(null, true, 21600).state).toBe("Unavailable");
  });

  it("menghasilkan Not Configured dan tidak memanggil API saat key kosong", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    await expect(fetchVideoBatch("", first, fetchMock)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(feedFromBatch(null, false, 21600).state).toBe("Not Configured");
  });
});
