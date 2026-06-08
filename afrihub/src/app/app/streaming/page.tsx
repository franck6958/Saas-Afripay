"use client";

import { useState } from "react";
import {
  User,
  Users,
  Check,
  CreditCard,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Download,
  Mail,
  Clapperboard,
  Music,
} from "lucide-react";
import { PageHeader } from "@/components/app/widgets";
import { ServiceIcon, ProviderIcon } from "@/components/brand/BrandIcons";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useI18n, pick } from "@/lib/i18n";
import {
  STREAMING_SERVICES,
  type StreamingService,
  type StreamingPlan,
  type Provider,
} from "@/lib/data";
import { cn, formatXAF } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const FEE_RATE = 0.02;
const COMMISSION_RATE = 0.05;

export default function StreamingPage() {
  const { lang } = useI18n();
  const [step, setStep] = useState(0);
  const [forClient, setForClient] = useState(false);
  const [service, setService] = useState<StreamingService>(STREAMING_SERVICES[0]);
  const [plan, setPlan] = useState<StreamingPlan>(STREAMING_SERVICES[0].plans[2]);
  const [provider, setProvider] = useState<Provider>("Orange Money");
  const [processing, setProcessing] = useState(false);

  const fee = Math.round(plan.price * FEE_RATE);
  const commission = Math.round(plan.price * COMMISSION_RATE);
  const total = plan.price + fee;

  const selectService = (s: StreamingService) => {
    setService(s);
    setPlan(s.plans.find((p) => p.popular) ?? s.plans[0]);
  };

  const steps = [
    pick(lang, "Service", "Service"),
    pick(lang, "Paiement", "Payment"),
    pick(lang, "Confirmation", "Confirmation"),
  ];

  const pay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep(2);
    }, 2200);
  };

  return (
    <>
      <PageHeader
        title={pick(lang, "Abonnements streaming", "Streaming subscriptions")}
        subtitle={pick(
          lang,
          "Netflix, Prime Video, Disney+, Spotify et plus — payés par Mobile Money.",
          "Netflix, Prime Video, Disney+, Spotify and more — paid by Mobile Money.",
        )}
      />

      {/* Stepper */}
      <div className="mb-8 flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 flex-none items-center justify-center rounded-full text-sm font-semibold transition-colors",
                i < step
                  ? "bg-gradient-to-br from-success to-cyan text-void"
                  : i === step
                    ? "bg-gradient-to-br from-violet to-cyan text-white"
                    : "border border-line text-fg-dim",
              )}
            >
              {i < step ? <Check size={15} strokeWidth={3} /> : i + 1}
            </div>
            <span
              className={cn(
                "hidden text-sm font-medium sm:block",
                i <= step ? "text-fg" : "text-fg-dim",
              )}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "h-px flex-1 transition-colors",
                  i < step ? "bg-cyan/50" : "bg-line",
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Main column */}
        <div>
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
              >
                {/* Choix du service */}
                <p className="mb-3 text-sm font-semibold">
                  {pick(lang, "Choisissez un service", "Choose a service")}
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {STREAMING_SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => selectService(s)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all",
                        service.id === s.id
                          ? "border-violet/60 bg-violet/10 glow-violet"
                          : "border-line hover:border-white/20",
                      )}
                    >
                      <ServiceIcon name={s.id} size={40} className="rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{s.name}</p>
                        <span className="flex items-center gap-1 text-[11px] text-fg-dim">
                          {s.category === "video" ? (
                            <Clapperboard size={11} />
                          ) : (
                            <Music size={11} />
                          )}
                          {s.category === "video"
                            ? pick(lang, "Vidéo", "Video")
                            : pick(lang, "Musique", "Music")}
                        </span>
                      </div>
                      {service.id === s.id && (
                        <Check size={15} className="flex-none text-cyan-soft" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Pour qui */}
                <Card className="mt-6 p-6">
                  <p className="text-sm font-semibold">
                    {pick(lang, "Cet abonnement est pour", "This subscription is for")}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {[
                      { v: false, icon: User, label: pick(lang, "Moi-même", "Myself") },
                      { v: true, icon: Users, label: pick(lang, "Un client", "A client") },
                    ].map((o) => (
                      <button
                        key={String(o.v)}
                        onClick={() => setForClient(o.v)}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
                          forClient === o.v
                            ? "border-violet/60 bg-violet/10"
                            : "border-line hover:border-white/20",
                        )}
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-void/50 text-cyan">
                          <o.icon size={18} />
                        </span>
                        <span className="text-sm font-medium">{o.label}</span>
                        {forClient === o.v && (
                          <Check size={16} className="ml-auto text-cyan-soft" />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {forClient && (
                      <Input
                        name="clientName"
                        label={pick(lang, "Nom du client", "Client name")}
                        placeholder="Awa Ndongo"
                        icon={<User size={16} />}
                      />
                    )}
                    <Input
                      name="account"
                      label={pick(lang, `Compte ${service.name}`, `${service.name} account`)}
                      placeholder="email@exemple.com"
                      icon={<Mail size={16} />}
                      className={forClient ? "" : "sm:col-span-2"}
                    />
                  </div>
                </Card>

                {/* Formules */}
                <p className="mt-6 mb-3 text-sm font-semibold">
                  {pick(lang, `Formules ${service.name}`, `${service.name} plans`)}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {service.plans.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPlan(p)}
                      className={cn(
                        "relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all",
                        plan.id === p.id
                          ? "border-violet/60 bg-violet/10 glow-violet"
                          : "border-line hover:border-white/20",
                      )}
                    >
                      <ServiceIcon name={service.id} size={48} className="rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-display font-semibold">
                            {lang === "fr" ? p.name : p.nameEn}
                          </p>
                          {p.popular && (
                            <span className="rounded-full bg-gradient-to-r from-violet to-cyan px-2 py-0.5 text-[10px] font-semibold text-white">
                              {pick(lang, "Populaire", "Popular")}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-fg-dim">
                          {lang === "fr" ? p.detail : p.detailEn}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold">{formatXAF(p.price, lang)}</p>
                        <p className="text-[11px] text-fg-dim">{pick(lang, "/ mois", "/ month")}</p>
                        {plan.id === p.id && (
                          <Check size={16} className="ml-auto mt-1 text-cyan-soft" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <Button onClick={() => setStep(1)}>
                    {pick(lang, "Continuer vers le paiement", "Continue to payment")}
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
              >
                <Card className="p-6">
                  <p className="text-sm font-semibold">
                    {pick(lang, "Opérateur Mobile Money", "Mobile Money operator")}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {(["Orange Money", "MTN MoMo"] as Provider[]).map((p) => (
                      <button
                        key={p}
                        onClick={() => setProvider(p)}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border p-4 transition-all",
                          provider === p
                            ? "border-violet/60 bg-violet/10"
                            : "border-line hover:border-white/20",
                        )}
                      >
                        <ProviderIcon provider={p} size={40} className="rounded-xl" />
                        <span className="text-sm font-medium">{p}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5">
                    <Input
                      name="payPhone"
                      type="tel"
                      label={pick(lang, "Numéro à débiter", "Number to charge")}
                      placeholder="+237 6 90 00 00 00"
                      icon={<CreditCard size={16} />}
                      defaultValue="+237 6 90 00 00 00"
                    />
                  </div>

                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-xs text-fg-muted">
                    <ShieldCheck size={16} className="mt-0.5 flex-none text-cyan" />
                    {pick(
                      lang,
                      "Vous recevrez une demande de confirmation sur votre téléphone. AfriHub ne détient jamais vos fonds : le paiement transite par un agrégateur licencié, de façon idempotente.",
                      "You'll receive a confirmation request on your phone. AfriHub never holds your funds: the payment goes through a licensed aggregator, idempotently.",
                    )}
                  </div>
                </Card>

                <div className="mt-6 flex items-center justify-between">
                  <Button variant="ghost" onClick={() => setStep(0)}>
                    <ArrowLeft size={16} /> {pick(lang, "Retour", "Back")}
                  </Button>
                  <Button onClick={pay} disabled={processing}>
                    {processing ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        {pick(lang, "Paiement en cours…", "Processing…")}
                      </>
                    ) : (
                      <>
                        {pick(lang, "Payer", "Pay")} {formatXAF(total, lang)}
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="p-8 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-success to-cyan text-void animate-pulse-ring">
                    <CheckCircle2 size={40} />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold">
                    {pick(lang, "Abonnement activé 🎉", "Subscription active 🎉")}
                  </h2>
                  <p className="mt-2 text-sm text-fg-muted">
                    {pick(
                      lang,
                      `Votre formule ${service.name} ${plan.name} est active. Une confirmation a été envoyée par SMS.`,
                      `Your ${service.name} ${plan.nameEn} plan is active. A confirmation was sent by SMS.`,
                    )}
                  </p>

                  <div className="mx-auto mt-6 max-w-xs space-y-2 rounded-2xl border border-line bg-void/40 p-4 text-left text-sm">
                    <Row label={pick(lang, "Référence", "Reference")} value="AFH-7F3B07" />
                    <Row label={pick(lang, "Service", "Service")} value={service.name} />
                    <Row label={pick(lang, "Formule", "Plan")} value={lang === "fr" ? plan.name : plan.nameEn} />
                    <Row label={pick(lang, "Opérateur", "Operator")} value={provider} />
                    <Row label={pick(lang, "Montant payé", "Amount paid")} value={formatXAF(total, lang)} strong />
                  </div>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Button variant="secondary">
                      <Download size={16} /> {pick(lang, "Reçu PDF", "PDF receipt")}
                    </Button>
                    <Button
                      onClick={() => {
                        setStep(0);
                      }}
                    >
                      {pick(lang, "Nouvel abonnement", "New subscription")}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary sidebar */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6">
            <p className="text-sm font-semibold">
              {pick(lang, "Récapitulatif", "Summary")}
            </p>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-void/40 p-3">
              <ServiceIcon name={service.id} size={44} className="rounded-xl" />
              <div className="min-w-0">
                <p className="font-display font-semibold">
                  {service.name} {lang === "fr" ? plan.name : plan.nameEn}
                </p>
                <p className="truncate text-xs text-fg-dim">
                  {lang === "fr" ? plan.detail : plan.detailEn}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              <Row label={pick(lang, "Montant service", "Service amount")} value={formatXAF(plan.price, lang)} />
              <Row label={pick(lang, "Frais agrégateur", "Aggregator fee")} value={formatXAF(fee, lang)} muted />
              <div className="!my-3 h-px bg-line" />
              <Row label={pick(lang, "Total à payer", "Total to pay")} value={formatXAF(total, lang)} strong />
              <div className="flex items-center justify-between rounded-xl border border-success/20 bg-success/5 px-3 py-2 text-xs">
                <span className="text-fg-muted">
                  {forClient
                    ? pick(lang, "Votre commission", "Your commission")
                    : pick(lang, "Commission plateforme", "Platform commission")}
                </span>
                <span className="font-semibold text-success">
                  +{formatXAF(commission, lang)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-fg-dim">
              {pick(
                lang,
                "Abonnement mensuel renouvelable. Ventilation calculée et stockée à l'initiation, transaction idempotente.",
                "Renewable monthly subscription. Split calculated and stored at initiation, idempotent transaction.",
              )}
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}

function Row({
  label,
  value,
  strong,
  muted,
}: {
  label: string;
  value: string;
  strong?: boolean;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-fg-muted", muted && "text-fg-dim")}>{label}</span>
      <span
        className={cn(
          strong ? "font-display text-base font-bold text-fg" : "font-medium",
          muted && "text-fg-muted",
        )}
      >
        {value}
      </span>
    </div>
  );
}
