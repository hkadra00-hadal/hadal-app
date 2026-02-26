"use client";

import Link from "next/link";

/* ─── DashboardNavbar ────────────────────────────────────────────────────────
   Sticky header for authenticated dashboard pages.
   Client Component — receives user name and logout handler from parent.
   Shows feature navigation on desktop, logo + logout on mobile.
─────────────────────────────────────────────────────────────────────────── */

const navLinks = [
  { so: "Sheekooyin", en: "Conversation", href: "/conversation" },
  { so: "Erayga", en: "Word of Day", href: "/word-of-day" },
  { so: "Ereyada", en: "Vocabulary", href: "/vocabulary" },
  { so: "Codka", en: "Pronunciation", href: "/pronunciation" },
];

interface DashboardNavbarProps {
  userName: string;
  onLogout: () => void;
}

export default function DashboardNavbar({ userName, onLogout }: DashboardNavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-warm-white/95 backdrop-blur-sm border-b border-sandy-brown/20">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10 lg:px-16 h-16 md:h-20"
        aria-label="Dashboard navigation"
      >
        {/* ── Logo ── */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 group"
          aria-label="Hadal — ku laabo dashboard-ka / go to dashboard"
        >
          <svg
            width="26"
            height="26"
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

        {/* ── Desktop feature nav ── */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map(({ so, en, href }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col transition-[opacity] duration-150 hover:opacity-100 opacity-70"
            >
              <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                {so}
              </span>
              <span lang="en" className="font-body text-xs font-normal text-deep-brown/45 leading-tight">
                {en}
              </span>
            </Link>
          ))}
        </div>

        {/* ── User info + logout ── */}
        <div className="flex items-center gap-3">
          {/* User name — desktop only */}
          <span className="hidden md:block font-body text-sm text-deep-brown/60">
            {userName}
          </span>

          {/* Logout button */}
          <button
            onClick={onLogout}
            className="flex flex-col items-center font-body text-deep-brown/60 hover:text-deep-brown border border-sandy-brown/50 hover:border-sandy-brown rounded-full px-4 py-2 transition-[opacity] duration-150"
            aria-label="Ka bax / Log out"
          >
            <span lang="so" className="text-xs font-semibold leading-tight">Ka bax</span>
            <span lang="en" className="text-[10px] font-normal leading-tight opacity-70">Log out</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
