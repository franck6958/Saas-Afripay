"use client";

import { Shield, UserCog, Search, MoreVertical } from "lucide-react";
import { PageHeader, StatCard } from "@/components/app/widgets";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useI18n, pick } from "@/lib/i18n";
import { Users as UsersIcon } from "lucide-react";
import { initials } from "@/lib/utils";

interface Row {
  name: string;
  phone: string;
  roles: ("user" | "reseller" | "admin" | "superadmin")[];
  kyc: boolean;
}

const USERS: Row[] = [
  { name: "Franck Bolt", phone: "+237 6 90 00 00 00", roles: ["user", "reseller"], kyc: true },
  { name: "Awa Ndongo", phone: "+237 6 91 22 33 44", roles: ["user"], kyc: true },
  { name: "Olivier Kana", phone: "+237 6 92 93 94 95", roles: ["user", "reseller"], kyc: true },
  { name: "Sandrine Eballa", phone: "+237 6 70 12 34 56", roles: ["admin"], kyc: true },
  { name: "Direction Produit", phone: "+237 6 99 00 11 22", roles: ["superadmin"], kyc: true },
  { name: "Boris Ngono", phone: "+237 6 65 43 21 09", roles: ["user"], kyc: false },
];

export default function AdminUsers() {
  const { lang } = useI18n();

  const roleBadge = (r: Row["roles"][number]) => {
    const map = {
      user: { tone: "neutral" as const, label: pick(lang, "Utilisateur", "User") },
      reseller: { tone: "cyan" as const, label: pick(lang, "Revendeur", "Reseller") },
      admin: { tone: "violet" as const, label: "Admin" },
      superadmin: { tone: "gold" as const, label: "Super-admin" },
    };
    return (
      <Badge key={r} tone={map[r].tone}>
        {map[r].label}
      </Badge>
    );
  };

  return (
    <>
      <PageHeader
        title={pick(lang, "Utilisateurs & rôles", "Users & roles")}
        subtitle={pick(lang, "RBAC multi-rôles, séparation stricte des permissions.", "Multi-role RBAC, strict permission separation.")}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={pick(lang, "Utilisateurs", "Users")} value="612" icon={UsersIcon} accent="violet" />
        <StatCard label={pick(lang, "Revendeurs", "Resellers")} value="48" icon={UserCog} accent="cyan" />
        <StatCard label={pick(lang, "KYC vérifiés", "KYC verified")} value="97%" icon={Shield} accent="success" />
      </div>

      <Card className="mt-6 p-0">
        <div className="flex items-center justify-between border-b border-line/60 p-4">
          <p className="text-sm font-semibold">{pick(lang, "Liste des comptes", "Account list")}</p>
          <div className="relative w-56">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-dim" />
            <input
              placeholder={pick(lang, "Rechercher…", "Search…")}
              className="h-10 w-full rounded-full border border-line bg-void/40 pl-10 pr-4 text-sm outline-none focus:border-violet/50"
            />
          </div>
        </div>

        <div className="divide-y divide-line/60">
          {USERS.map((u) => (
            <div key={u.phone} className="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02]">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-br from-violet/30 to-cyan/30 text-xs font-semibold">
                {initials(u.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{u.name}</p>
                <p className="text-xs text-fg-dim">{u.phone}</p>
              </div>
              <div className="hidden flex-wrap items-center gap-1.5 sm:flex">
                {u.roles.map(roleBadge)}
              </div>
              <Badge tone={u.kyc ? "success" : "warning"}>
                {u.kyc ? pick(lang, "KYC ✓", "KYC ✓") : pick(lang, "KYC en attente", "KYC pending")}
              </Badge>
              <button className="grid h-9 w-9 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-white/[0.05] hover:text-fg">
                <MoreVertical size={15} />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
