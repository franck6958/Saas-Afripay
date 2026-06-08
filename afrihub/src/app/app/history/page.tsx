"use client";

import { Receipt, CheckCircle2, Clock, XCircle } from "lucide-react";
import { PageHeader, StatCard } from "@/components/app/widgets";
import { TransactionTable } from "@/components/app/TransactionTable";
import { useI18n, pick } from "@/lib/i18n";
import { TRANSACTIONS } from "@/lib/data";
import { formatXAF } from "@/lib/utils";

export default function HistoryPage() {
  const { lang } = useI18n();
  const succeeded = TRANSACTIONS.filter((t) => t.status === "succeeded");
  const pending = TRANSACTIONS.filter((t) => t.status === "pending").length;
  const failed = TRANSACTIONS.filter((t) => t.status === "failed").length;
  const total = succeeded.reduce((s, t) => s + t.amount, 0);

  return (
    <>
      <PageHeader
        title={pick(lang, "Historique des transactions", "Transaction history")}
        subtitle={pick(
          lang,
          "Toutes vos opérations, tracées et réconciliées.",
          "All your operations, traced and reconciled.",
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={pick(lang, "Volume réussi", "Successful volume")} value={formatXAF(total, lang)} icon={Receipt} accent="cyan" />
        <StatCard label={pick(lang, "Réussies", "Succeeded")} value={String(succeeded.length)} icon={CheckCircle2} accent="success" />
        <StatCard label={pick(lang, "En attente", "Pending")} value={String(pending)} icon={Clock} accent="gold" />
        <StatCard label={pick(lang, "Échouées", "Failed")} value={String(failed)} icon={XCircle} accent="magenta" />
      </div>

      <div className="mt-6">
        <TransactionTable />
      </div>
    </>
  );
}
