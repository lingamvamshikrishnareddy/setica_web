import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AI_MODELS } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Models (Titanium 3B, Chitra, Drishya, Awaaz, Svar)",
  description:
    "Explore Setica's foundation models: Titanium 3B for text & reasoning, Chitra for images, Drishya for video, Awaaz for TTS, Svar for STT, and Setica Vision.",
  path: "/models",
  keywords: [
    "Titanium 3B",
    "Setica Chitra",
    "Setica Drishya",
    "Setica Awaaz",
    "Setica Svar",
  ],
});

export default function ModelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          AI Models
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          One model family for text, image, video, voice, and vision
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          Engineered for verifiable reasoning, studio-grade media synthesis, and
          sub-second live multimodal interaction.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {AI_MODELS.map((model) => (
          <section
            key={model.id}
            id={model.id}
            className="compute-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between scroll-mt-24"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  className={`bg-gradient-to-r ${model.accent} bg-clip-text text-transparent text-2xl font-semibold`}
                >
                  {model.name}
                </h2>
                <span className="rounded-full border hairline-divider bg-white/[0.03] px-3 py-0.5 font-mono text-xs text-slate-300">
                  {model.badge}
                </span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {model.tagline}
              </p>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                {model.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {model.modalities.map((mod) => (
                  <span
                    key={mod}
                    className="rounded-md border hairline-divider bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {mod}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2 border-t hairline-divider pt-4">
                {model.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border hairline-divider bg-black/35 p-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                {model.specs.map((spec) => (
                  <div key={spec.label}>
                    <div className="font-mono text-sm font-semibold text-emerald-300">
                      {spec.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {spec.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t hairline-divider flex items-center justify-between text-xs">
                <span className="font-mono text-slate-400">
                  {model.contextWindow} · {model.latency}
                </span>
                <Link
                  href="/platform"
                  className="inline-flex items-center gap-1 font-semibold text-white hover:text-emerald-300 transition-colors"
                >
                  Use in API <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
