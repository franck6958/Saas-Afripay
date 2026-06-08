"use client";

import { useState, useMemo } from "react";
import { Search, Download, Receipt, Filter } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProviderIcon } from "@/components/brand/BrandIcons";
import { StatusPill } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import { TRANSACTIONS, type TxStatus } from "@/lib/data";
import { cn, formatXAF } from "@/lib/utils";

type StatusFilter = "all" | TxStatus;

export function TransactionTable({ admin = false }: { admin?: boolean }) {
  const { lang } = useI18n();
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    return TRANSACTIONS.filter((t) => {
      const mq =
        t.label.toLowerCase().includes(query.toLowerCase()) ||
        t.ref.toLowerCase().includes(query.toLowerCase()) ||
        (t.client?.toLowerCase().includes(query.toLowerCase()) ?? false);
      const ms = status === "all" || t.status === status;
      return mq && ms;
    });
  }, [status, query]);

  const tabs: { key: StatusFilter; label: string }[] = [
    { key: "all", label: pick(lang, "Toutes", "All") },
    { key: "succeeded", label: pick(lang, "Réussies", "Succeeded") },
    { key: "pending", label: pick(lang, "En attente", "Pending") },
    { key: "failed", label: pick(lang, "Échouées", "Failed") },
  ];

  return (
    <Card className="p-0">
      <div className="flex flex-col gap-3 border-b border-line/60 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex flex-wrap rounded-full border border-line bg-white/[0.03] p-1 text-sm">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setStatus(t.key)}
              className={cn(
                "rounded-full px-3.5 py-1.5 font-medium transition-colors",
                status === t.key ? "bg-gradient-to-r from-violet to-cyan text-white" : "text-fg-muted hover:text-fg",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-64">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-dim" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(lang, "Réf, libellé, client…", "Ref, label, client…")}
              className="h-10 w-full rounded-full border border-line bg-void/40 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-fg-dim focus:border-violet/50"
            />
          </div>
          <button className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3.5 text-sm text-fg-muted transition-colors hover:text-fg">
            <Download size={15} /> <span className="hidden sm:inline">CSV</span>
          </button>
        </div>
      </div>

      {/* head */}
      <div
        className={cn(
          "hidden gap-4 px-5 py-3 text-xs font-medium uppercase tracking-wider text-fg-dim lg:grid",
          admin
            ? "grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.9fr_auto]"
            : "grid-cols-[1.6fr_1fr_0.9fr_auto]",
        )}
      >
        <span>{pick(lang, "Transaction", "Transaction")}</span>
        <span>{pick(lang, "Opérateur", "Operator")}</span>
        {admin && <span className="text-right">{pick(lang, "Frais", "Fee")}</span>}
        {admin && <span className="text-right">{pick(lang, "Commission", "Commission")}</span>}
        <span className="text-right">{pick(lang, "Montant", "Amount")}</span>
        <span className="text-right">{pick(lang, "Statut", "Status")}</span>
      </div>

      <div className="divide-y divide-line/60">
        {rows.map((tx) => (
          <div
            key={tx.id}
            className={cn(
              "grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02] lg:gap-4",
              admin
                ? "lg:grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.9fr_auto]"
                : "lg:grid-cols-[1.6fr_1fr_0.9fr_auto]",
            )}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-line bg-void/50 text-cyan">
                <Receipt size={16} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{tx.label}</p>
                <p className="text-xs text-fg-dim">
                  {tx.client ? `${tx.client} · ` : ""}
                  {tx.ref} · {new Date(tx.date).toLocaleString(lang, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between lg:block">
              <span className="text-xs text-fg-dim lg:hidden">{pick(lang, "Opérateur", "Operator")}</span>
              <span className="flex items-center gap-2 text-sm text-fg-muted">
                <ProviderIcon provider={tx.provider} size={22} className="rounded-md" />
                {tx.provider}
              </span>
            </div>

            {admin && (
              <div className="flex items-center justify-between lg:block lg:text-right">
                <span className="text-xs text-fg-dim lg:hidden">{pick(lang, "Frais", "Fee")}</span>
                <span className="text-sm text-fg-muted">{formatXAF(tx.fee, lang)}</span>
              </div>
            )}
            {admin && (
              <div className="flex items-center justify-between lg:block lg:text-right">
                <span className="text-xs text-fg-dim lg:hidden">{pick(lang, "Commission", "Commission")}</span>
                <span className="text-sm text-success">{formatXAF(tx.commission, lang)}</span>
              </div>
            )}

            <div className="flex items-center justify-between lg:block lg:text-right">
              <span className="text-xs text-fg-dim lg:hidden">{pick(lang, "Montant", "Amount")}</span>
              <span className="text-sm font-semibold">{formatXAF(tx.amount, lang)}</span>
            </div>

            <div className="flex justify-start lg:justify-end">
              <StatusPill status={tx.status} />
            </div>
          </div>
        ))}

        {rows.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <Filter size={28} className="text-fg-dim" />
            <p className="text-sm text-fg-muted">{pick(lang, "Aucune transaction.", "No transactions.")}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
