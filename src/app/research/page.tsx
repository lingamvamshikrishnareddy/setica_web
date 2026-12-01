"use client";

import { useState } from "react";
import { BookOpen, ShieldCheck } from "lucide-react";
import { RESEARCH_PAPERS, type ResearchPaper } from "@/data/catalog";

type Topic = "All" | ResearchPaper["topic"];

const TOPICS: Topic[] = [
  "All",
  "Reasoning",
  "Multimodal",
  "Silicon & Systems",
  "Safety & Alignment",
];

export default function ResearchPage() {
  const [topic, setTopic] = useState<Topic>("All");

  const papers =
    topic === "All"
      ? RESEARCH_PAPERS
      : RESEARCH_PAPERS.filter((p) => p.topic === topic);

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

      <div className="mt-8 flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors border ${
              topic === t
                ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {papers.map((paper) => (
          <article
            key={paper.id}
            className="compute-surface rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span className="text-emerald-400">{paper.topic}</span>
                <span>
                  {paper.date} · {paper.readTime}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-white leading-snug">
                {paper.title}
              </h2>
              <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                {paper.abstract}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t hairline-divider flex items-center gap-2 text-xs font-mono text-slate-500">
              <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
              <span>Technical Report · Setica Research</span>
            </div>
          </article>
        ))}
      </div>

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
