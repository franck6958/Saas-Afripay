/* Données mock — alignées sur le modèle du cahier des charges AfriHub. */

export type TxStatus = "succeeded" | "pending" | "failed";
export type Provider = "Orange Money" | "MTN MoMo";

export interface CanalPlan {
  id: string;
  name: string;
  nameEn: string;
  price: number; // XAF
  channels: number;
  popular?: boolean;
  accent: "violet" | "cyan" | "gold" | "magenta";
}

export const CANAL_PLANS: CanalPlan[] = [
  { id: "access", name: "Access", nameEn: "Access", price: 5000, channels: 60, accent: "cyan" },
  { id: "evasion", name: "Évasion", nameEn: "Evasion", price: 10000, channels: 110, accent: "violet", popular: true },
  { id: "tout-canal", name: "Tout Canal+", nameEn: "All Canal+", price: 30000, channels: 200, accent: "gold" },
  { id: "tout-canal-plus", name: "Tout Canal+ & Sport", nameEn: "All Canal+ & Sport", price: 45000, channels: 250, accent: "magenta" },
];

/* ────────────────────────── Abonnements streaming ────────────────────────── */

export type StreamingCategory = "video" | "music";

export interface StreamingPlan {
  id: string;
  name: string;
  nameEn: string;
  price: number; // XAF / mois
  detail: string; // ex. "4K · 4 écrans"
  detailEn: string;
  popular?: boolean;
}

export interface StreamingService {
  id: string; // sert aussi à résoudre l'icône via ServiceIcon
  name: string;
  category: StreamingCategory;
  blurb: string;
  blurbEn: string;
  accent: "violet" | "cyan" | "gold" | "magenta";
  plans: StreamingPlan[];
}

/* Tarifs mensuels indicatifs en FCFA pour le marché Cameroun/CEMAC. */
export const STREAMING_SERVICES: StreamingService[] = [
  {
    id: "netflix",
    name: "Netflix",
    category: "video",
    blurb: "Films, séries et productions originales en illimité.",
    blurbEn: "Unlimited movies, series and originals.",
    accent: "magenta",
    plans: [
      { id: "nf-mobile", name: "Mobile", nameEn: "Mobile", price: 3000, detail: "480p · 1 écran", detailEn: "480p · 1 screen" },
      { id: "nf-basic", name: "Essentiel", nameEn: "Basic", price: 4500, detail: "720p · 1 écran", detailEn: "720p · 1 screen" },
      { id: "nf-standard", name: "Standard", nameEn: "Standard", price: 6500, detail: "1080p · 2 écrans", detailEn: "1080p · 2 screens", popular: true },
      { id: "nf-premium", name: "Premium", nameEn: "Premium", price: 8500, detail: "4K HDR · 4 écrans", detailEn: "4K HDR · 4 screens" },
    ],
  },
  {
    id: "prime-video",
    name: "Prime Video",
    category: "video",
    blurb: "Catalogue Amazon, sport et exclusivités Prime.",
    blurbEn: "Amazon catalogue, sports and Prime exclusives.",
    accent: "cyan",
    plans: [
      { id: "pv-monthly", name: "Mensuel", nameEn: "Monthly", price: 3500, detail: "4K · 3 écrans", detailEn: "4K · 3 screens", popular: true },
      { id: "pv-annual", name: "Annuel (par mois)", nameEn: "Annual (per month)", price: 2800, detail: "4K · 3 écrans", detailEn: "4K · 3 screens" },
    ],
  },
  {
    id: "disney",
    name: "Disney+",
    category: "video",
    blurb: "Disney, Marvel, Star Wars, Pixar et National Geographic.",
    blurbEn: "Disney, Marvel, Star Wars, Pixar and National Geographic.",
    accent: "violet",
    plans: [
      { id: "dp-standard", name: "Standard", nameEn: "Standard", price: 5000, detail: "1080p · 2 écrans", detailEn: "1080p · 2 screens", popular: true },
      { id: "dp-premium", name: "Premium", nameEn: "Premium", price: 7500, detail: "4K UHD · 4 écrans", detailEn: "4K UHD · 4 screens" },
    ],
  },
  {
    id: "showmax",
    name: "Showmax",
    category: "video",
    blurb: "Séries africaines, Premier League et contenus locaux.",
    blurbEn: "African series, Premier League and local content.",
    accent: "gold",
    plans: [
      { id: "sm-entertainment", name: "Entertainment", nameEn: "Entertainment", price: 2500, detail: "1 écran", detailEn: "1 screen", popular: true },
      { id: "sm-sport", name: "Entertainment + Sport", nameEn: "Entertainment + Sport", price: 4500, detail: "Premier League · 1 écran", detailEn: "Premier League · 1 screen" },
    ],
  },
  {
    id: "spotify",
    name: "Spotify",
    category: "music",
    blurb: "Musique et podcasts sans publicité.",
    blurbEn: "Ad-free music and podcasts.",
    accent: "cyan",
    plans: [
      { id: "sp-individual", name: "Individuel", nameEn: "Individual", price: 2500, detail: "1 compte", detailEn: "1 account", popular: true },
      { id: "sp-duo", name: "Duo", nameEn: "Duo", price: 3500, detail: "2 comptes", detailEn: "2 accounts" },
      { id: "sp-family", name: "Famille", nameEn: "Family", price: 4500, detail: "6 comptes", detailEn: "6 accounts" },
    ],
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    category: "music",
    blurb: "YouTube et YouTube Music sans publicité, hors-ligne.",
    blurbEn: "Ad-free YouTube and YouTube Music, offline.",
    accent: "magenta",
    plans: [
      { id: "yt-individual", name: "Individuel", nameEn: "Individual", price: 3000, detail: "1 compte", detailEn: "1 account", popular: true },
      { id: "yt-family", name: "Famille", nameEn: "Family", price: 5500, detail: "5 comptes", detailEn: "5 accounts" },
    ],
  },
  {
    id: "deezer",
    name: "Deezer",
    category: "music",
    blurb: "Streaming musical HiFi avec catalogue afro complet.",
    blurbEn: "HiFi music streaming with full afro catalogue.",
    accent: "violet",
    plans: [
      { id: "dz-premium", name: "Premium", nameEn: "Premium", price: 2500, detail: "1 compte · HiFi", detailEn: "1 account · HiFi", popular: true },
      { id: "dz-family", name: "Famille", nameEn: "Family", price: 4500, detail: "6 comptes", detailEn: "6 accounts" },
    ],
  },
];

