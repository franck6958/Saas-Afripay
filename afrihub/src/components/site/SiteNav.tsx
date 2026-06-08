"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { LangToggle } from "@/components/ui/LangToggle";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#features", label: t("nav.features") },
    { href: "#how", label: t("nav.howItWorks") },
    { href: "#reseller", label: t("nav.reseller") },
    { href: "#pricing", label: t("nav.pricing") },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2.5" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-3 py-2 transition-all duration-300",
            scrolled && "glass-strong shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]",
          )}
        >
          <Link href="/" className="pl-1">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <LangToggle />
            <Button href="/login" variant="ghost" size="sm">
              {t("nav.login")}
            </Button>
            <Button href="/signup" size="sm">
              {t("nav.signup")}
            </Button>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full text-fg md:hidden"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-fg-muted hover:bg-white/[0.05] hover:text-fg"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 flex items-center gap-2">
              <LangToggle />
              <Button href="/login" variant="outline" size="sm" className="flex-1">
                {t("nav.login")}
              </Button>
              <Button href="/signup" size="sm" className="flex-1">
                {t("nav.signup")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
