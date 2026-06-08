"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Globe2 } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LangToggle } from "@/components/ui/LangToggle";
import { useI18n, pick } from "@/lib/i18n";

export function AuthShell({ children }: { children: React.ReactNode }) {
  const { lang } = useI18n();

  const points = [
    {
      icon: ShieldCheck,
      title: pick(lang, "Sans détention de fonds", "Non-custodial"),
      desc: pick(lang, "Vos paiements transitent par des agrégateurs licenciés.", "Your payments go through licensed aggregators."),
    },
    {
      icon: Zap,
      title: pick(lang, "Paiement instantané", "Instant payment"),
      desc: pick(lang, "Orange Money & MTN MoMo, confirmation en temps réel.", "Orange Money & MTN MoMo, real-time confirmation."),
    },
    {
      icon: Globe2,
      title: pick(lang, "Bilingue FR / EN", "Bilingual FR / EN"),
      desc: pick(lang, "Une interface pensée pour le Cameroun et la CEMAC.", "An interface built for Cameroon and CEMAC."),
    },
  ];

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-violet/25 via-void to-void" />
        <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-violet/30 blur-3xl animate-float-slow" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/">
            <Logo />
          </Link>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-md font-display text-4xl font-bold leading-tight tracking-tight"
            >
              {pick(
                lang,
                "Une seule app pour vos abonnements et paiements mobiles.",
                "One app for your subscriptions and mobile money.",
              )}
            </motion.h2>

            <div className="mt-10 space-y-5">
              {points.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                  className="flex items-start gap-4"
                >
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-line bg-white/[0.03] text-cyan">
                    <p.icon size={20} />
                  </span>
                  <div>
                    <p className="font-medium">{p.title}</p>
                    <p className="text-sm text-fg-muted">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="text-xs text-fg-dim">
            © 2026 AfriHub · {pick(lang, "Cameroun · CEMAC", "Cameroon · CEMAC")}
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-6 lg:justify-end">
          <Link href="/" className="lg:hidden">
            <Logo />
          </Link>
          <LangToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
