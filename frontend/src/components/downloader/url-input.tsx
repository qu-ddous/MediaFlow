"use client";

import React, { useState } from "react";
import { 
  Link2, 
  Clipboard, 
  ArrowRight, 
  Loader2, 
  Sparkles, 
  CheckCircle2, 
  X, 
  AlertCircle,
  FileVideo,
  Music,
  Globe2
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface UrlInputProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
  error?: string | null;
}

const SAMPLE_URLS = [
  { label: "Sample 4K/HD Video", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
  { label: "Direct MP3 Stream", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
];

export function UrlInput({ onAnalyze, isLoading, error }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim());
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Clipboard permission denied or unavailable
    }
  };

  const handleClear = () => {
    setUrl("");
  };

  const handleSelectSample = (sampleUrl: string) => {
    setUrl(sampleUrl);
    onAnalyze(sampleUrl);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="group relative flex flex-col sm:flex-row items-center gap-2 p-2 bg-white rounded-2xl border border-slate-200/90 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-primary-500/5 hover:border-primary-400/80 transition-all duration-200 focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-500/10">
          {/* Input field */}
          <div className="relative flex-1 w-full flex items-center">
            <div className="absolute left-3.5 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-400 group-focus-within:text-primary-600 group-focus-within:bg-primary-50 transition-colors">
              <Link2 className="h-4 w-4" />
            </div>

            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste media link (MP4, WebM, Vimeo, SoundCloud, audio feed)..."
              disabled={isLoading}
              required
              className="w-full bg-transparent pl-13 pr-20 py-3 text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 placeholder:font-normal focus:outline-none"
            />

            {/* Quick Actions inside input */}
            <div className="absolute right-2 flex items-center gap-1">
              {url.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear input"
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handlePaste}
                title="Paste from clipboard"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/80 rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-semibold text-[11px]">Pasted</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="h-3.5 w-3.5 text-slate-500" />
                    <span className="hidden sm:inline text-[11px]">Paste</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action button */}
          <Button
            type="submit"
            isLoading={isLoading}
            size="lg"
            className="w-full sm:w-auto min-w-[135px] font-semibold tracking-wide"
          >
            {isLoading ? (
              "Analyzing..."
            ) : (
              <>
                Inspect & Fetch
                <ArrowRight className="h-4 w-4 ml-1" />
              </>
            )}
          </Button>
        </div>

        {error && (
          <div className="mt-3 p-3.5 rounded-xl bg-rose-50/90 border border-rose-200/80 text-xs text-rose-700 flex items-start gap-2.5 shadow-xs animate-slide-up">
            <AlertCircle className="h-4 w-4 text-rose-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-bold">Unable to process URL:</span> {error}
            </div>
          </div>
        )}
      </form>

      {/* Quick sample URLs to try immediately */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-slate-400 font-medium flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-primary-500" />
          Quick test:
        </span>
        {SAMPLE_URLS.map((sample, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSelectSample(sample.url)}
            className="rounded-full bg-slate-100/90 hover:bg-primary-50 hover:text-primary-700 border border-slate-200/70 hover:border-primary-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-all cursor-pointer"
          >
            {sample.label}
          </button>
        ))}
      </div>

      {/* Supported source chips */}
      <div className="mt-4 pt-4 border-t border-slate-200/50 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500">
        <span className="text-slate-400 font-medium">Supported Streams:</span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-medium shadow-2xs">
          <FileVideo className="h-3 w-3 text-indigo-500" /> Direct MP4 / WebM
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-medium shadow-2xs">
          <Music className="h-3 w-3 text-emerald-500" /> Direct MP3 / WAV
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-medium shadow-2xs">
          <Globe2 className="h-3 w-3 text-sky-500" /> Vimeo & Dailymotion
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-medium shadow-2xs">
          <Music className="h-3 w-3 text-amber-500" /> SoundCloud
        </span>
      </div>
    </div>
  );
}
