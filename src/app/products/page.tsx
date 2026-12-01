import type { Metadata } from "next";
import { PRODUCTS } from "@/data/catalog";
import { ProductCatalog } from "@/components/ProductCatalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Setica's AI products, developer platform, autonomous agents, and custom AI silicon.",
};

export default function ProductsPage() {
  return (
    <ProductCatalog
      products={PRODUCTS}
      title="Setica AI Products"
      subtitle="Focused AI studios, developer APIs, autonomous agents, and custom silicon powering the Setica intelligence stack."
    />
  );
}
