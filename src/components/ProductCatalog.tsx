"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Search } from "lucide-react";
import type { ProductCategory, ProductItem, ProductStatus } from "@/data/catalog";

const CATEGORY_ORDER: ProductCategory[] = [
  "AI & Tech",
  "Business",
  "Finance",
  "Healthcare",
  "Industry",
  "Consumer",
  "Hardware",
];

const STATUS_STYLE: Record<ProductStatus, { dot: string; text: string }> = {
  Live: { dot: "bg-emerald-400", text: "text-emerald-300" },
  "Demo Ready": { dot: "bg-cyan-400", text: "text-cyan-300" },
  "Early Access": { dot: "bg-sky-400", text: "text-sky-300" },
  "In Dev": { dot: "bg-amber-400", text: "text-amber-300" },
};

interface ProductCatalogProps {
  products: ProductItem[];
  title?: string;
  subtitle?: string;
  badgeText?: string;
}

export function ProductCatalog({
  products,
  title = "Our Product Ecosystem",
  subtitle = "Focused AI platforms, developer tools, and intelligent software powered by Setica.",
  badgeText,
}: ProductCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");

  const categories = useMemo(() => {
    const counts = new Map<ProductCategory, number>();
    for (const item of products) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return CATEGORY_ORDER.filter((cat) => (counts.get(cat) ?? 0) > 0).map((cat) => ({
      name: cat,
      count: counts.get(cat) ?? 0,
    }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [products, query, selectedCategory]);

  const liveCount = useMemo(
    () =>
      products.filter(
        (p) => p.status === "Live" || p.status === "Demo Ready"
      ).length,
    [products]
  );

  return (
    <div>
      {/* Clean Hero Header */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-20 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{badgeText ?? `${liveCount} live & demo-ready`}</span>
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl gemini-text-gradient">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          <div className="text-center">
            <div className="text-3xl font-bold tracking-tight text-emerald-400">
              {products.length}
            </div>
            <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-slate-500">
              Products
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold tracking-tight text-cyan-400">
              {liveCount}
            </div>
            <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-slate-500">
              Live / Demo Ready
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold tracking-tight text-sky-400">
              {categories.length}
            </div>
            <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-slate-500">
              Categories
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Search & Category Filter Bar */}
      <div className="sticky top-16 z-30 border-y hairline-divider bg-obsidian-950/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border hairline-divider bg-white/[0.04] px-3.5 py-2 w-full sm:w-80 focus-within:border-emerald-400/40 transition-colors">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                aria-label="Search products"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            <span className="text-xs font-mono text-slate-400">
              {filtered.length} of {products.length} products
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors border ${
                selectedCategory === "All"
                  ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              }`}
            >
              <span>All</span>
              <span className="rounded px-1.5 py-0.5 text-[10px] bg-white/10">
                {products.length}
              </span>
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors border ${
                    active
                      ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="rounded px-1.5 py-0.5 text-[10px] bg-white/10">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Minimal Card Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="compute-surface rounded-2xl p-12 text-center">
            <p className="text-sm text-slate-400">
              No products match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 rounded-lg border hairline-divider px-4 py-2 text-xs font-medium text-white hover:bg-white/5"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const st = STATUS_STYLE[item.status];
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="compute-surface compute-surface-hover rounded-2xl p-6 flex flex-col justify-between scroll-mt-36"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {item.sublabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium ${st.text}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {item.status}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-semibold text-white">
                      {item.name}
                    </h2>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t hairline-divider flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-500">
                      {item.category}
                    </span>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        {item.ctaLabel ?? "Open Demo"}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-emerald-300 transition-colors"
                      >
                        {item.ctaLabel ?? "Explore"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
