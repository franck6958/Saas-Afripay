"use client";

import Link from "next/link";
import {
  Wallet,
  Receipt,
  Users,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { PageHeader, StatCard, BarChart, Donut } from "@/components/app/widgets";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useI18n, pick } from "@/lib/i18n";
import {
  ADMIN_KPIS,
  REVENUE_SERIES,
  PROVIDER_SPLIT,
  TRANSACTIONS,
} from "@/lib/data";
import { formatXAF } from "@/lib/utils";

export default function AdminOverview() {
  const { lang } = useI18n();

  return (
    <>
      <PageHeader
        title={pick(lang, "Vue d'ensemble", "Overview")}
        subtitle={pick(lang, "Pilotage de la plateforme en temps réel.", "Real-time platform monitoring.")}
        action={
          <Button href="/admin/transactions" variant="secondary">
            <Receipt size={16} /> {pick(lang, "Voir les transactions", "View transactions")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={pick(lang, "Revenus (30 j)", "Revenue (30d)")} value={formatXAF(ADMIN_KPIS.revenue, lang)} delta={ADMIN_KPIS.revenueDelta} icon={Wallet} accent="cyan" />
        <StatCard label={pick(lang, "Transactions", "Transactions")} value={ADMIN_KPIS.transactions.toLocaleString(lang)} delta={ADMIN_KPIS.transactionsDelta} icon={Receipt} accent="violet" />
        <StatCard label={pick(lang, "Utilisateurs actifs", "Active users")} value={String(ADMIN_KPIS.activeUsers)} delta={ADMIN_KPIS.activeUsersDelta} icon={Users} accent="gold" />
        <StatCard label={pick(lang, "Taux d'échec", "Failure rate")} value={`${ADMIN_KPIS.failureRate}%`} delta={ADMIN_KPIS.failureDelta} icon={AlertTriangle} accent="magenta" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <CardHeader
            title={pick(lang, "Revenus — 14 derniers jours", "Revenue — last 14 days")}
            subtitle={pick(lang, "En milliers de FCFA", "In thousands of FCFA")}
            action={
              <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                +{ADMIN_KPIS.revenueDelta}%
              </span>
            }
          />
          <div className="mt-6">
            <BarChart data={REVENUE_SERIES} />
          </div>
        </Card>

        <Card className="p-6">
          <CardHeader title={pick(lang, "Répartition opérateurs", "Operator split")} />
          <div className="mt-8 flex justify-center">
            <Donut segments={PROVIDER_SPLIT} />
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Recent tx */}
        <Card className="p-6 lg:col-span-2">
          <CardHeader
            title={pick(lang, "Dernières transactions", "Latest transactions")}
            action={
              <Link href="/admin/transactions" className="text-sm text-cyan-soft hover:underline">
                {pick(lang, "Tout voir", "View all")}
              </Link>
            }
          />
          <div className="mt-4 divide-y divide-line/60">
            {TRANSACTIONS.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{tx.label}</p>
                  <p className="text-xs text-fg-dim">{tx.ref} · {tx.provider}</p>
                </div>
                <span className="text-sm font-semibold">{formatXAF(tx.amount, lang)}</span>
                <div className="w-24 text-right">
                  <StatusPill status={tx.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Reconciliation */}
        <Card className="flex flex-col p-6">
          <CardHeader title={pick(lang, "Réconciliation", "Reconciliation")} />
          <div className="mt-6 flex flex-col items-center">
            <div className="relative grid h-32 w-32 place-items-center">
              <svg className="h-32 w-32 -rotate-90">
                <circle cx="64" cy="64" r="56" fill="none" stroke="var(--color-line)" strokeWidth="10" />
                <circle
                  cx="64" cy="64" r="56" fill="none"
                  stroke="url(#recg)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(ADMIN_KPIS.reconciliation / 100) * 2 * Math.PI * 56} ${2 * Math.PI * 56}`}
                />
                <defs>
                  <linearGradient id="recg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#34e2a3" />
                    <stop offset="100%" stopColor="#22e3d6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <p className="font-display text-2xl font-bold">{ADMIN_KPIS.reconciliation}%</p>
                <p className="text-[10px] text-fg-dim">{pick(lang, "auto", "auto")}</p>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-fg-muted">
              {pick(lang, "Cible MVP > 98 %. 3 écarts à résoudre.", "MVP target > 98%. 3 gaps to resolve.")}
            </p>
          </div>
          <div className="mt-4 flex-1" />
          <Link
            href="/admin/reconciliation"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-line py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            <ShieldCheck size={15} /> {pick(lang, "Ouvrir la console", "Open console")}
            <ArrowRight size={14} />
          </Link>
        </Card>
      </div>
    </>
  );
}
