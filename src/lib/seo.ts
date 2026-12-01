import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/catalog";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

/** Builds consistent per-route canonical, OpenGraph, and Twitter metadata. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle = false,
}: PageSeoOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_CONFIG.name}`;
  const canonicalUrl = path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...SITE_CONFIG.keywords, ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/brand/setica-x-cover.png",
          width: 1500,
          height: 500,
          alt: `${SITE_CONFIG.name} — Build, Innovate, Scale`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/setica-x-cover.png"],
    },
  };
}
