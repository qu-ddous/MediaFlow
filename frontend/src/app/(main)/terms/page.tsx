import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, CheckCircle2, AlertTriangle } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Downloader
        </Link>
      </div>

      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200/70 text-primary-700 text-xs font-semibold mb-2">
          <FileText className="h-3.5 w-3.5 text-primary-600" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last updated: November 2026</p>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-card space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <p className="text-slate-800 font-medium">
          By accessing and using MediaFlow, you agree to comply with and be bound by the following Terms of Service.
        </p>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            1. Permitted & Authorized Use
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            MediaFlow is designed solely for accessing, transcribing, and downloading content you legally own, creative commons works, open educational materials, and publicly accessible media where authorized by applicable laws and provider policies.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-600" />
            2. Prohibited Activities
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            You agree not to use the platform to: (a) Circumvent DRM, encryption, or access paywalled media; (b) Transmit malicious files, exploits, or trigger network denial of service; (c) Probe internal IP networks (SSRF attacks); (d) Download copyright-infringing content without author permission.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            3. Disclaimer of Warranties
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            The service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind. MediaFlow does not claim universal compatibility with all third-party media sources.
          </p>
        </div>
      </div>
    </div>
  );
}
