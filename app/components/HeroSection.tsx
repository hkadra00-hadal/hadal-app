import Link from "next/link";

/* ─── Hero Illustration SVG ──────────────────────────────────────────────────
   A warm illustrated sky scene: rolling hills, a bright sun with rays,
   fluffy clouds, and birds in flight. No characters or people.
   Colors strictly from the Hadal palette: sand, sandy-brown, ocean-light,
   sky-blue, deep-brown. Clipped to a rounded rectangle for a card feel.
   aria-hidden: decorative — the text content carries the meaning.
─────────────────────────────────────────────────────────────────────────── */
function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full max-w-sm md:max-w-md lg:max-w-full"
      style={{
        filter: "drop-shadow(0 12px 40px rgba(107,76,42,0.13)) drop-shadow(0 2px 8px rgba(107,76,42,0.08))",
      }}
    >
      <defs>
        {/* Sky gradient: bright sky-blue at top → ocean-light → warm sand horizon */}
        <linearGradient id="hadal-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7EC8E3" />
          <stop offset="62%" stopColor="#A8D5E2" />
          <stop offset="100%" stopColor="#F5ECD7" />
        </linearGradient>
        {/* Subtle sun glow radial — warm center, transparent edge */}
        <radialGradient id="hadal-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5ECD7" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#C4A882" stopOpacity="0" />
        </radialGradient>
        {/* Clip everything to a rounded rectangle */}
        <clipPath id="hadal-scene-clip">
          <rect width="480" height="460" rx="28" />
        </clipPath>
      </defs>

      {/* ── Sky background ── */}
      <rect width="480" height="460" fill="url(#hadal-sky)" rx="28" />

      {/* All scene elements clipped to rounded rect */}
      <g clipPath="url(#hadal-scene-clip)">

        {/* ══════════════════════════════════════════
            SUN
        ══════════════════════════════════════════ */}

        {/* Outer atmospheric glow */}
        <circle cx="352" cy="118" r="105" fill="url(#hadal-sun-glow)" />
        {/* Mid glow ring */}
        <circle cx="352" cy="118" r="78" fill="#C4A882" opacity="0.09" />
        <circle cx="352" cy="118" r="66" fill="#C4A882" opacity="0.13" />

        {/* Sun rays — 8 primary, drawn before the sun disc so disc sits on top */}
        {/* Right (0°): center r=64→90 */}
        <line x1="416" y1="118" x2="442" y2="118" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.50" />
        {/* Down-right (45°): r·cos45=r·0.707 */}
        <line x1="398" y1="163" x2="416" y2="181" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.42" />
        {/* Down (90°) */}
        <line x1="352" y1="182" x2="352" y2="208" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.48" />
        {/* Down-left (135°) */}
        <line x1="306" y1="163" x2="288" y2="181" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.42" />
        {/* Left (180°) */}
        <line x1="288" y1="118" x2="262" y2="118" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.50" />
        {/* Up-left (225°) */}
        <line x1="306" y1="73" x2="288" y2="55" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.42" />
        {/* Up (270°) */}
        <line x1="352" y1="54" x2="352" y2="28" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.48" />
        {/* Up-right (315°) */}
        <line x1="398" y1="73" x2="416" y2="55" stroke="#C4A882" strokeWidth="5" strokeLinecap="round" opacity="0.42" />

        {/* Secondary shorter rays between primaries */}
        <line x1="407" y1="145" x2="420" y2="158" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="377" y1="177" x2="384" y2="194" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="325" y1="177" x2="318" y2="194" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="297" y1="145" x2="284" y2="158" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="297" y1="91" x2="284" y2="78" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="325" y1="59" x2="318" y2="42" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="377" y1="59" x2="384" y2="42" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />
        <line x1="407" y1="91" x2="420" y2="78" stroke="#C4A882" strokeWidth="3" strokeLinecap="round" opacity="0.28" />

        {/* Sun disc */}
        <circle cx="352" cy="118" r="54" fill="#C4A882" />
        {/* Inner highlight — warmth at the centre */}
        <circle cx="352" cy="118" r="40" fill="#F5ECD7" opacity="0.40" />
        {/* Soft off-centre specular */}
        <circle cx="338" cy="106" r="18" fill="#F5ECD7" opacity="0.20" />

        {/* ══════════════════════════════════════════
            CLOUDS
        ══════════════════════════════════════════ */}

        {/* Cloud 1 — large, left area */}
        <g opacity="0.97">
          <circle cx="115" cy="130" r="30" fill="#FAFAF8" />
          <circle cx="90"  cy="127" r="22" fill="#FAFAF8" />
          <circle cx="142" cy="124" r="25" fill="#FAFAF8" />
          <circle cx="108" cy="114" r="20" fill="#FAFAF8" />
          <circle cx="133" cy="112" r="23" fill="#FAFAF8" />
          <circle cx="115" cy="144" r="27" fill="#FAFAF8" />
          {/* Warm base shadow — gives clouds depth */}
          <ellipse cx="115" cy="152" rx="29" ry="8" fill="#F5ECD7" opacity="0.55" />
        </g>

        {/* Cloud 2 — medium, centre sky */}
        <g opacity="0.91">
          <circle cx="268" cy="90"  r="25" fill="#FAFAF8" />
          <circle cx="245" cy="96"  r="19" fill="#FAFAF8" />
          <circle cx="292" cy="94"  r="21" fill="#FAFAF8" />
          <circle cx="260" cy="76"  r="18" fill="#FAFAF8" />
          <circle cx="280" cy="74"  r="16" fill="#FAFAF8" />
          <circle cx="268" cy="106" r="22" fill="#FAFAF8" />
          <ellipse cx="268" cy="113" rx="22" ry="7" fill="#F5ECD7" opacity="0.45" />
        </g>

        {/* Cloud 3 — small, lower left */}
        <g opacity="0.83">
          <circle cx="50" cy="202" r="19" fill="#FAFAF8" />
          <circle cx="32" cy="208" r="14" fill="#FAFAF8" />
          <circle cx="69" cy="207" r="16" fill="#FAFAF8" />
          <circle cx="50" cy="215" r="17" fill="#FAFAF8" />
          <ellipse cx="50" cy="221" rx="16" ry="6" fill="#F5ECD7" opacity="0.42" />
        </g>

        {/* Cloud 4 — small, right edge */}
        <g opacity="0.76">
          <circle cx="445" cy="190" r="16" fill="#FAFAF8" />
          <circle cx="430" cy="196" r="12" fill="#FAFAF8" />
          <circle cx="460" cy="195" r="13" fill="#FAFAF8" />
          <circle cx="445" cy="202" r="14" fill="#FAFAF8" />
          <ellipse cx="445" cy="208" rx="13" ry="5" fill="#F5ECD7" opacity="0.38" />
        </g>

        {/* ══════════════════════════════════════════
            BIRDS — simple M-wing silhouettes
            Larger = closer, smaller/fainter = distant
        ══════════════════════════════════════════ */}

        {/* Bird 1 — largest, foreground */}
        <path
          d="M 145 190 Q 153 182 161 190 Q 169 198 177 190"
          stroke="#6B4C2A" strokeWidth="2.6" fill="none"
          strokeLinecap="round" opacity="0.70"
        />
        {/* Bird 2 — medium, left of flock */}
        <path
          d="M 113 172 Q 121 164 129 172 Q 137 180 145 172"
          stroke="#6B4C2A" strokeWidth="2.2" fill="none"
          strokeLinecap="round" opacity="0.58"
        />
        {/* Bird 3 — medium, right of flock */}
        <path
          d="M 182 176 Q 189 169 196 176 Q 203 183 210 176"
          stroke="#6B4C2A" strokeWidth="2.2" fill="none"
          strokeLinecap="round" opacity="0.54"
        />
        {/* Bird 4 — small, leading high */}
        <path
          d="M 155 158 Q 161 152 167 158 Q 173 164 179 158"
          stroke="#6B4C2A" strokeWidth="2.0" fill="none"
          strokeLinecap="round" opacity="0.46"
        />
        {/* Bird 5 — tiny, distant */}
        <path
          d="M 218 184 Q 223 179 228 184 Q 233 189 238 184"
          stroke="#6B4C2A" strokeWidth="1.8" fill="none"
          strokeLinecap="round" opacity="0.36"
        />

        {/* ══════════════════════════════════════════
            STAR SPARKLES
        ══════════════════════════════════════════ */}

        {/* 4-pointed star: left sky */}
        <path
          d="M 45 72 L 47.5 65 L 50 72 L 57 74.5 L 50 77 L 47.5 84 L 45 77 L 38 74.5 Z"
          fill="#7EC8E3" opacity="0.62"
        />
        {/* 4-pointed star: upper centre */}
        <path
          d="M 200 46 L 202 41 L 204 46 L 209 48 L 204 50 L 202 55 L 200 50 L 195 48 Z"
          fill="#C4A882" opacity="0.55"
        />
        {/* 4-pointed star: upper right */}
        <path
          d="M 418 58 L 420 52 L 422 58 L 428 60 L 422 62 L 420 68 L 418 62 L 412 60 Z"
          fill="#7EC8E3" opacity="0.48"
        />
        {/* Tiny dot cluster — depth */}
        <circle cx="38"  cy="150" r="3"   fill="#7EC8E3" opacity="0.48" />
        <circle cx="460" cy="148" r="3.5" fill="#C4A882" opacity="0.36" />
        <circle cx="390" cy="36"  r="2.5" fill="#A8D5E2" opacity="0.58" />
        <circle cx="168" cy="32"  r="2"   fill="#7EC8E3" opacity="0.44" />
        <circle cx="308" cy="42"  r="2"   fill="#C4A882" opacity="0.36" />

        {/* ══════════════════════════════════════════
            ROLLING HILLS
        ══════════════════════════════════════════ */}

        {/* Back hill — distant, light sand */}
        <path
          d="M 0 325 Q 80 290 160 314 Q 240 338 320 300 Q 400 262 480 294 L 480 460 L 0 460 Z"
          fill="#F5ECD7"
        />
        {/* Front hill — warmer, slightly richer */}
        <path
          d="M 0 378 Q 95 350 190 370 Q 285 390 378 356 Q 432 338 480 352 L 480 460 L 0 460 Z"
          fill="#C4A882" opacity="0.20"
        />
        {/* Ground base */}
        <rect x="0" y="432" width="480" height="28" fill="#F5ECD7" opacity="0.55" />

        {/* Small wildflower dots on the hills */}
        <circle cx="70"  cy="352" r="3"   fill="#7EC8E3" opacity="0.44" />
        <circle cx="88"  cy="360" r="2"   fill="#A8D5E2" opacity="0.50" />
        <circle cx="180" cy="374" r="3"   fill="#C4A882" opacity="0.52" />
        <circle cx="262" cy="342" r="2.5" fill="#7EC8E3" opacity="0.40" />
        <circle cx="356" cy="364" r="3"   fill="#A8D5E2" opacity="0.46" />
        <circle cx="420" cy="356" r="2"   fill="#7EC8E3" opacity="0.38" />
        <circle cx="448" cy="372" r="2.5" fill="#C4A882" opacity="0.42" />

      </g>
    </svg>
  );
}

