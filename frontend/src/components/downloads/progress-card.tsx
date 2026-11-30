"use client";

import React from "react";
import Link from "next/link";
import { 
  Download, 
  XCircle, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  FileVideo, 
  FileAudio, 
  ExternalLink, 
  Trash2,
  Layers,
  ArrowRight,
  HardDrive,
  Gauge
} from "lucide-react";
import { DownloadJob } from "@/types";
import { useJobSSE } from "@/hooks/use-sse";
import { useCancelDownload, useDeleteDownload, useRetryDownload } from "@/hooks/use-downloads";
import { formatFileSize, truncateText } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

interface ProgressCardProps {
  job: DownloadJob;
}

export function ProgressCard({ job }: ProgressCardProps) {
  // Connect to SSE for real-time events if active
  const isActive = job.status === "downloading" || job.status === "processing" || job.status === "pending";
  useJobSSE(job.job_id, isActive);

  const cancelMutation = useCancelDownload();
  const retryMutation = useRetryDownload();
  const deleteMutation = useDeleteDownload();

  const isAudio = ["mp3", "m4a", "wav", "flac"].includes((job.requested_format || "").toLowerCase());

  const getStatusBadge = () => {
    switch (job.status) {
      case "completed":
        return (
          <Badge variant="success" className="gap-1 font-semibold">
            <CheckCircle2 className="h-3 w-3" />
            Ready for Download
          </Badge>
        );
      case "downloading":
        return (
          <Badge variant="default" className="animate-pulse-subtle gap-1 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-600 animate-ping" />
            Downloading Stream
          </Badge>
        );
      case "processing":
        return (
          <Badge variant="warning" className="animate-pulse-subtle gap-1 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-600 animate-ping" />
            FFmpeg Transcoding
          </Badge>
        );
      case "failed":
        return (
          <Badge variant="error" className="gap-1 font-semibold">
            <AlertCircle className="h-3 w-3" />
            Failed
          </Badge>
        );
      case "cancelled":
        return <Badge variant="neutral">Cancelled</Badge>;
      default:
        return <Badge variant="neutral">Queued</Badge>;
    }
  };

  const getCardBorder = () => {
    if (job.status === "completed") return "border-emerald-200/90 hover:border-emerald-300";
    if (job.status === "downloading" || job.status === "processing") return "border-primary-300 ring-2 ring-primary-500/10";
    if (job.status === "failed") return "border-rose-200 hover:border-rose-300";
    return "border-slate-200/90";
  };

  return (
    <div className={`p-5 sm:p-6 rounded-2xl bg-white border ${getCardBorder()} shadow-card hover:shadow-card-hover transition-all duration-200 space-y-4`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl shadow-xs ${
            isAudio ? "bg-emerald-50 text-emerald-600 border border-emerald-200/60" : "bg-primary-50 text-primary-600 border border-primary-200/60"
          }`}>
            {isAudio ? <FileAudio className="h-5 w-5" /> : <FileVideo className="h-5 w-5" />}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              {job.title || truncateText(job.source_url, 48)}
            </h4>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
              <span className="font-bold uppercase text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-[11px] border border-slate-200/60">
                .{job.requested_format || "mp4"}
              </span>
              <span>•</span>
              <span className="font-medium">{job.requested_quality || "Original"}</span>
              {job.file_size ? (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                    <HardDrive className="h-3 w-3 text-slate-400" />
                    {formatFileSize(job.file_size)}
                  </span>
                </>
              ) : null}
            </div>
          </div>
        </div>

        <div className="self-start sm:self-auto">{getStatusBadge()}</div>
      </div>

      {/* Progress Bar (when active) */}
      {(job.status === "downloading" || job.status === "processing") && (
        <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary-600 animate-pulse" />
              {job.status === "processing" ? "Transcoding with FFmpeg..." : "Streaming media bytes..."}
            </span>
            <span className="font-mono text-primary-700">{job.progress.toFixed(1)}%</span>
          </div>
          <Progress value={job.progress} animate={true} />
          <div className="flex justify-between items-center text-[11px] text-slate-500 pt-0.5 font-medium">
            <span className="inline-flex items-center gap-1">
              <Gauge className="h-3 w-3 text-slate-400" />
              {job.download_speed ? `Rate: ${job.download_speed}` : "Calculating throughput..."}
            </span>
            <span className="text-slate-400">SSE Live Stream</span>
          </div>
        </div>
      )}

      {/* Error state */}
      {job.status === "failed" && job.error_message && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200/80 text-xs text-rose-700 flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5 text-rose-600" />
          <div className="flex-1">
            <p className="font-bold">Download or Transcode Interrupted</p>
            <p className="text-rose-600/90 mt-0.5 font-mono text-[11px]">{job.error_message}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
        <span className="text-[11px] text-slate-400">
          Task ID: <code className="font-mono">{job.job_id.slice(0, 8)}</code>
        </span>

        <div className="flex items-center gap-2">
          {job.status === "completed" && (
            <>
              <Link
                href={`/converter`}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 px-3 py-2 text-xs font-semibold transition-colors"
                title="Convert this file to another format"
              >
                <Layers className="h-3.5 w-3.5 text-slate-500" />
                <span>Transcode</span>
              </Link>

              <a
                href={api.getDownloadFileUrl(job.job_id)}
                download
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-bold shadow-sm shadow-emerald-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save File</span>
              </a>
            </>
          )}

          {(job.status === "downloading" || job.status === "processing" || job.status === "pending") && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => cancelMutation.mutate(job.job_id)}
              isLoading={cancelMutation.isPending}
              className="text-xs text-slate-500 hover:text-rose-600 hover:bg-rose-50"
            >
              <XCircle className="h-3.5 w-3.5 mr-1" />
              Cancel
            </Button>
          )}

          {(job.status === "failed" || job.status === "cancelled") && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => retryMutation.mutate(job.job_id)}
              isLoading={retryMutation.isPending}
              className="text-xs"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-1" />
              Retry Task
            </Button>
          )}

          <button
            onClick={() => deleteMutation.mutate(job.job_id)}
            title="Delete from list"
            className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
