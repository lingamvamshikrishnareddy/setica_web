import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Network, Server } from "lucide-react";
import { SILICON_STACK } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Compute & Silicon",
  description:
    "Setica custom AI chips (SC-1000), Pod X64 GPU superclusters, and global Inference Fabric.",
};

const ICONS = [Cpu, Server, Network];

export default function ComputePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
          Chips, GPUs &amp; Superclusters
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Full-stack compute designed for frontier intelligence
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
          Scaling intelligence requires rethinking the entire physical stack—from
          3nm systolic silicon and HBM3e packaging to optical rack interconnects
          and disaggregated inference scheduling.
        </p>
      </div>

      <div className="mt-14 space-y-8">
        {SILICON_STACK.map((hw, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <section
              key={hw.id}
              id={hw.id}
              className="compute-surface rounded-3xl p-6 sm:p-10 scroll-mt-24"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300">
                    <Icon className="h-3.5 w-3.5" />
                    {hw.category}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                    {hw.name}
                  </h2>
                  <p className="text-base font-medium text-sky-200">
                    {hw.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {hw.description}
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  {hw.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl border hairline-divider bg-obsidian-950/85 p-4"
                    >
                      <div className="text-xs text-slate-400">{spec.label}</div>
                      <div className="mt-1.5 font-mono text-base font-semibold text-white">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-16 compute-surface rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-semibold text-white">
            Need dedicated SC-1000 or GPU pod capacity?
          </h3>
          <p className="mt-1.5 text-sm text-slate-300">
            Reserve isolated training clusters or guaranteed tokens-per-second
            enterprise endpoints.
          </p>
        </div>
        <Link
          href="/company"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-sky-100 transition-colors shrink-0"
        >
          Contact Infrastructure Team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
