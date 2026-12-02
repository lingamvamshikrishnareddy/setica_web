import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/catalog";

const FOOTER_COLUMNS = [
  {
    heading: "AI Models",
    links: [
      { label: "Titanium 3B (Text)", href: "/models#titanium-3b" },
      { label: "Chitra (Image)", href: "/models#chitra" },
      { label: "Drishya (Video)", href: "/models#drishya" },
      { label: "Awaaz & Svar (Voice)", href: "/models#awaaz-svar" },
    ],
  },
  {
    heading: "Platform & Compute",
    links: [
      { label: "Unified API", href: "/platform" },
      { label: "AI Accelerators", href: "/compute#gpu-accelerator" },
      { label: "Edge & Vision SoC", href: "/compute#edge-vision-soc" },
      { label: "Inference Fabric", href: "/compute#inference-fabric" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Setica Studio", href: "/products#setica-studio" },
      { label: "Developer SDK", href: "/platform" },
      { label: "Enterprise Pilots", href: "/company" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Research & Safety", href: "/research" },
      { label: "Newsroom", href: "/news" },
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
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white font-semibold"
            >
              <Image
                src="/brand/setica-icon.png"
                alt={`${SITE_CONFIG.name} logo`}
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg object-cover border border-white/10"
              />
              <span className="text-lg">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border hairline-divider bg-white/[0.02] px-3 py-1 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Models &amp; API operational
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
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}.{" "}
            <a
              href={SITE_CONFIG.url}
              className="text-slate-300 hover:text-white underline underline-offset-4"
            >
              www.setica.in
            </a>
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
