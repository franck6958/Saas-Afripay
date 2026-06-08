"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fr" | "en";

/* Dictionnaire bilingue. Chaque clé = [FR, EN]. */
const DICT = {
  "nav.features": ["Fonctionnalités", "Features"],
  "nav.howItWorks": ["Comment ça marche", "How it works"],
  "nav.reseller": ["Revendeurs", "Resellers"],
  "nav.pricing": ["Tarifs", "Pricing"],
  "nav.login": ["Connexion", "Log in"],
  "nav.signup": ["Créer un compte", "Get started"],

  "cta.start": ["Commencer gratuitement", "Get started free"],
  "cta.demo": ["Voir la démo", "View demo"],

  "hero.badge": ["Cameroun · CEMAC · sans détention de fonds", "Cameroon · CEMAC · non-custodial"],
  "hero.title1": ["Une seule app pour vos", "One app for your"],
  "hero.title2": ["abonnements & paiements mobiles", "subscriptions & mobile money"],
  "hero.sub": [
    "Réabonnez Canal+, gérez vos clients revendeur et partagez vos offres famille — payé par Orange Money & MTN MoMo, en toute sécurité.",
    "Renew Canal+, manage your reseller clients and share family plans — paid via Orange Money & MTN MoMo, securely.",
  ],

  "common.dashboard": ["Tableau de bord", "Dashboard"],
  "common.canal": ["Réabonnement Canal+", "Canal+ renewal"],
  "common.resellerSpace": ["Espace revendeur", "Reseller space"],
  "common.groups": ["Abonnements groupés", "Group plans"],
  "common.referrals": ["Parrainage", "Referrals"],
  "common.history": ["Historique", "History"],
  "common.admin": ["Back-office", "Back-office"],
  "common.settings": ["Paramètres", "Settings"],
  "common.logout": ["Déconnexion", "Log out"],
  "common.search": ["Rechercher…", "Search…"],
  "common.viewAll": ["Tout voir", "View all"],
  "common.continue": ["Continuer", "Continue"],
  "common.confirm": ["Confirmer", "Confirm"],
  "common.cancel": ["Annuler", "Cancel"],
  "common.back": ["Retour", "Back"],
  "common.success": ["Réussi", "Succeeded"],
  "common.pending": ["En attente", "Pending"],
  "common.failed": ["Échoué", "Failed"],
  "common.amount": ["Montant", "Amount"],
  "common.status": ["Statut", "Status"],
  "common.date": ["Date", "Date"],
  "common.client": ["Client", "Client"],
  "common.add": ["Ajouter", "Add"],
} as const;

type Key = keyof typeof DICT;

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: Key) => string;
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = localStorage.getItem("afrihub-lang") as Lang | null;
    if (saved === "fr" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("afrihub-lang", l);
  };

  const value: I18nCtx = {
    lang,
    setLang,
    toggle: () => setLang(lang === "fr" ? "en" : "fr"),
    t: (key) => DICT[key][lang === "fr" ? 0 : 1],
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

/** Helper pour textes ponctuels bilingues hors dictionnaire. */
export function pick(lang: Lang, fr: string, en: string) {
  return lang === "fr" ? fr : en;
}
