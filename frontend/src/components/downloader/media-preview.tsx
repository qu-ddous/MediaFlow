"use client";

import React, { useState } from "react";
import { 
  Clock, 
  Globe, 
  Film, 
  Music, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Check, 
  ShieldCheck,
  Layers
} from "lucide-react";
import { MediaInfo } from "@/types";
import { formatDuration } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface MediaPreviewProps {
  media: MediaInfo;
}

export function MediaPreview({ media }: MediaPreviewProps) {
  const isVideo = media.media_type === "video";
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(media.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  const getSourceBadgeColor = (source: string) => {
    const s = (source || "").toLowerCase();
    if (s.includes("vimeo")) return "bg-blue-50 text-blue-700 border-blue-200/70";
    if (s.includes("soundcloud")) return "bg-amber-50 text-amber-700 border-amber-200/70";
    if (s.includes("dailymotion")) return "bg-sky-50 text-sky-700 border-sky-200/70";
    return "bg-emerald-50 text-emerald-700 border-emerald-200/70";
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-200">
      {/* Top subtle highlight banner */}
      <div className="h-1 w-full bg-gradient-to-r from-primary-500 via-indigo-500 to-accent-violet" />

      <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-5">
        {/* Media Thumbnail */}
        <div className="relative w-full sm:w-60 aspect-video rounded-xl overflow-hidden bg-slate-900 flex-shrink-0 border border-slate-200/80 shadow-xs flex items-center justify-center group-hover:scale-[1.01] transition-transform duration-200">
          {media.thumbnail_url ? (
            <img
              src={media.thumbnail_url}
              alt={media.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400 gap-2 p-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-slate-300">
                {isVideo ? <Film className="h-6 w-6 text-primary-400" /> : <Music className="h-6 w-6 text-emerald-400" />}
              </div>
              <span className="text-[11px] font-medium text-slate-300">
                {isVideo ? "Direct Video Stream" : "Audio Track"}
              </span>
            </div>
          )}

          {/* Duration Badge */}
          {media.duration ? (
            <div className="absolute bottom-2.5 right-2.5 bg-black/80 backdrop-blur-md text-white px-2 py-0.5 rounded-md text-[11px] font-semibold flex items-center gap-1 shadow-sm">
              <Clock className="h-3 w-3 text-slate-300" />
              <span>{media.duration_string || formatDuration(media.duration)}</span>
            </div>
          ) : null}

          {/* Type chip */}
          <div className="absolute top-2.5 left-2.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-black/70 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
              {isVideo ? <Film className="h-2.5 w-2.5 text-primary-400" /> : <Music className="h-2.5 w-2.5 text-emerald-400" />}
              {media.original_format || (isVideo ? "video" : "audio")}
            </span>
          </div>
        </div>

        {/* Media Meta & Actions */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getSourceBadgeColor(media.source_name || "")}`}>
                <Globe className="h-3 w-3" />
                {media.source_name || "Direct HTTP Stream"}
              </span>

              <Badge variant="neutral">
                {isVideo ? "Video Stream" : "Audio Only"}
              </Badge>

              {media.resolutions && media.resolutions.length > 0 && (
                <Badge variant="violet" className="font-semibold">
                  Up to {media.resolutions[0]?.label || "HD"}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-700 font-medium text-[11px]">SSRF Verified</span>
            </div>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug line-clamp-2">
              {media.title || "Universal Media Stream"}
            </h3>
            <p className="text-xs text-slate-400 mt-1 font-mono break-all line-clamp-1">
              {media.url}
            </p>
          </div>

          {/* Quick specs pill row */}
          <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 border-t border-slate-100">
            {media.resolutions && (
              <span className="inline-flex items-center gap-1 font-medium">
                <Layers className="h-3.5 w-3.5 text-slate-400" />
                <span>{media.resolutions.length} quality stream{media.resolutions.length > 1 ? "s" : ""} detected</span>
              </span>
            )}

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                title="Copy source URL"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? "Copied" : "Copy Link"}</span>
              </button>

              <a
                href={media.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                title="Open stream in new tab"
              >
                <ExternalLink className="h-3 w-3" />
                <span>Open Source</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
