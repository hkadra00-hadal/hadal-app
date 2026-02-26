"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthNavbar from "../components/AuthNavbar";

/* ─── Level data ─────────────────────────────────────────────────────────────
   Same five levels as LevelsSection. Defined locally — no shared module yet.
─────────────────────────────────────────────────────────────────────────── */
const LEVELS = [
  { number: 1, so: "Biloowga", en: "Complete Beginner" },
  { number: 2, so: "Aasaasiga", en: "Basic" },
  { number: 3, so: "Dhexe", en: "Intermediate" },
  { number: 4, so: "Horumarsan", en: "Advanced" },
  { number: 5, so: "Xeel-dheer", en: "Near-Fluent" },
] as const;

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface HadalUser {
  name: string;
  email: string;
  level: number;
}

interface FormState {
  name: string;
  email: string;
  password: string;
  level: number;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  level?: string;
}

/* ─── Shared sub-components ─────────────────────────────────────────────── */

function EyeIcon({ crossed }: { crossed: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M 2 9 C 4.5 4.5 7 3 9 3 C 11 3 13.5 4.5 16 9 C 13.5 13.5 11 15 9 15 C 7 15 4.5 13.5 2 9 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      {crossed && (
        <line x1="2.5" y1="2.5" x2="15.5" y2="15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      )}
    </svg>
  );
}

function FieldError({ so, en, id }: { so: string; en: string; id?: string }) {
  return (
    <p role="alert" id={id} className="flex flex-col mt-1">
      <span lang="so" className="font-body text-xs font-medium" style={{ color: "#C0392B" }}>
        {so}
      </span>
      <span lang="en" className="font-body text-[11px]" style={{ color: "rgba(192, 57, 43, 0.68)" }}>
        {en}
      </span>
    </p>
  );
}

/* ─── Sign Up Page ───────────────────────────────────────────────────────────
   Collects name, email, password, and starting level.
   Stores user in localStorage and redirects to /dashboard on success.
   Replace localStorage with real auth when backend is ready.
─────────────────────────────────────────────────────────────────────────── */
export default function SignUpPage() {
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    level: 0,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};

    if (!form.name.trim()) {
      errs.name = "required";
    } else if (form.name.trim().length < 2) {
      errs.name = "short";
    }

    if (!form.email.trim()) {
      errs.email = "required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "invalid";
    }

    if (!form.password) {
      errs.password = "required";
    } else if (form.password.length < 8) {
      errs.password = "short";
    }

    if (!form.level) {
      errs.level = "required";
    }

    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    const user: HadalUser = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      level: form.level,
    };
    localStorage.setItem("hadal_user", JSON.stringify(user));
    router.push("/dashboard");
  }

  const inputBase =
    "w-full rounded-xl px-4 py-3 font-body text-base text-deep-brown bg-sand border-2 outline-none transition-[border-color] duration-150 focus-visible:border-deep-brown placeholder:text-deep-brown/30";

  const borderOk = "rgba(196, 168, 130, 0.40)";
  const borderErr = "#C0392B";

  return (
    <div className="min-h-screen bg-sand">
      <AuthNavbar variant="signup" />

      <main className="flex items-start md:items-center justify-center px-5 pb-16 pt-4 md:pt-6">
        <div
          className="w-full max-w-lg bg-warm-white rounded-3xl p-6 md:p-10"
          style={{
            boxShadow:
              "0 8px 40px rgba(107, 76, 42, 0.13), 0 2px 8px rgba(107, 76, 42, 0.08)",
          }}
        >
          {/* ── Heading ── */}
          <div className="mb-7">
            <h1 className="font-display font-bold tracking-tight text-deep-brown">
              <span lang="so" className="block text-3xl md:text-4xl leading-tight">
                Bilow Barasho
              </span>
              <span lang="en" className="block text-xl md:text-2xl text-deep-brown/50 mt-0.5">
                Start Learning
              </span>
            </h1>
            <div className="mt-2 flex flex-col">
              <p lang="so" className="font-body text-sm text-deep-brown/65">
                Akoonkaaga samee — bilaash ah.
              </p>
              <p lang="en" className="font-body text-xs text-deep-brown/40">
                Create your account — free.
              </p>
            </div>
          </div>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="flex flex-col">
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                  Magacaaga
                </span>
                <span lang="en" className="font-body text-xs text-deep-brown/50 leading-tight">
                  Your Name
                </span>
              </label>
              <input
                id="name"
                type="text"
                autoComplete="given-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Faarax Maxamed"
                className={inputBase}
                style={{ borderColor: errors.name ? borderErr : borderOk }}
                aria-describedby={errors.name ? "name-err" : undefined}
              />
              {errors.name === "required" && (
                <FieldError id="name-err" so="Magacaaga geli" en="Please enter your name" />
              )}
              {errors.name === "short" && (
                <FieldError id="name-err" so="Magac aad u gaabnaa" en="Name is too short" />
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="flex flex-col">
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                  Iimaylkaaga
                </span>
                <span lang="en" className="font-body text-xs text-deep-brown/50 leading-tight">
                  Your Email
                </span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="magac@iimaylka.com"
                className={inputBase}
                style={{ borderColor: errors.email ? borderErr : borderOk }}
                aria-describedby={errors.email ? "email-err" : undefined}
              />
              {errors.email === "required" && (
                <FieldError id="email-err" so="Iimaylkaaga geli" en="Please enter your email" />
              )}
              {errors.email === "invalid" && (
                <FieldError id="email-err" so="Iimaylka sax ah geli" en="Please enter a valid email address" />
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="flex flex-col">
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                  Furaha Sirta
                </span>
                <span lang="en" className="font-body text-xs text-deep-brown/50 leading-tight">
                  Password
                </span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Ugu yaraan 8 xaraf / At least 8 characters"
                  className={`${inputBase} pr-12`}
                  style={{ borderColor: errors.password ? borderErr : borderOk }}
                  aria-describedby={errors.password ? "pw-err" : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-deep-brown/35 hover:text-deep-brown/70 transition-[opacity] duration-150"
                  aria-label={showPassword ? "Furaha hid / Hide password" : "Furaha tus / Show password"}
                >
                  <EyeIcon crossed={showPassword} />
                </button>
              </div>
              {errors.password === "required" && (
                <FieldError id="pw-err" so="Furaha sirta geli" en="Please enter a password" />
              )}
              {errors.password === "short" && (
                <FieldError id="pw-err" so="Ugu yaraan 8 xaraf ayaa loo baahan yahay" en="Password must be at least 8 characters" />
              )}
            </div>

            {/* Level selector */}
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-col">
                <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                  Heerkagaa
                </span>
                <span lang="en" className="font-body text-xs text-deep-brown/50 leading-tight">
                  Your Starting Level
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {LEVELS.map((level, idx) => {
                  const selected = form.level === level.number;
                  return (
                    <button
                      key={level.number}
                      type="button"
                      onClick={() => setForm({ ...form, level: level.number })}
                      aria-pressed={selected}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 border-2 text-left transition-[transform,opacity] duration-150 active:scale-95 ${
                        idx === 4 ? "col-span-2" : ""
                      }`}
                      style={{
                        borderColor: selected ? "#6B4C2A" : "rgba(196, 168, 130, 0.35)",
                        backgroundColor: selected ? "#6B4C2A" : "transparent",
                      }}
                    >
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm flex-shrink-0"
                        style={{
                          backgroundColor: selected ? "rgba(245,236,215,0.18)" : "rgba(107,76,42,0.09)",
                          color: selected ? "#F5ECD7" : "#6B4C2A",
                        }}
                      >
                        {level.number}
                      </span>
                      <span className="flex flex-col">
                        <span
                          lang="so"
                          className="font-body text-sm font-semibold leading-tight"
                          style={{ color: selected ? "#F5ECD7" : "#6B4C2A" }}
                        >
                          {level.so}
                        </span>
                        <span
                          lang="en"
                          className="font-body text-xs font-normal leading-tight"
                          style={{ color: selected ? "rgba(245,236,215,0.60)" : "rgba(107,76,42,0.48)" }}
                        >
                          {level.en}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.level && (
                <FieldError so="Heerkagaa doorso" en="Please select your starting level" />
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full py-4 transition-[transform,opacity] duration-150 active:scale-95 disabled:opacity-60 disabled:active:scale-100 mt-1"
              style={{
                backgroundColor: "#6B4C2A",
                boxShadow: "0 4px 20px rgba(107, 76, 42, 0.28), 0 1px 4px rgba(107, 76, 42, 0.14)",
              }}
            >
              {isSubmitting && (
                <svg className="animate-spin flex-shrink-0" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="7" stroke="rgba(250,250,248,0.30)" strokeWidth="2" />
                  <path d="M 9 2 A 7 7 0 0 1 16 9" stroke="#FAFAF8" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
              <span className="flex flex-col items-center">
                <span lang="so" className="font-body text-sm font-bold text-warm-white leading-tight">
                  {isSubmitting ? "Sugaya..." : "Is Diiwaangeliso"}
                </span>
                <span lang="en" className="font-body text-xs font-normal leading-tight" style={{ color: "rgba(250,250,248,0.60)" }}>
                  {isSubmitting ? "Please wait" : "Create Account"}
                </span>
              </span>
            </button>

            {/* Link to login */}
            <p className="text-center font-body">
              <span lang="so" className="text-xs text-deep-brown/50">Akoon miyaad haysataa? </span>
              <span lang="en" className="text-xs text-deep-brown/40">Already have an account? </span>
              <Link
                href="/login"
                className="text-sm font-semibold text-deep-brown hover:text-deep-brown/70 transition-[opacity] duration-150"
              >
                <span lang="so">Gal</span>
                <span className="mx-1 text-deep-brown/30">/</span>
                <span lang="en">Log In</span>
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
