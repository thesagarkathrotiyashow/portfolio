import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

// Served at /sitemap.xml. One page today; add entries here as routes appear.
// No lastModified: Cache Components rejects new Date() during prerender, and a
// hardcoded date that never moves is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
