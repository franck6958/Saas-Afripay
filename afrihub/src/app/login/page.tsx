"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Phone, Lock, ArrowRight, Loader2, KeyRound } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { OtpInput } from "@/components/auth/OtpInput";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useI18n, pick } from "@/lib/i18n";

export default function LoginPage() {
  const { lang } = useI18n();
  const router = useRouter();
  const [mode, setMode] = useState<"password" | "otp">("password");
  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);

  const goApp = () => {
    setLoading(true);
    setTimeout(() => router.push("/app"), 900);
  };

  const sendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 800);
  };

  return (
    <AuthShell>
      {step === "form" ? (
        <>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            {pick(lang, "Bon retour 👋", "Welcome back 👋")}
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            {pick(lang, "Connectez-vous pour gérer vos abonnements.", "Log in to manage your subscriptions.")}
          </p>

          {/* mode toggle */}
          <div className="mt-7 inline-flex w-full rounded-full border border-line bg-white/[0.03] p-1 text-sm font-medium">
            {(["password", "otp"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 rounded-full py-2 transition-colors ${
                  mode === m ? "bg-gradient-to-r from-violet to-cyan text-white" : "text-fg-muted"
                }`}
              >
                {m === "password"
                  ? pick(lang, "Mot de passe", "Password")
                  : pick(lang, "Code OTP", "OTP code")}
              </button>
            ))}
          </div>

          <form
            onSubmit={mode === "otp" ? sendOtp : (e) => { e.preventDefault(); goApp(); }}
            className="mt-6 space-y-4"
          >
            <Input
              name="phone"
              type="tel"
              label={pick(lang, "Numéro de téléphone", "Phone number")}
              placeholder="+237 6 90 00 00 00"
              icon={<Phone size={16} />}
              defaultValue="+237 6 90 00 00 00"
              required
            />
            {mode === "password" && (
              <div>
                <Input
                  name="password"
                  type="password"
                  label={pick(lang, "Mot de passe", "Password")}
                  placeholder="••••••••"
                  icon={<Lock size={16} />}
                  defaultValue="afrihub"
                  required
                />
                <div className="mt-2 text-right">
                  <Link href="#" className="text-xs text-cyan-soft hover:underline">
                    {pick(lang, "Mot de passe oublié ?", "Forgot password?")}
                  </Link>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  {mode === "otp"
                    ? pick(lang, "Recevoir le code", "Send code")
                    : pick(lang, "Se connecter", "Log in")}
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-fg-muted">
            {pick(lang, "Pas encore de compte ?", "No account yet?")}{" "}
            <Link href="/signup" className="font-medium text-cyan-soft hover:underline">
              {pick(lang, "Créer un compte", "Sign up")}
            </Link>
          </p>
        </>
      ) : (
        <>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan text-white">
            <KeyRound size={22} />
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight">
            {pick(lang, "Entrez le code", "Enter the code")}
          </h1>
          <p className="mt-2 text-sm text-fg-muted">
            {pick(lang, "Code à 4 chiffres envoyé par SMS au", "4-digit code sent by SMS to")}{" "}
            <span className="text-fg">+237 6 90 •• •• 00</span>
          </p>

          <div className="mt-8">
            <OtpInput length={4} onComplete={goApp} />
          </div>

          <Button onClick={goApp} className="mt-8 w-full" disabled={loading}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : pick(lang, "Vérifier", "Verify")}
          </Button>

          <p className="mt-6 text-center text-sm text-fg-muted">
            {pick(lang, "Code non reçu ?", "Didn't get the code?")}{" "}
            <button className="font-medium text-cyan-soft hover:underline">
              {pick(lang, "Renvoyer", "Resend")}
            </button>
          </p>
          <button
            onClick={() => setStep("form")}
            className="mt-3 w-full text-center text-xs text-fg-dim hover:text-fg"
          >
            ← {pick(lang, "Changer de numéro", "Change number")}
          </button>
        </>
      )}
    </AuthShell>
  );
}
