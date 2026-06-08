"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { CanalPlusIcon, OrangeMoneyIcon } from "@/components/brand/BrandIcons";
import { useI18n, pick } from "@/lib/i18n";

export function HeroMockup() {
  const { lang } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative mx-auto w-full max-w-sm"
      style={{ perspective: 1200 }}
    >
      {/* Glow halo */}
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-violet/30 via-cyan/20 to-magenta/20 blur-3xl" />

      <div className="glass-strong rounded-[2rem] p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
        {/* App header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CanalPlusIcon size={36} className="rounded-xl" />
            <div>
              <p className="text-sm font-semibold">Canal+</p>
              <p className="text-[11px] text-fg-dim">
                {pick(lang, "Réabonnement", "Renewal")}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
            <ShieldCheck size={11} /> {pick(lang, "Sécurisé", "Secure")}
          </span>
        </div>

        {/* Amount */}
        <div className="mt-5 rounded-2xl border border-line bg-void/50 p-4">
          <p className="text-[11px] uppercase tracking-wider text-fg-dim">
            {pick(lang, "Formule Évasion", "Evasion plan")}
          </p>
          <p className="mt-1 font-display text-3xl font-bold tracking-tight">
            10 000 <span className="text-base font-medium text-fg-muted">FCFA</span>
          </p>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-fg-muted">
            <OrangeMoneyIcon size={18} className="rounded-md" />
            +237 6 91 •• •• 44 · Orange Money
          </div>
        </div>

        {/* Steps */}
        <div className="mt-4 space-y-2">
          {[
            pick(lang, "Formule sélectionnée", "Plan selected"),
            pick(lang, "Paiement Orange Money confirmé", "Orange Money payment confirmed"),
            pick(lang, "Réabonnement activé · reçu envoyé", "Renewal active · receipt sent"),
          ].map((s, idx) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + idx * 0.35 }}
              className="flex items-center gap-2.5 rounded-xl border border-line bg-white/[0.02] px-3 py-2.5"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-success to-cyan text-void">
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="text-[13px] text-fg">{s}</span>
            </motion.div>
          ))}
        </div>

        <button className="mt-4 h-11 w-full rounded-full bg-gradient-to-r from-violet to-cyan text-sm font-semibold text-white">
          {pick(lang, "Réabonnement terminé ✓", "Renewal complete ✓")}
        </button>
      </div>

      {/* Floating commission chip */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong absolute -right-6 top-16 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <p className="text-[10px] text-fg-dim">{pick(lang, "Commission", "Commission")}</p>
        <p className="font-display text-lg font-bold text-success">+500 FCFA</p>
      </motion.div>

      {/* Floating reconciliation chip */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong absolute -left-8 bottom-20 hidden rounded-2xl px-4 py-3 sm:block"
      >
        <p className="text-[10px] text-fg-dim">{pick(lang, "Réconciliation", "Reconciliation")}</p>
        <p className="font-display text-lg font-bold text-cyan-soft">98,7%</p>
      </motion.div>
    </motion.div>
  );
}
