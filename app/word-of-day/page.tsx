"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface WordOfDay {
  word: string;
  partOfSpeech: string;
  phonetic: string;
  soDefinition: string;
  enDefinition: string;
  soExample: string;
  enExample: string;
  memoryTrick: string;
  soMemoryTrick: string;
}

interface HadalUser {
  name: string;
  email: string;
  level: number;
}

/* ─── Icons ──────────────────────────────────────────────────────────────── */
function BackArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M 12 4 L 6 10 L 12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M 17 10 A 7 7 0 1 1 15 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M 15 2 L 15 6 L 19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M 3 9 L 3 15 L 8 15 L 14 21 L 14 3 L 8 9 Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 18 6 C 19.7 7.7 20.7 10 20.7 12.5 C 20.7 15 19.7 17.3 18 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M 21 3 C 23.6 5.6 25 9 25 12.5 C 25 16 23.6 19.4 21 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function LightbulbIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M 9 21 L 15 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M 12 3 C 8.7 3 6 5.7 6 9 C 6 11.4 7.3 13.5 9.2 14.7 L 9.2 17 L 14.8 17 L 14.8 14.7 C 16.7 13.5 18 11.4 18 9 C 18 5.7 15.3 3 12 3 Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M 12 20 L 3 20 L 3 4 C 5.5 3 9 3 12 5 C 15 3 18.5 3 21 4 L 21 20 L 12 20 Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 12 5 L 12 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Loading Skeleton ───────────────────────────────────────────────────── */
function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      {/* Word area */}
      <div className="rounded-3xl p-8 md:p-10" style={{ backgroundColor: "#F5ECD7" }}>
        <div className="h-5 w-20 rounded-full mb-4" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)" }} />
        <div className="h-14 w-3/4 rounded-xl mb-3" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)" }} />
        <div className="h-6 w-40 rounded-lg mb-6" style={{ backgroundColor: "rgba(107, 76, 42, 0.07)" }} />
        <div className="h-4 w-full rounded mb-2" style={{ backgroundColor: "rgba(107, 76, 42, 0.07)" }} />
        <div className="h-4 w-5/6 rounded" style={{ backgroundColor: "rgba(107, 76, 42, 0.07)" }} />
      </div>
      {/* Example */}
      <div className="rounded-2xl p-6" style={{ backgroundColor: "rgba(126, 200, 227, 0.10)" }}>
        <div className="h-4 w-32 rounded mb-3" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }} />
        <div className="h-5 w-full rounded mb-2" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }} />
        <div className="h-4 w-4/5 rounded" style={{ backgroundColor: "rgba(107, 76, 42, 0.06)" }} />
      </div>
    </div>
  );
}