export interface ResellerClient {
  id: string;
  name: string;
  decoder: string; // n° de réabonnement / carte
  plan: string;
  phone: string;
  provider: Provider;
  renewal: string; // ISO date
  status: "active" | "due" | "overdue";
}

export const RESELLER_CLIENTS: ResellerClient[] = [
  { id: "c1", name: "Awa Ndongo", decoder: "012 458 7790", plan: "Évasion", phone: "+237 6 91 22 33 44", provider: "Orange Money", renewal: "2026-06-10", status: "due" },
  { id: "c2", name: "Jean-Pierre Mballa", decoder: "008 112 4456", plan: "Tout Canal+", phone: "+237 6 77 88 99 00", provider: "MTN MoMo", renewal: "2026-06-13", status: "due" },
  { id: "c3", name: "Fatima Bello", decoder: "021 990 1123", plan: "Access", phone: "+237 6 55 44 33 22", provider: "Orange Money", renewal: "2026-06-25", status: "active" },
  { id: "c4", name: "Samuel Etoa", decoder: "017 334 8890", plan: "Évasion", phone: "+237 6 99 11 22 33", provider: "MTN MoMo", renewal: "2026-06-06", status: "overdue" },
  { id: "c5", name: "Clarisse Manga", decoder: "030 221 5567", plan: "Tout Canal+ & Sport", phone: "+237 6 80 70 60 50", provider: "Orange Money", renewal: "2026-07-02", status: "active" },
  { id: "c6", name: "Ibrahim Sani", decoder: "045 667 2218", plan: "Access", phone: "+237 6 71 72 73 74", provider: "MTN MoMo", renewal: "2026-06-09", status: "due" },
  { id: "c7", name: "Nadège Tchoua", decoder: "052 008 9934", plan: "Évasion", phone: "+237 6 60 50 40 30", provider: "Orange Money", renewal: "2026-06-28", status: "active" },
  { id: "c8", name: "Olivier Kana", decoder: "061 445 7781", plan: "Tout Canal+", phone: "+237 6 92 93 94 95", provider: "MTN MoMo", renewal: "2026-06-11", status: "due" },
];

export interface Transaction {
  id: string;
  ref: string;
  label: string;
  client?: string;
  amount: number;
  fee: number;
  commission: number;
  provider: Provider;
  status: TxStatus;
  date: string; // ISO
}

