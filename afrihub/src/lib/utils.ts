import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formate un montant en FCFA (XAF). */
export function formatXAF(amount: number, locale: "fr" | "en" = "fr") {
  return (
    new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(
      Math.round(amount),
    ) + " FCFA"
  );
}

/** Initiales depuis un nom complet. */
export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Jours restants avant une date ISO (peut être négatif). */
export function daysUntil(iso: string) {
  const now = new Date("2026-06-08T00:00:00");
  const target = new Date(iso);
  return Math.round((target.getTime() - now.getTime()) / 86_400_000);
}
