"use client";

import { useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Check,
  RefreshCw,
  ArrowRight,
  Clock,
} from "lucide-react";
import { PageHeader, StatCard } from "@/components/app/widgets";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import { formatXAF } from "@/lib/utils";

interface Gap {
  id: string;
  ref: string;
  type: "amount" | "missing" | "pending";
  platform: number;
  partner: number;
  provider: string;
}

const GAPS: Gap[] = [
  { id: "1", ref: "AFH-7F3988", type: "missing", platform: 10000, partner: 0, provider: "MTN MoMo" },
  { id: "2", ref: "AFH-7F39F0", type: "pending", platform: 1500, partner: 1500, provider: "Orange Money" },
  { id: "3", ref: "AFH-7F38A1", type: "amount", platform: 30000, partner: 29800, provider: "Orange Money" },
];

export default function ReconciliationPage() {
  const { lang } = useI18n();
  const [resolved, setResolved] = useState<Set<string>>(new Set());

  const resolve = (id: string) =>
    setResolved((s) => new Set(s).add(id));

  const remaining = GAPS.filter((g) => !resolved.has(g.id)).length;

  const typeLabel = (t: Gap["type"]) =>
    t === "missing"
      ? pick(lang, "Paiement non trouvé chez le partenaire", "Payment not found at partner")
      : t === "pending"
        ? pick(lang, "En attente de confirmation webhook", "Awaiting webhook confirmation")
        : pick(lang, "Écart de montant", "Amount mismatch");

  return (
    <>
      <PageHeader
        title={pick(lang, "Console de réconciliation", "Reconciliation console")}
        subtitle={pick(
          lang,
          "Réconciliation quotidienne automatique contre les relevés partenaire.",
          "Daily automatic reconciliation against partner statements.",
        )}
        action={
          <Button variant="secondary">
            <RefreshCw size={16} /> {pick(lang, "Relancer", "Re-run")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={pick(lang, "Taux automatique", "Auto rate")} value="98,7%" icon={ShieldCheck} accent="success" />
        <StatCard label={pick(lang, "Transactions réconciliées", "Reconciled txns")} value="2 121" icon={Check} accent="cyan" />
        <StatCard label={pick(lang, "Écarts à résoudre", "Gaps to resolve")} value={String(remaining)} icon={AlertTriangle} accent="magenta" />
      </div>

      <Card className="mt-6 p-6">
        <CardHeader
          title={pick(lang, "Écarts détectés", "Detected gaps")}
          subtitle={pick(lang, "Source de vérité = le partenaire. Résolution manuelle tracée.", "Source of truth = the partner. Traced manual resolution.")}
        />

        <div className="mt-5 space-y-3">
          {GAPS.map((g) => {
            const isResolved = resolved.has(g.id);
            return (
              <div
                key={g.id}
                className={`rounded-2xl border p-4 transition-all ${
                  isResolved ? "border-success/30 bg-success/[0.04]" : "border-line bg-void/40"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 flex-none place-items-center rounded-xl ${
                        isResolved
                          ? "bg-success/15 text-success"
                          : g.type === "pending"
                            ? "bg-warning/15 text-warning"
                            : "bg-danger/15 text-danger"
                      }`}
                    >
                      {isResolved ? <Check size={18} /> : g.type === "pending" ? <Clock size={18} /> : <AlertTriangle size={18} />}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{g.ref}</p>
                      <p className="text-xs text-fg-dim">
                        {typeLabel(g.type)} · {g.provider}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-fg-dim">
                        {pick(lang, "Plateforme", "Platform")}
                      </p>
                      <p className="text-sm font-semibold">{formatXAF(g.platform, lang)}</p>
                    </div>
                    <ArrowRight size={14} className="text-fg-dim" />
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-fg-dim">
                        {pick(lang, "Partenaire", "Partner")}
                      </p>
                      <p className={`text-sm font-semibold ${g.partner !== g.platform ? "text-danger" : ""}`}>
                        {g.partner ? formatXAF(g.partner, lang) : "—"}
                      </p>
                    </div>

                    {isResolved ? (
                      <Badge tone="success">
                        <Check size={11} /> {pick(lang, "Résolu", "Resolved")}
                      </Badge>
                    ) : (
                      <Button size="sm" onClick={() => resolve(g.id)}>
                        {pick(lang, "Résoudre", "Resolve")}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}
