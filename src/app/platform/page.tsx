import type { Metadata } from "next";
import { Shield, TerminalSquare, Workflow, Zap } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { ApiCodeSnippet } from "@/components/ApiCodeSnippet";

export const metadata: Metadata = buildPageMetadata({
  title: "Developer Platform & Unified API",
  description:
    "Integrate Setica's Text, Image, Video, Voice, and Vision models with one REST endpoint and SDK at api.setica.in.",
  path: "/platform",
  keywords: ["Setica API", "Setica SDK", "multimodal API", "AI developer platform"],
});

const CAPABILITIES = [
  {
    icon: Zap,
    title: "Low-Latency Streaming",
    description:
      "Real-time streaming delivery across Titanium 3B text, Awaaz TTS, Svar STT, and vision pipelines.",
  },
  {
    icon: Workflow,
    title: "Agents & Tool Calling",
    description:
      "Strict JSON schema enforcement, parallel tool execution, and sandboxed code workflows.",
  },
  {
    icon: TerminalSquare,
    title: "Fine-Tuning & Evals",
    description:
      "Adapt models on private datasets with automated regression and quality evaluations.",
  },
  {
    icon: Shield,
    title: "Enterprise Governance",
    description:
      "Zero-data-retention defaults, customer encryption keys, RBAC, and isolated deployment.",
  },
];

export default function PlatformPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Developer Platform
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            One API for every modality
          </h1>
          <p className="text-base text-slate-400 leading-relaxed">
            Connect your applications to Setica’s Text, Image, Video, Voice, and
            Vision models through a single endpoint (
            <code className="text-slate-200 font-mono text-xs">
              https://api.setica.in/v1
            </code>
            ).
          </p>
        </div>
        <div className="lg:col-span-7">
          <ApiCodeSnippet />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <div key={cap.title} className="compute-surface rounded-2xl p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-400/10">
                <Icon className="h-4 w-4 text-emerald-300" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-white">
                {cap.title}
              </h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {cap.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
