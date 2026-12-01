import type { Metadata } from "next";
import { Shield, TerminalSquare, Workflow, Zap } from "lucide-react";
import { ApiCodeSnippet } from "@/components/ApiCodeSnippet";

export const metadata: Metadata = {
  title: "Developer Platform",
  description:
    "Build with the Setica API, Agents SDK, fine-tuning pipelines, and global SC-1000 inference.",
};

const CAPABILITIES = [
  {
    icon: Zap,
    title: "Low-Latency Streaming",
    description:
      "First-token latencies under 95ms on Nexus 2 Flash via speculative decoding across 18 global edge PoPs.",
  },
  {
    icon: Workflow,
    title: "Agents & Tool Calling",
    description:
      "Deterministic JSON schema enforcement, parallel tool execution, and persistent sandboxed code interpreters.",
  },
  {
    icon: TerminalSquare,
    title: "Fine-Tuning & Evals",
    description:
      "Distill Nexus 2 into custom domain models in Setica Forge with automated regression and hallucination evals.",
  },
  {
    icon: Shield,
    title: "Enterprise Governance",
    description:
      "Zero-data-retention defaults, customer-managed encryption keys, RBAC, and private VPC peering.",
  },
];

export default function PlatformPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Developer Platform
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            Ship intelligence at production scale
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            A single unified SDK and REST endpoint (`https://api.setica.in/v1`)
            connecting your applications to Setica’s reasoning, coding, and
            multimodal models.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ApiCodeSnippet />
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <div key={cap.title} className="compute-surface rounded-2xl p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                <Icon className="h-5 w-5 text-sky-300" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-white">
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
