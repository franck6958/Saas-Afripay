"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Phone,
  Mail,
  Gift,
  ArrowRight,
  Loader2,
  KeyRound,
  CheckCircle2,
} from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpInput } from "@/components/auth/OtpInput";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useI18n, pick } from "@/lib/i18n";

export default function SignupPage() {
  const { lang } = useI18n();
  const router = useRouter();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [loading, setLoading] = useState(false);

  const next = (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep((s) => (s + 1) as 0 | 1 | 2);
    }, 800);
  };

  const finish = () => {
    setLoading(true);
    setTimeout(() => router.push("/app"), 1100);
  };

  return (
    <AuthShell>
      {/* Progress */}
      <div className="mb-7 flex items-center gap-2">
        {[0, 1, 2].map((s) => (
          <span
            key={s}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              s <= step ? "bg-gradient-to-r from-violet to-cyan" : "bg-line"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            {pick(lang, "Créer un compte", "Create account")}
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            {pick(lang, "30 secondes, juste votre numéro de téléphone.", "30 seconds, just your phone number.")}
          </p>

          <form onSubmit={next} className="mt-7 space-y-4">
            <Input
              name="name"
              label={pick(lang, "Nom complet", "Full name")}
              placeholder="Franck Bolt"
              icon={<User size={16} />}
              required
            />
            <Input
              name="phone"
              type="tel"
              label={pick(lang, "Numéro de téléphone", "Phone number")}
              placeholder="+237 6 90 00 00 00"
              icon={<Phone size={16} />}
              required
            />
            <Input
              name="email"
              type="email"
              label={pick(lang, "Email (optionnel)", "Email (optional)")}
              placeholder="vous@exemple.com"
              icon={<Mail size={16} />}
            />
            <Input
              name="referral"
              label={pick(lang, "Code de parrainage (optionnel)", "Referral code (optional)")}
              placeholder="FRANCK237"
              icon={<Gift size={16} />}
            />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  {pick(lang, "Continuer", "Continue")} <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-fg-dim">
            {pick(lang, "En continuant, vous acceptez nos", "By continuing you accept our")}{" "}
            <Link href="#" className="text-cyan-soft hover:underline">
              {pick(lang, "Conditions", "Terms")}
            </Link>{" "}
            &{" "}
            <Link href="#" className="text-cyan-soft hover:underline">
              {pick(lang, "Confidentialité", "Privacy")}
            </Link>
            .
          </p>

          <p className="mt-5 text-center text-sm text-fg-muted">
            {pick(lang, "Déjà inscrit ?", "Already registered?")}{" "}
            <Link href="/login" className="font-medium text-cyan-soft hover:underline">
              {pick(lang, "Se connecter", "Log in")}
            </Link>
          </p>
        </>
      )}

      {step === 1 && (
        <>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan text-white">
            <KeyRound size={22} />
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight">
            {pick(lang, "Vérifiez votre numéro", "Verify your number")}
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            {pick(lang, "Saisissez le code à 4 chiffres reçu par SMS.", "Enter the 4-digit code sent by SMS.")}
          </p>

          <div className="mt-8">
            <OtpInput length={4} onComplete={() => next()} />
          </div>

          <Button onClick={() => next()} className="mt-8 w-full" disabled={loading}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : pick(lang, "Vérifier", "Verify")}
          </Button>

          <button
            onClick={() => setStep(0)}
            className="mt-4 w-full text-center text-xs text-fg-dim hover:text-fg"
          >
            ← {pick(lang, "Modifier mes informations", "Edit my details")}
          </button>
        </>
      )}

      {step === 2 && (
        <div className="text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-success to-cyan text-void animate-pulse-ring">
            <CheckCircle2 size={40} />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">
            {pick(lang, "Compte créé 🎉", "Account created 🎉")}
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            {pick(
              lang,
              "Votre numéro est vérifié. Bienvenue sur AfriHub !",
              "Your number is verified. Welcome to AfriHub!",
            )}
          </p>
          <Button onClick={finish} className="mt-8 w-full" disabled={loading}>
            {loading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <>
                {pick(lang, "Accéder à mon espace", "Go to my dashboard")} <ArrowRight size={16} />
              </>
            )}
          </Button>
        </div>
      )}
    </AuthShell>
  );
}
