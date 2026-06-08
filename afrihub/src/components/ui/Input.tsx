"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, icon, className, id, ...props },
  ref,
) {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-fg-muted"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-dim">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "h-12 w-full rounded-xl border border-line bg-surface/60 px-4 text-sm text-fg placeholder:text-fg-dim",
            "transition-all duration-200 outline-none",
            "focus:border-violet/60 focus:bg-surface focus:ring-4 focus:ring-violet/15",
            icon && "pl-11",
            className,
          )}
          {...props}
        />
      </div>
      {hint && <p className="mt-1.5 text-xs text-fg-dim">{hint}</p>}
    </div>
  );
});
