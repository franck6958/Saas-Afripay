"use client";

import Link from "next/link";
import {
  Tv,
  MonitorPlay,
  Share2,
  Gift,
  ArrowUpRight,
  RefreshCw,
  Receipt,
  Wallet,
  Users,
  CalendarClock,
  ChevronRight,
} from "lucide-react";
import { PageHeader, StatCard, BarChart, Donut } from "@/components/app/widgets";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import {
  TRANSACTIONS,
  RESELLER_CLIENTS,
  REVENUE_SERIES,
  PROVIDER_SPLIT,
  CURRENT_USER,
} from "@/lib/data";
import { formatXAF, initials, daysUntil } from "@/lib/utils";

export default function DashboardPage() {
  const { lang } = useI18n();

  const upcoming = [...RESELLER_CLIENTS]
    .sort((a, b) => daysUntil(a.renewal) - daysUntil(b.renewal))
    .slice(0, 4);

  const quickActions = [
    {
      href: "/app/canal",
      icon: Tv,
      title: pick(lang, "Réabonner Canal+", "Renew Canal+"),
      desc: pick(lang, "Pour vous ou un client", "For you or a client"),
      accent: "from-violet to-magenta",
    },
    {
      href: "/app/streaming",
      icon: MonitorPlay,
      title: pick(lang, "Abonnement streaming", "Streaming subscription"),
      desc: pick(lang, "Netflix, Disney+, Spotify…", "Netflix, Disney+, Spotify…"),
      accent: "from-magenta to-cyan",
    },
    {
      href: "/app/groups",
      icon: Share2,
      title: pick(lang, "Rejoindre un groupe", "Join a group"),
      desc: pick(lang, "Offres famille conformes", "Compliant family plans"),
      accent: "from-cyan to-violet",
    },
    {
      href: "/app/referrals",
      icon: Gift,
      title: pick(lang, "Inviter un ami", "Invite a friend"),
      desc: pick(lang, "Gagnez 500 FCFA", "Earn 500 FCFA"),
      accent: "from-gold to-magenta",
    },
  ];

  return (
    <>
      <PageHeader
        title={pick(lang, `Bonjour, ${CURRENT_USER.name.split(" ")[0]} 👋`, `Hello, ${CURRENT_USER.name.split(" ")[0]} 👋`)}
        subtitle={pick(
          lang,
          "Voici un aperçu de votre activité aujourd'hui.",
          "Here's an overview of your activity today.",
        )}
        action={
          <Button href="/app/canal">
            <RefreshCw size={16} /> {pick(lang, "Nouveau réabonnement", "New renewal")}
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={pick(lang, "Réabonnements ce mois", "Renewals this month")}
          value="34"
          delta={9.2}
          icon={Receipt}
          accent="violet"
        />
        <StatCard
          label={pick(lang, "Montant traité", "Volume processed")}
          value={formatXAF(412000, lang)}
          delta={12.4}
          icon={Wallet}
          accent="cyan"
        />
        <StatCard
          label={pick(lang, "Commissions gagnées", "Commissions earned")}
          value={formatXAF(18500, lang)}
          delta={6.1}
          icon={Gift}
          accent="gold"
        />
        <StatCard
          label={pick(lang, "Clients actifs", "Active clients")}
          value={String(RESELLER_CLIENTS.length)}
          delta={4.5}
          icon={Users}
          accent="magenta"
        />
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((a) => (
          <Link key={a.href} href={a.href}>
            <Card hover className="flex items-center gap-4 p-5">
              <span className={`grid h-12 w-12 flex-none place-items-center rounded-2xl bg-gradient-to-br ${a.accent} text-white`}>
                <a.icon size={22} />
              </span>
              <div className="min-w-0">
                <p className="font-display font-semibold">{a.title}</p>
                <p className="truncate text-sm text-fg-muted">{a.desc}</p>
              </div>
              <ArrowUpRight size={18} className="ml-auto text-fg-dim" />
            </Card>
          </Link>
        ))}
      </div>

      {/* Charts row */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <CardHeader
            title={pick(lang, "Volume des 14 derniers jours", "Last 14 days volume")}
            subtitle={pick(lang, "En milliers de FCFA", "In thousands of FCFA")}
            action={
              <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                +12,4%
              </span>
            }
          />
          <div className="mt-6">
            <BarChart data={REVENUE_SERIES} />
          </div>
        </Card>

        <Card className="p-6">
          <CardHeader title={pick(lang, "Par opérateur", "By operator")} />
          <div className="mt-8 flex justify-center">
            <Donut segments={PROVIDER_SPLIT} />
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Recent transactions */}
        <Card className="p-6 lg:col-span-2">
          <CardHeader
            title={pick(lang, "Transactions récentes", "Recent transactions")}
            action={
              <Link href="/app/history" className="text-sm text-cyan-soft hover:underline">
                {pick(lang, "Tout voir", "View all")}
              </Link>
            }
          />
          <div className="mt-4 divide-y divide-line/60">
            {TRANSACTIONS.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-line bg-void/50 text-cyan">
                  <Receipt size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{tx.label}</p>
                  <p className="text-xs text-fg-dim">
                    {tx.client ? `${tx.client} · ` : ""}
                    {tx.provider} · {tx.ref}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatXAF(tx.amount, lang)}</p>
                  <div className="mt-1 flex justify-end">
                    <StatusPill status={tx.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming renewals */}
        <Card className="p-6">
          <CardHeader
            title={pick(lang, "Échéances proches", "Upcoming renewals")}
            action={<CalendarClock size={18} className="text-fg-dim" />}
          />
          <div className="mt-4 space-y-3">
            {upcoming.map((c) => {
              const d = daysUntil(c.renewal);
              const tone =
                d <= 0 ? "text-danger" : d <= 2 ? "text-warning" : "text-fg-muted";
              return (
                <div
                  key={c.id}
                  className="flex items-center gap-3 rounded-xl border border-line bg-void/40 p-3"
                >
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-gradient-to-br from-violet/30 to-cyan/30 text-xs font-semibold">
                    {initials(c.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-fg-dim">{c.plan}</p>
                  </div>
                  <span className={`text-xs font-medium ${tone}`}>
                    {d <= 0
                      ? pick(lang, "En retard", "Overdue")
                      : pick(lang, `J-${d}`, `${d}d`)}
                  </span>
                </div>
              );
            })}
          </div>
          <Link
            href="/app/reseller"
            className="mt-4 flex items-center justify-center gap-1 rounded-xl border border-line py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
          >
            {pick(lang, "Voir le carnet clients", "View client book")}
            <ChevronRight size={15} />
          </Link>
        </Card>
      </div>
    </>
  );
}
