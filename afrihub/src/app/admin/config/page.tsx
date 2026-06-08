"use client";

import { useState } from "react";
import {
  Share2,
  Percent,
  Cable,
  Check,
  X,
  GripVertical,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/app/widgets";
import { CanalPlusIcon, ServiceIcon } from "@/components/brand/BrandIcons";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import { CANAL_PLANS } from "@/lib/data";
import { cn, formatXAF } from "@/lib/utils";

function Toggle({
  on,
  onChange,
  disabled,
}: {
  on: boolean;
  onChange?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onChange}
      disabled={disabled}
      className={cn(
        "relative h-6 w-11 flex-none rounded-full transition-colors",
        on ? "bg-gradient-to-r from-violet to-cyan" : "bg-line",
        disabled && "opacity-40",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 grid h-5 w-5 place-items-center rounded-full bg-white text-void transition-transform",
          on ? "translate-x-5" : "translate-x-0.5",
        )}
      >
        {on ? <Check size={11} strokeWidth={3} /> : <X size={11} strokeWidth={3} />}
      </span>
    </button>
  );
}

export default function AdminConfig() {
  const { lang } = useI18n();

  const [catalogue, setCatalogue] = useState([
    { name: "YouTube Premium Famille", allowed: true, locked: false },
    { name: "Apple One Famille", allowed: true, locked: false },
    { name: "Microsoft 365 Famille", allowed: true, locked: false },
    { name: "Netflix", allowed: false, locked: true },
    { name: "Spotify", allowed: false, locked: true },
    { name: "Claude AI", allowed: false, locked: true },
  ]);

  const providers = [
    { name: "Campay", status: "active", priority: 1 },
    { name: "CinetPay", status: "active", priority: 2 },
    { name: "Monetbil", status: "standby", priority: 3 },
  ];

  const toggleCatalogue = (i: number) =>
    setCatalogue((c) =>
      c.map((s, idx) => (idx === i && !s.locked ? { ...s, allowed: !s.allowed } : s)),
    );

  return (
    <>
      <PageHeader
        title={pick(lang, "Configuration", "Configuration")}
        subtitle={pick(lang, "Catalogue, tarifs, commissions et partenaires de paiement.", "Catalogue, pricing, commissions and payment partners.")}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Catalogue / sharing guardrail */}
        <Card className="p-6">
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <Share2 size={18} className="text-cyan" />
                {pick(lang, "Catalogue de partage", "Sharing catalogue")}
              </span>
            }
            subtitle={pick(lang, "Garde-fou EF-026 : partage autorisé uniquement.", "Guardrail EF-026: sharing allowed only.")}
          />
          <div className="mt-5 space-y-2">
            {catalogue.map((s, i) => (
              <div
                key={s.name}
                className="flex items-center justify-between rounded-xl border border-line bg-void/40 px-4 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <ServiceIcon name={s.name} size={28} className="rounded-lg" />
                  <span className="text-sm font-medium">{s.name}</span>
                  {s.locked && (
                    <Badge tone="danger">
                      <ShieldCheck size={10} /> {pick(lang, "Interdit (CGU)", "Blocked (ToS)")}
                    </Badge>
                  )}
                </div>
                <Toggle on={s.allowed} onChange={() => toggleCatalogue(i)} disabled={s.locked} />
              </div>
            ))}
          </div>
        </Card>

        {/* Commission rates */}
        <Card className="p-6">
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <Percent size={18} className="text-gold" />
                {pick(lang, "Taux de commission", "Commission rates")}
              </span>
            }
          />
          <div className="mt-5 space-y-4">
            {[
              { label: pick(lang, "Commission plateforme", "Platform commission"), value: "5,0%" },
              { label: pick(lang, "Commission revendeur", "Reseller commission"), value: "1,5%" },
              { label: pick(lang, "Prime parrainage", "Referral bonus"), value: "500 FCFA" },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between">
                <span className="text-sm text-fg-muted">{r.label}</span>
                <div className="flex items-center gap-2 rounded-lg border border-line bg-void/40 px-3 py-1.5">
                  <span className="font-display text-sm font-bold">{r.value}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-xs text-fg-muted">
            {pick(
              lang,
              "Montant client = montant service + frais agrégateur + commission plateforme, ventilés à l'initiation.",
              "Client amount = service amount + aggregator fee + platform commission, split at initiation.",
            )}
          </div>
        </Card>

        {/* Canal+ pricing */}
        <Card className="p-6">
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <CanalPlusIcon size={22} className="rounded-md" />
                {pick(lang, "Formules Canal+", "Canal+ plans")}
              </span>
            }
          />
          <div className="mt-5 space-y-2">
            {CANAL_PLANS.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-line bg-void/40 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">{lang === "fr" ? p.name : p.nameEn}</p>
                  <p className="text-xs text-fg-dim">{p.channels} {pick(lang, "chaînes", "channels")}</p>
                </div>
                <span className="font-display text-sm font-bold">{formatXAF(p.price, lang)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Payment providers / failover */}
        <Card className="p-6">
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <Cable size={18} className="text-magenta" />
                {pick(lang, "Partenaires de paiement", "Payment partners")}
              </span>
            }
            subtitle={pick(lang, "Ordre de bascule (failover) configurable.", "Configurable failover order.")}
          />
          <div className="mt-5 space-y-2">
            {providers.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-3 rounded-xl border border-line bg-void/40 px-4 py-3"
              >
                <GripVertical size={16} className="text-fg-dim" />
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/[0.05] text-xs font-bold">
                  {p.priority}
                </span>
                <span className="flex-1 text-sm font-medium">{p.name}</span>
                <Badge tone={p.status === "active" ? "success" : "neutral"}>
                  {p.status === "active"
                    ? pick(lang, "Actif", "Active")
                    : pick(lang, "Secours", "Standby")}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
