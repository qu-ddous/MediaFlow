"use client";

import React, { useState } from "react";
import { 
  Layers, 
  Sparkles, 
  UploadCloud, 
  FileVideo, 
  CheckCircle2, 
  ArrowRight,
  HardDrive,
  Film,
  Music,
  Download,
  X,
  FileCheck2,
  RefreshCw
} from "lucide-react";
import { useDownloads } from "@/hooks/use-downloads";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { formatFileSize } from "@/lib/utils";

export default function ConverterPage() {
  const { data: downloads } = useDownloads();
  const completedJobs = (downloads || []).filter((d) => d.status === "completed");
  const { toast } = useToast();

  const [mode, setMode] = useState<"downloads" | "upload">("downloads");
  const [selectedJobId, setSelectedJobId] = useState<string>("");
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [targetCategory, setTargetCategory] = useState<"video" | "audio">("video");
  const [targetFormat, setTargetFormat] = useState("mp4");
  const [targetResolution, setTargetResolution] = useState("original");
  const [isConverting, setIsConverting] = useState(false);
  const [convertedJobId, setConvertedJobId] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileToUpload(e.dataTransfer.files[0]);
    }
  };

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "downloads" && !selectedJobId) {
      toast({
        title: "Source file required",
        description: "Please select a completed download to convert",
        type: "error",
      });
      return;
    }

    if (mode === "upload" && !fileToUpload) {
      toast({
        title: "File required",
        description: "Please choose or drop a media file to upload",
        type: "error",
      });
      return;
    }

    setIsConverting(true);
    setConvertedJobId(null);

    try {
      if (mode === "downloads") {
        const res = await api.startConversion({
          job_id: selectedJobId,
          output_format: targetFormat,
          resolution: targetResolution !== "original" ? targetResolution : undefined,
        });
        setConvertedJobId(res.job_id);
        toast({
          title: "Transcoding Queued",
          description: `Task ${res.job_id.slice(0, 8)}... started processing with FFmpeg.`,
          type: "success",
        });
      } else if (fileToUpload) {
        const formData = new FormData();
        formData.append("file", fileToUpload);
        formData.append("output_format", targetFormat);
        if (targetResolution !== "original") {
          formData.append("resolution", targetResolution);
        }

        const res = await api.uploadAndConvert(formData);
        setConvertedJobId(res.job_id);
        toast({
          title: "File Uploaded & Queued",
          description: `File uploaded successfully. Transcoding started.`,
          type: "success",
        });
      }
    } catch (err: any) {
      toast({
        title: "Conversion Failed",
        description: err.message || "Failed to start conversion",
        type: "error",
      });
    } finally {
      setIsConverting(false);
    }
  };

  const videoFormats = [
    { id: "mp4", label: "MP4", tag: "Universal (H.264 / AAC)" },
    { id: "webm", label: "WebM", tag: "Web Stream (VP9 / Opus)" },
    { id: "mkv", label: "MKV", tag: "Matroska Multimedia" },
    { id: "mov", label: "MOV", tag: "Apple QuickTime" },
  ];

  const audioFormats = [
    { id: "mp3", label: "MP3", tag: "320 kbps Studio Fidelity" },
    { id: "m4a", label: "M4A", tag: "Apple AAC Audio" },
    { id: "wav", label: "WAV", tag: "Uncompressed PCM" },
    { id: "flac", label: "FLAC", tag: "Lossless Audio Archive" },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 border border-primary-200/70 text-primary-700 text-xs font-semibold mb-3">
          <Sparkles className="h-3.5 w-3.5 text-primary-600" />
          <span>FFmpeg Transcoding Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Media Transcoder & Format Converter
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
          Downscale video resolutions, convert between container formats, or extract pure high-fidelity audio without quality degradation.
        </p>
      </div>

      {/* Mode Switcher Segmented Pills */}
      <div className="inline-flex p-1 rounded-xl bg-slate-100/90 border border-slate-200/70 text-xs font-medium w-full sm:w-auto">
        <button
          type="button"
          onClick={() => setMode("downloads")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            mode === "downloads"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Layers className="h-3.5 w-3.5 text-primary-600" />
          <span>From Session Downloads ({completedJobs.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("upload")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            mode === "upload"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <UploadCloud className="h-3.5 w-3.5 text-emerald-600" />
          <span>Upload Local File</span>
        </button>
      </div>

      <form onSubmit={handleConvert} className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-card space-y-6">
        {mode === "downloads" ? (
          /* Session Download Picker */
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Select Source File (Completed in this session)
            </label>
            <Select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
            >
              <option value="">-- Choose a downloaded file --</option>
              {completedJobs.map((j) => (
                <option key={j.job_id} value={j.job_id}>
                  {j.title || j.source_url} (.{j.requested_format} • {formatFileSize(j.file_size)})
                </option>
              ))}
            </Select>
            {completedJobs.length === 0 && (
              <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-800 flex items-center justify-between">
                <span>No completed downloads found in this session.</span>
                <button
                  type="button"
                  onClick={() => setMode("upload")}
                  className="font-bold underline hover:text-amber-900"
                >
                  Upload a local file instead
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Drag and Drop Upload Zone */
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Upload Media File (Video or Audio)
            </label>
            
            {fileToUpload ? (
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{fileToUpload.name}</p>
                    <p className="text-xs text-slate-500">{formatFileSize(fileToUpload.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFileToUpload(null)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-200/60 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                  isDragging
                    ? "border-primary-500 bg-primary-50/50"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
                  <UploadCloud className="h-6 w-6 text-primary-600" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Drag and drop your file here, or{" "}
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer text-primary-600 hover:text-primary-700 underline font-bold"
                    >
                      browse files
                    </label>
                  </p>
                  <p className="text-xs text-slate-400">
                    Supports MP4, WebM, MKV, MOV, MP3, WAV, FLAC up to 2 GB
                  </p>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="sr-only"
                  accept="video/*,audio/*,.mp4,.webm,.mkv,.avi,.mov,.mp3,.wav,.m4a,.flac"
                  onChange={(e) => setFileToUpload(e.target.files?.[0] || null)}
                />
              </div>
            )}
          </div>
        )}

        {/* Target Output Settings */}
        <div className="space-y-4 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Output Transcoding Target
            </label>

            {/* Target Category Pill */}
            <div className="inline-flex p-0.5 rounded-lg bg-slate-100 text-[11px] font-medium border border-slate-200/60">
              <button
                type="button"
                onClick={() => {
                  setTargetCategory("video");
                  setTargetFormat("mp4");
                }}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  targetCategory === "video" ? "bg-white text-slate-900 font-bold shadow-xs" : "text-slate-600"
                }`}
              >
                Video
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetCategory("audio");
                  setTargetFormat("mp3");
                }}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  targetCategory === "audio" ? "bg-white text-slate-900 font-bold shadow-xs" : "text-slate-600"
                }`}
              >
                Audio Only
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(targetCategory === "video" ? videoFormats : audioFormats).map((fmt) => {
              const isSelected = targetFormat === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setTargetFormat(fmt.id)}
                  className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "bg-primary-50/70 border-primary-500 ring-2 ring-primary-500/10 shadow-xs"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-sm font-bold text-slate-900 uppercase">.{fmt.label}</span>
                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-primary-600" />}
                  </div>
                  <span className="text-[11px] text-slate-500 mt-1 line-clamp-1">{fmt.tag}</span>
                </button>
              );
            })}
          </div>

          {targetCategory === "video" && (
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                Target Resolution Downscale
              </label>
              <Select
                value={targetResolution}
                onChange={(e) => setTargetResolution(e.target.value)}
              >
                <option value="original">Keep Source Resolution (Default)</option>
                <option value="1080p">1080p Full HD (1920x1080)</option>
                <option value="720p">720p HD (1280x720)</option>
                <option value="480p">480p SD (854x480)</option>
                <option value="360p">360p Mobile Compact (640x360)</option>
              </Select>
            </div>
          )}
        </div>

        {/* Converted Job Result Banner */}
        {convertedJobId && (
          <div className="p-4 rounded-xl bg-emerald-50/90 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-900 animate-slide-up">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">Transcode Task Dispatched!</p>
                <p className="text-emerald-700 font-mono text-[11px]">Task ID: {convertedJobId}</p>
              </div>
            </div>

            <a
              href={api.getConvertedFileUrl(convertedJobId)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-xs self-start sm:self-auto"
              download
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download File</span>
            </a>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          isLoading={isConverting}
          disabled={(mode === "downloads" && !selectedJobId) || (mode === "upload" && !fileToUpload)}
          className="w-full font-bold text-base py-3.5 rounded-xl shadow-md"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          {isConverting ? "Transcoding with FFmpeg..." : `Convert to .${targetFormat.toUpperCase()}`}
        </Button>
      </form>
    </div>
  );
}
