"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Download, 
  Trash2, 
  History, 
  ExternalLink, 
  FileVideo, 
  FileAudio, 
  Search, 
  Layers,
  ArrowLeft,
  Calendar,
  HardDrive
} from "lucide-react";
import { useDownloads, useDeleteDownload } from "@/hooks/use-downloads";
import { formatFileSize, truncateText } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

export default function HistoryPage() {
  const { data: downloads, isLoading } = useDownloads();
  const deleteMutation = useDeleteDownload();
  const { toast } = useToast();

  const [jobToDelete, setJobToDelete] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const completed = (downloads || []).filter((d) => d.status === "completed");

  const filtered = completed.filter((job) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (job.title && job.title.toLowerCase().includes(q)) ||
      (job.source_url && job.source_url.toLowerCase().includes(q)) ||
      (job.requested_format && job.requested_format.toLowerCase().includes(q))
    );
  });

  const confirmDelete = async () => {
    if (!jobToDelete) return;
    try {
      await deleteMutation.mutateAsync(jobToDelete);
      toast({
        title: "Record Deleted",
        description: "The download history record and temporary file were removed.",
        type: "info",
      });
    } catch {
      toast({
        title: "Delete Failed",
        description: "Unable to delete download record.",
        type: "error",
      });
    } finally {
      setJobToDelete(null);
    }
  };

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
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Download History
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review completed media downloads from this session. Files remain accessible for 24 hours.
          </p>
        </div>

        {completed.length > 0 && (
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search history..."
              className="w-full rounded-xl border border-slate-200/90 bg-white pl-9 pr-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 shadow-xs transition-all"
            />
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>
      ) : completed.length === 0 ? (
        <EmptyState
          icon={History}
          title="No completed downloads yet"
          description="Finished media files will appear here ready to save, stream, or transcode."
        />
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-xs">
          No records match your search &quot;{searchQuery}&quot;.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((job) => {
            const isAudio = ["mp3", "m4a", "wav", "flac"].includes((job.requested_format || "").toLowerCase());
            return (
              <div
                key={job.job_id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-200 gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl shadow-xs ${
                    isAudio ? "bg-emerald-50 text-emerald-600 border border-emerald-200/60" : "bg-primary-50 text-primary-600 border border-primary-200/60"
                  }`}>
                    {isAudio ? <FileAudio className="h-5 w-5" /> : <FileVideo className="h-5 w-5" />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                      {job.title || truncateText(job.source_url, 45)}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
                      <span className="font-bold uppercase text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-[11px] border border-slate-200/60">
                        .{job.requested_format || "mp4"}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                        <HardDrive className="h-3 w-3 text-slate-400" />
                        {formatFileSize(job.file_size)}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Calendar className="h-3 w-3" />
                        {new Date(job.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <Link
                    href="/converter"
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors"
                    title="Transcode this file"
                  >
                    <Layers className="h-3.5 w-3.5 text-slate-500" />
                    <span>Transcode</span>
                  </Link>

                  <a
                    href={api.getDownloadFileUrl(job.job_id)}
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm shadow-emerald-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>

                  <button
                    onClick={() => setJobToDelete(job.job_id)}
                    title="Delete record and temporary file"
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(jobToDelete)}
        onClose={() => setJobToDelete(null)}
        title="Delete Download History Record?"
        description="This will permanently delete this download reference and purge the temporary transcoded file from server storage."
      >
        <div className="flex justify-end gap-2.5 pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setJobToDelete(null)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={confirmDelete}
            isLoading={deleteMutation.isPending}
          >
            Delete File
          </Button>
        </div>
      </Modal>
    </div>
  );
}
