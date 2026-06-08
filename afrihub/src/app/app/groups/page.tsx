"use client";

import { useState } from "react";
import {
  Plus,
  ShieldCheck,
  Users,
  Crown,
  Check,
  Lock,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/app/widgets";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ServiceIcon } from "@/components/brand/BrandIcons";
import { useI18n, pick } from "@/lib/i18n";
import { GROUPS, type ServiceGroup } from "@/lib/data";
import { cn, formatXAF } from "@/lib/utils";

const BLOCKED = ["Netflix", "Disney+", "Spotify", "ChatGPT", "Claude AI"];

export default function GroupsPage() {
  const { lang } = useI18n();

  return (
    <>
      <PageHeader
        title={pick(lang, "Abonnements groupés", "Group plans")}
        subtitle={pick(
          lang,
          "Partagez les coûts sur les offres famille autorisées uniquement.",
          "Share costs on authorized family plans only.",
        )}
        action={
          <Button>
            <Plus size={16} /> {pick(lang, "Créer un groupe", "Create group")}
          </Button>
        }
      />

      {/* Compliance banner */}
      <Card className="mb-6 flex flex-col gap-4 border-success/20 bg-success/[0.04] p-5 sm:flex-row sm:items-center">
        <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-gradient-to-br from-success to-cyan text-void">
          <ShieldCheck size={20} />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold">
            {pick(lang, "Garde-fou conformité actif", "Compliance guardrail active")}
          </p>
          <p className="mt-0.5 text-sm text-fg-muted">
            {pick(
              lang,
              "Seuls les services dont les CGU autorisent le partage hors foyer sont éligibles. Les services suivants sont exclus du catalogue :",
              "Only services whose terms allow out-of-household sharing are eligible. The following services are excluded:",
            )}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {BLOCKED.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1 rounded-full border border-danger/30 bg-danger/10 px-2 py-0.5 text-xs text-danger line-through"
              >
                <Lock size={10} /> {b}
              </span>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((g) => (
          <GroupCard key={g.id} group={g} />
        ))}

        {/* Create new */}
        <button className="group flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line text-fg-muted transition-colors hover:border-violet/50 hover:text-fg">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-white/[0.03] transition-colors group-hover:border-violet/40">
            <Plus size={22} />
          </span>
          <span className="text-sm font-medium">
            {pick(lang, "Créer un nouveau groupe", "Create a new group")}
          </span>
        </button>
      </div>
    </>
  );
}

function GroupCard({ group }: { group: ServiceGroup }) {
  const { lang } = useI18n();
  const [joined, setJoined] = useState(false);
  const taken = group.taken + (joined ? 1 : 0);
  const full = taken >= group.slots;
  const pct = (taken / group.slots) * 100;

  return (
    <Card hover className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <ServiceIcon name={group.service} size={48} className="rounded-2xl" />

        <Badge tone="success">
          <ShieldCheck size={11} /> {pick(lang, "Autorisé", "Allowed")}
        </Badge>
      </div>

      <h3 className="mt-4 font-display font-semibold leading-tight">{group.service}</h3>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-fg-dim">
        <Crown size={12} className="text-gold" />
        {pick(lang, "Admin", "Admin")}: {group.admin}
      </p>

      {/* Slots */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-fg-muted">
            <Users size={12} className="mr-1 inline" />
            {taken}/{group.slots} {pick(lang, "places", "slots")}
          </span>
          <span className="font-medium text-fg">
            {formatXAF(group.pricePerSlot, lang)}
            <span className="text-fg-dim">/{pick(lang, "part", "slot")}</span>
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              full ? "bg-gradient-to-r from-success to-cyan" : "bg-gradient-to-r from-violet to-cyan",
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2.5 flex -space-x-2">
          {Array.from({ length: group.slots }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-full border-2 border-surface text-[10px] font-semibold",
                i < taken
                  ? "bg-gradient-to-br from-violet to-cyan text-white"
                  : "bg-void text-fg-dim",
              )}
            >
              {i < taken ? <Check size={11} /> : <Plus size={11} />}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex-1" />
      <Button
        onClick={() => !full && setJoined((j) => !j)}
        variant={joined ? "outline" : full ? "ghost" : "primary"}
        className="w-full"
        disabled={full && !joined}
      >
        {joined ? (
          <>
            <X size={15} /> {pick(lang, "Quitter le groupe", "Leave group")}
          </>
        ) : full ? (
          pick(lang, "Complet", "Full")
        ) : (
          <>
            <Plus size={15} /> {pick(lang, "Rejoindre", "Join")}
          </>
        )}
      </Button>
    </Card>
  );
}
