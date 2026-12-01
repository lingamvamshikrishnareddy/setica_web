import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AI_MODELS,
  NEWS_POSTS,
  SILICON_STACK,
  STACK_LAYERS,
} from "@/data/catalog";
import { StackShowcase } from "@/components/StackShowcase";
import { ApiCodeSnippet } from "@/components/ApiCodeSnippet";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient Gemini-inspired radial glow + compute grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-gemini-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-compute-grid bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-20 pb-20 sm:px-6 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Full-Stack AI Lab · Silicon · Models · Products</span>
          </div>

          <h1 className="mt-7 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            Intelligence engineered from{" "}
            <span className="gemini-text-gradient">custom silicon</span> to
            everyday apps.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Setica builds frontier AI foundation models, custom SC-1000 AI chips
            and GPU superclusters, developer APIs, enterprise SaaS software, and
            consumer applications—co-designed as one unified stack.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/models"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-obsidian-950 hover:bg-sky-100 transition-colors"
            >
              Explore Nexus 2
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/compute"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Cpu className="h-4 w-4 text-sky-400" />
              Chips &amp; GPU Clusters
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              SaaS &amp; Consumer Apps
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 4-Layer Vertical Stack */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_LAYERS.map((layer) => (
            <Link
              key={layer.step}
              href={layer.href}
              className="compute-surface compute-surface-hover group rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-sky-400">
                    LAYER {layer.step}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
                </div>
                <h2 className="mt-3 text-base font-semibold text-white">
                  {layer.title}
                </h2>
                <p className="mt-1 text-xs font-mono text-slate-400">
                  {layer.subtitle}
                </p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {layer.detail}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Pillar Switcher */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <StackShowcase />
      </section>

      {/* Frontier Models Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Foundation Models
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              A model family for every compute envelope
            </h2>
          </div>
          <Link
            href="/models"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            Compare all models &amp; benchmarks
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {AI_MODELS.map((model) => (
            <div
              key={model.id}
              className="compute-surface compute-surface-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`bg-gradient-to-r ${model.accent} bg-clip-text text-transparent text-xl font-semibold`}
                  >
                    {model.name}
                  </span>
                  <span className="rounded-full border hairline-divider bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {model.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {model.tagline}
                </p>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {model.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t hairline-divider flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
                <span>Context: {model.contextWindow}</span>
                <span>{model.latency}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Silicon & GPU Infrastructure Spotlight */}
      <section className="border-y hairline-divider bg-obsidian-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              Compute &amp; Silicon
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Custom AI chips &amp; GPU superclusters
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Co-designing silicon, optical interconnects, and inference schedulers
              alongside our neural architectures unlocks frontier scale at a
              fraction of legacy cloud cost.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SILICON_STACK.map((hw) => (
              <div
                key={hw.id}
                className="compute-surface rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                    {hw.category}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    {hw.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {hw.description}
                  </p>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-3 border-t hairline-divider pt-5">
                  {hw.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[11px] text-slate-400">{spec.label}</dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-white">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Platform Quickstart */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Developer Platform
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              One API for reasoning, agents, and multimodal scale
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Integrate Setica Nexus 2, Flash, or Code 1 in minutes with
              structured outputs, tool calling, and dedicated SC-1000 inference
              endpoints.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Zap className="h-4 w-4 text-sky-400 shrink-0" />
                Sub-100ms streaming with speculative decoding on SC-1000
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                Zero-data-retention &amp; enterprise VPC isolation
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-sky-100 transition-colors"
              >
                Explore Developer Platform
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ApiCodeSnippet />
          </div>
        </div>
      </section>

      {/* Newsroom & Latest Announcements */}
      <section className="border-t hairline-divider py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
                Newsroom
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Latest from Setica
              </h2>
            </div>
            <Link
              href="/news"
              className="text-sm font-medium text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
            >
              All updates <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS_POSTS.map((post) => (
              <Link
                key={post.id}
                href={post.href}
                className="compute-surface compute-surface-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-sky-400">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-slate-200">
                  Read more <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
