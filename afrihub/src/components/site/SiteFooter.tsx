"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { useI18n, pick } from "@/lib/i18n";

export function SiteFooter() {
  const { lang } = useI18n();

  const cols = [
    {
      title: pick(lang, "Produit", "Product"),
      links: [
        pick(lang, "Réabonnement Canal+", "Canal+ renewal"),
        pick(lang, "Espace revendeur", "Reseller space"),
        pick(lang, "Abonnements groupés", "Group plans"),
        pick(lang, "Parrainage", "Referrals"),
      ],
    },
    {
      title: pick(lang, "Entreprise", "Company"),
      links: ["À propos", pick(lang, "Carrières", "Careers"), "Blog", "Contact"],
    },
    {
      title: pick(lang, "Légal", "Legal"),
      links: [
        pick(lang, "Conditions", "Terms"),
        pick(lang, "Confidentialité", "Privacy"),
        pick(lang, "Conformité CEMAC", "CEMAC compliance"),
        "RGPD / Loi 2010/012",
      ],
    },
  ];

  return (
    <footer className="relative mt-24 border-t border-line/60">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-fg-muted">
              {pick(
                lang,
                "Une seule app pour gérer ses abonnements, son argent mobile et ses transferts. Cameroun · CEMAC.",
                "One app to manage your subscriptions, mobile money and transfers. Cameroon · CEMAC.",
              )}
            </p>
            <p className="mt-4 text-xs text-fg-dim">
              {pick(
                lang,
                "Architecture sans détention de fonds. Paiements via agrégateurs licenciés.",
                "Non-custodial architecture. Payments via licensed aggregators.",
              )}
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-fg">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-sm text-fg-muted transition-colors hover:text-fg"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line/60 pt-6 text-xs text-fg-dim sm:flex-row sm:items-center">
          <p>© 2026 AfriHub. {pick(lang, "Tous droits réservés.", "All rights reserved.")}</p>
          <p>
            {pick(
              lang,
              "Fait avec ❤️ à Yaoundé · Orange Money & MTN MoMo",
              "Made with ❤️ in Yaoundé · Orange Money & MTN MoMo",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
