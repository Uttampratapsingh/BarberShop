import type { MetadataRoute } from "next";

const siteUrl = "https://www.gsobridalstudio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { path: "", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/about-us", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/our-work", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/courses", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/contact-us", changeFrequency: "monthly" as const, priority: 0.8 }
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency,
    priority,
    lastModified: "2026-12-15"
  }));
}
