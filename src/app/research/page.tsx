import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { RESEARCH_PAPERS } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";
import { ResearchList } from "@/components/ResearchList";

export const metadata: Metadata = buildPageMetadata({
  title: "Research & Alignment",
  description:
    "Setica AI research across test-time reasoning, unified multimodal tokenization, modular AI accelerators, and agent safety.",
  path: "/research",
  keywords: ["Setica Research", "AI alignment", "multimodal research"],
});

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Research &amp; Safety
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Advancing multimodal reasoning and safe silicon
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          Our research spans test-time compute scaling, unified multimodal
          tokenization, modular AI accelerators, and agent safety.
        </p>
      </div>

      <ResearchList papers={RESEARCH_PAPERS} />

      <div className="mt-12 compute-surface rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 shrink-0">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">
            Responsible Scaling &amp; Alignment
          </h3>
          <p className="mt-1.5 text-sm text-slate-400 leading-relaxed max-w-3xl">
            Every Setica model release undergoes automated red-teaming,
            capability gating, and sandboxed tool verification before reaching
            production APIs.
          </p>
        </div>
      </div>
    </div>
  );
}
