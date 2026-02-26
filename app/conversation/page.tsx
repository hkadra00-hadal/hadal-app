"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface HadalUser {
  name: string;
  email: string;
  level: number;
}

/* ─── Scenarios ──────────────────────────────────────────────────────────── */
const SCENARIOS = [
  {
    id: "job-interview",
    soTitle: "Wareysiga Shaqada",
    enTitle: "Job Interview",
    soDesc: "Ku dhaqso su'aalaha wareysiga shaqada.",
    enDesc: "Practice answering interview questions.",
    color: "#7EC8E3",
    bg: "rgba(126, 200, 227, 0.13)",
  },
  {
    id: "doctor",
    soTitle: "Dhakhtarka",
    enTitle: "Doctor's Visit",
    soDesc: "Sharrax xanuunkaaga si cad.",
    enDesc: "Describe your symptoms clearly.",
    color: "#6B4C2A",
    bg: "rgba(196, 168, 130, 0.18)",
  },
  {
    id: "shopping",
    soTitle: "Iibsiga",
    enTitle: "Shopping",
    soDesc: "Weydiiso, xagga meesha, oo bixiso.",
    enDesc: "Ask, navigate, and pay in a shop.",
    color: "#4A9BB5",
    bg: "rgba(168, 213, 226, 0.20)",
  },
  {
    id: "phone-call",
    soTitle: "Telefoon",
    enTitle: "Phone Call",
    soDesc: "Soo dhaweyn iyo xallin dhibaatooyin.",
    enDesc: "Greetings and problem solving over the phone.",
    color: "#6B4C2A",
    bg: "rgba(245, 236, 215, 0.60)",
  },
  {
    id: "school",
    soTitle: "Dugsiga",
    enTitle: "School / College",
    soDesc: "Kula hadal macallimiinta iyo shaqaalaha.",
    enDesc: "Talk to teachers and school staff.",
    color: "#7EC8E3",
    bg: "rgba(126, 200, 227, 0.13)",
  },
  {
    id: "community",
    soTitle: "Bulshada",
    enTitle: "Community & Neighbors",
    soDesc: "U sheeg jirantaada iyo bulshada.",
    enDesc: "Introduce yourself and chat with neighbors.",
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

function SendIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M 3 10 L 17 3 L 10 17 L 9 11 Z" fill="currentColor" />
    </svg>
  );
}

function HadalLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="26" height="20" rx="8" fill="#6B4C2A" />
      <path d="M 10 22 L 6 30 L 22 22 Z" fill="#6B4C2A" />
      <circle cx="10" cy="12" r="2" fill="#F5ECD7" />
      <circle cx="16" cy="12" r="2" fill="#F5ECD7" />
      <circle cx="22" cy="12" r="2" fill="#F5ECD7" />
    </svg>
  );
}

/* ─── Typing Indicator ───────────────────────────────────────────────────── */
function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3" aria-label="AI is thinking">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="w-2 h-2 rounded-full bg-sandy-brown animate-pulse"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  );
}

