"use client";

import React, { useState } from "react";
import { 
  Download, 
  Film, 
  Music, 
  Check, 
  Sparkles, 
  Cpu,
  Layers,
  Zap,
  CheckCircle2,
  HardDrive
} from "lucide-react";
import { MediaInfo } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DownloadOptionsProps {
  media: MediaInfo;
  onDownload: (format: string, quality: string) => void;
  isDownloading: boolean;
}

export function DownloadOptions({ media, onDownload, isDownloading }: DownloadOptionsProps) {
  const [mode, setMode] = useState<"video" | "audio">("video");

  // Video options
  const [selectedVideoFormat, setSelectedVideoFormat] = useState("mp4");
  const [selectedResolution, setSelectedResolution] = useState(
    media.resolutions?.[0]?.label || "best"
  );

  // Audio options
  const [selectedAudioFormat, setSelectedAudioFormat] = useState("mp3");
  const [selectedAudioQuality, setSelectedAudioQuality] = useState("320k");

  // Determine if conversion is required
  const originalExt = (media.original_format || "").toLowerCase();
  const isDirectStream =
    mode === "video" &&
    selectedVideoFormat.toLowerCase() === originalExt &&
    originalExt !== "";

  // Estimated size calculation
  const matchedSizeObj = media.estimated_sizes?.find(
    (s) => s.quality === selectedResolution
  );

  const handleStart = () => {
    if (mode === "video") {
      onDownload(selectedVideoFormat, selectedResolution);
    } else {
      onDownload(selectedAudioFormat, selectedAudioQuality);
    }
  };

  const videoFormats = [
    { id: "mp4", label: "MP4", tag: "Universal (H.264/AAC)", recommended: true },
    { id: "webm", label: "WebM", tag: "Optimized VP9/Opus", recommended: false },
    { id: "mkv", label: "MKV", tag: "Matroska Container", recommended: false },
    { id: "mov", label: "MOV", tag: "Apple QuickTime", recommended: false },
  ];

  const audioFormats = [
    { id: "mp3", label: "MP3", tag: "320 kbps Studio Quality", recommended: true },
    { id: "m4a", label: "M4A / AAC", tag: "High Fidelity Apple", recommended: false },
    { id: "wav", label: "WAV", tag: "Uncompressed PCM 24-bit", recommended: false },
    { id: "flac", label: "FLAC", tag: "Lossless Audio Archive", recommended: false },
  ];

  const audioQualities = [
    { id: "320k", label: "320 kbps", description: "Studio Master Quality" },
    { id: "256k", label: "256 kbps", description: "High Fidelity" },
    { id: "192k", label: "192 kbps", description: "Standard Broadcast" },
    { id: "128k", label: "128 kbps", description: "Compact Voice / Data" },
  ];

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-card p-5 sm:p-7 space-y-6">
      {/* Top Header & Mode Pill Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight">Format & Transcoding Settings</h3>
          <p className="text-xs text-slate-500 mt-0.5">Select your desired media container, resolution, and audio fidelity</p>
        </div>

        {/* Mode switcher segmented pills */}
        <div className="inline-flex p-1 rounded-xl bg-slate-100/90 border border-slate-200/70 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode("video")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
              mode === "video"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Film className="h-3.5 w-3.5 text-primary-600" />
            <span>Video & Audio</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("audio")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
              mode === "audio"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Music className="h-3.5 w-3.5 text-emerald-600" />
            <span>Audio Only</span>
          </button>
        </div>
      </div>

      {mode === "video" ? (
        /* ── VIDEO CONFIG ── */
        <div className="space-y-6">
          {/* Resolution Selection Chips */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-primary-600" />
                Select Resolution
              </label>
              <span className="text-[11px] text-slate-400">
                {media.resolutions?.length || 0} quality tier{media.resolutions?.length === 1 ? "" : "s"} available
              </span>
            </div>

            {media.resolutions && media.resolutions.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {media.resolutions.map((res) => {
                  const isSelected = selectedResolution === res.label;
                  return (
                    <button
                      key={res.label}
                      type="button"
                      onClick={() => setSelectedResolution(res.label)}
                      className={`relative flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "bg-primary-50/70 border-primary-500 ring-2 ring-primary-500/10 shadow-xs"
                          : "bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/70"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-sm font-bold text-slate-900">{res.label}</span>
                        {isSelected && <CheckCircle2 className="h-4 w-4 text-primary-600" />}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500">
                        {res.fps ? <span>{res.fps} FPS</span> : null}
                        {res.height ? <span>• {res.height}p</span> : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 flex items-center justify-between">
                <span>Original Source Stream (Automatic Best Quality)</span>
                <Badge variant="default">Auto</Badge>
              </div>
            )}
          </div>

          {/* Container Format Selection */}
          <div>
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Film className="h-3.5 w-3.5 text-primary-600" />
              Target Output Container
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {videoFormats.map((fmt) => {
                const isSelected = selectedVideoFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setSelectedVideoFormat(fmt.id)}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-primary-50/70 border-primary-500 ring-2 ring-primary-500/10 shadow-xs"
                        : "bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-bold text-slate-900 uppercase">.{fmt.label}</span>
                      {isSelected && <Check className="h-4 w-4 text-primary-600" />}
                    </div>
                    <span className="text-[11px] text-slate-500 mt-1 leading-tight line-clamp-1">
                      {fmt.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Processing Mode Banner */}
          <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-medium">Pipeline Strategy:</span>
              {isDirectStream ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                  <Zap className="h-3 w-3 text-emerald-600" /> Direct Stream Copy (Instant, Lossless)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 border border-indigo-200">
                  <Cpu className="h-3 w-3 text-indigo-600" /> FFmpeg Transcoding Pipeline
                </span>
              )}
            </div>

            {matchedSizeObj?.size_label && (
              <div className="text-slate-600 font-medium flex items-center gap-1.5 self-end sm:self-auto">
                <HardDrive className="h-3.5 w-3.5 text-slate-400" />
                <span>Approx. Size: <strong className="text-slate-900">{matchedSizeObj.size_label}</strong></span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ── AUDIO CONFIG ── */
        <div className="space-y-6">
          {/* Audio Format Selection */}
          <div>
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Music className="h-3.5 w-3.5 text-emerald-600" />
              Target Audio Container
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {audioFormats.map((fmt) => {
                const isSelected = selectedAudioFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setSelectedAudioFormat(fmt.id)}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/10 shadow-xs"
                        : "bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-bold text-slate-900 uppercase">.{fmt.label}</span>
                      {isSelected && <Check className="h-4 w-4 text-emerald-600" />}
                    </div>
                    <span className="text-[11px] text-slate-500 mt-1 leading-tight line-clamp-1">
                      {fmt.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audio Bitrate Quality */}
          <div>
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Bitrate Quality
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {audioQualities.map((q) => {
                const isSelected = selectedAudioQuality === q.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSelectedAudioQuality(q.id)}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/10 shadow-xs"
                        : "bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-bold text-slate-900">{q.label}</span>
                      {isSelected && <Check className="h-4 w-4 text-emerald-600" />}
                    </div>
                    <span className="text-[11px] text-slate-500 mt-0.5">{q.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-emerald-800 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-emerald-600 flex-shrink-0" />
            <span>High-fidelity audio extraction directly extracts sound without video re-encoding overhead.</span>
          </div>
        </div>
      )}

      {/* Main Download CTA Button */}
      <div className="pt-2">
        <Button
          onClick={handleStart}
          isLoading={isDownloading}
          size="lg"
          className="w-full text-base font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          <Download className="h-5 w-5 mr-2" />
          {isDownloading
            ? "Queueing Processing Pipeline..."
            : `Download ${mode === "video" ? `${selectedVideoFormat.toUpperCase()} (${selectedResolution})` : `${selectedAudioFormat.toUpperCase()} Audio`}`}
        </Button>
      </div>
    </div>
  );
}
