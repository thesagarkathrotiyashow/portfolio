import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

// Served at /robots.txt. Pointing at the sitemap here means crawlers find it
// without waiting for a Search Console submission.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
