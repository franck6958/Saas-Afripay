"use client";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white/[0.03] p-0.5 text-xs font-semibold",
        className,
      )}
    >
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            lang === l ? "bg-gradient-to-r from-violet to-cyan text-white" : "text-fg-dim hover:text-fg",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
