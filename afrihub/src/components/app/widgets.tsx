"use client";

import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="mt-1.5 text-sm text-fg-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  accent = "violet",
}: {
  label: string;
  value: string;
  delta?: number;
  icon: LucideIcon;
  accent?: "violet" | "cyan" | "gold" | "magenta" | "success";
}) {
  const accents: Record<string, string> = {
    violet: "from-violet/20 to-violet/5 text-violet-soft",
    cyan: "from-cyan/20 to-cyan/5 text-cyan-soft",
    gold: "from-gold/20 to-gold/5 text-gold",
    magenta: "from-magenta/20 to-magenta/5 text-magenta",
    success: "from-success/20 to-success/5 text-success",
  };
  const up = (delta ?? 0) >= 0;
  return (
    <div className="glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15">
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br",
            accents[accent],
          )}
        >
          <Icon size={20} />
        </span>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              up ? "bg-success/10 text-success" : "bg-danger/10 text-danger",
            )}
          >
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {up ? "+" : ""}
            {delta}%
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-0.5 text-sm text-fg-muted">{label}</p>
    </div>
  );
}

/** Histogramme SVG simple et animé. */
export function BarChart({
  data,
  className,
}: {
  data: number[];
  className?: string;
}) {
  const max = Math.max(...data);
  return (
    <div className={cn("flex h-40 items-end gap-1.5", className)}>
      {data.map((v, i) => (
        <div key={i} className="group relative flex flex-1 items-end">
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-violet/40 to-cyan/70 transition-all duration-500 group-hover:from-violet group-hover:to-cyan"
            style={{ height: `${(v / max) * 100}%` }}
          />
        </div>
      ))}
    </div>
  );
}

/** Donut SVG pour répartition. */
export function Donut({
  segments,
  size = 140,
}: {
  segments: { name: string; value: number; color: string }[];
  size?: number;
}) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex items-center gap-6">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line)" strokeWidth="12" />
        {segments.map((s) => {
          const len = (s.value / total) * c;
          const el = (
            <circle
              key={s.name}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="12"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="space-y-2">
        {segments.map((s) => (
          <div key={s.name} className="flex items-center gap-2 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
            <span className="text-fg-muted">{s.name}</span>
            <span className="ml-auto font-semibold">{s.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