/* ─── Conversation Page ──────────────────────────────────────────────────────
   Real-time chat with the AI coach.
   User picks a scenario → types messages → AI replies with invisible corrections.
─────────────────────────────────────────────────────────────────────────── */
export default function ConversationPage() {
  const [user, setUser] = useState<HadalUser | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  /* Load user from localStorage */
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

  /* Scroll to bottom when messages change */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  /* Send opening message when scenario is selected */
  function startScenario(scenarioId: string) {
    setSelectedScenario(scenarioId);
    const scenario = SCENARIOS.find((s) => s.id === scenarioId);
    if (!scenario) return;

    const opening: ChatMessage = {
      role: "assistant",
      content: getOpeningMessage(scenarioId),
    };
    setMessages([opening]);
  }

  function getOpeningMessage(scenarioId: string): string {
    const openers: Record<string, string> = {
      "job-interview": "Hi! I'm your interview coach today. Let's practice for a job interview. I'll play the interviewer. Ready? Here we go — tell me a little about yourself and why you're interested in this position.",
      "doctor": "Hello! I'm Dr. Smith. Welcome. Please come in and have a seat. What brings you in today? How can I help you?",
      "shopping": "Welcome to the store! Can I help you find something today? We have a lot of great items in stock.",
      "phone-call": "Good morning, thank you for calling. This is the customer service team. How can I assist you today?",
      "school": "Hi there, welcome! Are you looking to enroll or do you have a question about your child's class? I'm happy to help.",
      "community": "Oh hello! Are you new to the neighborhood? I'm so glad to meet you. I'm Sarah, I live just down the street!",
    };
    return openers[scenarioId] ?? "Hello! Let's practice your English. What would you like to talk about today?";
  }

  async function handleSend() {
    const text = inputValue.trim();
    if (!text || isStreaming) return;

    setInputValue("");
    setError(null);

    const userMessage: ChatMessage = { role: "user", content: text };
    const newMessages: ChatMessage[] = [...messages, userMessage];
    setMessages(newMessages);

    /* Build history without the last user message (we send it separately) */
    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    const scenario = SCENARIOS.find((s) => s.id === selectedScenario);

    setIsStreaming(true);
    setStreamingText("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history,
          level: user?.level ?? 1,
          scenario: scenario ? `${scenario.enTitle}: ${scenario.enDesc}` : "General conversation",
        }),
      });

      if (!res.ok) throw new Error("API error");
      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setStreamingText(accumulated);
      }

      /* Move streamed text into message history */
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: accumulated },
      ]);
      setStreamingText("");
    } catch {
      setError("Aqoontadu kuma soo celineyso. Isku day mar kale. / Coach is unavailable. Please try again.");
    } finally {
      setIsStreaming(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function resetScenario() {
    setSelectedScenario(null);
    setMessages([]);
    setStreamingText("");
    setError(null);
  }

  const activeScenario = SCENARIOS.find((s) => s.id === selectedScenario);

  /* ── Scenario picker ── */
  if (!selectedScenario) {
    return (
      <div className="min-h-screen bg-warm-white">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
          <div className="mx-auto max-w-3xl px-5 md:px-8 h-16 flex items-center gap-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
              aria-label="Dashboard ku laabo / Go back to dashboard"
            >
              <BackArrow />
              <span className="font-body text-sm">Dashboard</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-3xl px-5 md:px-8 py-10 md:py-14">
          {/* Heading */}
          <div className="mb-10">
            <h1 className="font-display font-bold tracking-tight text-deep-brown">
              <span lang="so" className="block text-3xl md:text-4xl leading-tight">
                Sheekooyin Maalinleh
              </span>
              <span lang="en" className="block text-xl md:text-2xl text-deep-brown/50 mt-1">
                Daily Conversation Practice
              </span>
            </h1>
            <div className="mt-3 flex flex-col">
              <p lang="so" className="font-body text-sm text-deep-brown/65 leading-relaxed">
                Dooro xaalad si aad ugu dhaqanto Ingiriisiga nolosha dhabta ah.
              </p>
              <p lang="en" className="font-body text-xs text-deep-brown/40 leading-relaxed">
                Choose a real-life scenario to practice with your AI coach.
              </p>
            </div>
          </div>

          {/* Scenario grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => startScenario(scenario.id)}
                className="flex flex-col gap-3 rounded-2xl p-5 md:p-6 text-left transition-[transform] duration-200 hover:-translate-y-0.5 active:scale-98"
                style={{
                  backgroundColor: scenario.bg,
                  boxShadow: "0 2px 16px rgba(107, 76, 42, 0.09), 0 1px 3px rgba(107, 76, 42, 0.06)",
                  border: `1.5px solid ${scenario.color}28`,
                }}
              >
                <div className="flex flex-col gap-0.5">
                  <span lang="so" className="font-display font-bold text-lg text-deep-brown leading-tight">
                    {scenario.soTitle}
                  </span>
                  <span lang="en" className="font-body text-xs font-semibold" style={{ color: scenario.color }}>
                    {scenario.enTitle}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p lang="so" className="font-body text-sm text-deep-brown/70 leading-relaxed">
                    {scenario.soDesc}
                  </p>
                  <p lang="en" className="font-body text-xs text-deep-brown/45 leading-relaxed">
                    {scenario.enDesc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  /* ── Chat interface ── */
  return (
    <div className="min-h-screen bg-warm-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20 flex-shrink-0">
        <div className="mx-auto max-w-3xl px-5 md:px-8 h-16 flex items-center justify-between">
          <button
            onClick={resetScenario}
            className="flex items-center gap-1.5 text-deep-brown/50 hover:text-deep-brown transition-[opacity] duration-150"
            aria-label="Dib ugu laabo / Go back to scenarios"
          >
            <BackArrow />
            <span className="font-body text-sm">
              <span lang="so">Dib</span>
              <span className="mx-1 opacity-40">/</span>
              <span lang="en">Back</span>
            </span>
          </button>

          {activeScenario && (
            <div className="flex flex-col items-center">
              <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                {activeScenario.soTitle}
              </span>
              <span lang="en" className="font-body text-[11px] text-deep-brown/45 leading-tight">
                {activeScenario.enTitle}
              </span>
            </div>
          )}

          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-deep-brown/40 hover:text-deep-brown/70 transition-[opacity] duration-150"
            aria-label="Dashboard"
          >
            <HadalLogo />
          </Link>
        </div>
      </header>

      {/* Coach introduction */}
      <div
        className="flex-shrink-0 mx-auto w-full max-w-3xl px-5 md:px-8 py-3 border-b border-sandy-brown/15"
        style={{ backgroundColor: "rgba(126, 200, 227, 0.07)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(107, 76, 42, 0.10)" }}>
            <HadalLogo />
          </div>
          <div className="flex flex-col">
            <span lang="so" className="font-body text-xs font-semibold text-deep-brown leading-tight">
              Macallinkaaga AI — khaladaadka si toos ah uma sheegi doono
            </span>
            <span lang="en" className="font-body text-[10px] text-deep-brown/45 leading-tight">
              Your AI coach — mistakes are corrected naturally, never pointed out
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-5 md:px-8 py-6 flex flex-col gap-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-2 mt-0.5" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }}>
                  <HadalLogo />
                </div>
              )}
              <div
                className="max-w-[80%] rounded-2xl px-4 py-3"
                style={
                  msg.role === "user"
                    ? { backgroundColor: "#6B4C2A", color: "#FAFAF8", borderBottomRightRadius: "4px" }
                    : { backgroundColor: "#F5ECD7", color: "#6B4C2A", borderBottomLeftRadius: "4px", boxShadow: "0 1px 6px rgba(107, 76, 42, 0.08)" }
                }
              >
                <p className="font-body text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}

          {/* Streaming message */}
          {isStreaming && (
            <div className="flex justify-start">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-2 mt-0.5" style={{ backgroundColor: "rgba(107, 76, 42, 0.08)" }}>
                <HadalLogo />
              </div>
              <div
                className="max-w-[80%] rounded-2xl"
                style={{ backgroundColor: "#F5ECD7", color: "#6B4C2A", borderBottomLeftRadius: "4px", boxShadow: "0 1px 6px rgba(107, 76, 42, 0.08)" }}
              >
                {streamingText ? (
                  <p className="font-body text-sm leading-relaxed whitespace-pre-wrap px-4 py-3">{streamingText}</p>
                ) : (
                  <TypingDots />
                )}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div
              className="rounded-xl px-4 py-3 text-center"
              style={{ backgroundColor: "rgba(192, 57, 43, 0.08)", border: "1px solid rgba(192, 57, 43, 0.18)" }}
              role="alert"
            >
              <p className="font-body text-sm" style={{ color: "#C0392B" }}>{error}</p>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input bar */}
      <div className="flex-shrink-0 bg-warm-white/95 backdrop-blur-sm border-t border-sandy-brown/20">
        <div className="mx-auto max-w-3xl px-5 md:px-8 py-4">
          <div
            className="flex items-end gap-3 rounded-2xl px-4 py-3"
            style={{ backgroundColor: "#F5ECD7", border: "1.5px solid rgba(196, 168, 130, 0.40)" }}
          >
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ingiriisi ku qor... / Write in English..."
              rows={1}
              className="flex-1 bg-transparent resize-none outline-none font-body text-sm text-deep-brown placeholder:text-deep-brown/30 leading-relaxed"
              style={{ maxHeight: "120px", overflowY: "auto" }}
              disabled={isStreaming}
              aria-label="Your message"
            />
            <button
              onClick={handleSend}
              disabled={isStreaming || !inputValue.trim()}
              className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-[opacity,transform] duration-150 active:scale-95 disabled:opacity-40"
              style={{ backgroundColor: "#6B4C2A", color: "#FAFAF8" }}
              aria-label="Dir / Send"
            >
              <SendIcon />
            </button>
          </div>
          <p className="mt-2 text-center font-body text-[10px] text-deep-brown/30">
            <span lang="so">Enter si aad u dirto</span>
            <span className="mx-1">·</span>
            <span lang="en">Press Enter to send</span>
          </p>
        </div>
      </div>
    </div>
  );
}