/* ─── HeroSection ────────────────────────────────────────────────────────────
   First section users see. Two-column on desktop, single-column on mobile.
   Left: logo mark + bilingual headline + subtext + CTA buttons.
   Right: hero illustration.
─────────────────────────────────────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-warm-white">
      {/* Subtle top gradient fade from the navbar */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-sand/30 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10 lg:px-16 py-16 md:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ── Left column: text content ── */}
          <div className="lg:col-span-7 flex flex-col gap-7">

            {/* Eyebrow label — bilingual */}
            <div
              className="inline-flex flex-col self-start px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(126, 200, 227, 0.15)" }}
            >
              <span lang="so" className="font-body text-xs font-semibold text-sky-blue tracking-wider uppercase leading-tight">
                Macallin Ingiriisi oo AI ah
              </span>
              <span lang="en" className="font-body text-[10px] font-medium text-sky-blue/60 tracking-wider uppercase leading-tight">
                AI-Powered English Coach
              </span>
            </div>

            {/* Bilingual headline */}
            <h1 className="font-display font-bold tracking-tight text-deep-brown leading-[1.06]">
              {/* Somali tagline */}
              <span
                lang="so"
                className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
              >
                Ku hadal Ingiriisi
              </span>
              {/* English tagline — slightly smaller, ocean-light accent */}
              <span
                lang="en"
                className="block text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-deep-brown/60 mt-1"
              >
                Speak English confidently.
              </span>
            </h1>

            {/* Sub-headline — Somali first, English below */}
            <div className="max-w-xl flex flex-col gap-1">
              <p
                lang="so"
                className="font-body text-base md:text-lg leading-relaxed text-deep-brown/85"
              >
                Macallinkaaga Ingiriisiga ee AI-ga ah, ku samaysan dadka Soomaalida. Xaalado
                nolosha dhabta ah. Kalsooni dhabta ah — laga bilaabo kulankaga ugu horeya.
              </p>
              <p
                lang="en"
                className="font-body text-sm md:text-base leading-relaxed text-deep-brown/50"
              >
                Your AI-powered English coach, built for Somali speakers. Real conversations.
                Real life scenarios. Real confidence — starting from your first session.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              {/* Primary CTA */}
              <Link
                href="/signup"
                className="inline-flex items-center justify-center font-body font-semibold text-base text-warm-white bg-deep-brown hover:bg-deep-brown/85 active:scale-95 rounded-full px-8 py-4 transition-[transform,opacity] duration-150"
                style={{
                  boxShadow:
                    "0 6px 24px rgba(107, 76, 42, 0.30), 0 2px 6px rgba(107, 76, 42, 0.15)",
                }}
              >
                {/* Arrow icon */}
                <svg
                  className="mr-2 -ml-1"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="8" fill="rgba(255,255,255,0.18)" />
                  <path
                    d="M 6.5 9 L 11.5 9 M 9.5 6.5 L 12 9 L 9.5 11.5"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span lang="so">Bilow Hadda</span>
                <span className="mx-1.5 opacity-50">—</span>
                <span lang="en">Get Started Free</span>
              </Link>

              {/* Secondary CTA */}
              <Link
                href="/login"
                className="inline-flex items-center justify-center text-deep-brown border-2 border-sandy-brown hover:border-deep-brown hover:bg-sand/50 active:scale-95 rounded-full px-8 py-4 transition-[transform,opacity] duration-150"
              >
                <span className="flex flex-col items-center">
                  <span lang="so" className="font-body font-semibold text-base leading-tight">Gal</span>
                  <span lang="en" className="font-body text-xs font-normal text-deep-brown/55 leading-tight">Log In</span>
                </span>
              </Link>
            </div>

            {/* Social proof / trust line — bilingual */}
            <div className="flex items-center gap-2">
              {/* Decorative dot group */}
              <span className="flex gap-1 flex-shrink-0" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-sky-blue inline-block" />
                <span className="w-2 h-2 rounded-full bg-sky-blue inline-block" />
                <span className="w-2 h-2 rounded-full bg-sky-blue inline-block" />
                <span className="w-2 h-2 rounded-full bg-sky-blue inline-block" />
                <span className="w-2 h-2 rounded-full bg-sky-blue inline-block" />
              </span>
              <span className="flex flex-col">
                <span lang="so" className="font-body text-sm text-deep-brown/65 leading-tight">
                  Loogu samaysan Soomaalida, dadka safarka garanaya
                </span>
                <span lang="en" className="font-body text-xs text-deep-brown/40 leading-tight">
                  Built for Somali speakers, by people who understand the journey
                </span>
              </span>
            </div>
          </div>

          {/* ── Right column: illustration ── */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
