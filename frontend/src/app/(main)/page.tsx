"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DownloadCloud,
  Zap,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  Sparkles,
  ChevronDown,
  CheckCircle2,
  FileCheck,
  Headphones,
  Sliders,
  HardDrive,
  RefreshCw,
  Gauge,
  Check
} from "lucide-react";
import { UrlInput } from "@/components/downloader/url-input";
import { MediaPreview } from "@/components/downloader/media-preview";
import { DownloadOptions } from "@/components/downloader/download-options";
import { DownloadQueue } from "@/components/downloads/download-queue";
import { useAnalyzeUrl } from "@/hooks/use-analyze";
import { useStartDownload } from "@/hooks/use-downloads";
import { useToast } from "@/hooks/use-toast";
import { MediaInfo } from "@/types";

export default function HomePage() {
  const [analyzedMedia, setAnalyzedMedia] = useState<MediaInfo | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { toast } = useToast();

  const analyzeMutation = useAnalyzeUrl();
  const downloadMutation = useStartDownload();

  const handleAnalyze = async (url: string) => {
    try {
      const result = await analyzeMutation.mutateAsync(url);
      setAnalyzedMedia(result);
      toast({
        title: "Media Stream Inspected",
        description: `Found available streams for "${result.title?.slice(0, 32) || 'media'}..."`,
        type: "success",
      });
      // Smooth scroll to analysis result
      setTimeout(() => {
        const el = document.getElementById("analysis-result-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: any) {
      toast({
        title: "Analysis Failed",
        description: err.message || "Failed to analyze URL",
        type: "error",
      });
    }
  };

  const handleStartDownload = async (format: string, quality: string) => {
    if (!analyzedMedia) return;
    try {
      await downloadMutation.mutateAsync({
        url: analyzedMedia.url,
        format,
        quality,
      });
      toast({
        title: "Download Pipeline Initialized",
        description: `Format .${format.toUpperCase()} (${quality}) queued. SSE tracking started.`,
        type: "success",
      });
      // Scroll smoothly to download manager
      const element = document.getElementById("download-queue-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } catch (err: any) {
      toast({
        title: "Download Request Failed",
        description: err.message || "Unable to queue download task",
        type: "error",
      });
    }
  };

  const faqs = [
    {
      q: "Which sources and streaming protocols are supported?",
      a: "MediaFlow supports direct HTTP/HTTPS media files (MP4, WebM, MP3, WAV, MKV, FLAC), public video links (Vimeo, Dailymotion), public SoundCloud tracks, and standard HLS/DASH manifest streams. It complies strictly with copyright law and author permissions without bypassing DRM or access control systems.",
    },
    {
      q: "Can I extract pure audio without re-encoding the video?",
      a: "Yes! Powered by FFmpeg 7, MediaFlow can extract lossless and compressed audio streams (MP3, AAC/M4A, WAV, FLAC) up to 320 kbps in seconds, bypassing unnecessary video transcoding.",
    },
    {
      q: "How does the real-time progress monitor work?",
      a: "We utilize Server-Sent Events (SSE) connected directly to asynchronous worker subprocesses. Your browser displays true byte transfer rates, frame counts, and completion percentages with zero simulated progress bars.",
    },
    {
      q: "What is the file retention policy?",
      a: "Media files are held in isolated temporary workspaces for 24 hours. A background cron prunes finished tasks after this retention period to guarantee privacy and preserve server storage.",
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 bg-mesh">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-12 border-b border-slate-200/60 bg-gradient-to-b from-white via-slate-50/60 to-background">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-primary-400/10 via-indigo-400/10 to-accent-cyan/10 blur-3xl pointer-events-none rounded-full" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Version pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-slate-700 text-xs font-semibold mb-6 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-primary-600 animate-ping" />
            <span className="text-gradient-primary font-bold">MediaFlow v1.0</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">Universal Media Engine & Transcoder</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.15]">
            High-Speed Media Extraction & <span className="text-gradient-primary">Transcoding</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            One unified workspace to inspect media links, convert stream containers, and download files with true Server-Sent Events progress.
          </p>

          <div className="mt-8 sm:mt-10">
            <UrlInput
              onAnalyze={handleAnalyze}
              isLoading={analyzeMutation.isPending}
              error={analyzeMutation.error?.message}
            />
          </div>

          {/* Feature Highlights Grid */}
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600 flex-shrink-0">
                <Zap className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900">Real-Time SSE</p>
                <p className="text-[11px] text-slate-500 truncate">Live progress & speed</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 flex-shrink-0">
                <Cpu className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900">FFmpeg 7 Engine</p>
                <p className="text-[11px] text-slate-500 truncate">H.264, VP9, MP3, FLAC</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 flex-shrink-0">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900">SSRF Guard</p>
                <p className="text-[11px] text-slate-500 truncate">DNS safety isolation</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600 flex-shrink-0">
                <HardDrive className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900">24h Retention</p>
                <p className="text-[11px] text-slate-500 truncate">Zero persistent traces</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Analysis Result & Options (Step 2 & 3) ── */}
      {analyzedMedia && (
        <section id="analysis-result-section" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5 animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white text-xs font-bold">
                ✓
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Stream Analysis Complete
              </h2>
            </div>
            <button
              onClick={() => setAnalyzedMedia(null)}
              className="text-xs font-medium text-slate-400 hover:text-slate-700 underline transition-colors"
            >
              Clear inspection
            </button>
          </div>

          <MediaPreview media={analyzedMedia} />

          <DownloadOptions
            media={analyzedMedia}
            onDownload={handleStartDownload}
            isDownloading={downloadMutation.isPending}
          />
        </section>
      )}

      {/* ── Active Downloads & Queue ── */}
      <section id="download-queue-section" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Active Processing & Queue</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live status streamed via asynchronous Server-Sent Events (SSE)
            </p>
          </div>
          <Link
            href="/history"
            className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View full download history</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <DownloadQueue />
      </section>

      {/* ── How It Works ── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">How MediaFlow Works</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">Three frictionless steps to high-fidelity media extraction</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-200 relative group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white font-extrabold text-lg mb-4 shadow-sm shadow-primary-500/20 group-hover:scale-105 transition-transform">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900">1. Paste Media URL</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Submit any public media link or direct stream. Our security layer immediately validates against SSRF vulnerabilities and private IP addresses.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-200 relative group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-extrabold text-lg mb-4 shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900">2. Select Quality & Format</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Choose from 4K down to 360p video, or select studio-quality MP3 / FLAC audio extraction. Direct stream copy is applied whenever formats match.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-200 relative group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white font-extrabold text-lg mb-4 shadow-sm shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900">3. Real-Time Download</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Watch real-time speed and progress as FFmpeg finishes the container. Save the finalized file directly to your local device.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500 mt-1.5">Common questions regarding stream compatibility, formats, and safety</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors"
                >
                  <span className="pr-4">{faq.q}</span>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? "rotate-180 bg-primary-50 text-primary-600" : ""
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
