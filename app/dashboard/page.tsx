"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DashboardNavbar from "../components/DashboardNavbar";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface HadalUser {
  name: string;
  email: string;
  level: number;
}

/* ─── Level data ─────────────────────────────────────────────────────────────
   Mirrors the data in LevelsSection and SignUpPage.
─────────────────────────────────────────────────────────────────────────── */
const LEVELS = [
  { number: 1, so: "Biloowga", en: "Complete Beginner" },
  { number: 2, so: "Aasaasiga", en: "Basic" },
  { number: 3, so: "Dhexe", en: "Intermediate" },
  { number: 4, so: "Horumarsan", en: "Advanced" },
  { number: 5, so: "Xeel-dheer", en: "Near-Fluent" },
];

/* ─── Feature card icons ─────────────────────────────────────────────────────
   48×48 SVG icons — stroke-based, currentColor, consistent 2px stroke weight.
─────────────────────────────────────────────────────────────────────────── */

function ConversationIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M 6 8 C 6 5.8 7.8 4 10 4 L 34 4 C 36.2 4 38 5.8 38 8 L 38 22 C 38 24.2 36.2 26 34 26 L 18 26 L 10 34 L 12 26 L 10 26 C 7.8 26 6 24.2 6 22 Z"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
      <path
        d="M 26 30 L 38 30 C 40.2 30 42 31.8 42 34 L 42 40 C 42 42.2 40.2 44 38 44 L 28 44 L 24 48 L 25.5 44 C 23.3 44 21.5 42.2 21.5 40 L 21.5 35.5"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="17" cy="15" r="2" fill="currentColor" />
      <circle cx="24" cy="15" r="2" fill="currentColor" />
      <circle cx="31" cy="15" r="2" fill="currentColor" />
    </svg>
  );
}

function WordOfDayIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M 24 38 L 24 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M 24 12 C 20 10 10 10 6 12 L 6 40 C 10 38 20 38 24 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 24 12 C 28 10 38 10 42 12 L 42 40 C 38 38 28 38 24 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="38" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M 38 1 L 38 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 44.2 3.8 L 42.8 5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 45 10 L 43 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function VocabIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="6" y="14" width="32" height="22" rx="5" stroke="currentColor" strokeWidth="2" opacity="0.35" transform="rotate(-4 6 14)" />
      <rect x="7" y="16" width="32" height="22" rx="5" stroke="currentColor" strokeWidth="2" opacity="0.6" transform="rotate(2 7 16)" />
      <rect x="8" y="18" width="32" height="22" rx="5" stroke="currentColor" strokeWidth="2" />
      <path d="M 14 26 L 34 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M 14 32 L 28 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <path d="M 36 10 L 39 13 L 44 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PronunciationIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* Microphone body */}
      <rect x="16" y="4" width="16" height="24" rx="8" stroke="currentColor" strokeWidth="2" />
      {/* Center line inside mic — represents sound */}
      <line x1="24" y1="11" x2="24" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      {/* Stand arc */}
      <path d="M 10 28 C 10 38 38 38 38 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Vertical stand */}
      <line x1="24" y1="38" x2="24" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Base */}
      <line x1="16" y1="44" x2="32" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Sound waves — left */}
      <path d="M 7 22 C 5 24 5 26 7 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M 3 19 C 0 23 0 29 3 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.28" />
      {/* Sound waves — right */}
      <path d="M 41 22 C 43 24 43 26 41 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M 45 19 C 48 23 48 29 45 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.28" />
    </svg>
  );
}

function LessonsIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* Checklist lines */}
      <rect x="6" y="6" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="2" />
      {/* Check marks + lines */}
      <path d="M14 18L17 21L22 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="26" y1="18" x2="37" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <path d="M14 28L17 31L22 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
      <line x1="26" y1="28" x2="34" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <line x1="14" y1="38" x2="24" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
    </svg>
  )
}

function CurriculumIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* Book stack */}
      <rect x="6" y="30" width="36" height="8" rx="3" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="20" width="32" height="8" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <rect x="10" y="10" width="28" height="8" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.45" />
      {/* Progress indicator */}
      <path d="M 34 34 L 36 36 L 40 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CommunityIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* Three people */}
      <circle cx="24" cy="12" r="6" stroke="currentColor" strokeWidth="2" />
      <path d="M 12 44 C 12 36.3 17.4 30 24 30 C 30.6 30 36 36.3 36 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="18" r="4" stroke="currentColor" strokeWidth="1.8" opacity="0.55" />
      <path d="M 2 40 C 2 34 5.6 29 10 29" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
      <circle cx="38" cy="18" r="4" stroke="currentColor" strokeWidth="1.8" opacity="0.55" />
      <path d="M 46 40 C 46 34 42.4 29 38 29" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

