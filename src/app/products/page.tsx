"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/catalog";

type Filter = "All" | "SaaS App" | "Consumer App";

export default function ProductsPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible: ProductItem[] =
    filter === "All"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.kind === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            SaaS &amp; Consumer Products
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            AI products built for teams and everyday creators
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Whether you are automating enterprise engineering workflows or
            brainstorming in real-time voice, Setica turns frontier models into
            focused software.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "SaaS App", "Consumer App"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === tab
                  ? "bg-white text-obsidian-950"
                  : "border hairline-divider bg-obsidian-900 text-slate-300 hover:text-white"
              }`}
            >
              {tab === "All" ? "All Products" : `${tab}s`}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <section
            key={product.id}
            id={product.id}
            className="compute-surface compute-surface-hover rounded-2xl p-6 flex flex-col justify-between scroll-mt-24"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  {product.kind}
                </span>
                <span className="rounded-full border hairline-divider bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {product.status}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-semibold text-white">
                {product.name}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-slate-200">
                {product.tagline}
              </p>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                {product.description}
              </p>

              <ul className="mt-5 space-y-2 border-t hairline-divider pt-4">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t hairline-divider">
              <Link
                href="/company"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-sky-300 transition-colors"
              >
                {product.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
