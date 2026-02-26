"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface PracticeWord {
  word: string;
  phonetic: string;
  tip: string;
}

interface PracticeSentence {
  sentence: string;
  phonetic: string;
  tip: string;
}

interface PronunciationGuide {
  soundName: string;
  soSoundName: string;
  challenge: string;
  soChallenge: string;
  mouthPosition: string;
  soMouthPosition: string;
  somaliReference: string;
  practiceWords: PracticeWord[];
  practiceSentences: PracticeSentence[];
}

interface HadalUser {
  name: string;
  email: string;
  level: number;
}

/* ─── Sound categories (ordered by difficulty for Somali speakers) ───────── */
const SOUNDS = [
  {
    id: "p-sound",
    label: "P",
    soTitle: "Codka P-ga",
    enTitle: "P Sound",
    soDesc: "P ma jiro Af-Soomaaliga — B oo keliya baa jira",
    enDesc: "No P in Somali — only B exists",
    difficulty: 3,
    color: "#7EC8E3",
    bg: "rgba(126, 200, 227, 0.13)",
  },
  {
    id: "th-voiced",
    label: "TH",
    soTitle: "TH (codka)",
    enTitle: "TH (voiced)",
    soDesc: "Sida 'the', 'this', 'they' — carrabka dusha",
    enDesc: "As in 'the', 'this', 'they' — tongue on teeth",
    difficulty: 3,
    color: "#6B4C2A",
    bg: "rgba(196, 168, 130, 0.18)",
  },
  {
    id: "th-voiceless",
    label: "TH (quiet)",
    soTitle: "TH (aamusan)",
    enTitle: "TH (voiceless)",
    soDesc: "Sida 'think', 'three', 'thank' — neef",
    enDesc: "As in 'think', 'three', 'thank' — with breath",
    difficulty: 3,
    color: "#4A9BB5",
    bg: "rgba(168, 213, 226, 0.20)",
  },
  {
    id: "v-sound",
    label: "V",
    soTitle: "Codka V-ga",
    enTitle: "V Sound",
    soDesc: "Kala duwan W — ilkaha hoostooda",
    enDesc: "Different from W — lower teeth on lip",
    difficulty: 2,
    color: "#6B4C2A",
    bg: "rgba(245, 236, 215, 0.60)",
  },
  {
    id: "short-i",
    label: "i / ee",
    soTitle: "I gaaban vs EE dheer",
    enTitle: "Short i vs Long ee",
    soDesc: "Ship vs Sheep — dhererka codka muhiim",
    enDesc: "Ship vs Sheep — vowel length matters",
    difficulty: 2,
    color: "#7EC8E3",
    bg: "rgba(126, 200, 227, 0.13)",
  },
  {
    id: "w-vs-v",
    label: "W vs V",
    soTitle: "W iyo V",
    enTitle: "W vs V",
    soDesc: "Wine vs Vine — laba cod oo kala duwan",
    enDesc: "Wine vs Vine — two distinct sounds",
    difficulty: 2,
    color: "#4A9BB5",
    bg: "rgba(168, 213, 226, 0.20)",
  },
];

/* ─── Icons ──────────────────────────────────────────────────────────────── */
function BackArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M 12 4 L 6 10 L 12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SoundIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M 3 9 L 3 15 L 8 15 L 14 21 L 14 3 L 8 9 Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 18 6 C 19.7 7.7 20.7 10 20.7 12.5 C 20.7 15 19.7 17.3 18 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MouthIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9" ry="7" stroke="currentColor" strokeWidth="2" />
      <path d="M 7 14 C 8.5 17 15.5 17 17 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="10" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="15" cy="10" r="1" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M 7 1 L 8.5 5 L 13 5 L 9.5 8 L 11 12 L 7 9.5 L 3 12 L 4.5 8 L 1 5 L 5.5 5 Z"
        fill={filled ? "#6B4C2A" : "none"}
        stroke="#6B4C2A"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity={filled ? 1 : 0.3}
      />
    </svg>
  );
}

