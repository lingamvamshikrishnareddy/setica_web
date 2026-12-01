"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/catalog";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b hairline-divider bg-obsidian-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white font-semibold tracking-tight group"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/brand/setica-icon.png"
            alt={`${SITE_CONFIG.name} logo`}
            width={32}
            height={32}
            priority
            className="h-8 w-8 rounded-lg object-cover border border-white/10 group-hover:border-sky-400/50 transition-colors"
          />
          <span className="text-lg tracking-tight">{SITE_CONFIG.name}</span>
        </Link>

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
                    ? "text-white bg-white/[0.07]"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/platform"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-3 py-1.5"
          >
            API
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-obsidian-950 px-4 py-2 text-sm font-semibold hover:bg-emerald-100 transition-colors"
          >
            Products
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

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
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t hairline-divider mt-3">
            <Link
              href="/platform"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border hairline-divider px-4 py-2.5 text-center text-sm font-medium text-slate-200"
            >
              Developer API
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-obsidian-950"
            >
              Explore Products
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
