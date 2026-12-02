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
    "/about",
    "/company",
    "/news",
    "/privacy",
    "/terms",
  ];

  const brandImages = [
    `${SITE_CONFIG.url}/brand/setica-cover.png`,
    `${SITE_CONFIG.url}/brand/setica-x-cover.png`,
    `${SITE_CONFIG.url}/brand/icon-512.png`,
    `${SITE_CONFIG.url}/brand/setica-icon.png`,
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/news" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/about" || route === "/models" ? 0.9 : 0.8,
    images: route === "" || route === "/about" ? brandImages : undefined,
  }));
}
