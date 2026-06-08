import { cn } from "@/lib/utils";
import type { TxStatus } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "violet" | "cyan" | "gold" | "success" | "warning" | "danger";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "border-line text-fg-muted bg-white/[0.03]",
    violet: "border-violet/40 text-violet-soft bg-violet/10",
    cyan: "border-cyan/40 text-cyan-soft bg-cyan/10",
    gold: "border-gold/40 text-gold bg-gold/10",
    success: "border-success/40 text-success bg-success/10",
    warning: "border-warning/40 text-warning bg-warning/10",
    danger: "border-danger/40 text-danger bg-danger/10",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const dot = "h-1.5 w-1.5 rounded-full";

export function StatusPill({ status }: { status: TxStatus }) {
  const { t } = useI18n();
  if (status === "succeeded")
    return (
      <Badge tone="success">
        <span className={cn(dot, "bg-success")} />
        {t("common.success")}
      </Badge>
    );
  if (status === "pending")
    return (
      <Badge tone="warning">
        <span className={cn(dot, "bg-warning animate-pulse")} />
        {t("common.pending")}
      </Badge>
    );
  return (
    <Badge tone="danger">
      <span className={cn(dot, "bg-danger")} />
      {t("common.failed")}
    </Badge>
  );
}
