"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Cpu, Layers, Smartphone } from "lucide-react";

const PILLARS = [
  {
    id: "models",
    label: "AI Models",
    icon: BrainCircuit,
    headline: "Multimodal reasoning from 95ms Flash to 2M-context Nexus 2",
    description:
      "Frontier foundation models trained end-to-end for verifiable reasoning, repository-scale software engineering, and real-time voice and video understanding.",
    href: "/models",
    cta: "Explore Models",
    metrics: [
      { label: "Flagship Model", value: "Setica Nexus 2" },
      { label: "Context Window", value: "2,000,000 tokens" },
      { label: "Flash Throughput", value: "420 tokens / sec" },
      { label: "Safety Posture", value: "Constitutional + Sandboxed" },
    ],
  },
  {
    id: "silicon",
    label: "Chips & GPUs",
    icon: Cpu,
    headline: "Custom 3nm SC-1000 accelerators & Pod X64 GPU clusters",
    description:
      "We own the compute layer from silicon interconnects to liquid-cooled superpods—delivering 3.4x higher tokens-per-watt and deterministic p99 inference latency.",
    href: "/compute",
    cta: "Inspect Silicon Stack",
    metrics: [
      { label: "Custom Accelerator", value: "Setica SC-1000" },
      { label: "Dense FP8 Compute", value: "4.8 PFLOPS / Chip" },
      { label: "High-Bandwidth Mem", value: "288 GB HBM3e" },
      { label: "Cluster Fabric", value: "65,536 Accelerators" },
    ],
  },
  {
    id: "saas",
    label: "SaaS Apps",
    icon: Layers,
    headline: "Enterprise AI software engineered for security & real workflows",
    description:
      "Deploy Setica Workspace, Ops Cloud, and Forge across your organization with zero-data-retention guarantees, SOC2 controls, and 120+ native integrations.",
    href: "/products",
    cta: "View Enterprise SaaS",
    metrics: [
      { label: "Knowledge Copilot", value: "Setica Workspace" },
      { label: "Autonomous DevOps", value: "Setica Ops Cloud" },
      { label: "Custom Training", value: "Setica Forge" },
      { label: "Compliance", value: "Zero-Training + SOC2" },
    ],
  },
  {
    id: "consumer",
    label: "Consumer Apps",
    icon: Smartphone,
    headline: "Fast, intuitive everyday AI across web, mobile, and creation",
    description:
      "From live multimodal voice in Setica Assistant to interactive app prototyping in Canvas and citation-backed Search—built for clarity and speed.",
    href: "/products",
    cta: "See Consumer Apps",
    metrics: [
      { label: "Daily Companion", value: "Setica Assistant" },
      { label: "Creation Studio", value: "Setica Canvas" },
      { label: "Grounded Discovery", value: "Setica Search" },
      { label: "Platforms", value: "Web · iOS · Android" },
    ],
  },
];

export function StackShowcase() {
  const [activeId, setActiveId] = useState("models");
  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const Icon = active.icon;

  return (
    <div className="compute-surface rounded-3xl p-6 sm:p-8 lg:p-10">
      {/* Selector tabs */}
      <div className="flex flex-wrap gap-2 border-b hairline-divider pb-6">
        {PILLARS.map((pillar) => {
          const TabIcon = pillar.icon;
          const isActive = pillar.id === active.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveId(pillar.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-white text-obsidian-950 shadow-sm"
                  : "border hairline-divider bg-obsidian-900/70 text-slate-300 hover:text-white hover:border-white/25"
              }`}
            >
              <TabIcon className="h-4 w-4" />
              {pillar.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-xs font-mono text-sky-300">
            <Icon className="h-3.5 w-3.5" />
            {active.label.toUpperCase()}
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {active.headline}
          </h3>
          <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
            {active.description}
          </p>
          <div>
            <Link
              href={active.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {active.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {active.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border hairline-divider bg-obsidian-950/75 p-4"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                {m.label}
              </div>
              <div className="mt-2 text-base font-semibold text-white">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
