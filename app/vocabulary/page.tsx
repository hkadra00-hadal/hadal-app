"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface VocabWord {
  word: string;
  soTranslation: string;
  phonetic: string;
  enExample: string;
  soExample: string;
}

interface QuizQuestion {
  question: string;
  soQuestion: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  soExplanation: string;
}

interface VocabSet {
  words: VocabWord[];
  quiz: QuizQuestion[];
}

interface HadalUser {
  name: string;
  email: string;
  level: number;
}

type PageState = "topics" | "words" | "quiz" | "results";

/* ─── Topics ─────────────────────────────────────────────────────────────── */
const TOPICS = [
  {
    id: "health",
    soTitle: "Caafimaadka",
    enTitle: "Health & Medical",
    soDesc: "Dhakhtar, isbitaal, dawooyinka",
    enDesc: "Doctor, hospital, medicine",
    color: "#7EC8E3",
    bg: "rgba(126, 200, 227, 0.13)",
  },
  {
    id: "work",
    soTitle: "Shaqada",
    enTitle: "Work & Jobs",
    soDesc: "Wareysi, xafiis, shaqaalaha",
    enDesc: "Interview, office, workplace",
    color: "#6B4C2A",
    bg: "rgba(196, 168, 130, 0.18)",
  },
  {
    id: "family",
    soTitle: "Qoyska",
    enTitle: "Family & Home",
    soDesc: "Xiriirka qoyska, guryaha",
    enDesc: "Family relationships, home life",
    color: "#4A9BB5",
    bg: "rgba(168, 213, 226, 0.20)",
  },
  {
    id: "shopping",
    soTitle: "Iibsiga",
    enTitle: "Shopping & Money",
    soDesc: "Dukaamada, lacagta, iibsiga",
    enDesc: "Shops, money, buying things",
    color: "#6B4C2A",
    bg: "rgba(245, 236, 215, 0.60)",
  },
  {
    id: "community",
    soTitle: "Bulshada",
    enTitle: "Community & Services",
    soDesc: "Xaafadda, hay'adaha, gaadiidka",
    enDesc: "Neighborhood, services, transport",
    color: "#7EC8E3",
    bg: "rgba(126, 200, 227, 0.13)",
  },
  {
    id: "education",
    soTitle: "Waxbarashada",
    enTitle: "Education & School",
    soDesc: "Dugsi, jaamacad, ardayda",
    enDesc: "School, college, student life",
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

function SoundIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M 3 9 L 3 15 L 8 15 L 14 21 L 14 3 L 8 9 Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 18 6 C 19.7 7.7 20.7 10 20.7 12.5 C 20.7 15 19.7 17.3 18 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M 4 10 L 8 14 L 16 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M 5 5 L 15 15 M 15 5 L 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Loading Skeleton ───────────────────────────────────────────────────── */
function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="rounded-2xl p-5" style={{ backgroundColor: "#F5ECD7" }}>
          <div className="h-6 w-1/3 rounded mb-2" style={{ backgroundColor: "rgba(107, 76, 42, 0.12)" }} />
          <div className="h-4 w-1/2 rounded mb-3" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }} />
          <div className="h-3 w-full rounded mb-1.5" style={{ backgroundColor: "rgba(107, 76, 42, 0.06)" }} />
          <div className="h-3 w-4/5 rounded" style={{ backgroundColor: "rgba(107, 76, 42, 0.06)" }} />
        </div>
      ))}
    </div>
  );
}

