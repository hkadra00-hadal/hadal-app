import Link from "next/link";

/* ─── ClosingSection ─────────────────────────────────────────────────────────
   Full-width motivational section in both Somali and English.
   Somali is now the primary language throughout — larger, brighter, first.
   English appears below each Somali block in a lighter, smaller style.
   Deep warm brown background — inverted from the rest of the page.
─────────────────────────────────────────────────────────────────────────── */
export default function ClosingSection() {
  return (
    <section className="w-full bg-deep-brown py-24 md:py-32 overflow-hidden relative">

      {/* ── Background decorative elements ── */}
      {/* Large faint circle — top left */}
      <div
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full pointer-events-none"
        style={{ backgroundColor: "rgba(196, 168, 130, 0.07)" }}
        aria-hidden="true"
      />
      {/* Large faint circle — bottom right */}
      <div
        className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
        style={{ backgroundColor: "rgba(126, 200, 227, 0.06)" }}
        aria-hidden="true"
      />
      {/* Dotted decorative ring */}
      <div
        className="absolute top-12 right-12 md:right-24 w-32 h-32 rounded-full pointer-events-none hidden md:block"
        style={{ border: "2px dashed rgba(245, 236, 215, 0.15)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-5 md:px-10 lg:px-16 text-center flex flex-col items-center gap-8">

        {/* ── Eyebrow — Somali first ── */}
        <div className="flex flex-col items-center gap-0.5">
          <p
            lang="so"
            className="font-body text-sm font-semibold tracking-widest uppercase"
            style={{ color: "rgba(168, 213, 226, 0.85)" }}
          >
            Waa waqtigaagu — hadda bilow
          </p>
          <p
            lang="en"
            className="font-body text-xs font-medium tracking-wider uppercase"
            style={{ color: "rgba(168, 213, 226, 0.45)" }}
          >
            It&apos;s your time — start now
          </p>
        </div>

        {/* ── Bilingual motivational heading — Somali is the larger primary ── */}
        <h2 className="font-display font-bold tracking-tight leading-tight">
          {/* Somali — large, bright, primary */}
          <span
            lang="so"
            className="block text-4xl md:text-5xl lg:text-6xl text-sand"
          >
            Safarkagaagu wuu bilaabmayaa maanta.
          </span>
          {/* English — smaller, slightly dimmer */}
          <span
            lang="en"
            className="block text-2xl md:text-3xl lg:text-4xl mt-2"
            style={{ color: "rgba(245, 236, 215, 0.55)" }}
          >
            Your journey starts today.
          </span>
        </h2>

        {/* ── Supporting body text — Somali first and primary ── */}
        <div className="flex flex-col gap-2 max-w-2xl">
          <p
            lang="so"
            className="font-body text-base md:text-lg leading-loose"
            style={{ color: "rgba(245, 236, 215, 0.80)" }}
          >
            Midba eray aad barato, albaab ayay kaa furaysaa. Midba sheeko aad ku dhaqanto, tallaabo
            ayay kugu soo dhawaynaysaa. Kaamil noqon ma loo baahna — waa in aad bilawdo kaliya.
            Hadal waa kula jirtaa.
          </p>
          <p
            lang="en"
            className="font-body text-sm md:text-base leading-loose"
            style={{ color: "rgba(245, 236, 215, 0.40)" }}
          >
            Every word you learn is a door. Every conversation you practice is a step forward.
            You don&apos;t need to be perfect — you just need to start. Hadal is here with you.
          </p>
        </div>

        {/* ── CTA Button — inverted (sand bg, deep-brown text) ── */}
        <div className="flex flex-col sm:flex-row gap-4 items-center pt-2">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center font-body font-semibold text-deep-brown bg-sand hover:bg-sandy-brown hover:text-warm-white active:scale-95 rounded-full px-10 py-4 transition-[transform,opacity] duration-150"
            style={{
              boxShadow:
                "0 8px 32px rgba(245, 236, 215, 0.25), 0 2px 8px rgba(245, 236, 215, 0.12)",
            }}
          >
            {/* Book / start icon */}
            <svg
              className="mr-2.5 -ml-1 flex-shrink-0"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 2 3 C 5 2 8 2 9 3 L 9 16 C 8 15 5 15 2 16 Z"
                stroke="#6B4C2A"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M 16 3 C 13 2 10 2 9 3 L 9 16 C 10 15 13 15 16 16 Z"
                stroke="#6B4C2A"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="flex flex-col items-start">
              <span lang="so" className="text-base font-bold leading-tight">
                Bilow Barasho — Lacag la&apos;aan
              </span>
              <span lang="en" className="text-xs font-normal text-deep-brown/55 leading-tight">
                Start Learning — Free
              </span>
            </span>
          </Link>
        </div>

        {/* ── Small closing note — bilingual ── */}
        <div className="flex flex-col items-center gap-0.5">
          <p
            lang="so"
            className="font-body text-xs"
            style={{ color: "rgba(196, 168, 130, 0.65)" }}
          >
            Kaarka lacagta xume ma loo baahna. Cadaadis ma jirto. Adiga iyo Ingiriisiga kaliya.
          </p>
          <p
            lang="en"
            className="font-body text-xs"
            style={{ color: "rgba(196, 168, 130, 0.38)" }}
          >
            No credit card. No pressure. Just you and English.
          </p>
        </div>
      </div>
    </section>
  );
}
