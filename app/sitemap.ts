import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://donramith.vercel.app/", lastModified: new Date("2026-12-06"), changeFrequency: "weekly", priority: 1 }];
}
