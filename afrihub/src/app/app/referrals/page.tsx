"use client";

import { useState } from "react";
import {
  Gift,
  Copy,
  Check,
  Users,
  Wallet,
  Share2,
  MessageCircle,
  Send,
} from "lucide-react";
import { PageHeader, StatCard } from "@/components/app/widgets";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import { REFERRALS, CURRENT_USER } from "@/lib/data";
import { formatXAF, initials } from "@/lib/utils";

export default function ReferralsPage() {
  const { lang } = useI18n();
  const [copied, setCopied] = useState(false);
  const link = `afrihub.cm/r/${CURRENT_USER.referralCode}`;

  const copy = () => {
    navigator.clipboard?.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const totalEarned = REFERRALS.reduce((s, r) => s + r.earned, 0);
  const converted = REFERRALS.filter((r) => r.firstPayment).length;

  return (
    <>
      <PageHeader
        title={pick(lang, "Parrainage", "Referrals")}
        subtitle={pick(
          lang,
          "Invitez vos proches et gagnez 500 FCFA en avoir par filleul actif.",
          "Invite friends and earn 500 FCFA balance per active referral.",
        )}
      />

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Hero invite card */}
        <Card className="relative overflow-hidden p-7">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/20 blur-3xl" />
          <div className="relative">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan text-white">
              <Gift size={26} />
            </span>
            <h2 className="mt-5 font-display text-xl font-bold">
              {pick(lang, "Votre lien de parrainage", "Your referral link")}
            </h2>
            <p className="mt-1 text-sm text-fg-muted">
              {pick(
                lang,
                "Partagez ce lien. Vous gagnez sur la première opération payante de chaque filleul.",
                "Share this link. You earn on each referral's first paid operation.",
              )}
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-line bg-void/50 p-2 pl-4">
              <code className="flex-1 truncate text-sm text-cyan-soft">{link}</code>
              <button
                onClick={copy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet to-cyan px-3.5 py-2 text-sm font-medium text-white"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? pick(lang, "Copié", "Copied") : pick(lang, "Copier", "Copy")}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { icon: MessageCircle, label: "WhatsApp", color: "text-success" },
                { icon: Send, label: "SMS", color: "text-cyan" },
                { icon: Share2, label: pick(lang, "Partager", "Share"), color: "text-violet-soft" },
              ].map((s) => (
                <button
                  key={s.label}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  <s.icon size={15} className={s.color} /> {s.label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Balance */}
        <Card className="flex flex-col justify-between p-7">
          <div>
            <div className="flex items-center gap-2 text-sm text-fg-muted">
              <Wallet size={16} className="text-cyan" />
              {pick(lang, "Avoir disponible", "Available balance")}
            </div>
            <p className="mt-2 font-display text-4xl font-bold text-gradient">
              {formatXAF(CURRENT_USER.referralBalance, lang)}
            </p>
            <p className="mt-1 text-xs text-fg-dim">
              {pick(
                lang,
                "Utilisable en remise sur vos prochains paiements. Non retirable en cash (sans custody).",
                "Usable as a discount on your next payments. Not cash-withdrawable (non-custodial).",
              )}
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-line bg-void/40 p-3">
              <p className="font-display text-xl font-bold">{REFERRALS.length}</p>
              <p className="text-xs text-fg-dim">{pick(lang, "Filleuls", "Referrals")}</p>
            </div>
            <div className="rounded-xl border border-line bg-void/40 p-3">
              <p className="font-display text-xl font-bold text-success">{converted}</p>
              <p className="text-xs text-fg-dim">{pick(lang, "Convertis", "Converted")}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <StatCard label={pick(lang, "Total gagné", "Total earned")} value={formatXAF(totalEarned, lang)} icon={Gift} accent="gold" />
        <StatCard label={pick(lang, "Filleuls actifs", "Active referrals")} value={String(converted)} icon={Users} accent="violet" />
        <StatCard label={pick(lang, "Taux de conversion", "Conversion rate")} value={`${Math.round((converted / REFERRALS.length) * 100)}%`} icon={Wallet} accent="cyan" />
      </div>

      {/* Referral list */}
      <Card className="mt-6 p-6">
        <CardHeader title={pick(lang, "Vos filleuls", "Your referrals")} />
        <div className="mt-4 divide-y divide-line/60">
          {REFERRALS.map((r) => (
            <div key={r.id} className="flex items-center gap-3 py-3.5">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-br from-violet/30 to-cyan/30 text-xs font-semibold">
                {initials(r.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{r.name}</p>
                <p className="text-xs text-fg-dim">
                  {pick(lang, "Inscrit le", "Joined")} {new Date(r.joined).toLocaleDateString(lang)}
                </p>
              </div>
              {r.firstPayment ? (
                <Badge tone="success">
                  <Check size={11} /> {pick(lang, "Actif", "Active")}
                </Badge>
              ) : (
                <Badge tone="warning">{pick(lang, "En attente", "Pending")}</Badge>
              )}
              <span className="w-20 text-right text-sm font-semibold text-success">
                {r.earned ? `+${formatXAF(r.earned, lang)}` : "—"}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
