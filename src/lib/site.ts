import type { Metadata } from "next";
import { z } from "zod";

export const siteName = "Cari Aja Dulu";
export const homeTitle = "Cari Aja Dulu — Temukan HP yang Cocok Buat Kamu";
export const description = "Temukan HP yang sedang dibahas, bandingkan spesifikasi smartphone, lihat review kreator teknologi, dan cari HP terbaik sesuai budget serta kebutuhanmu.";
const configuredUrl = z.url({ protocol: /^https?$/ }).safeParse(process.env.NEXT_PUBLIC_SITE_URL);
export const siteUrl = configuredUrl.success ? new URL(configuredUrl.data).origin : "http://localhost:3000";
export const shouldIndex = process.env.VERCEL_ENV !== "preview" && configuredUrl.success && siteUrl.startsWith("https://");

export function pageMetadata(title: string, path: string, summary = description): Metadata {
  return { title, description: summary, alternates: { canonical: path }, openGraph: {
    type: "website", title, siteName, locale: "id_ID", url: path, description: summary, images: ["/images/hero-editorial.webp"],
  } };
}
