import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AfriHub — Abonnements & paiements mobiles",
  description:
    "Une seule app pour réabonner Canal+, gérer vos clients revendeur et partager vos offres famille — payé par Orange Money & MTN MoMo.",
};

export const viewport: Viewport = {
  themeColor: "#05060c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
