import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/catalog";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — Frontier AI & Custom Silicon`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#05070B",
    theme_color: "#05070B",
    icons: [
      {
        src: "/brand/setica-icon.png",
        sizes: "1254x1254",
        type: "image/png",
      },
    ],
  };
}
