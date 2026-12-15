import type { MetadataRoute } from "next";

const siteUrl = "https://www.gsobridalstudio.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/verify-student"
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
