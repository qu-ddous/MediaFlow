import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, ShieldCheck, HelpCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ContactPage() {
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
          <MessageSquare className="h-3.5 w-3.5 text-primary-600" />
          <span>Support & Inquiries</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Contact & Technical Support
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
          Need assistance with stream analysis, transcoding pipelines, or have legal questions regarding MediaFlow?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
        <Card className="hover:shadow-card-hover transition-all">
          <CardHeader>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 mb-2 border border-primary-100 shadow-xs">
              <Mail className="h-5 w-5" />
            </div>
            <CardTitle className="text-base font-bold">Technical Support & Bugs</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-600 space-y-2">
            <p>For engine issues, failed stream extractions, or feature proposals:</p>
            <a 
              href="mailto:support@mediaflow.local" 
              className="font-mono font-semibold text-primary-600 hover:underline block pt-1"
            >
              support@mediaflow.local
            </a>
          </CardContent>
        </Card>

        <Card className="hover:shadow-card-hover transition-all">
          <CardHeader>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-2 border border-emerald-100 shadow-xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <CardTitle className="text-base font-bold">Compliance & Legal Officer</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-600 space-y-2">
            <p>For content inquiries, DMCA notices, or privacy questions:</p>
            <a 
              href="mailto:compliance@mediaflow.local" 
              className="font-mono font-semibold text-emerald-700 hover:underline block pt-1"
            >
              compliance@mediaflow.local
            </a>
          </CardContent>
        </Card>
      </div>

      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-card text-xs text-slate-600 flex items-start gap-3">
        <HelpCircle className="h-4 w-4 text-primary-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-slate-900">Before reaching out...</p>
          <p className="text-slate-500 mt-0.5">
            Check our <Link href="/faq" className="text-primary-600 underline font-semibold">Frequently Asked Questions</Link> page for common answers regarding unsupported DRM streams, rate limits, and audio extraction options.
          </p>
        </div>
      </div>
    </div>
  );
}
