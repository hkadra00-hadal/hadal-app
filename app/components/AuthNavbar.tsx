import Link from "next/link";

/* ─── AuthNavbar ─────────────────────────────────────────────────────────────
   Minimal header used on Sign Up and Login pages.
   Server Component — no interactivity needed.
   Shows the Hadal logo and a contextual link to the other auth page.
─────────────────────────────────────────────────────────────────────────── */
export default function AuthNavbar({ variant }: { variant: "signup" | "login" }) {
  return (
    <header className="w-full px-5 md:px-10 lg:px-16 py-5 flex items-center justify-between">
      {/* ── Logo ── */}
      <Link
        href="/"
        className="flex items-center gap-2.5 group"
        aria-label="Hadal — ku laabo xafadda guriga / go to homepage"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="transition-[transform] duration-200 group-hover:scale-110"
        >
          <rect x="2" y="2" width="26" height="20" rx="8" fill="#6B4C2A" />
          <path d="M 10 22 L 6 30 L 22 22 Z" fill="#6B4C2A" />
          <circle cx="10" cy="12" r="2" fill="#F5ECD7" />
          <circle cx="16" cy="12" r="2" fill="#F5ECD7" />
          <circle cx="22" cy="12" r="2" fill="#F5ECD7" />
        </svg>
        <span className="font-display font-bold text-xl tracking-tight text-deep-brown">
          hadal
        </span>
      </Link>

      {/* ── Contextual link ── */}
      {variant === "signup" ? (
        <Link
          href="/login"
          className="flex flex-col items-end transition-[opacity] duration-150 hover:opacity-70"
        >
          <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
            Akoon haysataa? Gal
          </span>
          <span lang="en" className="font-body text-xs font-normal text-deep-brown/50 leading-tight">
            Already have an account? Log in
          </span>
        </Link>
      ) : (
        <Link
          href="/signup"
          className="flex flex-col items-end transition-[opacity] duration-150 hover:opacity-70"
        >
          <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
            Cusub baad tahay? Bilow
          </span>
          <span lang="en" className="font-body text-xs font-normal text-deep-brown/50 leading-tight">
            New here? Sign up
          </span>
        </Link>
      )}
    </header>
  );
}
