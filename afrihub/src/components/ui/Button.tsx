"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-violet to-cyan shadow-[0_8px_30px_-8px_rgba(124,92,255,0.7)] hover:shadow-[0_10px_40px_-8px_rgba(34,227,214,0.6)] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "text-fg glass-strong hover:border-white/20 hover:-translate-y-0.5",
  outline:
    "text-fg border border-line bg-white/[0.02] hover:bg-white/[0.05] hover:border-violet/50",
  ghost: "text-fg-muted hover:text-fg hover:bg-white/[0.05]",
  danger:
    "text-white bg-gradient-to-r from-danger to-magenta hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, BtnProps>(function Button(
  { variant = "primary", size = "md", href, className, children, ...props },
  ref,
) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button ref={ref} className={classes} {...props}>
      {children}
    </button>
  );
});
