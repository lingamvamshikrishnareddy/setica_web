import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NEWS_POSTS } from "@/data/catalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Newsroom & Releases",
  description: "Latest announcements, model releases, and silicon milestones from Setica.",
  path: "/news",
  keywords: ["Setica news", "Setica releases"],
});

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Newsroom
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Announcements &amp; milestones
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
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
              <h2 className="mt-3 text-lg font-semibold text-white leading-snug">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-white">
              Read more <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
