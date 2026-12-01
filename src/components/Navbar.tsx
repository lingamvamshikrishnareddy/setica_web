"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/catalog";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b hairline-divider bg-obsidian-950/80 backdrop-blur-xl">
      {/* Subtle top announcement strip */}
      <div className="border-b hairline-divider bg-obsidian-900/70">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-xs text-slate-300">
          <span className="rounded-full bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-300 border border-sky-400/25">
            {SITE_CONFIG.announcement.badge}
          </span>
          <Link
            href={SITE_CONFIG.announcement.href}
            className="truncate hover:text-white transition-colors"
          >
            {SITE_CONFIG.announcement.text}
          </Link>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white font-semibold tracking-tight group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400/25 via-indigo-500/25 to-violet-500/25 border border-white/15 group-hover:border-sky-400/50 transition-colors">
            <Sparkles className="h-4 w-4 text-sky-300" />
          </span>
          <span className="text-lg tracking-tight">{SITE_CONFIG.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "text-white bg-white/[0.08]"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/platform"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-3 py-1.5"
          >
            API Docs
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-obsidian-950 px-4 py-2 text-sm font-semibold hover:bg-sky-100 transition-colors"
          >
            Explore Apps
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t hairline-divider bg-obsidian-950 px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div>{item.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {item.description}
                </div>
              </Link>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t hairline-divider mt-3">
            <Link
              href="/platform"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border hairline-divider px-4 py-2.5 text-center text-sm font-medium text-slate-200"
            >
              API Docs
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-obsidian-950"
            >
              Explore Apps
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