/* ─── Daily word list — rotates by day of year (no API needed) ───────────── */
const DAILY_WORDS = [
  { word: "brave", so: "geesi ah", example: "She is brave and strong." },
  { word: "journey", so: "safar", example: "Every journey begins with one step." },
  { word: "grateful", so: "mahadnaq leh", example: "I am grateful for your help today." },
  { word: "patient", so: "adkeysiga leh", example: "Please be patient — the food is almost ready." },
  { word: "curious", so: "xiisoonaya", example: "Children are naturally curious." },
  { word: "strong", so: "xoog leh", example: "You are stronger than you know." },
  { word: "gentle", so: "naxariis leh", example: "Speak in a gentle voice." },
  { word: "achieve", so: "gaaro (hadaf)", example: "Work hard to achieve your goals." },
  { word: "welcome", so: "soo dhowow", example: "Welcome to our community." },
  { word: "prepare", so: "diyaarso", example: "I need to prepare for the interview." },
  { word: "honest", so: "daacad ah", example: "It is important to be honest." },
  { word: "support", so: "taageero", example: "Family always supports each other." },
  { word: "choice", so: "doorasho", example: "You have a choice every morning." },
  { word: "improve", so: "horumar", example: "Practice every day to improve." },
  { word: "trust", so: "kalsoonaan", example: "Trust takes time to build." },
  { word: "important", so: "muhiim ah", example: "Health is the most important thing." },
  { word: "friendly", so: "saaxiibtinimo leh", example: "She gave me a friendly smile." },
  { word: "careful", so: "taxadar leh", example: "Be careful when crossing the road." },
  { word: "beautiful", so: "qurux badan", example: "What a beautiful morning!" },
  { word: "succeed", so: "guulayso", example: "You will succeed if you keep trying." },
  { word: "explain", so: "sharax", example: "Can you explain that again, please?" },
  { word: "practice", so: "ku dhaqan", example: "Practice makes perfect." },
  { word: "remember", so: "xasuuso", example: "Remember to drink water every day." },
  { word: "polite", so: "edeb leh", example: "It is polite to say thank you." },
  { word: "community", so: "bulshada", example: "We are part of a strong community." },
  { word: "effort", so: "dadaal", example: "Good results need effort." },
  { word: "respect", so: "ixtiraam", example: "Show respect to everyone you meet." },
  { word: "challenge", so: "caqabad", example: "Every challenge makes you stronger." },
  { word: "progress", so: "horumar", example: "Look how much progress you have made!" },
  { word: "confident", so: "kalsoonida leh", example: "Speak with a confident voice." },
  { word: "together", so: "wadajir", example: "We can do more together." },
];

function getTodayWord() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return DAILY_WORDS[dayOfYear % DAILY_WORDS.length];
}

