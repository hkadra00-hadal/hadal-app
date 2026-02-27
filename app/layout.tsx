import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import RegisterSW from "./components/RegisterSW";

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

export const viewport: Viewport = {
  // Matches the deep-brown brand color — shown in browser chrome and iOS status bar
  themeColor: "#6B4C2A",
  // Prevent font scaling on iOS rotation
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // iOS status bar style — "black-translucent" makes the status bar overlay the app
  // giving a true full-bleed appearance when launched from home screen
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Hadal — Ku hadal Ingiriisi si aad ugu xeel-dheer",
  description:
    "Baranno Ingiriisiga si xooggan. Learn to speak English confidently — built for Somali speakers.",
  keywords: ["English learning", "Somali speakers", "language app", "hadal"],
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    // Hides Safari browser chrome — app launches full screen from home screen
    capable: true,
    title: "Hadal",
    // "black-translucent" lets our deep-brown background show through the status bar
    statusBarStyle: "black-translucent",
    startupImage: [
      // iPhone 14 Pro Max (430×932 @3x)
      {
        url: "/splash/splash-1290x2796.png",
        media:
          "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3)",
      },
      // iPhone 14 Pro (393×852 @3x)
      {
        url: "/splash/splash-1179x2556.png",
        media:
          "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3)",
      },
      // iPhone 14 Plus / 13 Pro Max / 12 Pro Max (428×926 @3x)
      {
        url: "/splash/splash-1284x2778.png",
        media:
          "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3)",
      },
      // iPhone 14 / 13 / 13 Pro / 12 / 12 Pro (390×844 @3x)
      {
        url: "/splash/splash-1170x2532.png",
        media:
          "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)",
      },
      // iPhone 13 mini / 12 mini / SE 3rd gen (375×812 @3x)
      {
        url: "/splash/splash-1125x2436.png",
        media:
          "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)",
      },
      // iPhone 8 Plus / 7 Plus / 6s Plus (414×736 @3x)
      {
        url: "/splash/splash-1242x2208.png",
        media:
          "(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3)",
      },
      // iPhone SE 2nd / iPhone 8 / 7 / 6s (375×667 @2x)
      {
        url: "/splash/splash-750x1334.png",
        media:
          "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)",
      },
    ],
  },
  icons: {
    // Standard favicon
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    // iOS home screen icon — 180×180 is the recommended size for modern iPhones
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // Open Graph — looks good when shared on WhatsApp, social media etc.
  openGraph: {
    title: "Hadal — Ku hadal Ingiriisi",
    description: "Learn English confidently — built for Somali speakers.",
    type: "website",
    locale: "so",
  },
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
      <head>
        {/* iOS PWA — full screen, no browser chrome */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-touch-fullscreen" content="yes" />
        {/* Prevent tap highlight on iOS */}
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body>
        {children}
        {/* Registers the service worker — client component, no SSR impact */}
        <RegisterSW />
      </body>
    </html>
  );
}
