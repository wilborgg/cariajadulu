import { z } from "zod";

export const needKeys = [
  "gaming", "photography", "content-creator", "daily-driver",
  "battery-life", "flagship", "best-value", "compact",
] as const;

export const brands = [
  "Apple", "Samsung", "Xiaomi", "POCO", "Redmi", "OPPO", "Vivo", "Realme",
  "Infinix", "Tecno", "ASUS", "Nothing", "Google Pixel", "OnePlus", "Honor",
] as const;

export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80);
const sourceSchema = z.object({
  name: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
  checkedAt: z.iso.date(),
  note: z.string().optional(),
});
const text = z.string().min(1).nullable();
const amount = z.number().int().positive().nullable();

export const phoneSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  name: z.string().min(1),
  brand: z.enum(brands),
  aliases: z.array(z.string().min(1)),
  releaseDate: z.iso.date().nullable(),
  priceIdr: amount,
  priceSource: sourceSchema.nullable(),
  specs: z.object({
    chipset: text, cpu: text, gpu: text, ramGb: amount, storageGb: amount,
    display: text, resolution: text, refreshHz: amount, rearCamera: text,
    frontCamera: text, batteryMah: amount, chargingW: amount, os: text,
    connectivity: text, weightG: z.number().positive().nullable(), ipRating: text,
  }),
  specSource: sourceSchema,
  needs: z.array(z.enum(needKeys)),
  image: z.object({
    src: z.string().regex(/^\/images\/[a-z0-9/-]+\.(svg|webp)$/),
    alt: z.string().min(1),
    credit: z.string().min(1),
  }),
  dataStatus: z.enum(["terverifikasi", "perlu verifikasi", "contoh"]),
}).refine(({ priceIdr, priceSource }) => (priceIdr === null) === (priceSource === null), {
  message: "Harga terisi harus disertai sumber.",
});

export const creatorSchema = z.object({
  name: z.string().min(1),
  handle: z.string().regex(/^@[a-zA-Z0-9_.-]+$/),
  url: z.url({ protocol: /^https$/, hostname: /^(www\.)?youtube\.com$/ }),
  channelId: z.string().regex(/^UC[A-Za-z0-9_-]{22}$/).nullable(),
});

export const videoIdSchema = z.string().regex(/^[A-Za-z0-9_-]{11}$/);
const curatedVideo = z.object({
  platform: z.enum(["YouTube", "TikTok"]),
  title: z.string().min(1),
  creator: z.string().min(1),
  url: z.url({ protocol: /^https$/, hostname: /^(www\.)?(youtube\.com|tiktok\.com)$/ }),
  videoId: videoIdSchema.nullable(),
  phoneSlug: slugSchema.nullable(),
  publishedAt: z.iso.date(),
  curatedAt: z.iso.date(),
}).refine((video) => {
  const url = new URL(video.url);
  return video.platform === "TikTok"
    ? /tiktok\.com$/.test(url.hostname) && video.videoId === null
    : /youtube\.com$/.test(url.hostname) && url.searchParams.get("v") === video.videoId;
});

export const curatedSchema = z.object({
  phones: z.array(z.object({ slug: slugSchema, reason: z.string().min(1), updatedAt: z.iso.date() })).max(10),
  videos: z.array(curatedVideo),
});

export type Phone = z.infer<typeof phoneSchema>;
export type Creator = z.infer<typeof creatorSchema>;
export type CuratedVideo = z.infer<typeof curatedVideo>;
export type Need = (typeof needKeys)[number];
