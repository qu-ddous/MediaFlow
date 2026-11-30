"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  DownloadCloud, 
  Layers, 
  History, 
  HelpCircle, 
  Menu, 
  X, 
  Globe, 
  Sparkles,
  ArrowUpRight,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDownloadStore } from "@/store/download-store";

const NAV_LINKS = [
  { href: "/", label: "Downloader", icon: DownloadCloud },
  { href: "/converter", label: "Converter", icon: Layers },
  { href: "/downloads", label: "Queue", icon: Activity },
  { href: "/history", label: "History", icon: History },
  { href: "/sources", label: "Sources", icon: Globe },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeDownloads = useDownloadStore((s) => s.activeDownloads);

  const activeCount = Object.values(activeDownloads).filter(
    (j) => j.status === "downloading" || j.status === "processing"
  ).length;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-600 via-indigo-600 to-accent-violet text-white shadow-md shadow-primary-500/20 group-hover:shadow-primary-500/35 group-hover:scale-105 transition-all duration-200">
            <DownloadCloud className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-slate-900">
                Media<span className="text-gradient-primary font-extrabold">Flow</span>
              </span>
              <span className="rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600 uppercase tracking-wider">
                v1.0
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-tight -mt-0.5 hidden sm:block">
              Universal Stream & Transcode
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100/70 border border-slate-200/60">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            const isQueue = item.href === "/downloads";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-150",
                  isActive
                    ? "bg-white text-slate-900 font-semibold shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", isActive ? "text-primary-600" : "text-slate-400")} />
                {item.label}
                {isQueue && activeCount > 0 && (
                  <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white animate-pulse">
                    {activeCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-2.5">
          {activeCount > 0 && (
            <Link
              href="/downloads"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200/80 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100/80 transition-colors shadow-xs animate-pulse-subtle"
            >
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
              <span>{activeCount} active task{activeCount > 1 ? "s" : ""}</span>
            </Link>
          )}

          <Link
            href="/converter"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-all shadow-xs hover:shadow hover:-translate-y-0.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary-400" />
            <span>Format Converter</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-2">
          {activeCount > 0 && (
            <Link
              href="/downloads"
              className="flex h-8 items-center gap-1 rounded-lg bg-amber-50 px-2.5 text-[11px] font-semibold text-amber-700 border border-amber-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
              {activeCount}
            </Link>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200/90 bg-white/95 backdrop-blur-xl px-4 pt-2 pb-5 space-y-1.5 animate-slide-up">
          <div className="grid grid-cols-2 gap-2 pt-1">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              const isQueue = item.href === "/downloads";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl p-2.5 text-xs font-medium border transition-colors",
                    isActive
                      ? "bg-primary-50/80 border-primary-200 text-primary-700 font-semibold"
                      : "bg-slate-50/70 border-slate-200/60 text-slate-600 hover:bg-slate-100"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-primary-600" : "text-slate-400")} />
                  <span>{item.label}</span>
                  {isQueue && activeCount > 0 && (
                    <span className="ml-auto rounded-full bg-primary-600 px-1.5 py-0.2 text-[10px] font-bold text-white">
                      {activeCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href="/converter"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary-400" />
              Media Format Converter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
