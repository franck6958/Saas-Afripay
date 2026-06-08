"use client";

import {
  Tv,
  Smartphone,
  Users,
  Share2,
  Gift,
  LayoutDashboard,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Bell,
  RefreshCw,
  Lock,
  Check,
} from "lucide-react";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { HeroMockup } from "@/components/site/HeroMockup";
import { OrangeMoneyIcon, MtnMomoIcon } from "@/components/brand/BrandIcons";
import { Reveal } from "@/components/fx/Reveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useI18n, pick } from "@/lib/i18n";

export default function LandingPage() {
  const { t, lang } = useI18n();

  return (
    <>
      <SiteNav />
      <main className="overflow-hidden">
        {/* ───────────── HERO ───────────── */}
        <section className="relative pt-36 pb-20 sm:pt-44">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1.5 text-xs font-medium text-violet-soft">
                  <Sparkles size={13} /> {t("hero.badge")}
                </span>
              </Reveal>

              <Reveal i={1}>
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                  {t("hero.title1")}{" "}
                  <span className="text-gradient">{t("hero.title2")}</span>
                </h1>
              </Reveal>

              <Reveal i={2}>
                <p className="mt-6 max-w-xl text-lg text-fg-muted">{t("hero.sub")}</p>
              </Reveal>

              <Reveal i={3}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Button href="/signup" size="lg">
                    {t("cta.start")} <ArrowRight size={18} />
                  </Button>
                  <Button href="/app" variant="secondary" size="lg">
                    {t("cta.demo")}
                  </Button>
                </div>
              </Reveal>

              <Reveal i={4}>
                <div className="mt-10">
                  <p className="text-xs uppercase tracking-wider text-fg-dim">
                    {pick(lang, "Paiements opérés via", "Payments powered by")}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-fg-muted">
                    <span className="flex items-center gap-2 opacity-90">
                      <OrangeMoneyIcon size={28} className="rounded-lg" />
                      Orange Money
                    </span>
                    <span className="flex items-center gap-2 opacity-90">
                      <MtnMomoIcon size={28} className="rounded-lg" />
                      MTN MoMo
                    </span>
                    {["Campay", "CinetPay", "Monetbil"].map((p) => (
                      <span key={p} className="opacity-80">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <HeroMockup />
          </div>
        </section>

        {/* ───────────── STATS STRIP ───────────── */}
        <section className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line/50 md:grid-cols-4">
            {[
              { v: "< 5%", l: pick(lang, "Taux d'échec de paiement", "Payment failure rate") },
              { v: "98,7%", l: pick(lang, "Réconciliation automatique", "Auto reconciliation") },
              { v: "2", l: pick(lang, "Opérateurs Mobile Money", "Mobile Money operators") },
              { v: "FR · EN", l: pick(lang, "Interface bilingue", "Bilingual interface") },
            ].map((s, i) => (
              <Reveal key={s.l} i={i} className="bg-surface/60 p-6 backdrop-blur">
                <p className="font-display text-3xl font-bold text-gradient">{s.v}</p>
                <p className="mt-1 text-sm text-fg-muted">{s.l}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────────── FEATURES ───────────── */}
        <section id="features" className="mx-auto max-w-7xl px-6 py-28">
          <SectionHeading
            eyebrow={pick(lang, "Tout-en-un", "All-in-one")}
            title={pick(lang, "Conçu pour le marché africain", "Built for the African market")}
            sub={pick(
              lang,
              "Chaque brique crée de la valeur sans détenir vos fonds — paiements ponctuels via agrégateurs licenciés.",
              "Every building block creates value without holding your funds — one-off payments via licensed aggregators.",
            )}
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Tv,
                accent: "from-violet to-magenta",
                title: pick(lang, "Réabonnement Canal+", "Canal+ renewal"),
                desc: pick(
                  lang,
                  "Choisissez une formule, payez par Mobile Money, recevez le reçu. Multi-clients pour les revendeurs.",
                  "Pick a plan, pay by Mobile Money, get your receipt. Multi-client for resellers.",
                ),
              },
              {
                icon: Smartphone,
                accent: "from-cyan to-violet",
                title: pick(lang, "Paiement Mobile Money", "Mobile Money payments"),
                desc: pick(
                  lang,
                  "Orange Money & MTN MoMo via une couche d'agrégateurs interchangeables avec failover automatique.",
                  "Orange Money & MTN MoMo through interchangeable aggregators with automatic failover.",
                ),
              },
              {
                icon: Users,
                accent: "from-gold to-magenta",
                title: pick(lang, "Espace revendeur", "Reseller space"),
                desc: pick(
                  lang,
                  "Carnet de clients, échéances, rappels SMS/WhatsApp, commissions calculées automatiquement.",
                  "Client book, due dates, SMS/WhatsApp reminders, auto-calculated commissions.",
                ),
              },
              {
                icon: Share2,
                accent: "from-violet to-cyan",
                title: pick(lang, "Abonnements groupés conformes", "Compliant group plans"),
                desc: pick(
                  lang,
                  "Uniquement les offres famille autorisées et vouchers officiels. Garde-fou conformité intégré.",
                  "Only authorized family plans and official vouchers. Built-in compliance guardrail.",
                ),
              },
              {
                icon: Gift,
                accent: "from-magenta to-gold",
                title: pick(lang, "Parrainage récompensé", "Rewarded referrals"),
                desc: pick(
                  lang,
                  "Un code unique, une commission sur la première opération du filleul, créditée en avoir.",
                  "A unique code, a commission on your referral's first payment, credited as store balance.",
                ),
              },
              {
                icon: LayoutDashboard,
                accent: "from-cyan to-gold",
                title: pick(lang, "Back-office de pilotage", "Operations back-office"),
                desc: pick(
                  lang,
                  "Revenus, transactions, réconciliation, litiges et journal d'audit pour vos équipes.",
                  "Revenue, transactions, reconciliation, disputes and audit log for your teams.",
                ),
              },
            ].map((f, i) => (
              <Reveal key={f.title} i={i % 3}>
                <Card hover className="group h-full p-6">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.accent} text-white shadow-lg`}
                  >
                    <f.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{f.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────────── HOW IT WORKS ───────────── */}
        <section id="how" className="relative py-28">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeading
              eyebrow={pick(lang, "Simple", "Simple")}
              title={pick(lang, "Réabonner en 3 étapes", "Renew in 3 steps")}
              sub={pick(
                lang,
                "De la sélection au reçu, tout est tracé, idempotent et réconcilié.",
                "From selection to receipt, everything is traced, idempotent and reconciled.",
              )}
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  n: "01",
                  icon: Tv,
                  title: pick(lang, "Choisissez le service", "Choose the service"),
                  desc: pick(lang, "Canal+ ou une offre éligible, sélectionnez la formule.", "Canal+ or an eligible plan, pick the formula."),
                },
                {
                  n: "02",
                  icon: Smartphone,
                  title: pick(lang, "Payez par Mobile Money", "Pay by Mobile Money"),
                  desc: pick(lang, "Orange Money ou MTN MoMo. Idempotent, aucun double débit.", "Orange Money or MTN MoMo. Idempotent, no double charge."),
                },
                {
                  n: "03",
                  icon: Bell,
                  title: pick(lang, "Recevez confirmation & reçu", "Get confirmation & receipt"),
                  desc: pick(lang, "Confirmation SMS/WhatsApp et reçu numérique instantané.", "SMS/WhatsApp confirmation and instant digital receipt."),
                },
              ].map((step, i) => (
                <Reveal key={step.n} i={i}>
                  <div className="relative h-full">
                    {i < 2 && (
                      <div className="absolute right-0 top-10 hidden h-px w-full translate-x-1/2 bg-gradient-to-r from-violet/40 to-transparent md:block" />
                    )}
                    <Card className="relative h-full p-7">
                      <span className="font-display text-5xl font-extrabold text-white/5">
                        {step.n}
                      </span>
                      <span className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-xl border border-line bg-void/60 text-cyan">
                        <step.icon size={20} />
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm text-fg-muted">{step.desc}</p>
                    </Card>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── RESELLER SPOTLIGHT ───────────── */}
        <section id="reseller" className="mx-auto max-w-7xl px-6 py-20">
          <Card className="relative overflow-hidden p-8 sm:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
                  {pick(lang, "Pour les revendeurs", "For resellers")}
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {pick(lang, "Outillez votre activité de réabonnement", "Power up your renewal business")}
                </h2>
                <p className="mt-4 text-fg-muted">
                  {pick(
                    lang,
                    "Gérez le réabonnement Canal+ de tous vos clients depuis un seul carnet : échéances, rappels automatiques, historique et commissions versées en avoir.",
                    "Manage Canal+ renewals for all your clients from a single book: due dates, automatic reminders, history and commissions credited as balance.",
                  )}
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    pick(lang, "Carnet clients avec filtres par échéance", "Client book with due-date filters"),
                    pick(lang, "Rappels J-5, J-2, J0 par SMS / WhatsApp", "J-5, J-2, J0 reminders via SMS / WhatsApp"),
                    pick(lang, "Commission appliquée à chaque opération", "Commission applied to every operation"),
                  ].map((li) => (
                    <li key={li} className="flex items-center gap-3 text-sm">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-success to-cyan text-void">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {li}
                    </li>
                  ))}
                </ul>
                <Button href="/app/reseller" className="mt-8" variant="secondary">
                  {pick(lang, "Découvrir l'espace revendeur", "Explore the reseller space")}
                  <ArrowRight size={16} />
                </Button>
              </div>

              <div className="grid gap-3">
                {[
                  { n: "Awa Ndongo", p: "Évasion", d: pick(lang, "Échéance dans 2 j", "Due in 2 days"), tone: "warning" },
                  { n: "Olivier Kana", p: "Tout Canal+", d: pick(lang, "Réabonné ✓", "Renewed ✓"), tone: "success" },
                  { n: "Fatima Bello", p: "Access", d: pick(lang, "Échéance 25 juin", "Due Jun 25"), tone: "neutral" },
                ].map((c) => (
                  <div
                    key={c.n}
                    className="flex items-center justify-between rounded-2xl border border-line bg-void/40 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet/30 to-cyan/30 text-sm font-semibold">
                        {c.n.split(" ").map((x) => x[0]).join("")}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{c.n}</p>
                        <p className="text-xs text-fg-dim">{c.p}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        c.tone === "success"
                          ? "text-success"
                          : c.tone === "warning"
                            ? "text-warning"
                            : "text-fg-muted"
                      }`}
                    >
                      {c.d}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        {/* ───────────── COMPLIANCE / GROUPS ───────────── */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Card className="h-full p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-success to-cyan text-void">
                  <ShieldCheck size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {pick(lang, "Conformité par conception", "Compliance by design")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                  {pick(
                    lang,
                    "Aucune détention de solde client, aucun wallet créditeur. Le partage est limité aux services qui l'autorisent et aux vouchers officiels — on évite toute complicité de violation de CGU.",
                    "No client balance, no credit wallet. Sharing is limited to services that allow it and official vouchers — avoiding any breach of terms.",
                  )}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Règl. 04/18/CEMAC", "Loi 2010/012", "Sans custody", "Ledger double entrée"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-fg-muted"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </Card>
            </Reveal>

            <Reveal i={1}>
              <Card className="h-full p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan text-white">
                  <Share2 size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {pick(lang, "Abonnements groupés autorisés", "Authorized group plans")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                  {pick(
                    lang,
                    "Créez ou rejoignez un groupe sur les seules offres famille conformes. Collecte des parts par Mobile Money, tableau de bord membre et admin de groupe.",
                    "Create or join a group on compliant family plans only. Share collection via Mobile Money, member and group-admin dashboards.",
                  )}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {["YouTube Premium Famille", "Apple One Famille", "Microsoft 365 Famille", "Vouchers officiels"].map(
                    (s) => (
                      <div
                        key={s}
                        className="flex items-center gap-2 rounded-xl border border-line bg-void/40 px-3 py-2 text-xs text-fg-muted"
                      >
                        <Check size={13} className="text-success" /> {s}
                      </div>
                    ),
                  )}
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* ───────────── PRICING ───────────── */}
        <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
          <SectionHeading
            eyebrow={pick(lang, "Tarifs", "Pricing")}
            title={pick(lang, "Une commission claire, pas d'abonnement", "Clear commission, no subscription")}
            sub={pick(
              lang,
              "Vous ne payez que lorsqu'une transaction réussit. Frais agrégateur ventilés de façon transparente.",
              "You only pay when a transaction succeeds. Aggregator fees split transparently.",
            )}
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: pick(lang, "Particulier", "Individual"),
                price: "0",
                unit: pick(lang, "/ mois", "/ mo"),
                desc: pick(lang, "Pour gérer ses propres abonnements.", "To manage your own subscriptions."),
                feats: [
                  pick(lang, "Réabonnement Canal+", "Canal+ renewal"),
                  pick(lang, "Paiement Orange / MTN", "Orange / MTN payment"),
                  pick(lang, "Rejoindre des groupes", "Join groups"),
                  pick(lang, "Parrainage", "Referrals"),
                ],
                accent: false,
              },
              {
                name: pick(lang, "Revendeur", "Reseller"),
                price: "1,5%",
                unit: pick(lang, "/ transaction", "/ transaction"),
                desc: pick(lang, "Pour gérer les abonnements de vos clients.", "To manage your clients' subscriptions."),
                feats: [
                  pick(lang, "Tout Particulier, +", "Everything in Individual, +"),
                  pick(lang, "Carnet clients illimité", "Unlimited client book"),
                  pick(lang, "Rappels automatiques", "Automatic reminders"),
                  pick(lang, "Commissions & reçus PDF", "Commissions & PDF receipts"),
                ],
                accent: true,
              },
              {
                name: pick(lang, "Entreprise", "Business"),
                price: pick(lang, "Sur devis", "Custom"),
                unit: "",
                desc: pick(lang, "Distributeurs & partenaires à volume.", "High-volume distributors & partners."),
                feats: [
                  pick(lang, "Tout Revendeur, +", "Everything in Reseller, +"),
                  pick(lang, "Taux négociés au volume", "Volume-negotiated rates"),
                  pick(lang, "Back-office multi-utilisateurs", "Multi-user back-office"),
                  pick(lang, "Support prioritaire", "Priority support"),
                ],
                accent: false,
              },
            ].map((p, i) => (
              <Reveal key={p.name} i={i}>
                <Card
                  hover
                  className={`relative h-full p-7 ${p.accent ? "border-violet/50 glow-violet" : ""}`}
                >
                  {p.accent && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet to-cyan px-3 py-1 text-xs font-semibold text-white">
                      {pick(lang, "Populaire", "Popular")}
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-fg-muted">{p.desc}</p>
                  <div className="mt-5 flex items-end gap-1">
                    <span className="font-display text-4xl font-bold text-gradient">{p.price}</span>
                    <span className="mb-1 text-sm text-fg-muted">{p.unit}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {p.feats.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-fg-muted">
                        <Check size={15} className="text-cyan" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href="/signup"
                    variant={p.accent ? "primary" : "outline"}
                    className="mt-7 w-full"
                  >
                    {t("nav.signup")}
                  </Button>
                </Card>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────────── FINAL CTA ───────────── */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-violet/30 p-10 text-center sm:p-16">
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet/20 via-cyan/10 to-magenta/15" />
              <div className="absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-violet/30 blur-3xl" />
              <Lock className="mx-auto text-cyan" size={28} />
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {pick(
                  lang,
                  "Prêt à gérer vos abonnements autrement ?",
                  "Ready to manage your subscriptions differently?",
                )}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-fg-muted">
                {pick(
                  lang,
                  "Créez votre compte en 30 secondes avec votre numéro de téléphone. Aucune carte bancaire requise.",
                  "Create your account in 30 seconds with your phone number. No credit card required.",
                )}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/signup" size="lg">
                  {t("cta.start")} <ArrowRight size={18} />
                </Button>
                <Button href="/app" variant="secondary" size="lg">
                  <RefreshCw size={16} /> {t("cta.demo")}
                </Button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-soft">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-fg-muted">{sub}</p>
    </Reveal>
  );
}
