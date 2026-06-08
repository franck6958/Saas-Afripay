"use client";

import { PageHeader } from "@/components/app/widgets";
import { TransactionTable } from "@/components/app/TransactionTable";
import { useI18n, pick } from "@/lib/i18n";

export default function AdminTransactions() {
  const { lang } = useI18n();
  return (
    <>
      <PageHeader
        title={pick(lang, "Transactions", "Transactions")}
        subtitle={pick(
          lang,
          "Recherche, filtres, ventilation des frais et commissions, export CSV.",
          "Search, filters, fee & commission split, CSV export.",
        )}
      />
      <TransactionTable admin />
    </>
  );
}
