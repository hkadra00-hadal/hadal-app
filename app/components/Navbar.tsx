import Link from "next/link";

/* ─── Navbar ─────────────────────────────────────────────────────────────────
   Sticky header. Server Component — no interactivity needed at this stage.
   All nav links and buttons show Somali text first (larger/bolder) with
   English translation directly below in a lighter weight.
─────────────────────────────────────────────────────────────────────────── */

const navLinks = [
  { so: "Astaamaha", en: "Features", href: "#features" },
  { so: "Heerarka", en: "Levels", href: "#levels" },
  { so: "Sida u Shaqeeya", en: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10 lg:px-16 h-16 md:h-20"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label="Hadal — xafadda guriga / go to homepage"
        >
          {/* Speech bubble mark */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="transition-[transform] duration-200 group-hover:scale-110"
          >
            <rect x="2" y="2" width="26" height="20" rx="8" fill="#6B4C2A" />
            <path d="M 10 22 L 6 30 L 22 22 Z" fill="#6B4C2A" />
            {/* Dots inside bubble — represent speech */}
            <circle cx="10" cy="12" r="2" fill="#F5ECD7" />
            <circle cx="16" cy="12" r="2" fill="#F5ECD7" />
            <circle cx="22" cy="12" r="2" fill="#F5ECD7" />
          </svg>

          {/* Wordmark */}
          <span className="font-display font-bold text-2xl tracking-tight text-deep-brown">
            hadal
          </span>
        </Link>

        {/* ── Desktop navigation links ── */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ so, en, href }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-start group transition-[opacity] duration-150 hover:opacity-100 opacity-80"
            >
              <span
                lang="so"
                className="font-body text-sm font-semibold text-deep-brown leading-tight"
              >
                {so}
              </span>
              <span
                lang="en"
                className="font-body text-xs font-normal text-deep-brown/50 leading-tight"
              >
                {en}
              </span>
            </Link>
          ))}
        </div>

        {/* ── Auth buttons ── */}
        <div className="flex items-center gap-3">
          {/* Log In — desktop only */}
          <Link
            href="/login"
            className="hidden md:flex flex-col items-center font-body text-deep-brown/70 hover:text-deep-brown transition-[opacity] duration-150 px-4 py-2"
          >
            <span lang="so" className="text-sm font-semibold leading-tight">
              Gal
            </span>
            <span lang="en" className="text-xs font-normal text-deep-brown/45 leading-tight">
              Log In
            </span>
          </Link>

          {/* Sign Up — always visible */}
          <Link
            href="/signup"
            className="inline-flex items-center justify-center bg-deep-brown hover:bg-deep-brown/85 active:scale-95 rounded-full px-5 py-2.5 transition-[transform,opacity] duration-150"
            style={{
              boxShadow:
                "0 2px 12px rgba(107, 76, 42, 0.30), 0 1px 3px rgba(107, 76, 42, 0.15)",
            }}
          >
            <span className="flex flex-col items-center">
              <span lang="so" className="font-body text-sm font-semibold text-warm-white leading-tight">
                Bilow
              </span>
              <span lang="en" className="font-body text-xs font-normal text-warm-white/65 leading-tight">
                Sign Up
              </span>
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
