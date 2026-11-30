import React from "react";
import Link from "next/link";
import { DownloadCloud, ShieldCheck, Cpu, HardDrive, CheckCircle2, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-md mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white shadow-sm shadow-primary-500/20">
                <DownloadCloud className="h-4 w-4" />
              </div>
              <span className="font-bold text-slate-900 tracking-tight text-base">MediaFlow</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Universal media stream extraction and transcoding platform powered by FFmpeg pipelines with verified SSRF security.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 border border-emerald-200/60">
                <ShieldCheck className="h-3 w-3 text-emerald-600" /> SSRF Protected
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 border border-indigo-200/60">
                <Cpu className="h-3 w-3 text-indigo-600" /> FFmpeg 7.x
              </span>
            </div>
          </div>

          {/* Product links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Features</h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link href="/" className="hover:text-primary-600 transition-colors inline-flex items-center gap-1">
                  Media Downloader
                </Link>
              </li>
              <li>
                <Link href="/converter" className="hover:text-primary-600 transition-colors inline-flex items-center gap-1">
                  Format Transcoder
                </Link>
              </li>
              <li>
                <Link href="/downloads" className="hover:text-primary-600 transition-colors inline-flex items-center gap-1">
                  Live Queue & SSE
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-primary-600 transition-colors inline-flex items-center gap-1">
                  Download History
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Information</h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link href="/faq" className="hover:text-primary-600 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/sources" className="hover:text-primary-600 transition-colors">
                  Supported Sources & Codecs
                </Link>
              </li>
              <li>
                <a 
                  href="http://localhost:8000/docs" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-primary-600 transition-colors inline-flex items-center gap-1"
                >
                  REST API Swagger Docs
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Compliance & Privacy</h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link href="/privacy" className="hover:text-primary-600 transition-colors">
                  Privacy Policy & Retention
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-600 transition-colors">
                  Contact & DMCA Agent
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} MediaFlow. Built exclusively for authorized streams and personal archival.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <Lock className="h-3 w-3 text-slate-400" />
            <span>Zero DRM bypass • 24h retention lifecycle</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
