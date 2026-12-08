import type { MetadataRoute } from "next";

const siteUrl = "https://www.gsobridalstudio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about-us",
    "/services",
    "/our-work",
    "/courses",
    "/contact-us"
  ].map((path) => ({
    url: `${siteUrl}${path}`
  }));
}
