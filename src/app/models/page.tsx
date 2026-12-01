import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AI_MODELS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Models",
  description:
    "Explore Setica's frontier AI models: Setica Nexus 2, Nexus 2 Flash, Code 1, and Omni Perception.",
};

export default function ModelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          AI Models
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Frontier foundation models built on native compute
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
          From deep multi-step reasoning to sub-100ms real-time voice and
          repository-scale engineering, every Setica model is trained and
          quantized directly for our SC-1000 and GPU supercluster stack.
        </p>
      </div>

      <div className="mt-14 space-y-8">
        {AI_MODELS.map((model) => (
          <section
            key={model.id}
            id={model.id}
            className="compute-surface rounded-3xl p-6 sm:p-10 scroll-mt-24"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h2
                    className={`bg-gradient-to-r ${model.accent} bg-clip-text text-transparent text-2xl sm:text-3xl font-semibold`}
                  >
                    {model.name}
                  </h2>
                  <span className="rounded-full border hairline-divider bg-white/[0.04] px-3 py-0.5 font-mono text-xs text-slate-300">
                    {model.badge}
                  </span>
                </div>

                <p className="text-base font-medium text-white">
                  {model.tagline}
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {model.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {model.modalities.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-lg border hairline-divider bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {mod}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2.5 pt-2">
                  {model.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border hairline-divider bg-obsidian-950/80 p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b hairline-divider pb-3">
                    <span>SPECIFICATIONS</span>
                    <span>{model.contextWindow}</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {model.benchmarks.map((b) => (
                      <div
                        key={b.label}
                        className="flex items-center justify-between gap-4"
                      >
                        <span className="text-sm text-slate-300">{b.label}</span>
                        <span className="font-mono text-sm font-semibold text-sky-300">
                          {b.score}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t hairline-divider flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">
                    {model.latency}
                  </span>
                  <Link
                    href="/platform"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-sky-300 transition-colors"
                  >
                    Use in API <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
