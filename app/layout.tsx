import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/* ─── Display font: Fraunces ─────────────────────────────────────────────────
   Bold, expressive serif — used for all headings.
   Variable name matches what globals.css references: --font-fraunces
─────────────────────────────────────────────────────────────────────────── */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

/* ─── Body font: Plus Jakarta Sans ──────────────────────────────────────────
   Clean, highly readable humanist sans-serif — used for all body text and UI.
   Variable name: --font-plus-jakarta-sans
─────────────────────────────────────────────────────────────────────────── */
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hadal — Ku hadal Ingiriisi si aad ugu xeel-dheer",
  description:
    "Learn to speak English confidently. Hadal is a voice-first English learning app built specifically for Somali speakers.",
  keywords: ["English learning", "Somali speakers", "language app", "hadal"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* lang="so" — Somali is the primary identity of this product */
    <html
      lang="so"
      className={`${fraunces.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
