import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/models",
    "/compute",
    "/platform",
    "/products",
    "/research",
    "/company",
    "/news",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/news" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
