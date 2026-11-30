import React from "react";
import Link from "next/link";
import { ArrowLeft, Activity, Sparkles, Layers } from "lucide-react";
import { DownloadQueue } from "@/components/downloads/download-queue";

export default function DownloadsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Downloader</span>
        </Link>

        <Link
          href="/converter"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
        >
          <Layers className="h-3.5 w-3.5 text-primary-500" />
          <span>Format Converter</span>
        </Link>
      </div>

      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200/70 text-primary-700 text-xs font-semibold mb-2">
          <Activity className="h-3.5 w-3.5 text-primary-600" />
          <span>Real-time SSE Event Stream</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Live Download & Transcode Queue
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor stream download throughput, background FFmpeg encoding steps, and save finalized media files.
        </p>
      </div>

      <DownloadQueue />
    </div>
  );
}