/* ─── Word of the Day Page ───────────────────────────────────────────────────
   Fetches a level-matched word from /api/word-of-day.
   Displays: word, phonetic, definition, example sentence, memory trick.
─────────────────────────────────────────────────────────────────────────── */
export default function WordOfDayPage() {
  const [user, setUser] = useState<HadalUser | null>(null);
  const [word, setWord] = useState<WordOfDay | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedToday, setSavedToday] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("hadal_user");
    if (raw) {
      try {
        const u = JSON.parse(raw) as HadalUser;
        setUser(u);
        fetchWord(u.level);
      } catch {
        fetchWord(1);
      }
    } else {
      fetchWord(1);
    }
  }, []);

  async function fetchWord(level: number) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/word-of-day", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level }),
      });

      if (!res.ok) throw new Error("API error");
      const data = await res.json() as WordOfDay;
      setWord(data);
    } catch {
      setError("Erayga lama soo celin. Isku day mar kale. / Could not load the word. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleRefresh() {
    if (user) fetchWord(user.level);
    setSavedToday(false);
  }

  function handleSave() {
    /* Mark as practiced for today */
    setSavedToday(true);
  }

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
        <div className="mx-auto max-w-2xl px-5 md:px-8 h-16 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
            aria-label="Dashboard ku laabo / Go back to dashboard"
          >
            <BackArrow />
            <span className="font-body text-sm">Dashboard</span>
          </Link>

          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150 disabled:opacity-30"
            aria-label="Eray cusub / New word"
          >
            <RefreshIcon />
            <span className="font-body text-sm">
              <span lang="so">Cusub</span>
              <span className="mx-1 opacity-40">/</span>
              <span lang="en">New</span>
            </span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 md:px-8 py-8 md:py-12">
        {/* Page title */}
        <div className="mb-8">
          <h1 className="font-display font-bold tracking-tight text-deep-brown">
            <span lang="so" className="block text-3xl md:text-4xl leading-tight">
              Erayga Maalinta
            </span>
            <span lang="en" className="block text-xl md:text-2xl text-deep-brown/50 mt-1">
              Word of the Day
            </span>
          </h1>
          {user && (
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ backgroundColor: "rgba(126, 200, 227, 0.15)" }}>
              <span className="w-4 h-4 rounded-full flex items-center justify-center font-display font-bold text-[10px] text-warm-white flex-shrink-0" style={{ backgroundColor: "#7EC8E3" }}>
                {user.level}
              </span>
              <span className="font-body text-xs text-sky-blue">
                <span lang="so">Heerkaaga</span>
                <span className="mx-1 opacity-40">/</span>
                <span lang="en">Your Level</span>
              </span>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div
            className="mb-6 rounded-2xl px-5 py-4 flex flex-col gap-1"
            style={{ backgroundColor: "rgba(192, 57, 43, 0.07)", border: "1px solid rgba(192, 57, 43, 0.16)" }}
            role="alert"
          >
            <p className="font-body text-sm" style={{ color: "#C0392B" }}>{error}</p>
            <button
              onClick={handleRefresh}
              className="font-body text-sm font-semibold underline text-left transition-[opacity] duration-150 hover:opacity-70"
              style={{ color: "#C0392B" }}
            >
              Isku day / Try again
            </button>
          </div>
        )}

        {loading ? (
          <LoadingSkeleton />
        ) : word ? (
          <div className="flex flex-col gap-5">
            {/* ── Main word card ── */}
            <div
              className="rounded-3xl p-7 md:p-10"
              style={{
                backgroundColor: "#F5ECD7",
                boxShadow: "0 6px 32px rgba(107, 76, 42, 0.12), 0 2px 8px rgba(107, 76, 42, 0.07)",
              }}
            >
              {/* Part of speech badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5" style={{ backgroundColor: "rgba(107, 76, 42, 0.09)" }}>
                <span className="font-body text-xs font-semibold text-deep-brown/60 italic">
                  {word.partOfSpeech}
                </span>
              </div>

              {/* The word — large and proud */}
              <h2 className="font-display font-bold text-5xl md:text-6xl tracking-tight text-deep-brown leading-none mb-3">
                {word.word}
              </h2>

              {/* Phonetic + sound button */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-body text-lg text-deep-brown/55 tracking-wide">
                  {word.phonetic}
                </span>
                <button
                  onClick={() => {
                    if ("speechSynthesis" in window) {
                      const utterance = new SpeechSynthesisUtterance(word.word);
                      utterance.lang = "en-US";
                      utterance.rate = 0.8;
                      window.speechSynthesis.speak(utterance);
                    }
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
                  style={{ backgroundColor: "rgba(107, 76, 42, 0.09)" }}
                  aria-label={`Dhagayso: ${word.word} / Listen: ${word.word}`}
                >
                  <SoundIcon />
                  <span className="font-body text-xs">
                    <span lang="so">Dhagayso</span>
                    <span className="mx-1 opacity-40">/</span>
                    <span lang="en">Listen</span>
                  </span>
                </button>
              </div>

              {/* Definition */}
              <div className="flex flex-col gap-1 pb-5 border-b border-sandy-brown/25">
                <p lang="so" className="font-body text-base font-semibold text-deep-brown leading-relaxed">
                  {word.soDefinition}
                </p>
                <p lang="en" className="font-body text-sm text-deep-brown/55 leading-relaxed">
                  {word.enDefinition}
                </p>
              </div>

              {/* Save / practiced button */}
              <div className="mt-5">
                <button
                  onClick={handleSave}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 transition-[transform,opacity] duration-150 active:scale-95"
                  style={
                    savedToday
                      ? { backgroundColor: "rgba(107, 76, 42, 0.12)", color: "#6B4C2A" }
                      : { backgroundColor: "#6B4C2A", color: "#FAFAF8", boxShadow: "0 4px 18px rgba(107, 76, 42, 0.26)" }
                  }
                >
                  <span className="flex flex-col items-center">
                    <span lang="so" className="font-body text-sm font-bold leading-tight">
                      {savedToday ? "Maanta waa baratay!" : "Baray — Xifdi"}
                    </span>
                    <span lang="en" className="font-body text-xs font-normal leading-tight" style={{ opacity: savedToday ? 0.6 : 0.65 }}>
                      {savedToday ? "Practiced today!" : "I learned this — Save"}
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* ── Example sentence card ── */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: "rgba(126, 200, 227, 0.09)",
                border: "1.5px solid rgba(126, 200, 227, 0.25)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(126, 200, 227, 0.20)", color: "#4A9BB5" }}>
                  <BookIcon />
                </div>
                <div className="flex flex-col">
                  <span lang="so" className="font-body text-xs font-semibold text-deep-brown leading-tight">Tusaale</span>
                  <span lang="en" className="font-body text-[10px] text-deep-brown/45 leading-tight">Example Sentence</span>
                </div>
              </div>

              <p lang="en" className="font-body text-base font-semibold text-deep-brown leading-relaxed mb-2 italic">
                &ldquo;{word.enExample}&rdquo;
              </p>
              <p lang="so" className="font-body text-sm text-deep-brown/60 leading-relaxed">
                {word.soExample}
              </p>
            </div>

            {/* ── Memory trick card ── */}
            <div
              className="rounded-2xl p-6"
              style={{
                backgroundColor: "rgba(245, 236, 215, 0.60)",
                border: "1.5px solid rgba(196, 168, 130, 0.28)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)", color: "#6B4C2A" }}>
                  <LightbulbIcon />
                </div>
                <div className="flex flex-col">
                  <span lang="so" className="font-body text-xs font-semibold text-deep-brown leading-tight">Xasuus-mar</span>
                  <span lang="en" className="font-body text-[10px] text-deep-brown/45 leading-tight">Memory Trick</span>
                </div>
              </div>

              <p lang="so" className="font-body text-sm font-semibold text-deep-brown leading-relaxed mb-1.5">
                {word.soMemoryTrick}
              </p>
              <p lang="en" className="font-body text-sm text-deep-brown/60 leading-relaxed">
                {word.memoryTrick}
              </p>
            </div>

            {/* ── Navigation ── */}
            <div className="flex gap-3 mt-2">
              <Link
                href="/dashboard"
                className="flex-1 flex flex-col items-center rounded-xl py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Dashboard</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Go home</span>
              </Link>
              <button
                onClick={handleRefresh}
                className="flex-1 flex flex-col items-center rounded-xl py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Eray cusub</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Another word</span>
              </button>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