/* ─── Loading skeleton ───────────────────────────────────────────────────── */
function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-5 animate-pulse">
      <div className="rounded-3xl p-8" style={{ backgroundColor: "#F5ECD7" }}>
        <div className="h-6 w-40 rounded mb-4" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)" }} />
        <div className="h-4 w-full rounded mb-2" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }} />
        <div className="h-4 w-5/6 rounded" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }} />
      </div>
      <div className="rounded-2xl p-6" style={{ backgroundColor: "rgba(126, 200, 227, 0.08)" }}>
        <div className="h-5 w-32 rounded mb-4" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }} />
        <div className="h-4 w-full rounded mb-2" style={{ backgroundColor: "rgba(107, 76, 42, 0.06)" }} />
        <div className="h-4 w-4/5 rounded" style={{ backgroundColor: "rgba(107, 76, 42, 0.06)" }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl p-4" style={{ backgroundColor: "#F5ECD7" }}>
            <div className="h-5 w-16 rounded mb-2" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)" }} />
            <div className="h-3 w-full rounded" style={{ backgroundColor: "rgba(107, 76, 42, 0.07)" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Pronunciation Coach Page ───────────────────────────────────────────────
   Flow: Sound picker → Detailed guide (challenge, mouth position, practice words, sentences)
─────────────────────────────────────────────────────────────────────────── */
export default function PronunciationPage() {
  const [user, setUser] = useState<HadalUser | null>(null);
  const [selectedSound, setSelectedSound] = useState<string | null>(null);
  const [guide, setGuide] = useState<PronunciationGuide | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [practicedWords, setPracticedWords] = useState<Set<number>>(new Set());

  useEffect(() => {
    const raw = localStorage.getItem("hadal_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw) as HadalUser);
      } catch {
        setUser({ name: "Barasho", email: "", level: 1 });
      }
    } else {
      setUser({ name: "Barasho", email: "", level: 1 });
    }
  }, []);

  async function loadSound(soundId: string) {
    setSelectedSound(soundId);
    setLoading(true);
    setError(null);
    setGuide(null);
    setPracticedWords(new Set());

    const sound = SOUNDS.find((s) => s.id === soundId);

    try {
      const res = await fetch("/api/pronunciation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sound: sound?.enTitle ?? soundId,
          level: user?.level ?? 1,
        }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json() as PronunciationGuide;
      setGuide(data);
    } catch {
      setError("Hagaha kuma soo laabteen. Isku day mar kale. / Could not load guide. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function speakWord(text: string, slow = true) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = slow ? 0.7 : 1.0;
      window.speechSynthesis.speak(u);
    }
  }

  function togglePracticed(index: number) {
    setPracticedWords((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const activeSound = SOUNDS.find((s) => s.id === selectedSound);

  /* ── Sound picker ── */
  if (!selectedSound) {
    return (
      <div className="min-h-screen bg-warm-white">
        <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
          <div className="mx-auto max-w-3xl px-5 md:px-8 h-16 flex items-center">
            <Link href="/dashboard" className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150">
              <BackArrow />
              <span className="font-body text-sm">Dashboard</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-5 md:px-8 py-10 md:py-14">
          <div className="mb-10">
            <h1 className="font-display font-bold tracking-tight text-deep-brown">
              <span lang="so" className="block text-3xl md:text-4xl leading-tight">Tababaraha Codka</span>
              <span lang="en" className="block text-xl md:text-2xl text-deep-brown/50 mt-1">Pronunciation Coach</span>
            </h1>
            <div className="mt-3 flex flex-col">
              <p lang="so" className="font-body text-sm text-deep-brown/65 leading-relaxed">Dooro cod si aad barato sida loo dhahaa si sax ah.</p>
              <p lang="en" className="font-body text-xs text-deep-brown/40 leading-relaxed">Choose a sound to learn how to pronounce it correctly.</p>
            </div>
          </div>

          {/* Difficulty legend */}
          <div className="flex items-center gap-4 mb-6 px-1">
            <span className="font-body text-xs text-deep-brown/45">
              <span lang="so">Adkaanta</span>
              <span className="mx-1">/</span>
              <span lang="en">Difficulty:</span>
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((n) => <StarIcon key={n} filled={n <= 2} />)}
              <span className="font-body text-xs text-deep-brown/45 ml-1">Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((n) => <StarIcon key={n} filled={true} />)}
              <span className="font-body text-xs text-deep-brown/45 ml-1">Hard</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOUNDS.map((sound) => (
              <button
                key={sound.id}
                onClick={() => loadSound(sound.id)}
                className="flex items-center gap-4 rounded-2xl p-5 text-left transition-[transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  backgroundColor: sound.bg,
                  boxShadow: "0 2px 16px rgba(107, 76, 42, 0.09), 0 1px 3px rgba(107, 76, 42, 0.06)",
                  border: `1.5px solid ${sound.color}28`,
                }}
              >
                {/* Sound badge */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-bold text-lg"
                  style={{ backgroundColor: `${sound.color}22`, color: sound.color }}
                >
                  {sound.label}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span lang="so" className="font-display font-bold text-base text-deep-brown leading-tight">{sound.soTitle}</span>
                  </div>
                  <span lang="en" className="font-body text-xs font-semibold leading-tight block mb-1.5" style={{ color: sound.color }}>{sound.enTitle}</span>
                  <p lang="so" className="font-body text-xs text-deep-brown/65 leading-relaxed">{sound.soDesc}</p>
                  <p lang="en" className="font-body text-[10px] text-deep-brown/40 leading-relaxed">{sound.enDesc}</p>
                </div>

                {/* Difficulty */}
                <div className="flex flex-col gap-0.5 flex-shrink-0">
                  {[1, 2, 3].map((n) => <StarIcon key={n} filled={n <= sound.difficulty} />)}
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  /* ── Sound guide ── */
  return (
    <div className="min-h-screen bg-warm-white">
      <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
        <div className="mx-auto max-w-2xl px-5 md:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => { setSelectedSound(null); setGuide(null); }}
            className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
          >
            <BackArrow />
            <span className="font-body text-sm">
              <span lang="so">Codadka</span>
              <span className="mx-1 opacity-40">/</span>
              <span lang="en">Sounds</span>
            </span>
          </button>
          {activeSound && (
            <div className="flex flex-col items-center">
              <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">{activeSound.soTitle}</span>
              <span lang="en" className="font-body text-[11px] text-deep-brown/45 leading-tight">{activeSound.enTitle}</span>
            </div>
          )}
          <div className="w-20" />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 md:px-8 py-8 md:py-12">
        {error && (
          <div className="mb-6 rounded-2xl px-5 py-4" style={{ backgroundColor: "rgba(192, 57, 43, 0.07)", border: "1px solid rgba(192, 57, 43, 0.16)" }} role="alert">
            <p className="font-body text-sm mb-2" style={{ color: "#C0392B" }}>{error}</p>
            <button onClick={() => selectedSound && loadSound(selectedSound)} className="font-body text-sm font-semibold underline" style={{ color: "#C0392B" }}>
              Isku day / Try again
            </button>
          </div>
        )}

        {loading ? (
          <LoadingSkeleton />
        ) : guide ? (
          <div className="flex flex-col gap-5">

            {/* ── Challenge card ── */}
            <div
              className="rounded-3xl p-7 md:p-9"
              style={{ backgroundColor: "#F5ECD7", boxShadow: "0 6px 32px rgba(107, 76, 42, 0.12), 0 2px 8px rgba(107, 76, 42, 0.07)" }}
            >
              <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-brown tracking-tight mb-1">
                {guide.soundName}
              </h2>
              <p className="font-body text-sm text-deep-brown/50 mb-5">{guide.soSoundName}</p>

              <div
                className="rounded-xl px-4 py-3 mb-4"
                style={{ backgroundColor: "rgba(192, 57, 43, 0.07)", border: "1px solid rgba(192, 57, 43, 0.16)" }}
              >
                <p className="font-body text-xs font-semibold mb-1" style={{ color: "#C0392B" }}>
                  <span lang="so">Maxaa adkaaday?</span>
                  <span className="mx-1 opacity-40">/</span>
                  <span lang="en">Why is it hard?</span>
                </p>
                <p lang="so" className="font-body text-sm text-deep-brown/75 leading-relaxed mb-1">{guide.soChallenge}</p>
                <p lang="en" className="font-body text-xs text-deep-brown/50 leading-relaxed">{guide.challenge}</p>
              </div>

              {/* Somali reference */}
              <div
                className="rounded-xl px-4 py-3"
                style={{ backgroundColor: "rgba(126, 200, 227, 0.10)", border: "1px solid rgba(126, 200, 227, 0.22)" }}
              >
                <p className="font-body text-xs font-semibold text-sky-blue mb-1">
                  <span lang="so">Af-Soomaaliga ka soo bilow</span>
                  <span className="mx-1 opacity-40">/</span>
                  <span lang="en">Start from Somali</span>
                </p>
                <p className="font-body text-sm text-deep-brown/75 leading-relaxed">{guide.somaliReference}</p>
              </div>
            </div>

            {/* ── Mouth position card ── */}
            <div
              className="rounded-2xl p-6"
              style={{ backgroundColor: "rgba(245, 236, 215, 0.60)", border: "1.5px solid rgba(196, 168, 130, 0.28)" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)", color: "#6B4C2A" }}>
                  <MouthIcon />
                </div>
                <div>
                  <p lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Sida Afka Loogu Dhigo</p>
                  <p lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Mouth Position</p>
                </div>
              </div>
              <p lang="so" className="font-body text-sm text-deep-brown/80 leading-relaxed mb-2">{guide.soMouthPosition}</p>
              <p lang="en" className="font-body text-xs text-deep-brown/55 leading-relaxed">{guide.mouthPosition}</p>
            </div>

            {/* ── Practice words ── */}
            {guide.practiceWords.length > 0 && (
              <div>
                <div className="flex flex-col mb-4">
                  <h3 lang="so" className="font-display font-bold text-lg text-deep-brown leading-tight">Ereyada Ku Dhaqanka</h3>
                  <p lang="en" className="font-body text-xs text-deep-brown/45">Practice Words — tap to hear</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {guide.practiceWords.map((pw, i) => (
                    <button
                      key={i}
                      onClick={() => { speakWord(pw.word); togglePracticed(i); }}
                      className="flex flex-col gap-1.5 rounded-xl p-4 text-left transition-[transform,opacity] duration-150 active:scale-95"
                      style={{
                        backgroundColor: practicedWords.has(i) ? "rgba(107, 76, 42, 0.10)" : "#F5ECD7",
                        boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)",
                        border: practicedWords.has(i) ? "1.5px solid rgba(107, 76, 42, 0.25)" : "1.5px solid transparent",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-xl text-deep-brown">{pw.word}</span>
                        <span className="text-deep-brown/40" style={{ color: practicedWords.has(i) ? "#6B4C2A" : undefined }}>
                          <SoundIcon size={16} />
                        </span>
                      </div>
                      <span className="font-body text-xs text-deep-brown/50 tracking-wide">{pw.phonetic}</span>
                      <span className="font-body text-[11px] text-deep-brown/45 leading-relaxed">{pw.tip}</span>
                    </button>
                  ))}
                </div>
                {practicedWords.size > 0 && (
                  <p className="mt-3 text-center font-body text-xs text-deep-brown/40">
                    <span lang="so">{practicedWords.size} erey baad ku dhaqantay</span>
                    <span className="mx-1 opacity-40">·</span>
                    <span lang="en">{practicedWords.size} word{practicedWords.size > 1 ? "s" : ""} practiced</span>
                  </p>
                )}
              </div>
            )}

            {/* ── Practice sentences ── */}
            {guide.practiceSentences.length > 0 && (
              <div>
                <div className="flex flex-col mb-4">
                  <h3 lang="so" className="font-display font-bold text-lg text-deep-brown leading-tight">Jumlooyin Ku Dhaqan</h3>
                  <p lang="en" className="font-body text-xs text-deep-brown/45">Practice Sentences</p>
                </div>
                <div className="flex flex-col gap-3">
                  {guide.practiceSentences.map((ps, i) => (
                    <div
                      key={i}
                      className="rounded-2xl p-5"
                      style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
                    >
                      <p className="font-body text-base font-semibold text-deep-brown leading-relaxed mb-2 italic">
                        &ldquo;{ps.sentence}&rdquo;
                      </p>
                      <p className="font-body text-sm text-deep-brown/50 leading-relaxed mb-3 tracking-wide">{ps.phonetic}</p>
                      {ps.tip && (
                        <p className="font-body text-xs text-deep-brown/45 leading-relaxed mb-3 border-t border-sandy-brown/20 pt-3">{ps.tip}</p>
                      )}
                      <div className="flex gap-2">
                        <button
                          onClick={() => speakWord(ps.sentence, true)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-full font-body text-xs font-semibold transition-[opacity] duration-150 hover:opacity-80"
                          style={{ backgroundColor: "rgba(107, 76, 42, 0.09)", color: "#6B4C2A" }}
                        >
                          <SoundIcon size={14} />
                          <span lang="so">Gaabis</span>
                          <span className="opacity-50">/</span>
                          <span lang="en">Slow</span>
                        </button>
                        <button
                          onClick={() => speakWord(ps.sentence, false)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-full font-body text-xs font-semibold transition-[opacity] duration-150 hover:opacity-80"
                          style={{ backgroundColor: "rgba(126, 200, 227, 0.15)", color: "#4A9BB5" }}
                        >
                          <SoundIcon size={14} />
                          <span lang="so">Caadi</span>
                          <span className="opacity-50">/</span>
                          <span lang="en">Normal</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Navigation ── */}
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => { setSelectedSound(null); setGuide(null); }}
                className="flex-1 flex flex-col items-center rounded-xl py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Cod kale</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Another sound</span>
              </button>
              <Link
                href="/dashboard"
                className="flex-1 flex flex-col items-center rounded-xl py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Dashboard</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Go home</span>
              </Link>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
