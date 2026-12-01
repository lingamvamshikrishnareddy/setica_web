import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { SITE_CONFIG, STACK_LAYERS } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Company & Vision",
  description:
    "About Setica (Setica Technologies) — building frontier AI models across text, image, video, voice, vision, and custom silicon.",
  path: "/company",
  keywords: ["Setica Technologies", "about Setica"],
});

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Company
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Full-stack intelligence from silicon to software
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          Setica builds frontier multimodal AI across text, image, video, voice,
          and vision—paired with a unified developer API and modular AI chips.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border hairline-divider bg-[#020617]">
        <Image
          src="/brand/setica-cover.png"
          alt="Setica — Build, Innovate, Scale"
          width={1768}
          height={525}
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {STACK_LAYERS.map((layer) => (
          <Link
            key={layer.step}
            href={layer.href}
            className="compute-surface compute-surface-hover rounded-2xl p-6"
          >
            <span className="font-mono text-xs text-emerald-400">
              PILLAR {layer.step}
            </span>
            <h2 className="mt-2 text-lg font-semibold text-white">
              {layer.title}
            </h2>
            <p className="mt-1 text-xs font-mono text-slate-500">
              {layer.subtitle}
            </p>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              {layer.detail}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-12 compute-surface rounded-2xl p-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-2">
          <h2 className="text-xl font-semibold text-white">
            Partner with {SITE_CONFIG.name}
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            For API access, enterprise pilots, or silicon collaborations, reach
            our team directly.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-emerald-100 transition-colors"
          >
            <Mail className="h-4 w-4" />
            {SITE_CONFIG.email}
          </a>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full border hairline-divider px-4 py-2.5 text-sm font-medium text-white hover:bg-white/5"
          >
            Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
