import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, Clock, EyeOff } from "lucide-react";

export default function PrivacyPage() {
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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-xs font-semibold mb-2">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>Zero Persistent Tracking</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Privacy Policy & Data Retention
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last updated: November 2026</p>
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-card space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <p className="text-slate-800 font-medium">
          MediaFlow operates with privacy as an uncompromising core principle. We do not require accounts or user registration for standard media downloading, do not harvest personal credentials, and never store third-party login cookies or auth tokens.
        </p>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <EyeOff className="h-4 w-4 text-primary-600" />
            1. Information We Collect
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We only process the media URL provided during your active session. Request IP addresses are processed in temporary ephemeral memory buffers for rate-limiting, abuse mitigation, and SSRF prevention, and are not tied to persistent identities.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock className="h-4 w-4 text-emerald-600" />
            2. File Retention & Automated 24h Deletion
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            All media files downloaded or transcoded in server workspace directories are retained for a maximum of 24 hours. After this window, our background cleaner permanently purges all associated files, temporary chunks, and metadata from disk.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <Lock className="h-4 w-4 text-indigo-600" />
            3. Third-Party Requests & Telemetry
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Outbound network requests are strictly dispatched to public stream sources explicitly requested by the user. MediaFlow does not pass user telemetry to third parties or advertising networks.
          </p>
        </div>
      </div>
    </div>
  );
}
