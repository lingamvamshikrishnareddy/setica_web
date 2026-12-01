"use client";

import { useState } from "react";
import { BookOpen, ShieldCheck } from "lucide-react";
import { RESEARCH_PAPERS, type ResearchPaper } from "@/data/catalog";

type Topic = "All" | ResearchPaper["topic"];

const TOPICS: Topic[] = [
  "All",
  "Reasoning",
  "Silicon & Systems",
  "Safety & Alignment",
  "Multimodal",
];

export default function ResearchPage() {
  const [topic, setTopic] = useState<Topic>("All");

  const papers =
    topic === "All"
      ? RESEARCH_PAPERS
      : RESEARCH_PAPERS.filter((p) => p.topic === topic);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Research &amp; Safety
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Advancing verifiable intelligence and safe deployment
        </h1>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">
          Our research spans test-time compute scaling, custom tensor silicon
          co-design, multimodal tokenization, and deterministic safety
          sandboxing.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              topic === t
                ? "bg-white text-obsidian-950"
                : "border hairline-divider bg-obsidian-900 text-slate-300 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {papers.map((paper) => (
          <article
            key={paper.id}
            className="compute-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-sky-400">{paper.topic}</span>
                <span>
                  {paper.date} · {paper.readTime}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-white leading-snug">
                {paper.title}
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {paper.abstract}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t hairline-divider flex items-center gap-2 text-xs font-mono text-slate-400">
              <BookOpen className="h-3.5 w-3.5 text-sky-400" />
              <span>Technical Report · Setica Research</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 compute-surface rounded-3xl p-8 flex flex-col sm:flex-row gap-6 items-start">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10 shrink-0">
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">
            Responsible Scaling &amp; Alignment Framework
          </h3>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-3xl">
            Every Setica frontier release undergoes automated red-teaming,
            mechanistic interpretability audits, and capability-gated rollout
            evaluations before reaching production APIs or consumer surfaces.
          </p>
        </div>
      </div>
    </div>
  );
}
