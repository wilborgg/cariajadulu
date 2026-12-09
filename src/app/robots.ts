import type { MetadataRoute } from "next";
import { shouldIndex, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: shouldIndex ? "/" : undefined, disallow: shouldIndex ? undefined : "/" },
    sitemap: shouldIndex ? siteUrl + "/sitemap.xml" : undefined };
}
