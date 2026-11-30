import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default: "bg-primary-50/90 text-primary-700 border border-primary-200/70 shadow-xs",
        success: "bg-emerald-50/90 text-emerald-700 border border-emerald-200/70 shadow-xs",
        warning: "bg-amber-50/90 text-amber-700 border border-amber-200/70 shadow-xs",
        error: "bg-rose-50/90 text-rose-700 border border-rose-200/70 shadow-xs",
        neutral: "bg-slate-100 text-slate-700 border border-slate-200/80 shadow-xs",
        outline: "bg-white text-slate-600 border border-slate-200 shadow-xs",
        violet: "bg-purple-50 text-purple-700 border border-purple-200/70 shadow-xs",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px] rounded-md gap-1",
        default: "px-2.5 py-0.5 text-xs rounded-full gap-1.5",
        lg: "px-3 py-1 text-xs rounded-full gap-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

