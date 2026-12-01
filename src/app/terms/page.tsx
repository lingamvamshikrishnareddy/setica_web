import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_CONFIG.legalName} (${SITE_CONFIG.url}).`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 space-y-6">
      <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
        Legal
      </p>
      <h1 className="text-3xl sm:text-4xl font-semibold text-white">
        Terms of Service
      </h1>
      <p className="text-sm text-slate-400">
        Applies to {SITE_CONFIG.legalName} services at {SITE_CONFIG.url}
      </p>
      <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
        <p>
          By accessing {SITE_CONFIG.url}, Setica developer APIs, SaaS products,
          or consumer applications, you agree to use our models and compute
          infrastructure responsibly and in compliance with applicable law.
        </p>
        <p>
          Enterprise agreements and custom SLA schedules supersede standard web
          terms where executed in writing. Contact{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-sky-300 underline underline-offset-4"
          >
            {SITE_CONFIG.email}
          </a>{" "}
          for enterprise licensing inquiries.
        </p>
      </div>
    </div>
  );
}