export const TRANSACTIONS: Transaction[] = [
  { id: "t1", ref: "AFH-7F3A21", label: "Réabonnement Évasion", client: "Awa Ndongo", amount: 10000, fee: 200, commission: 500, provider: "Orange Money", status: "succeeded", date: "2026-06-08T09:12:00" },
  { id: "t2", ref: "AFH-7F3A18", label: "Réabonnement Tout Canal+", client: "Olivier Kana", amount: 30000, fee: 600, commission: 1200, provider: "MTN MoMo", status: "succeeded", date: "2026-06-08T08:40:00" },
  { id: "t3", ref: "AFH-7F39F0", label: "Part groupe — YouTube Premium Famille", amount: 1500, fee: 50, commission: 100, provider: "Orange Money", status: "pending", date: "2026-06-08T08:05:00" },
  { id: "t4", ref: "AFH-7F39C2", label: "Réabonnement Access", client: "Fatima Bello", amount: 5000, fee: 120, commission: 300, provider: "Orange Money", status: "succeeded", date: "2026-06-07T19:22:00" },
  { id: "t5", ref: "AFH-7F3988", label: "Réabonnement Évasion", client: "Samuel Etoa", amount: 10000, fee: 200, commission: 500, provider: "MTN MoMo", status: "failed", date: "2026-06-07T17:48:00" },
  { id: "t6", ref: "AFH-7F3955", label: "Réabonnement Tout Canal+ & Sport", client: "Clarisse Manga", amount: 45000, fee: 900, commission: 1800, provider: "Orange Money", status: "succeeded", date: "2026-06-07T14:10:00" },
  { id: "t7", ref: "AFH-7F3921", label: "Voucher Spotify (officiel)", amount: 6000, fee: 150, commission: 300, provider: "MTN MoMo", status: "succeeded", date: "2026-06-07T11:33:00" },
  { id: "t8", ref: "AFH-7F38EE", label: "Réabonnement Access", client: "Ibrahim Sani", amount: 5000, fee: 120, commission: 300, provider: "MTN MoMo", status: "succeeded", date: "2026-06-06T20:01:00" },
];

export interface ServiceGroup {
  id: string;
  service: string;
  emoji: string;
  slots: number;
  taken: number;
  pricePerSlot: number;
  admin: string;
  sharingAllowed: true;
}

export const GROUPS: ServiceGroup[] = [
  { id: "g1", service: "YouTube Premium Famille", emoji: "▶️", slots: 5, taken: 3, pricePerSlot: 1500, admin: "Awa N.", sharingAllowed: true },
  { id: "g2", service: "Apple One Famille", emoji: "", slots: 6, taken: 5, pricePerSlot: 2000, admin: "Olivier K.", sharingAllowed: true },
  { id: "g3", service: "Microsoft 365 Famille", emoji: "🪟", slots: 6, taken: 2, pricePerSlot: 1200, admin: "Nadège T.", sharingAllowed: true },
  { id: "g4", service: "Voucher Deezer (officiel)", emoji: "🎵", slots: 4, taken: 4, pricePerSlot: 1800, admin: "Samuel E.", sharingAllowed: true },
];

export interface Referral {
  id: string;
  name: string;
  joined: string;
  firstPayment: boolean;
  earned: number;
}

export const REFERRALS: Referral[] = [
  { id: "r1", name: "Marc Onana", joined: "2026-05-28", firstPayment: true, earned: 500 },
  { id: "r2", name: "Estelle Foe", joined: "2026-06-01", firstPayment: true, earned: 500 },
  { id: "r3", name: "Boris Ngono", joined: "2026-06-04", firstPayment: false, earned: 0 },
  { id: "r4", name: "Linda Mbarga", joined: "2026-06-06", firstPayment: true, earned: 500 },
];

/* KPIs back-office */
export const ADMIN_KPIS = {
  revenue: 4_182_500,
  revenueDelta: 12.4,
  transactions: 2_148,
  transactionsDelta: 8.1,
  activeUsers: 612,
  activeUsersDelta: 5.6,
  failureRate: 3.2,
  failureDelta: -0.7,
  reconciliation: 98.7,
};

/* Série pour le graphe de revenus (14 derniers jours, en milliers XAF) */
export const REVENUE_SERIES = [
  210, 245, 198, 280, 260, 320, 290, 340, 360, 330, 410, 380, 440, 470,
];

/* Répartition par opérateur */
export const PROVIDER_SPLIT = [
  { name: "Orange Money", value: 58, color: "var(--color-gold)" },
  { name: "MTN MoMo", value: 42, color: "var(--color-violet)" },
];

export const CURRENT_USER = {
  name: "Franck Bolt",
  phone: "+237 6 90 00 00 00",
  role: "Revendeur · Utilisateur",
  referralCode: "FRANCK237",
  referralBalance: 1500,
  kycVerified: true,
};
