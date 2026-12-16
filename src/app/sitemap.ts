import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { brandConfig } from "@/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = brandConfig.domain.replace(/\/$/, "");
  const lastModified = "2026-12-16";

  return siteConfig.allPublicRoutes.map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
