import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

// Served at /sitemap.xml. No lastModified: Cache Components rejects new Date()
// during prerender, and a hardcoded date that never moves is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/work-with-me`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
