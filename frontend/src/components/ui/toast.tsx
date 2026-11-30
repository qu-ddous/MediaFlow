"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
}

interface ToastProps {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}

export function ToastItem({ toast, onDismiss }: ToastProps) {
  const icons = {
    success: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 flex-shrink-0 border border-emerald-200/60">
        <CheckCircle2 className="h-4 w-4" />
      </div>
    ),
    error: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-rose-600 flex-shrink-0 border border-rose-200/60">
        <AlertCircle className="h-4 w-4" />
      </div>
    ),
    info: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-primary-600 flex-shrink-0 border border-primary-200/60">
        <Info className="h-4 w-4" />
      </div>
    ),
  };

  const borders = {
    success: "border-emerald-200/90 bg-white/95 text-emerald-950",
    error: "border-rose-200/90 bg-white/95 text-rose-950",
    info: "border-primary-200/90 bg-white/95 text-slate-900",
  };

  return (
    <div
      className={cn(
        "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md transition-all animate-slide-up",
        borders[toast.type]
      )}
      role="alert"
    >
      {icons[toast.type]}
      <div className="flex-1 min-w-0 pt-0.5">
        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{toast.description}</p>
        )}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="rounded-lg p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        aria-label="Close toast"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      aria-live="assertive"
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-end px-4 py-6 sm:p-6 gap-2.5 overflow-hidden"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
