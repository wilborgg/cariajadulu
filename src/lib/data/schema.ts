import { z } from "zod";

export const needKeys = [
  "gaming", "photography", "content-creator", "daily-driver",
  "battery-life", "flagship", "best-value", "compact",
] as const;

export const brands = [
  "Apple", "Samsung", "Xiaomi", "POCO", "Redmi", "OPPO", "Vivo", "Realme",
  "Infinix", "Tecno", "ASUS", "Nothing", "Google Pixel", "OnePlus", "Honor",
  "Advan", "Itel", "Nubia", "Motorola", "iQOO",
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
    src: z.union([
      z.string().regex(/^\/images\/[a-z0-9/-]+\.(svg|webp)$/),
      z.string().regex(/^https:\/\/fdn2\.gsmarena\.com\/vv\/bigpic\/[a-z0-9._-]+\.jpg$/),
      // Foto resmi Advan, untuk HP Advan yang tidak ada di GSMArena.
      z.string().regex(/^https:\/\/advandigital\.com\/wp-content\/uploads\/\d{4}\/\d{2}\/[a-z0-9._-]+\.(png|jpg|webp)$/),
    ]),
    alt: z.string().min(1),
    credit: z.string().min(1),
    sourceUrl: z.url({ protocol: /^https$/, hostname: /^(www\.gsmarena\.com|advandigital\.com)$/ }).optional(),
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

export const model3dSchema = z.object({
  poster: z.string().regex(/^\/images\/models\/[a-z0-9-]+\.webp$/),
  front: z.string().regex(/^\/images\/models\/[a-z0-9-]+-front\.webp$/).optional(),
  slug: slugSchema,
  uid: z.string().regex(/^[a-f0-9]{32}$/),
  title: z.string().min(1),
  author: z.string().min(1),
  authorUrl: z.url({ protocol: /^https$/, hostname: /^sketchfab\.com$/ }),
  modelUrl: z.url({ protocol: /^https$/, hostname: /^sketchfab\.com$/ }),
  license: z.literal("CC BY 4.0"),
  licenseUrl: z.url({ protocol: /^https$/, hostname: /^creativecommons\.org$/ }),
  checkedAt: z.iso.date(),
});

export const recommendationRoles = ["utama", "alternatif", "disinggung"] as const;
export const recommendationSchema = z.object({
  source: z.object({
    title: z.string().min(1),
    creator: z.string().min(1),
    url: z.url({ protocol: /^https$/, hostname: /^(www\.)?youtube\.com$/ }),
    videoId: videoIdSchema,
    summarizedAt: z.iso.date(),
  }),
  defaultCategory: z.string().min(1),
  categories: z.array(z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    label: z.string().min(1),
    labelEn: z.string().min(1),
    note: z.string().min(1).optional(),
    noteEn: z.string().min(1).optional(),
    picks: z.array(z.object({ slug: slugSchema, role: z.enum(recommendationRoles),
      noteEn: z.string().min(1), note: z.string().min(1) })),
  })).length(12),
}).refine((data) => data.categories.some((category) => category.id === data.defaultCategory))
  .refine((data) => new URL(data.source.url).searchParams.get("v") === data.source.videoId);

export type Phone = z.infer<typeof phoneSchema>;
export type Recommendations = z.infer<typeof recommendationSchema>;
export type Model3d = z.infer<typeof model3dSchema>;
export type Creator = z.infer<typeof creatorSchema>;
export type CuratedVideo = z.infer<typeof curatedVideo>;
export type Need = (typeof needKeys)[number];
