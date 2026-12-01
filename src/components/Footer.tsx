import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/catalog";

const FOOTER_COLUMNS = [
  {
    heading: "Foundation Models",
    links: [
      { label: "Setica Nexus 2", href: "/models#nexus-2" },
      { label: "Setica Nexus 2 Flash", href: "/models#nexus-2-flash" },
      { label: "Setica Code 1", href: "/models#setica-code-1" },
      { label: "Setica Omni Perception", href: "/models#setica-vision-audio" },
    ],
  },
  {
    heading: "Silicon & Compute",
    links: [
      { label: "SC-1000 AI Chip", href: "/compute#sc-1000" },
      { label: "Pod X64 GPU Clusters", href: "/compute#gpu-pod" },
      { label: "Inference Fabric", href: "/compute#inference-fabric" },
      { label: "Developer API", href: "/platform" },
    ],
  },
  {
    heading: "SaaS & Consumer",
    links: [
      { label: "Setica Workspace", href: "/products#setica-workspace" },
      { label: "Setica Ops Cloud", href: "/products#setica-ops" },
      { label: "Setica Assistant", href: "/products#setica-assistant" },
      { label: "Setica Canvas", href: "/products#setica-canvas" },
    ],
  },
  {
    heading: "Research & Company",
    links: [
      { label: "Research & Safety", href: "/research" },
      { label: "Newsroom", href: "/news" },
      { label: "About Setica", href: "/company" },
      { label: "Privacy & Terms", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t hairline-divider bg-obsidian-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-6">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400/20 to-indigo-500/25 border border-white/15">
                <Sparkles className="h-4 w-4 text-sky-300" />
              </span>
              <span className="text-lg">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border hairline-divider bg-obsidian-900 px-3 py-1 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              All compute & API regions operational
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t hairline-divider pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. Hosted for{" "}
            <a
              href={SITE_CONFIG.url}
              className="text-slate-300 hover:text-white underline underline-offset-4"
            >
              setica.in
            </a>
            .
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-slate-300 transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
