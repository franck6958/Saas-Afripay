"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function OtpInput({
  length = 4,
  onComplete,
}: {
  length?: number;
  onComplete?: (code: string) => void;
}) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const set = (i: number, v: string) => {
    const digit = v.replace(/\D/g, "").slice(-1);
    const next = [...values];
    next[i] = digit;
    setValues(next);
    if (digit && i < length - 1) refs.current[i + 1]?.focus();
    if (next.every((d) => d) && next.join("").length === length) {
      onComplete?.(next.join(""));
    }
  };

  const onKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !values[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  };

  const onPaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!text) return;
    e.preventDefault();
    const next = Array(length).fill("");
    text.split("").forEach((d, idx) => (next[idx] = d));
    setValues(next);
    refs.current[Math.min(text.length, length - 1)]?.focus();
    if (text.length === length) onComplete?.(text);
  };

  return (
    <div className="flex justify-center gap-3" onPaste={onPaste}>
      {values.map((v, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          maxLength={1}
          value={v}
          onChange={(e) => set(i, e.target.value)}
          onKeyDown={(e) => onKey(i, e)}
          className={cn(
            "h-14 w-14 rounded-2xl border bg-surface/60 text-center font-display text-2xl font-bold",
            "outline-none transition-all duration-200",
            v
              ? "border-violet/60 text-fg glow-violet"
              : "border-line text-fg focus:border-violet/60 focus:ring-4 focus:ring-violet/15",
          )}
        />
      ))}
    </div>
  );
}
