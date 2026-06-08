"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  RefreshCw,
  Bell,
  MoreVertical,
  Users,
  CalendarClock,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import { PageHeader, StatCard } from "@/components/app/widgets";
import { ProviderIcon } from "@/components/brand/BrandIcons";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import { RESELLER_CLIENTS, type ResellerClient } from "@/lib/data";
import { cn, formatXAF, initials, daysUntil } from "@/lib/utils";

type Filter = "all" | "due" | "overdue";

export default function ResellerPage() {
  const { lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return RESELLER_CLIENTS.filter((c) => {
      const matchQuery =
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.decoder.includes(query) ||
        c.plan.toLowerCase().includes(query.toLowerCase());
      const matchFilter =
        filter === "all" ||
        (filter === "due" && (c.status === "due" || c.status === "overdue")) ||
        (filter === "overdue" && c.status === "overdue");
      return matchQuery && matchFilter;
    }).sort((a, b) => daysUntil(a.renewal) - daysUntil(b.renewal));
  }, [filter, query]);

  const dueCount = RESELLER_CLIENTS.filter((c) => c.status === "due" || c.status === "overdue").length;
  const overdueCount = RESELLER_CLIENTS.filter((c) => c.status === "overdue").length;

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: pick(lang, "Tous", "All"), count: RESELLER_CLIENTS.length },
    { key: "due", label: pick(lang, "Échéance proche", "Due soon"), count: dueCount },
    { key: "overdue", label: pick(lang, "En retard", "Overdue"), count: overdueCount },
  ];

  return (
    <>
      <PageHeader
        title={pick(lang, "Espace revendeur", "Reseller space")}
        subtitle={pick(lang, "Gérez le carnet de vos clients Canal+.", "Manage your Canal+ client book.")}
        action={
          <Button>
            <Plus size={16} /> {pick(lang, "Ajouter un client", "Add client")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={pick(lang, "Clients au total", "Total clients")} value={String(RESELLER_CLIENTS.length)} icon={Users} accent="violet" />
        <StatCard label={pick(lang, "Échéances cette semaine", "Due this week")} value={String(dueCount)} icon={CalendarClock} accent="gold" />
        <StatCard label={pick(lang, "Commissions du mois", "This month's commissions")} value={formatXAF(18500, lang)} delta={6.1} icon={TrendingUp} accent="success" />
      </div>

      <Card className="mt-6 p-0">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-line/60 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-full border border-line bg-white/[0.03] p-1 text-sm">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium transition-colors",
                  filter === f.key ? "bg-gradient-to-r from-violet to-cyan text-white" : "text-fg-muted hover:text-fg",
                )}
              >
                {f.label}
                <span className={cn("rounded-full px-1.5 text-xs", filter === f.key ? "bg-white/20" : "bg-white/[0.06]")}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-dim" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(lang, "Rechercher un client…", "Search a client…")}
              className="h-10 w-full rounded-full border border-line bg-void/40 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-fg-dim focus:border-violet/50"
            />
          </div>
        </div>

        {/* Table head (desktop) */}
        <div className="hidden grid-cols-[1.4fr_1fr_1fr_1fr_auto] gap-4 px-5 py-3 text-xs font-medium uppercase tracking-wider text-fg-dim md:grid">
          <span>{pick(lang, "Client", "Client")}</span>
          <span>{pick(lang, "Formule", "Plan")}</span>
          <span>{pick(lang, "Opérateur", "Operator")}</span>
          <span>{pick(lang, "Échéance", "Renewal")}</span>
          <span className="text-right">{pick(lang, "Actions", "Actions")}</span>
        </div>

        <div className="divide-y divide-line/60">
          {filtered.map((c) => (
            <ClientRow key={c.id} client={c} />
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <Search size={28} className="text-fg-dim" />
              <p className="text-sm text-fg-muted">
                {pick(lang, "Aucun client ne correspond.", "No client matches.")}
              </p>
            </div>
          )}
        </div>
      </Card>
    </>
  );
}

function ClientRow({ client }: { client: ResellerClient }) {
  const { lang } = useI18n();
  const d = daysUntil(client.renewal);
  const statusBadge =
    client.status === "overdue" ? (
      <Badge tone="danger">
        <AlertTriangle size={11} /> {pick(lang, "En retard", "Overdue")}
      </Badge>
    ) : client.status === "due" ? (
      <Badge tone="warning">{pick(lang, `J-${Math.max(d, 0)}`, `${Math.max(d, 0)}d`)}</Badge>
    ) : (
      <Badge tone="success">{pick(lang, "À jour", "Active")}</Badge>
    );

  return (
    <div className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02] md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] md:gap-4">
      {/* Client */}
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-br from-violet/30 to-cyan/30 text-xs font-semibold">
          {initials(client.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{client.name}</p>
          <p className="text-xs text-fg-dim">{client.decoder}</p>
        </div>
      </div>

      {/* Plan */}
      <div className="flex items-center justify-between md:block">
        <span className="text-xs text-fg-dim md:hidden">{pick(lang, "Formule", "Plan")}</span>
        <span className="text-sm">{client.plan}</span>
      </div>

      {/* Operator */}
      <div className="flex items-center justify-between md:block">
        <span className="text-xs text-fg-dim md:hidden">{pick(lang, "Opérateur", "Operator")}</span>
        <span className="flex items-center gap-2 text-sm text-fg-muted">
          <ProviderIcon provider={client.provider} size={22} className="rounded-md" />
          {client.provider}
        </span>
      </div>

      {/* Renewal */}
      <div className="flex items-center justify-between md:block">
        <span className="text-xs text-fg-dim md:hidden">{pick(lang, "Échéance", "Renewal")}</span>
        {statusBadge}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          title={pick(lang, "Rappel", "Reminder")}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-muted transition-colors hover:border-cyan/40 hover:text-cyan"
        >
          <Bell size={15} />
        </button>
        <Button href="/app/canal" size="sm" variant="outline">
          <RefreshCw size={14} /> {pick(lang, "Réabonner", "Renew")}
        </Button>
        <button className="grid h-9 w-9 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-white/[0.05] hover:text-fg">
          <MoreVertical size={15} />
        </button>
      </div>
    </div>
  );
}
