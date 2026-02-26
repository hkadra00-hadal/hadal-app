"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthNavbar from "../components/AuthNavbar";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface HadalUser {
  name: string;
  email: string;
  level: number;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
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

/* ─── Login Page ─────────────────────────────────────────────────────────────
   Asks for email and password.
   Checks against localStorage — replace with real auth when backend is ready.
   Redirects to /dashboard on success; to /login page if already logged in,
   the user is bounced straight to /dashboard instead.
─────────────────────────────────────────────────────────────────────────── */
export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* If a session already exists, skip the login page entirely */
  useEffect(() => {
    const raw = localStorage.getItem("hadal_user");
    if (raw) router.replace("/dashboard");
  }, [router]);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!email.trim()) {
      errs.email = "required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "invalid";
    }
    if (!password) {
      errs.password = "required";
    }
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);

    /* Check stored user — placeholder until real auth */
    const raw = localStorage.getItem("hadal_user");
    if (raw) {
      try {
        const user = JSON.parse(raw) as HadalUser;
        if (user.email === email.trim().toLowerCase()) {
          router.push("/dashboard");
          return;
        }
      } catch {
        /* Corrupted data — fall through to error */
        localStorage.removeItem("hadal_user");
      }
    }

    /* No matching account found */
    setErrors({
      general: "not-found",
    });
    setIsSubmitting(false);
  }

  const inputBase =
    "w-full rounded-xl px-4 py-3 font-body text-base text-deep-brown bg-sand border-2 outline-none transition-[border-color] duration-150 focus-visible:border-deep-brown placeholder:text-deep-brown/30";

  const borderOk = "rgba(196, 168, 130, 0.40)";
  const borderErr = "#C0392B";

  return (
    <div className="min-h-screen bg-sand">
      <AuthNavbar variant="login" />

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
                Ku Soo Dhawoow
              </span>
              <span lang="en" className="block text-xl md:text-2xl text-deep-brown/50 mt-0.5">
                Welcome Back
              </span>
            </h1>
            <div className="mt-2 flex flex-col">
              <p lang="so" className="font-body text-sm text-deep-brown/65">
                Barashadaada sii wad meesha aad kaga taqtay.
              </p>
              <p lang="en" className="font-body text-xs text-deep-brown/40">
                Continue where you left off.
              </p>
            </div>
          </div>

          {/* ── General error banner ── */}
          {errors.general === "not-found" && (
            <div
              className="mb-5 rounded-xl px-4 py-3 flex flex-col gap-0.5"
              style={{ backgroundColor: "rgba(192, 57, 43, 0.08)", border: "1px solid rgba(192, 57, 43, 0.20)" }}
              role="alert"
            >
              <p lang="so" className="font-body text-sm font-medium" style={{ color: "#C0392B" }}>
                Akoon lama helin. Iimaylka hubi ama akoon cusub samee.
              </p>
              <p lang="en" className="font-body text-xs" style={{ color: "rgba(192, 57, 43, 0.75)" }}>
                No account found. Check your email or sign up.
              </p>
            </div>
          )}

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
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
                <FieldError id="pw-err" so="Furaha sirta geli" en="Please enter your password" />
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
                  {isSubmitting ? "Sugaya..." : "Gal"}
                </span>
                <span lang="en" className="font-body text-xs font-normal leading-tight" style={{ color: "rgba(250,250,248,0.60)" }}>
                  {isSubmitting ? "Please wait" : "Log In"}
                </span>
              </span>
            </button>

            {/* Link to sign up */}
            <p className="text-center font-body">
              <span lang="so" className="text-xs text-deep-brown/50">Akoon ma lihid? </span>
              <span lang="en" className="text-xs text-deep-brown/40">No account? </span>
              <Link
                href="/signup"
                className="text-sm font-semibold text-deep-brown hover:text-deep-brown/70 transition-[opacity] duration-150"
              >
                <span lang="so">Is Diiwaangeliso</span>
                <span className="mx-1 text-deep-brown/30">/</span>
                <span lang="en">Sign Up</span>
              </Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