/* ─── Word of the Day card — passive, no navigation ─────────────────────── */
function WordOfDayCard() {
  const todayWord = getTodayWord();

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(todayWord.word);
    u.lang = "en-US";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }

  return (
    <div
      className="rounded-2xl p-6 md:p-8 bg-sand flex flex-col gap-4"
      style={{ boxShadow: "0 4px 24px rgba(107, 76, 42, 0.10), 0 1px 4px rgba(107, 76, 42, 0.07)" }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: "rgba(196, 168, 130, 0.30)" }}
          >
            {/* Sun icon */}
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="4" stroke="#6B4C2A" strokeWidth="1.8" />
              <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"
                stroke="#6B4C2A" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <p lang="so" className="font-body text-xs font-semibold text-deep-brown leading-tight">Erayga Maalinta</p>
            <p lang="en" className="font-body text-[10px] text-deep-brown/45 leading-tight">Word of the Day</p>
          </div>
        </div>
        {/* Listen button */}
        <button
          onClick={speak}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-deep-brown/60 hover:text-deep-brown transition-[opacity] duration-150"
          style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }}
          aria-label={`Dhagayso: ${todayWord.word}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 9L3 15L8 15L14 21L14 3L8 9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 6C19.7 7.7 20.7 10 20.7 12.5C20.7 15 19.7 17.3 18 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-body text-xs">
            <span lang="so">Dhagayso</span>
            <span className="mx-0.5 opacity-40">/</span>
            <span lang="en">Listen</span>
          </span>
        </button>
      </div>

      {/* Word */}
      <div>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-deep-brown tracking-tight leading-none">
          {todayWord.word}
        </h2>
        <p lang="so" className="font-body text-base font-semibold text-deep-brown/70 mt-2 leading-tight">
          {todayWord.so}
        </p>
      </div>

      {/* Example */}
      <div
        className="rounded-xl px-4 py-3"
        style={{ backgroundColor: "rgba(126, 200, 227, 0.12)", border: "1px solid rgba(126, 200, 227, 0.22)" }}
      >
        <p lang="en" className="font-body text-sm text-deep-brown/80 leading-relaxed italic">
          &ldquo;{todayWord.example}&rdquo;
        </p>
      </div>
    </div>
  );
}

/* ─── Feature card data ──────────────────────────────────────────────────── */
const FEATURES = [
  {
    id: "lessons",
    href: "/lessons",
    soTitle: "Casharrada",
    enTitle: "My Lessons",
    soDesc: "Dhamee casharro, gudbi imtixaanno, oo xidhiidhi heerka xiga. Horumarkaaga oo dhan waa halkan.",
    enDesc: "Complete lessons, pass quizzes, and unlock the next level. All your progress in one place.",
    Icon: LessonsIcon,
    iconColor: "#6B4C2A",
    iconBg: "rgba(126, 200, 227, 0.18)",
  },
  {
    id: "vocabulary",
    href: "/vocabulary",
    soTitle: "Dhismaha Ereyada",
    enTitle: "Vocabulary Builder",
    soDesc: "Ereyada waxaa ku urursan xaalado nolosha dhabta ah — qoyska, shaqada, caafimaadka, bulshada.",
    enDesc: "Words grouped by real-life situations — family, work, health, community.",
    Icon: VocabIcon,
    iconColor: "#4A9BB5",
    iconBg: "rgba(168, 213, 226, 0.22)",
  },
  {
    id: "pronunciation",
    href: "/pronunciation",
    soTitle: "Tababaraha Codka",
    enTitle: "Pronunciation Coach",
    soDesc: "Baaro sida afka iyo carrabka loo dhigo. Xoogga ku saar codadka ugu adkaan badan Soomaalida.",
    enDesc: "Learn how to shape sounds with your mouth. Focus on the hardest sounds for Somali speakers.",
    Icon: PronunciationIcon,
    iconColor: "#6B4C2A",
    iconBg: "rgba(245, 236, 215, 0.60)",
  },
  {
    id: "curriculum",
    href: "/curriculum",
    soTitle: "Casharrada",
    enTitle: "Structured Curriculum",
    soDesc: "300 casharo oo qaab ah — 15 heer, 20 casharo heer kasta, imtixaanno, iyo shahaado. Bilow heer 1 oo gaaro heer 15.",
    enDesc: "300 structured lessons — 15 levels, 20 lessons each, quizzes, and certificates. From Complete Beginner to Advanced.",
    Icon: CurriculumIcon,
    iconColor: "#6B4C2A",
    iconBg: "rgba(196, 168, 130, 0.18)",
  },
  {
    id: "community",
    href: "/community",
    soTitle: "Bulshada",
    enTitle: "Community Chat",
    soDesc: "Ku biir bulshada barayaasha Ingiriisiga. Wadahadal, is-caawin, iyo is-dhiirigelin. Qolal badan oo kala duwan.",
    enDesc: "Join a community of English learners. Chat, support each other, and celebrate progress together.",
    Icon: CommunityIcon,
    iconColor: "#4A9BB5",
    iconBg: "rgba(168, 213, 226, 0.20)",
  },
];

/* ─── Loading screen ─────────────────────────────────────────────────────── */
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        {/* Logo mark */}
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="26" height="20" rx="8" fill="#6B4C2A" />
          <path d="M 10 22 L 6 30 L 22 22 Z" fill="#6B4C2A" />
          <circle cx="10" cy="12" r="2" fill="#F5ECD7" />
          <circle cx="16" cy="12" r="2" fill="#F5ECD7" />
          <circle cx="22" cy="12" r="2" fill="#F5ECD7" />
        </svg>
        {/* Animated loading dots */}
        <div className="flex gap-2" aria-label="Loading">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="w-2 h-2 rounded-full bg-sandy-brown animate-pulse"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Dashboard Page ─────────────────────────────────────────────────────────
   Protected page — redirects to /login if no session found in localStorage.
   Welcomes the user by name and shows 4 feature launch cards.
─────────────────────────────────────────────────────────────────────────── */
/* Guest user shown when no session exists — makes dashboard previewable without login.
   Replace this fallback with a real auth redirect when authentication is added. */
const GUEST_USER: HadalUser = { name: "Barasho", email: "", level: 1 };

export default function DashboardPage() {
  const [user, setUser] = useState<HadalUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("hadal_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw) as HadalUser);
      } catch {
        localStorage.removeItem("hadal_user");
        setUser(GUEST_USER);
      }
    } else {
      setUser(GUEST_USER);
    }
    setReady(true);
  }, []);

  function handleLogout() {
    localStorage.removeItem("hadal_user");
    window.location.href = "/";
  }

  if (!ready || !user) return <LoadingScreen />;

  const levelData = LEVELS.find((l) => l.number === user.level) ?? LEVELS[0];

  return (
    <div className="min-h-screen bg-warm-white">
      <DashboardNavbar userName={user.name} onLogout={handleLogout} />

      <main className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16 py-10 md:py-14">

        {/* ── Welcome section ── */}
        <section className="mb-12 md:mb-16">
          {/* Level badge */}
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full" style={{ backgroundColor: "rgba(126, 200, 227, 0.15)" }}>
            <span className="w-5 h-5 rounded-full flex items-center justify-center font-display font-bold text-xs text-warm-white flex-shrink-0" style={{ backgroundColor: "#7EC8E3" }}>
              {levelData.number}
            </span>
            <span lang="so" className="font-body text-sm font-semibold text-sky-blue leading-none">{levelData.so}</span>
            <span className="text-sky-blue/40 text-xs">·</span>
            <span lang="en" className="font-body text-xs text-sky-blue/65 leading-none">{levelData.en}</span>
          </div>

          {/* Bilingual greeting — Somali first and larger */}
          <h1 className="font-display font-bold tracking-tight text-deep-brown">
            <span lang="so" className="block text-4xl md:text-5xl lg:text-6xl leading-tight">
              Ku Soo Dhowow, {user.name}!
            </span>
            <span lang="en" className="block text-2xl md:text-3xl lg:text-4xl text-deep-brown/50 mt-1">
              Welcome, {user.name}!
            </span>
          </h1>

          {/* Subtitle */}
          <div className="mt-3 flex flex-col">
            <p lang="so" className="font-body text-base md:text-lg text-deep-brown/70 leading-relaxed">
              Maanta maxaad baranayso? Dooro qalab si aad u bilowdo.
            </p>
            <p lang="en" className="font-body text-sm md:text-base text-deep-brown/45 leading-relaxed">
              What are you learning today? Choose a tool to get started.
            </p>
          </div>
        </section>

        {/* ── Word of the Day ── */}
        <section className="mb-8 md:mb-10">
          <WordOfDayCard />
        </section>

        {/* ── Feature cards ── */}
        <section aria-label="Learning features">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 lg:gap-7">
            {FEATURES.map(({ id, href, soTitle, enTitle, soDesc, enDesc, Icon, iconColor, iconBg }) => (
              <Link
                key={id}
                href={href}
                className="group flex flex-col gap-5 rounded-2xl p-6 md:p-8 bg-sand hover:-translate-y-1 transition-[transform] duration-200"
                style={{
                  boxShadow: "0 4px 24px rgba(107, 76, 42, 0.10), 0 1px 4px rgba(107, 76, 42, 0.07)",
                }}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-[transform] duration-200 group-hover:scale-105"
                  style={{ backgroundColor: iconBg, color: iconColor }}
                >
                  <Icon />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-1 flex-1">
                  <h2 lang="so" className="font-display font-bold text-xl text-deep-brown tracking-tight leading-tight">
                    {soTitle}
                  </h2>
                  <p lang="en" className="font-body text-sm font-medium text-deep-brown/50 mb-2">
                    {enTitle}
                  </p>
                  <p lang="so" className="font-body text-sm leading-relaxed text-deep-brown/75">
                    {soDesc}
                  </p>
                  <p lang="en" className="font-body text-xs leading-relaxed text-deep-brown/45">
                    {enDesc}
                  </p>
                </div>

                {/* CTA row */}
                <div className="flex items-center justify-between pt-1 border-t border-sandy-brown/20">
                  <span className="flex flex-col">
                    <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                      Bilow
                    </span>
                    <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">
                      Start
                    </span>
                  </span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                    className="transition-[transform] duration-200 group-hover:translate-x-1"
                  >
                    <circle cx="10" cy="10" r="9" stroke="#C4A882" strokeWidth="1.5" />
                    <path
                      d="M 7.5 10 L 12.5 10 M 10.5 7.5 L 13 10 L 10.5 12.5"
                      stroke="#6B4C2A"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Encouragement footer ── */}
        <section className="mt-14 md:mt-16 text-center flex flex-col items-center gap-1">
          <p lang="so" className="font-body text-base text-deep-brown/55 leading-relaxed">
            Kulankii kastaa wuxuu kuu soo dheereynayaa Ingiriisiga. Sii wad.
          </p>
          <p lang="en" className="font-body text-sm text-deep-brown/35 leading-relaxed">
            Every session brings you closer to English. Keep going.
          </p>
        </section>
      </main>
    </div>
  );
}
