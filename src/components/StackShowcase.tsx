"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Eye,
  Film,
  Image as ImageIcon,
  MessageSquare,
  Mic,
} from "lucide-react";

const MODALITIES = [
  {
    id: "text",
    label: "Text",
    icon: MessageSquare,
    model: "Setica Titanium 3B",
    headline: "Fast 3B reasoning, code & structured tool calling",
    description:
      "Compact 3-billion-parameter language model engineered for high-throughput enterprise workflows, JSON extraction, and edge or cloud agents.",
    href: "/models#titanium-3b",
    metrics: [
      { label: "Size", value: "3B Params" },
      { label: "Deployment", value: "Cloud & Edge" },
    ],
  },
  {
    id: "image",
    label: "Image",
    icon: ImageIcon,
    model: "Setica Chitra",
    headline: "Studio-grade image generation & visual editing",
    description:
      "Create photorealistic scenes, crisp on-image typography, and consistent product visuals directly from natural language prompts.",
    href: "/models#chitra",
    metrics: [
      { label: "Model", value: "Chitra" },
      { label: "Pipeline", value: "Gen & Inpaint" },
    ],
  },
  {
    id: "video",
    label: "Video",
    icon: Film,
    model: "Setica Drishya",
    headline: "Temporally coherent video generation",
    description:
      "Generate smooth multi-shot clips from text prompts or reference frames with camera motion control and Awaaz audio sync.",
    href: "/models#drishya",
    metrics: [
      { label: "Model", value: "Drishya" },
      { label: "Input", value: "Text & Frame" },
    ],
  },
  {
    id: "voice",
    label: "Voice",
    icon: Mic,
    model: "Setica Awaaz & Svar",
    headline: "Expressive TTS (Awaaz) & streaming STT (Svar)",
    description:
      "Awaaz synthesizes natural multilingual speech while Svar transcribes live audio streams for low-latency voice assistants.",
    href: "/models#awaaz-svar",
    metrics: [
      { label: "TTS", value: "Awaaz" },
      { label: "STT", value: "Svar" },
    ],
  },
  {
    id: "vision",
    label: "Vision",
    icon: Eye,
    model: "Setica Vision",
    headline: "Document OCR, UI & live camera stream perception",
    description:
      "Analyze screenshots, high-density documents, and live video feeds with structured extraction for autonomous workflows.",
    href: "/models#drishya-vision",
    metrics: [
      { label: "Tasks", value: "OCR & Stream" },
      { label: "Output", value: "Structured JSON" },
    ],
  },
  {
    id: "silicon",
    label: "Silicon",
    icon: Cpu,
    model: "Setica Hardware",
    headline: "Modular AI accelerators & edge vision SoCs",
    description:
      "Co-designed GPU-class accelerators, CXL memory expanders, and low-power edge SoCs built on one shared tile platform.",
    href: "/compute",
    metrics: [
      { label: "Flagship", value: "AI Accelerator" },
      { label: "Edge", value: "RISC-V + NPU" },
    ],
  },
];

export function StackShowcase() {
  const [activeId, setActiveId] = useState("text");
  const active = MODALITIES.find((m) => m.id === activeId) ?? MODALITIES[0];
  const Icon = active.icon;

  return (
    <div className="compute-surface rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap gap-2 border-b hairline-divider pb-5">
        {MODALITIES.map((item) => {
          const TabIcon = item.icon;
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors border ${
                isActive
                  ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              }`}
            >
              <TabIcon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300">
            <Icon className="h-3.5 w-3.5" />
            <span>{active.model}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {active.headline}
          </h3>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
            {active.description}
          </p>
          <Link
            href={active.href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-emerald-300 transition-colors pt-1"
          >
            Inspect {active.label} specs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 gap-3">
          {active.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border hairline-divider bg-black/40 p-4"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                {m.label}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-white">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
