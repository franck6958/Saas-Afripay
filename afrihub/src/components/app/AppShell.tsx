"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Tv,
  MonitorPlay,
  Users,
  Share2,
  Gift,
  Receipt,
  Settings,
  ShieldCheck,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LangToggle } from "@/components/ui/LangToggle";
import { useI18n, pick } from "@/lib/i18n";
import { CURRENT_USER } from "@/lib/data";
import { cn, formatXAF, initials } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export function AppShell({
  children,
  variant = "user",
}: {
  children: React.ReactNode;
  variant?: "user" | "admin";
}) {
  const { lang } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const userNav: NavItem[] = [
    { href: "/app", label: pick(lang, "Tableau de bord", "Dashboard"), icon: LayoutDashboard },
    { href: "/app/canal", label: pick(lang, "Réabonnement Canal+", "Canal+ renewal"), icon: Tv },
    { href: "/app/streaming", label: pick(lang, "Abonnements streaming", "Streaming"), icon: MonitorPlay },
    { href: "/app/reseller", label: pick(lang, "Espace revendeur", "Reseller space"), icon: Users },
    { href: "/app/groups", label: pick(lang, "Abonnements groupés", "Group plans"), icon: Share2 },
    { href: "/app/referrals", label: pick(lang, "Parrainage", "Referrals"), icon: Gift },
    { href: "/app/history", label: pick(lang, "Historique", "History"), icon: Receipt },
  ];

  const adminNav: NavItem[] = [
    { href: "/admin", label: pick(lang, "Vue d'ensemble", "Overview"), icon: LayoutDashboard },
    { href: "/admin/transactions", label: pick(lang, "Transactions", "Transactions"), icon: Receipt },
    { href: "/admin/reconciliation", label: pick(lang, "Réconciliation", "Reconciliation"), icon: ShieldCheck },
    { href: "/admin/users", label: pick(lang, "Utilisateurs", "Users"), icon: Users },
    { href: "/admin/config", label: pick(lang, "Configuration", "Configuration"), icon: Settings },
  ];

  const nav = variant === "admin" ? adminNav : userNav;

  const isActive = (href: string) =>
    href === "/app" || href === "/admin"
      ? pathname === href
      : pathname.startsWith(href);

  const SidebarInner = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
      </div>

      {variant === "admin" && (
        <div className="mx-4 mb-3 flex items-center gap-2 rounded-xl border border-magenta/30 bg-magenta/10 px-3 py-2 text-xs font-medium text-magenta">
          <ShieldCheck size={14} /> {pick(lang, "Mode back-office", "Back-office mode")}
        </div>
      )}

      <nav className="flex-1 space-y-1 px-3">
        {nav.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "text-fg"
                  : "text-fg-muted hover:text-fg hover:bg-white/[0.04]",
              )}
            >
              {active && (
                <span className="absolute inset-0 -z-10 rounded-xl border border-violet/30 bg-gradient-to-r from-violet/15 to-cyan/10" />
              )}
              <item.icon
                size={18}
                className={active ? "text-cyan-soft" : "text-fg-dim group-hover:text-fg"}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Referral balance card */}
      {variant === "user" && (
        <div className="m-3 rounded-2xl border border-line bg-gradient-to-br from-violet/10 to-cyan/5 p-4">
          <div className="flex items-center gap-2 text-xs text-fg-muted">
            <Wallet size={14} className="text-cyan" />
            {pick(lang, "Avoir parrainage", "Referral balance")}
          </div>
          <p className="mt-1 font-display text-xl font-bold text-gradient">
            {formatXAF(CURRENT_USER.referralBalance, lang)}
          </p>
          <Link
            href="/app/referrals"
            className="mt-2 inline-block text-xs font-medium text-cyan-soft hover:underline"
          >
            {pick(lang, "Inviter un ami →", "Invite a friend →")}
          </Link>
        </div>
      )}

      <div className="border-t border-line/60 p-3">
        <Link
          href={variant === "admin" ? "/app" : "/admin"}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fg-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
        >
          {variant === "admin" ? <LayoutDashboard size={18} /> : <ShieldCheck size={18} />}
          {variant === "admin"
            ? pick(lang, "Espace utilisateur", "User space")
            : pick(lang, "Back-office", "Back-office")}
        </Link>
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fg-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
        >
          <LogOut size={18} />
          {pick(lang, "Déconnexion", "Log out")}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[270px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen border-r border-line/60 glass lg:block">
        {SidebarInner}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-void/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 glass-strong">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 grid h-9 w-9 place-items-center rounded-full text-fg-muted"
            >
              <X size={18} />
            </button>
            {SidebarInner}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex min-h-screen flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line/60 bg-void/70 px-4 backdrop-blur-xl sm:px-6">
          <button
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-xl text-fg-muted lg:hidden"
          >
            <Menu size={20} />
          </button>

          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-dim" />
            <input
              placeholder={pick(lang, "Rechercher un client, une transaction…", "Search a client, a transaction…")}
              className="h-10 w-full rounded-full border border-line bg-white/[0.03] pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-fg-dim focus:border-violet/50"
            />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <LangToggle />
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.03] text-fg-muted transition-colors hover:text-fg">
              <Bell size={18} />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-magenta" />
            </button>
            <div className="flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1 pl-1 pr-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan text-xs font-bold text-white">
                {initials(CURRENT_USER.name)}
              </span>
              <div className="hidden leading-tight sm:block">
                <p className="text-xs font-semibold">{CURRENT_USER.name}</p>
                <p className="text-[10px] text-fg-dim">{CURRENT_USER.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
