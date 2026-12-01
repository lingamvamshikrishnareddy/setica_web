import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, HardDrive, Network, Server, ShieldCheck } from "lucide-react";
import { SILICON_STACK } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Compute & Custom AI Silicon",
  description:
    "Setica common-platform chip family: GPU-class AI Accelerator, CXL Memory Controller, Edge/Vision SoC, and fault-tolerant chiplet Interconnect IP.",
  path: "/compute",
  keywords: ["Setica silicon", "AI accelerator", "RISC-V edge SoC", "CXL memory controller"],
});

const ICONS = [Cpu, HardDrive, ShieldCheck, Network, Server];

export default function ComputePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Silicon &amp; Compute
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          One common chip platform, purpose-built for AI
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          Shared compute tiles, memory controllers, and verification across our
          GPU-class AI accelerator, CXL memory expander, edge vision SoC, and
          fault-tolerant chiplet interconnect IP.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {SILICON_STACK.map((hw, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <section
              key={hw.id}
              id={hw.id}
              className="compute-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between scroll-mt-24"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
                  <Icon className="h-3.5 w-3.5" />
                  {hw.category}
                </div>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  {hw.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  {hw.tagline}
                </p>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {hw.description}
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-3 border-t hairline-divider pt-4">
                {hw.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border hairline-divider bg-black/30 p-3"
                  >
                    <dt className="text-[11px] text-slate-500">{spec.label}</dt>
                    <dd className="mt-0.5 font-mono text-xs font-semibold text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
      </div>

      <div className="mt-12 compute-surface rounded-2xl p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Interested in FPGA prototypes or dedicated inference capacity?
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Connect with our silicon and infrastructure team for pilots and IP
            licensing.
          </p>
        </div>
        <Link
          href="/company"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-emerald-100 transition-colors shrink-0"
        >
          Contact Team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