/* ─── Vocabulary Builder Page ────────────────────────────────────────────────
   Flow: Topic picker → Word list → Mini quiz → Results
─────────────────────────────────────────────────────────────────────────── */
export default function VocabularyPage() {
  const [user, setUser] = useState<HadalUser | null>(null);
  const [pageState, setPageState] = useState<PageState>("topics");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [vocabSet, setVocabSet] = useState<VocabSet | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* Quiz state */
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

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

  async function loadTopic(topicId: string) {
    setSelectedTopic(topicId);
    setLoading(true);
    setError(null);
    setPageState("words");

    const topic = TOPICS.find((t) => t.id === topicId);

    try {
      const res = await fetch("/api/vocabulary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level: user?.level ?? 1,
          topic: topic?.enTitle ?? topicId,
        }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json() as VocabSet;
      setVocabSet(data);
    } catch {
      setError("Ereyadu kuma soo laabteen. Isku day mar kale. / Could not load words. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function startQuiz() {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowExplanation(false);
    setPageState("quiz");
  }

  function handleAnswerSelect(index: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
  }

  function handleNextQuestion() {
    const correct = selectedAnswer === vocabSet!.quiz[currentQuestionIndex].correctIndex;
    const newAnswers = [...answers, correct];
    setAnswers(newAnswers);
    setSelectedAnswer(null);
    setShowExplanation(false);

    if (currentQuestionIndex + 1 >= vocabSet!.quiz.length) {
      setPageState("results");
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  }

  function resetToTopics() {
    setPageState("topics");
    setSelectedTopic(null);
    setVocabSet(null);
    setError(null);
    setAnswers([]);
  }

  const activeTopic = TOPICS.find((t) => t.id === selectedTopic);
  const score = answers.filter(Boolean).length;

  /* ── Topic picker ── */
  if (pageState === "topics") {
    return (
      <div className="min-h-screen bg-warm-white">
        <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
          <div className="mx-auto max-w-3xl px-5 md:px-8 h-16 flex items-center">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
            >
              <BackArrow />
              <span className="font-body text-sm">Dashboard</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-5 md:px-8 py-10 md:py-14">
          <div className="mb-10">
            <h1 className="font-display font-bold tracking-tight text-deep-brown">
              <span lang="so" className="block text-3xl md:text-4xl leading-tight">Dhismaha Ereyada</span>
              <span lang="en" className="block text-xl md:text-2xl text-deep-brown/50 mt-1">Vocabulary Builder</span>
            </h1>
            <div className="mt-3 flex flex-col">
              <p lang="so" className="font-body text-sm text-deep-brown/65 leading-relaxed">Dooro mawduuc si aad u barato ereyada muhiimka ah.</p>
              <p lang="en" className="font-body text-xs text-deep-brown/40 leading-relaxed">Choose a topic to learn the most useful words.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => loadTopic(topic.id)}
                className="flex flex-col gap-2.5 rounded-2xl p-5 md:p-6 text-left transition-[transform] duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  backgroundColor: topic.bg,
                  boxShadow: "0 2px 16px rgba(107, 76, 42, 0.09), 0 1px 3px rgba(107, 76, 42, 0.06)",
                  border: `1.5px solid ${topic.color}28`,
                }}
              >
                <div>
                  <span lang="so" className="font-display font-bold text-xl text-deep-brown leading-tight block">{topic.soTitle}</span>
                  <span lang="en" className="font-body text-xs font-semibold leading-tight block mt-0.5" style={{ color: topic.color }}>{topic.enTitle}</span>
                </div>
                <div>
                  <p lang="so" className="font-body text-sm text-deep-brown/70 leading-relaxed">{topic.soDesc}</p>
                  <p lang="en" className="font-body text-xs text-deep-brown/45 leading-relaxed">{topic.enDesc}</p>
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  /* ── Word list ── */
  if (pageState === "words") {
    return (
      <div className="min-h-screen bg-warm-white">
        <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
          <div className="mx-auto max-w-3xl px-5 md:px-8 h-16 flex items-center justify-between">
            <button
              onClick={resetToTopics}
              className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
            >
              <BackArrow />
              <span className="font-body text-sm">
                <span lang="so">Mawduucyada</span>
                <span className="mx-1 opacity-40">/</span>
                <span lang="en">Topics</span>
              </span>
            </button>
            {activeTopic && (
              <div className="flex flex-col items-center">
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">{activeTopic.soTitle}</span>
                <span lang="en" className="font-body text-[11px] text-deep-brown/45 leading-tight">{activeTopic.enTitle}</span>
              </div>
            )}
            <div className="w-20" />
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-5 md:px-8 py-8 md:py-12">
          {error && (
            <div className="mb-6 rounded-2xl px-5 py-4" style={{ backgroundColor: "rgba(192, 57, 43, 0.07)", border: "1px solid rgba(192, 57, 43, 0.16)" }} role="alert">
              <p className="font-body text-sm mb-2" style={{ color: "#C0392B" }}>{error}</p>
              <button onClick={() => selectedTopic && loadTopic(selectedTopic)} className="font-body text-sm font-semibold underline" style={{ color: "#C0392B" }}>Isku day / Try again</button>
            </div>
          )}

          {loading ? (
            <LoadingSkeleton />
          ) : vocabSet ? (
            <div className="flex flex-col gap-4">
              <p className="font-body text-sm text-deep-brown/50 mb-2">
                <span lang="so">{vocabSet.words.length} erey</span>
                <span className="mx-1 opacity-40">·</span>
                <span lang="en">{vocabSet.words.length} words</span>
              </p>

              {vocabSet.words.map((word, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5 md:p-6"
                  style={{
                    backgroundColor: "#F5ECD7",
                    boxShadow: "0 2px 12px rgba(107, 76, 42, 0.09), 0 1px 3px rgba(107, 76, 42, 0.06)",
                  }}
                >
                  {/* Word + translation */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="font-display font-bold text-2xl text-deep-brown">{word.word}</span>
                      <span className="font-body text-base text-sandy-brown ml-3">{word.soTranslation}</span>
                    </div>
                    <button
                      onClick={() => {
                        if ("speechSynthesis" in window) {
                          const u = new SpeechSynthesisUtterance(word.word);
                          u.lang = "en-US";
                          u.rate = 0.8;
                          window.speechSynthesis.speak(u);
                        }
                      }}
                      className="p-2 rounded-full text-deep-brown/40 hover:text-deep-brown transition-[opacity] duration-150 flex-shrink-0 ml-2"
                      style={{ backgroundColor: "rgba(107, 76, 42, 0.07)" }}
                      aria-label={`Dhagayso: ${word.word}`}
                    >
                      <SoundIcon />
                    </button>
                  </div>

                  {/* Phonetic */}
                  <p className="font-body text-sm text-deep-brown/50 mb-3 tracking-wide">{word.phonetic}</p>

                  {/* Examples */}
                  <div className="flex flex-col gap-1 pt-3 border-t border-sandy-brown/20">
                    <p lang="en" className="font-body text-sm text-deep-brown/75 leading-relaxed italic">&ldquo;{word.enExample}&rdquo;</p>
                    <p lang="so" className="font-body text-xs text-deep-brown/45 leading-relaxed">{word.soExample}</p>
                  </div>
                </div>
              ))}

              {/* Start quiz button */}
              {vocabSet.quiz.length > 0 && (
                <button
                  onClick={startQuiz}
                  className="mt-4 w-full inline-flex flex-col items-center rounded-full py-4 transition-[transform,opacity] duration-150 active:scale-95"
                  style={{
                    backgroundColor: "#6B4C2A",
                    color: "#FAFAF8",
                    boxShadow: "0 4px 20px rgba(107, 76, 42, 0.28)",
                  }}
                >
                  <span lang="so" className="font-body text-sm font-bold leading-tight">Imtixaanka Bilow</span>
                  <span lang="en" className="font-body text-xs font-normal leading-tight" style={{ opacity: 0.65 }}>Start the Mini Quiz</span>
                </button>
              )}

              <button
                onClick={resetToTopics}
                className="w-full inline-flex flex-col items-center rounded-full py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Mawduuc kale</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Choose another topic</span>
              </button>
            </div>
          ) : null}
        </main>
      </div>
    );
  }

  /* ── Quiz ── */
  if (pageState === "quiz" && vocabSet) {
    const q = vocabSet.quiz[currentQuestionIndex];
    const isCorrect = selectedAnswer === q.correctIndex;
    const progress = ((currentQuestionIndex) / vocabSet.quiz.length) * 100;

    return (
      <div className="min-h-screen bg-warm-white">
        <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
          <div className="mx-auto max-w-2xl px-5 md:px-8 h-16 flex items-center justify-between">
            <button
              onClick={() => setPageState("words")}
              className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
            >
              <BackArrow />
              <span className="font-body text-sm">
                <span lang="so">Ereyada</span>
                <span className="mx-1 opacity-40">/</span>
                <span lang="en">Words</span>
              </span>
            </button>
            <span className="font-body text-sm text-deep-brown/50">
              {currentQuestionIndex + 1} / {vocabSet.quiz.length}
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1 bg-sandy-brown/15">
            <div
              className="h-full transition-[width] duration-500"
              style={{ width: `${progress}%`, backgroundColor: "#7EC8E3" }}
            />
          </div>
        </header>

        <main className="mx-auto max-w-2xl px-5 md:px-8 py-10 md:py-14">
          <div className="flex flex-col gap-6">
            {/* Question */}
            <div>
              <p lang="so" className="font-display font-bold text-xl md:text-2xl text-deep-brown leading-snug mb-2">
                {q.soQuestion}
              </p>
              <p lang="en" className="font-body text-sm text-deep-brown/55 leading-relaxed">
                {q.question}
              </p>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {q.options.map((option, i) => {
                let style: React.CSSProperties = {
                  backgroundColor: "#F5ECD7",
                  borderColor: "rgba(196, 168, 130, 0.35)",
                };
                if (selectedAnswer !== null) {
                  if (i === q.correctIndex) {
                    style = { backgroundColor: "rgba(46, 160, 67, 0.10)", borderColor: "rgba(46, 160, 67, 0.45)" };
                  } else if (i === selectedAnswer && i !== q.correctIndex) {
                    style = { backgroundColor: "rgba(192, 57, 43, 0.08)", borderColor: "rgba(192, 57, 43, 0.35)" };
                  }
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswerSelect(i)}
                    disabled={selectedAnswer !== null}
                    className="flex items-center justify-between rounded-xl px-5 py-4 border-2 text-left transition-[transform,opacity] duration-150 active:scale-[0.98] disabled:cursor-default"
                    style={style}
                  >
                    <span className="font-body text-sm font-medium text-deep-brown">{option}</span>
                    {selectedAnswer !== null && i === q.correctIndex && (
                      <span className="flex-shrink-0 text-green-600"><CheckIcon /></span>
                    )}
                    {selectedAnswer !== null && i === selectedAnswer && i !== q.correctIndex && (
                      <span className="flex-shrink-0" style={{ color: "#C0392B" }}><XIcon /></span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div
                className="rounded-2xl px-5 py-4 flex flex-col gap-1"
                style={
                  isCorrect
                    ? { backgroundColor: "rgba(46, 160, 67, 0.08)", border: "1px solid rgba(46, 160, 67, 0.22)" }
                    : { backgroundColor: "rgba(192, 57, 43, 0.07)", border: "1px solid rgba(192, 57, 43, 0.18)" }
                }
              >
                <p className="font-body text-sm font-semibold leading-tight" style={{ color: isCorrect ? "#2EA043" : "#C0392B" }}>
                  {isCorrect ? "Saxsax! / Correct!" : "Khalad! / Not quite!"}
                </p>
                <p lang="so" className="font-body text-sm text-deep-brown/75 leading-relaxed">{q.soExplanation}</p>
                <p lang="en" className="font-body text-xs text-deep-brown/50 leading-relaxed">{q.explanation}</p>
              </div>
            )}

            {/* Next button */}
            {selectedAnswer !== null && (
              <button
                onClick={handleNextQuestion}
                className="w-full inline-flex flex-col items-center rounded-full py-4 transition-[transform,opacity] duration-150 active:scale-95"
                style={{ backgroundColor: "#6B4C2A", color: "#FAFAF8", boxShadow: "0 4px 20px rgba(107, 76, 42, 0.28)" }}
              >
                <span lang="so" className="font-body text-sm font-bold leading-tight">
                  {currentQuestionIndex + 1 >= vocabSet.quiz.length ? "Natiijada Arag" : "Su'aasha Xigta"}
                </span>
                <span lang="en" className="font-body text-xs font-normal leading-tight" style={{ opacity: 0.65 }}>
                  {currentQuestionIndex + 1 >= vocabSet.quiz.length ? "See Results" : "Next Question"}
                </span>
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  /* ── Results ── */
  if (pageState === "results") {
    const percentage = Math.round((score / answers.length) * 100);
    const excellent = percentage >= 80;

    return (
      <div className="min-h-screen bg-warm-white">
        <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
          <div className="mx-auto max-w-2xl px-5 md:px-8 h-16 flex items-center">
            <Link href="/dashboard" className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150">
              <BackArrow />
              <span className="font-body text-sm">Dashboard</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-2xl px-5 md:px-8 py-10 md:py-14">
          <div className="flex flex-col items-center gap-8 text-center">
            {/* Score */}
            <div
              className="w-28 h-28 rounded-full flex flex-col items-center justify-center"
              style={
                excellent
                  ? { backgroundColor: "rgba(46, 160, 67, 0.12)", border: "3px solid rgba(46, 160, 67, 0.35)" }
                  : { backgroundColor: "rgba(196, 168, 130, 0.20)", border: "3px solid rgba(196, 168, 130, 0.40)" }
              }
            >
              <span className="font-display font-bold text-3xl text-deep-brown">{score}/{answers.length}</span>
              <span className="font-body text-sm text-deep-brown/50">{percentage}%</span>
            </div>

            {/* Message */}
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-brown tracking-tight mb-2">
                {excellent ? "Aad bay u fiicantahay!" : "Dadaal fiican!"}
              </h2>
              <p lang="en" className="font-body text-base text-deep-brown/50">
                {excellent ? "Excellent work!" : "Good effort!"}
              </p>
            </div>

            <div className="flex flex-col items-center gap-1">
              <p lang="so" className="font-body text-sm text-deep-brown/65 leading-relaxed max-w-sm">
                {excellent
                  ? "Mawduucan si fiican baad u qabatay. Ku sii wad!"
                  : "Tababarka sii wad — marba wuu sii fududaanayaa."}
              </p>
              <p lang="en" className="font-body text-xs text-deep-brown/40 leading-relaxed max-w-sm">
                {excellent
                  ? "You've mastered this topic. Keep going!"
                  : "Keep practicing — it gets easier every time."}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <button
                onClick={() => { setAnswers([]); setCurrentQuestionIndex(0); setSelectedAnswer(null); setShowExplanation(false); setPageState("quiz"); }}
                className="w-full inline-flex flex-col items-center rounded-full py-4 transition-[transform] duration-150 active:scale-95"
                style={{ backgroundColor: "#6B4C2A", color: "#FAFAF8", boxShadow: "0 4px 20px rgba(107, 76, 42, 0.28)" }}
              >
                <span lang="so" className="font-body text-sm font-bold leading-tight">Mar labaad Isku Day</span>
                <span lang="en" className="font-body text-xs font-normal leading-tight" style={{ opacity: 0.65 }}>Try Quiz Again</span>
              </button>
              <button
                onClick={resetToTopics}
                className="w-full inline-flex flex-col items-center rounded-full py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Mawduuc cusub</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">New topic</span>
              </button>
              <Link
                href="/dashboard"
                className="w-full inline-flex flex-col items-center rounded-full py-3.5 transition-[transform] duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: "#F5ECD7", boxShadow: "0 2px 10px rgba(107, 76, 42, 0.09)" }}
              >
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">Dashboard</span>
                <span lang="en" className="font-body text-xs text-deep-brown/45 leading-tight">Go home</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return null;
}
