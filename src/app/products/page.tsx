import type { Metadata } from "next";
import { PRODUCTS } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";
import { ProductCatalog } from "@/components/ProductCatalog";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Products",
  description:
    "Explore Setica's AI products, Setica Studio, Unified API, autonomous agents, and custom AI silicon.",
  path: "/products",
  keywords: ["Setica products", "Setica Studio", "Setica agents"],
});

export default function ProductsPage() {
  return (
    <ProductCatalog
      products={PRODUCTS}
      title="Setica AI Products"
      subtitle="Focused AI studios, developer APIs, autonomous agents, and custom silicon powering the Setica intelligence stack."
    />
  );
}
