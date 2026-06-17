import type { Metadata } from "next";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} | Osuszanie mieszkań po zalaniu`,
    template: `%s | ${siteConfig.name}`
  },
  description:
    "Osuszanie mieszkań po zalaniu, wycena szkód i pomoc ubezpieczeniowa. Szybki kontakt, pełna dokumentacja i responsywna obsługa 24/7.",
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
