import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.legalName} (${SITE_CONFIG.url}).`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 space-y-6">
      <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
        Legal
      </p>
      <h1 className="text-3xl sm:text-4xl font-semibold text-white">
        Privacy Policy
      </h1>
      <p className="text-sm text-slate-400">
        Effective for {SITE_CONFIG.legalName} ({SITE_CONFIG.url})
      </p>
      <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
        <p>
          {SITE_CONFIG.legalName} respects your privacy across our web
          properties, consumer applications, developer APIs, and enterprise SaaS
          platforms.
        </p>
        <p>
          Enterprise API and SaaS workloads operate under zero-data-retention
          and non-training commitments by default. For questions or data
          requests, contact{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-sky-300 underline underline-offset-4"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
