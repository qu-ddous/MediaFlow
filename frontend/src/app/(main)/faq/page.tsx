"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, ArrowLeft, MessageSquare } from "lucide-react";

export default function FAQPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is MediaFlow?",
      a: "MediaFlow is an enterprise-grade media analysis, download orchestration, and transcoding engine. It extracts authorized video/audio streams and allows users to convert them into standard container formats such as MP4, WebM, MP3, and WAV with real-time SSE progress reporting.",
    },
    {
      q: "Does MediaFlow store downloaded files indefinitely?",
      a: "No. All media assets are stored in isolated per-job directories on the processing server and are automatically pruned after 24 hours to safeguard your storage quota, host privacy, and disk health.",
    },
    {
      q: "Why did my download or stream inspection fail?",
      a: "Failures typically occur if: 1) The media is protected by Digital Rights Management (DRM); 2) The source requires private user logins or authentication cookies; 3) The target IP violates SSRF security boundaries (e.g. localhost, private LAN, or cloud metadata endpoints); 4) The media size exceeds the 2 GB platform ceiling.",
    },
    {
      q: "How does FFmpeg transcoding work on MediaFlow?",
      a: "Our backend directly executes optimized FFmpeg 7 binary instances using argument arrays (strictly avoiding shell string interpolation). It extracts video/audio streams, runs format remuxing or re-encoding, and streams live progress percentages to your browser via Server-Sent Events.",
    },
    {
      q: "What is the difference between Direct Stream Copy and Transcoding?",
      a: "Direct Stream Copy demuxes and remuxes existing video/audio packets into a target container without re-encoding, completing in mere seconds with 100% original quality. Transcoding runs an encoding filter (e.g. H.264 video downscaling or MP3 320k audio resampling) when a different codec or resolution is requested.",
    },
    {
      q: "Is MediaFlow safe against Server-Side Request Forgery (SSRF)?",
      a: "Yes. Every submitted URL undergoes DNS resolution prior to socket connection. Any address resolving to private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 127.0.0.0/8, or IPv6 loopbacks) is blocked before outbound requests are ever dispatched.",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200/70 text-primary-700 text-xs font-semibold mb-2">
          <HelpCircle className="h-3.5 w-3.5 text-primary-600" />
          <span>Knowledge Base</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
          Comprehensive answers regarding stream compatibility, transcoding performance, and security architecture.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = openFaq === i;
          return (
            <div 
              key={i} 
              className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : i)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors"
              >
                <span className="pr-4">{f.q}</span>
                <div className={`flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 flex-shrink-0 ${
                  isOpen ? "rotate-180 bg-primary-50 text-primary-600" : ""
                }`}>
                  <ChevronDown className="h-4 w-4" />
                </div>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl bg-slate-100/70 border border-slate-200 text-center space-y-2">
        <p className="text-xs font-bold text-slate-900">Still have questions or encountered an issue?</p>
        <p className="text-xs text-slate-500">Reach out to our technical support team for bug reporting or stream inspection.</p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-primary-400" />
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
