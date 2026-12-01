import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, ShieldCheck, Sparkles, Zap } from "lucide-react";
import {
  AI_MODALITIES,
  AI_MODELS,
  NEWS_POSTS,
  SILICON_STACK,
} from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";
import { StackShowcase } from "@/components/StackShowcase";
import { ApiCodeSnippet } from "@/components/ApiCodeSnippet";

export const metadata: Metadata = buildPageMetadata({
  title: "Setica — Official AI Models, Developer API & Custom Silicon",
  description:
    "Official site for Setica (setica.in). Explore Setica frontier AI models for text, image, video, voice, and vision, unified developer APIs, and custom AI chips.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gemini-glow"
      />

      {/* Clean AI-First Hero */}
      <section className="relative mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Text · Image · Video · Voice · Vision</span>
        </div>

        <h1 className="mt-7 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.08]">
          Frontier AI engineered across{" "}
          <span className="gemini-text-gradient">every modality.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
          Setica unifies foundation models for text, image, video, voice, and
          vision with one developer API—powered by our own custom silicon.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/models"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-obsidian-950 hover:bg-emerald-100 transition-colors"
          >
            Explore Models
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/platform"
            className="inline-flex items-center gap-2 rounded-full border hairline-divider bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.08] transition-colors"
          >
            Developer API
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Products
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 5 Core AI Modalities Strip */}
        <div className="mt-14 grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2 lg:grid-cols-5">
          {AI_MODALITIES.map((mod) => (
            <Link
              key={mod.id}
              href={`/models#${mod.id === "text" ? "nexus-2" : mod.id === "image" ? "setica-imagen" : mod.id === "video" ? "setica-motion" : "setica-omni"}`}
              className="compute-surface compute-surface-hover rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-semibold ${mod.accent}`}>
                    {mod.kind}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {mod.metric}
                  </span>
                </div>
                <h2 className="mt-2.5 text-sm font-semibold text-white">
                  {mod.modelName}
                </h2>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  {mod.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Web Cover */}
      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border hairline-divider bg-[#020617]">
          <Image
            src="/brand/setica-cover.png"
            alt="Setica — Build, Innovate, Scale"
            width={1768}
            height={525}
            priority
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Interactive Modality Switcher */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <StackShowcase />
      </section>

      {/* Foundation Models Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Foundation Models
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Built for reasoning, media, and real-time agents
            </h2>
          </div>
          <Link
            href="/models"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-emerald-200"
          >
            Compare all models
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AI_MODELS.map((model) => (
            <Link
              key={model.id}
              href={`/models#${model.id}`}
              className="compute-surface compute-surface-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`bg-gradient-to-r ${model.accent} bg-clip-text text-transparent text-lg font-semibold`}
                  >
                    {model.name}
                  </span>
                  <span className="rounded-full border hairline-divider bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                    {model.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {model.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t hairline-divider flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{model.contextWindow}</span>
                <span>{model.latency}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Unified API Quickstart */}
      <section className="border-y hairline-divider bg-white/[0.015] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Developer Platform
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              One API for text, image, video, voice &amp; vision
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Integrate Setica models in minutes with streaming outputs,
              structured JSON schemas, and zero-data-retention defaults.
            </p>
            <ul className="space-y-2 text-sm text-slate-300 pt-1">
              <li className="flex items-center gap-2.5">
                <Zap className="h-4 w-4 text-emerald-400 shrink-0" />
                Sub-210ms voice &amp; streaming responses
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-sky-400 shrink-0" />
                Zero-training enterprise privacy posture
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-emerald-100 transition-colors"
              >
                Open API Docs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ApiCodeSnippet />
          </div>
        </div>
      </section>

      {/* Hardware & Silicon Moat (Concise) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Silicon &amp; Compute
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Common-platform AI hardware
            </h2>
          </div>
          <Link
            href="/compute"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            Inspect chip family <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SILICON_STACK.slice(0, 3).map((hw) => (
            <Link
              key={hw.id}
              href={`/compute#${hw.id}`}
              className="compute-surface compute-surface-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  <Cpu className="h-3.5 w-3.5" />
                  {hw.category}
                </div>
                <h3 className="mt-2.5 text-lg font-semibold text-white">
                  {hw.name}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {hw.tagline}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t hairline-divider flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{hw.specs[0]?.value}</span>
                <span>{hw.specs[1]?.value}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Updates */}
      <section className="border-t hairline-divider py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Latest from Setica
            </h2>
            <Link
              href="/news"
              className="text-sm font-medium text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1"
            >
              Newsroom <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NEWS_POSTS.map((post) => (
              <Link
                key={post.id}
                href={post.href}
                className="compute-surface compute-surface-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span className="text-emerald-400">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
