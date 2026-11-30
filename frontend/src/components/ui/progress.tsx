import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  indicatorColor?: string;
  animate?: boolean;
}

export function Progress({
  value,
  className,
  indicatorColor = "bg-gradient-to-r from-primary-600 to-indigo-500",
  animate = false,
  ...props
}: ProgressProps) {
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <div
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-slate-100 border border-slate-200/50", className)}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-300 ease-out relative",
          indicatorColor,
          animate && "after:absolute after:inset-0 after:bg-white/20 after:animate-pulse"
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

