import type { MetadataRoute } from "next";
import { mainLinks } from "@/components/layout/navigation";
import { phones } from "@/lib/data/catalog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...mainLinks.map(({ href }) => href), "/trending/rekomendasi", "/about", "/methodology", "/privacy", ...phones.map(({ slug }) => "/phones/" + slug)]
    .map((path) => ({ url: siteUrl + path }));
}
