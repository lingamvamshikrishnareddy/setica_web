import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { SITE_CONFIG, STACK_LAYERS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Company",
  description:
    "About Setica — building full-stack AI from custom silicon and GPU superclusters to frontier models and apps.",
};

export default function CompanyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Company
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Vertical integration for the intelligence era
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
          Setica is an AI research, compute, and product company building every
          layer required for reliable, fast, and accessible artificial
          intelligence—from custom SC-1000 silicon and GPU clusters to frontier
          models, enterprise SaaS, and consumer applications.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {STACK_LAYERS.map((layer) => (
          <div key={layer.step} className="compute-surface rounded-2xl p-6">
            <span className="font-mono text-xs text-sky-400">
              PILLAR {layer.step}
            </span>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {layer.title}
            </h2>
            <p className="mt-1 text-xs font-mono text-slate-400">
              {layer.subtitle}
            </p>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {layer.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 compute-surface rounded-3xl p-8 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-3">
          <h2 className="text-2xl font-semibold text-white">
            Partner with {SITE_CONFIG.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            For enterprise SaaS deployments, dedicated SC-1000 or GPU cluster
            reservations, or research collaborations, reach our team directly.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-sky-100 transition-colors"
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
