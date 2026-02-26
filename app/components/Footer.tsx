import Link from "next/link";

/* ─── Footer ─────────────────────────────────────────────────────────────────
   Minimal footer beneath the closing section.
   All nav links show Somali label first (larger) with English below (lighter).
─────────────────────────────────────────────────────────────────────────── */

const footerLinks = [
  { so: "Astaamaha", en: "Features", href: "#features" },
  { so: "Heerarka", en: "Levels", href: "#levels" },
  { so: "Sida u Shaqeeya", en: "How It Works", href: "#how-it-works" },
  { so: "Is Diiwaangeliso", en: "Sign Up", href: "/signup" },
  { so: "Gal", en: "Log In", href: "/login" },
  { so: "Xafaadda", en: "Privacy", href: "/privacy" },
  { so: "Shuruudaha", en: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-deep-brown border-t border-sandy-brown/15">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16 py-10 md:py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">

          {/* ── Logo + tagline ── */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="Hadal — xafadda guriga / go to homepage"
            >
              {/* Speech bubble mark — sand version */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="26" height="20" rx="8" fill="#F5ECD7" opacity="0.85" />
                <path d="M 10 22 L 6 30 L 22 22 Z" fill="#F5ECD7" opacity="0.85" />
                <circle cx="10" cy="12" r="2" fill="#6B4C2A" />
                <circle cx="16" cy="12" r="2" fill="#6B4C2A" />
                <circle cx="22" cy="12" r="2" fill="#6B4C2A" />
              </svg>
              <span
                className="font-display font-bold text-xl tracking-tight"
                style={{ color: "rgba(245, 236, 215, 0.90)" }}
              >
                hadal
              </span>
            </Link>
            {/* Bilingual meaning note — Somali first */}
            <p
              lang="so"
              className="font-body text-xs text-center md:text-left"
              style={{ color: "rgba(196, 168, 130, 0.70)" }}
            >
              &ldquo;Hadal&rdquo; waxaa loogu jeedaa &ldquo;Speech&rdquo; af Soomaaliga.
            </p>
            <p
              lang="en"
              className="font-body text-xs text-center md:text-left"
              style={{ color: "rgba(196, 168, 130, 0.40)" }}
            >
              &ldquo;Hadal&rdquo; means &ldquo;Speech&rdquo; in Somali.
            </p>
          </div>

          {/* ── Nav links — bilingual stacked ── */}
          <nav
            className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4"
            aria-label="Footer navigation"
          >
            {footerLinks.map(({ so, en, href }) => (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-start transition-[opacity] duration-150 hover:opacity-100"
              >
                <span
                  lang="so"
                  className="font-body text-xs font-semibold leading-tight"
                  style={{ color: "rgba(196, 168, 130, 0.75)" }}
                >
                  {so}
                </span>
                <span
                  lang="en"
                  className="font-body text-xs font-normal leading-tight"
                  style={{ color: "rgba(196, 168, 130, 0.40)" }}
                >
                  {en}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Copyright — bilingual ── */}
        <div
          className="mt-8 pt-6 border-t text-center flex flex-col gap-1"
          style={{ borderColor: "rgba(196, 168, 130, 0.12)" }}
        >
          <p
            lang="so"
            className="font-body text-xs"
            style={{ color: "rgba(196, 168, 130, 0.50)" }}
          >
            &copy; {new Date().getFullYear()} Hadal. Loogu sameeyay bulshada Soomaalida ee Ingiriisiga baranaysa.
          </p>
          <p
            lang="en"
            className="font-body text-xs"
            style={{ color: "rgba(196, 168, 130, 0.30)" }}
          >
            Built with care for the Somali speaking community.
          </p>
        </div>
      </div>
    </footer>
  );
}
