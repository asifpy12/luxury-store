import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import SiteShell from "@/components/layout/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MONARCH — Maison de Couture",
    template: "%s — MONARCH",
  },
  description:
    "MONARCH is a maison de couture crafting sculpted tailoring, leather goods, high jewelry and fragrance. Hand-finished in Italy since 1921.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-luxury-cream font-sans text-luxury-obsidian antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
