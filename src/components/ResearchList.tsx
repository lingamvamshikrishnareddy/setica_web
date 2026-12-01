"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import type { ResearchPaper } from "@/data/catalog";

type Topic = "All" | ResearchPaper["topic"];

const TOPICS: Topic[] = [
  "All",
  "Reasoning",
  "Multimodal",
  "Silicon & Systems",
  "Safety & Alignment",
];

export function ResearchList({ papers }: { papers: ResearchPaper[] }) {
  const [topic, setTopic] = useState<Topic>("All");

  const visible =
    topic === "All" ? papers : papers.filter((p) => p.topic === topic);

  return (
    <>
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
        {visible.map((paper) => (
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
    </>
  );
}
