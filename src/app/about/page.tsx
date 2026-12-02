import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Heart, Lightbulb, Mail, ArrowRight, Target } from "lucide-react";
import { SITE_CONFIG } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Setica",
  description:
    "Our story, mission, core values, and founder Lingam Vamshi Krishna Reddy—building AI models (Titanium 3B, Chitra, Drishya, Awaaz, Svar), custom silicon, and software.",
  path: "/about",
  keywords: [
    "About Setica",
    "Lingam Vamshi Krishna Reddy",
    "Setica founder",
    "Ramanv",
  ],
});

const STATS = [
  { value: "5", label: "Core AI Modalities" },
  { value: "46+", label: "Ecosystem Products" },
  { value: "100%", label: "In-House Engineering" },
  { value: "24/7", label: "Innovation" },
];

const CORE_VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We push boundaries across foundation models, custom silicon, and software to build technology that truly matters.",
  },
  {
    icon: Target,
    title: "User-Centric",
    description:
      "Every model and product starts with understanding and solving real problems for builders, teams, and everyday users.",
  },
  {
    icon: Heart,
    title: "Passion Driven",
    description:
      "We care deeply about craft, speed, and intelligence—turning complex research into fast, reliable products.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We strive for clarity, reliability, and engineering rigor in every line of code, chip design, and user interaction.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 space-y-16">
      {/* Our Story */}
      <section className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Our Story
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Building the future,{" "}
          <span className="gemini-text-gradient">one model &amp; product at a time</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed">
          Setica is a technology company building frontier multimodal AI models
          (Titanium 3B, Chitra, Drishya, Awaaz, and Svar), custom AI silicon,
          and practical software products across industries alongside our
          broader Ramanv product ecosystem.
        </p>
      </section>

      {/* Brand Cover */}
      <section className="overflow-hidden rounded-2xl border hairline-divider bg-[#020617]">
        <Image
          src="/brand/setica-cover.png"
          alt="Setica AI — Build, Innovate, Scale"
          width={1768}
          height={525}
          priority
          className="w-full h-auto object-cover"
        />
      </section>

      {/* Our Mission + Stats */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Our Mission
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Empowering businesses &amp; creators through intelligence
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            We believe great AI and software should be fast, accessible, and
            built for real-world impact. Our mission is to unite foundation
            models, developer APIs, and custom silicon into a cohesive platform
            that solves meaningful problems worldwide.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="compute-surface rounded-2xl p-5 text-center"
            >
              <div className="text-3xl font-bold tracking-tight text-emerald-400">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Our Core Values
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            The principles that guide everything we build
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="compute-surface rounded-2xl p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-400/10">
                  <Icon className="h-4 w-4 text-emerald-300" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Meet the Founder */}
      <section className="compute-surface rounded-2xl p-7 sm:p-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Meet the Founder
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            {SITE_CONFIG.founder}
          </h2>
          <p className="text-sm font-mono text-emerald-300">
            Founder — Setica &amp; Ramanv
          </p>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
            Leading Setica&apos;s full-stack AI roadmap across Titanium 3B,
            Chitra, Drishya, Awaaz, Svar, custom chip architectures, and our
            enterprise &amp; consumer software ecosystem.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian-950 hover:bg-emerald-100 transition-colors"
          >
            <Mail className="h-4 w-4" />
            {SITE_CONFIG.email}
          </a>
          <Link
            href="/models"
            className="inline-flex items-center gap-1.5 rounded-full border hairline-divider px-4 py-2.5 text-sm font-medium text-white hover:bg-white/5"
          >
            Models <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
