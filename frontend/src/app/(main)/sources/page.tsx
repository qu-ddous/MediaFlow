import React from "react";
import Link from "next/link";
import { 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Globe, 
  Film, 
  Music, 
  ArrowLeft,
  Lock,
  Radio,
  FileVideo,
  FileAudio
} from "lucide-react";

export default function SourcesPage() {
  const supported = [
    { 
      name: "Direct Media URLs", 
      type: "MP4, WebM, MKV, MP3, WAV, FLAC, OGG, AAC", 
      status: "Full Bitrate Stream",
      icon: FileVideo
    },
    { 
      name: "Public Video Platforms", 
      type: "Vimeo, Dailymotion, Twitch Clips (Public)", 
      status: "Up to 4K / 60 FPS",
      icon: Film
    },
    { 
      name: "Public Audio Platforms & RSS", 
      type: "SoundCloud (Public tracks), Podcasts, Audio Feeds", 
      status: "Up to 320 kbps",
      icon: Music
    },
    { 
      name: "Creative Commons & Open Archives", 
      type: "Internet Archive, Wikimedia, Open Source Media", 
      status: "Direct Mirror",
      icon: Globe
    },
  ];

  const unsupported = [
    { 
      reason: "DRM-Protected Services", 
      note: "Spotify, Netflix, Disney+, Amazon Prime Video, Hulu, Apple TV+",
      icon: Lock
    },
    { 
      reason: "Paywalled & Premium Media", 
      note: "Subscription-only media portals, token-gated live events, member vaults",
      icon: XCircle
    },
    { 
      reason: "Private, Login-Gated Media", 
      note: "Streams requiring session cookies, 2FA, OAuth, or private user credentials",
      icon: Lock
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Downloader</span>
        </Link>
      </div>

      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-xs font-semibold mb-2">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>Verified SSRF & Copyright Safe</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Supported Sources & Compliance Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
          MediaFlow is engineered exclusively for authorized public streams, open protocols, and personal user archives.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Supported */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Supported Formats & Hosts</h2>
              <p className="text-[11px] text-slate-400">Direct streaming and remuxing</p>
            </div>
          </div>

          <div className="space-y-3">
            {supported.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/60 text-xs hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5 text-emerald-600" />
                      {s.name}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100/70 text-emerald-800">
                      {s.status}
                    </span>
                  </div>
                  <p className="text-slate-500 mt-1.5 leading-relaxed">{s.type}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unsupported */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
              <XCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Strictly Prohibited & Unsupported</h2>
              <p className="text-[11px] text-slate-400">Enforced by SSRF and DRM filters</p>
            </div>
          </div>

          <div className="space-y-3">
            {unsupported.map((u, idx) => {
              const Icon = u.icon;
              return (
                <div key={idx} className="p-3.5 rounded-xl bg-rose-50/40 border border-rose-100/80 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-rose-800">
                    <Icon className="h-3.5 w-3.5 text-rose-600 flex-shrink-0" />
                    <span>{u.reason}</span>
                  </div>
                  <p className="text-slate-500 mt-1.5 leading-relaxed">{u.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-gradient-to-r from-primary-50 to-indigo-50/60 border border-primary-100 text-xs text-primary-950 flex items-start gap-4 shadow-xs">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white flex-shrink-0 shadow-sm">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <h3 className="font-bold text-sm text-slate-900">Zero DRM Circumvention Commitment</h3>
          <p className="text-slate-600 leading-relaxed text-xs">
            MediaFlow strictly observes Digital Rights Management (DRM) and provider terms of service. Requests targeting Widevine, FairPlay, or PlayReady encrypted channels are rejected automatically with clear security explanations.
          </p>
        </div>
      </div>
    </div>
  );
}
