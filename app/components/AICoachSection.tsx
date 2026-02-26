/* ─── AICoachSection ─────────────────────────────────────────────────────────
   Shows how the AI Conversation Coach works using a static demo chat.
   Key technique: mistakes are corrected invisibly — the AI models the correct
   version naturally in its reply, never by calling out the error.
   All labels and explanatory text are bilingual: Somali first, English below.
─────────────────────────────────────────────────────────────────────────── */

/* ─── Coach Avatar SVG ───────────────────────────────────────────────────── */
function CoachAvatar() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="18" fill="#6B4C2A" />
      {/* Speech bubble icon inside avatar */}
      <rect x="8" y="10" width="16" height="11" rx="4" fill="#F5ECD7" />
      <path d="M 12 21 L 10 26 L 18 21 Z" fill="#F5ECD7" />
      {/* Dots inside bubble */}
      <circle cx="13" cy="15.5" r="1.2" fill="#6B4C2A" />
      <circle cx="18" cy="15.5" r="1.2" fill="#6B4C2A" />
      <circle cx="23" cy="15.5" r="1.2" fill="#6B4C2A" />
    </svg>
  );
}

/* ─── Correction highlight badge ─────────────────────────────────────────── */
function CorrectionBadge() {
  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-body"
      style={{
        backgroundColor: "rgba(126, 200, 227, 0.18)",
        color: "#4A9BB5",
      }}
    >
      {/* Small indicator dot */}
      <span
        className="w-1.5 h-1.5 rounded-full bg-sky-blue inline-block flex-shrink-0"
        aria-hidden="true"
      />
      <span className="flex flex-col">
        <span lang="so" className="text-xs font-semibold leading-tight">Saxitaan Qarsoodi ah</span>
        <span lang="en" className="text-[10px] font-normal leading-tight" style={{ color: "rgba(74,155,181,0.65)" }}>Invisible correction</span>
      </span>
    </div>
  );
}

/* ─── Bilingual bullet item ──────────────────────────────────────────────── */
function Bullet({
  soTitle,
  enTitle,
  soDesc,
  enDesc,
}: {
  soTitle: string;
  enTitle: string;
  soDesc: string;
  enDesc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {/* Check indicator */}
      <div
        className="mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: "rgba(126, 200, 227, 0.20)" }}
        aria-hidden="true"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M 2 5 L 4 7 L 8 3"
            stroke="#7EC8E3"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <p lang="so" className="font-body font-semibold text-sm text-deep-brown leading-tight">
          {soTitle}
        </p>
        <p lang="en" className="font-body text-xs font-medium text-deep-brown/45 leading-tight mb-1">
          {enTitle}
        </p>
        <p lang="so" className="font-body text-sm text-deep-brown/70 leading-relaxed">
          {soDesc}
        </p>
        <p lang="en" className="font-body text-xs text-deep-brown/45 leading-relaxed mt-0.5">
          {enDesc}
        </p>
      </div>
    </div>
  );
}

export default function AICoachSection() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-warm-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">

        {/* ── Two-column layout on desktop ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: explanation ── */}
          <div className="flex flex-col gap-6">
            {/* Eyebrow — bilingual */}
            <div className="flex flex-col">
              <span lang="so" className="font-body text-sm font-semibold tracking-widest uppercase text-sky-blue leading-tight">
                Macallin AI ah
              </span>
              <span lang="en" className="font-body text-xs font-medium tracking-wider uppercase text-sky-blue/60 leading-tight">
                Your AI Coach
              </span>
            </div>

            {/* Heading — Somali first and larger */}
            <h2 className="font-display font-bold tracking-tight text-deep-brown leading-tight">
              <span lang="so" className="block text-3xl md:text-4xl lg:text-5xl">
                Saxitaannada aan xanuujin.
              </span>
              <span lang="en" className="block text-2xl md:text-3xl lg:text-4xl text-deep-brown/50 mt-1">
                Corrections that don&apos;t sting.
              </span>
            </h2>

            {/* Body — Somali first */}
            <div className="flex flex-col gap-1">
              <p lang="so" className="font-body text-base md:text-lg leading-relaxed text-deep-brown/80">
                Marka aad khalad samaysatid, macallinkaaga AI ah weligiis uma dhaho &quot;khalad baa
                jira.&quot; Beddelkiis, si dabiici ah ayuu u isticmaalaa qaabka saxda ah jawaabtiisa —
                si aad u barato nooca saxda ah adoon la xukmin.
              </p>
              <p lang="en" className="font-body text-sm md:text-base leading-relaxed text-deep-brown/45">
                When you make a grammar mistake, your AI coach never says &quot;you made an error.&quot;
                Instead, it naturally uses the correct version in its reply — so you absorb the right
                form without ever feeling judged.
              </p>
            </div>

            {/* Three feature bullets — fully bilingual */}
            <div className="flex flex-col gap-5 pt-2">
              <Bullet
                soTitle="Ku habeeyaa heerkaaga"
                enTitle="Adapts to your level"
                soDesc="AI-ga waxa uu akhristaa jawaabahaga oo si aamusaa u habeeyaa kakan luqadda kulankii dambe kasta kadib."
                enDesc="The AI reads your responses and silently adjusts its language complexity after every session."
              />
              <Bullet
                soTitle="Xaaladaha dhaqanka Soomaalida"
                enTitle="Culturally aware"
                soDesc="Xaalado ka soo baxa nolosha qoyska Soomaalida, bulshada, iyo maalinlaha — mar weligiis xaaladaha xun."
                enDesc="Scenarios drawn from Somali family life, community, and daily situations — never awkward."
              />
              <Bullet
                soTitle="Had iyo jeer dhiirrigelinta"
                enTitle="Encouraging, always"
                soDesc="Kulankii kastaa waxa uu ku dhammaadaa ammaanyo dhab ah iyo hal shey oo ifdan, naxariis leh oo aad ku dhaqanto xigta."
                enDesc="Every session ends with genuine praise and one clear, kind thing to practice next."
              />
            </div>
          </div>

          {/* ── Right: static conversation demo ── */}
          <div className="flex flex-col gap-3">
            {/* Demo container */}
            <div
              className="rounded-2xl p-5 md:p-7 bg-sand"
              style={{
                boxShadow:
                  "0 8px 32px rgba(107, 76, 42, 0.12), 0 2px 8px rgba(107, 76, 42, 0.07)",
              }}
            >
              {/* Chat header */}
              <div className="flex items-center gap-3 pb-5 mb-5 border-b border-sandy-brown/25">
                <CoachAvatar />
                <div>
                  <p className="font-body font-semibold text-sm text-deep-brown">
                    Hadal Coach
                  </p>
                  <div className="flex flex-col">
                    <p lang="so" className="font-body text-xs text-deep-brown/65 flex items-center gap-1">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                        aria-hidden="true"
                      />
                      Xidhan — Heer 2 · Aasaasiga
                    </p>
                    <p lang="en" className="font-body text-xs text-deep-brown/40">
                      Online — Level 2 · Basic
                    </p>
                  </div>
                </div>
              </div>

              {/* ── Message 1: Coach opens ── */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-7 h-7 flex-shrink-0">
                  <CoachAvatar />
                </div>
                <div
                  className="rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs"
                  style={{ backgroundColor: "rgba(168, 213, 226, 0.25)" }}
                >
                  <p className="font-body text-sm text-deep-brown leading-relaxed">
                    Salaam! Tell me, how was your morning today?
                  </p>
                </div>
              </div>

              {/* ── Message 2: User speaks (with a grammar mistake) ── */}
              <div className="flex justify-end mb-1">
                <div className="rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs bg-sandy-brown">
                  <p className="font-body text-sm text-warm-white leading-relaxed">
                    Yesterday I go to the store and buy milk.
                  </p>
                </div>
              </div>
              {/* Error annotation — bilingual */}
              <div className="flex justify-end mb-4">
                <div className="flex flex-col items-end">
                  <p lang="so" className="font-body text-xs text-deep-brown/50 mr-1">
                    &quot;I go&quot; iyo &quot;buy&quot; waa inay noqdaan waqtigii la soo dhaafay
                  </p>
                  <p lang="en" className="font-body text-xs text-deep-brown/35 mr-1">
                    &quot;I go&quot; and &quot;buy&quot; should be past tense
                  </p>
                </div>
              </div>

              {/* ── Message 3: Coach corrects invisibly ── */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-7 h-7 flex-shrink-0">
                  <CoachAvatar />
                </div>
                <div className="flex flex-col gap-2 max-w-xs">
                  <div
                    className="rounded-2xl rounded-tl-sm px-4 py-3"
                    style={{ backgroundColor: "rgba(168, 213, 226, 0.25)" }}
                  >
                    <p className="font-body text-sm text-deep-brown leading-relaxed">
                      Oh nice —{" "}
                      <span
                        className="font-semibold"
                        style={{
                          background: "rgba(126, 200, 227, 0.30)",
                          borderRadius: "3px",
                          padding: "0 3px",
                        }}
                      >
                        you went to the store and bought milk!
                      </span>{" "}
                      That&apos;s great. What else did you get?
                    </p>
                  </div>
                  <CorrectionBadge />
                </div>
              </div>

              {/* ── Demo caption — bilingual ── */}
              <div className="pt-4 border-t border-sandy-brown/20 text-center flex flex-col gap-1">
                <p lang="so" className="font-body text-xs text-deep-brown/60 leading-relaxed">
                  Macallinka waxa uu isticmaalay &ldquo;went&rdquo; iyo &ldquo;bought&rdquo; si dabiici ah.
                  <br />
                  Saxitaan lama shaacin. Ceeb ma jirin. Waa barasho kaliya.
                </p>
                <p lang="en" className="font-body text-xs text-deep-brown/35 leading-relaxed">
                  The coach used &ldquo;went&rdquo; and &ldquo;bought&rdquo; naturally in its reply.
                  <br />
                  No correction was announced. No shame. Just learning.
                </p>
              </div>
            </div>

            {/* End-of-session summary card — bilingual */}
            <div
              className="rounded-xl px-5 py-4"
              style={{
                backgroundColor: "rgba(126, 200, 227, 0.12)",
                border: "1px solid rgba(126, 200, 227, 0.25)",
              }}
            >
              {/* Summary header */}
              <p lang="so" className="font-body font-semibold text-sm text-deep-brown mb-0.5">
                Soo Koobidda Kulanka — Macallinkaaga
              </p>
              <p lang="en" className="font-body text-xs text-deep-brown/45 mb-2">
                Session summary — from your coach
              </p>
              {/* Summary quote — Somali first */}
              <p lang="so" className="font-body text-xs text-deep-brown/75 leading-relaxed mb-1">
                &ldquo;Ereyahaagu si dhakhso leh ayay u koraysaa! Maanta, xoogaa ka fiiri feilasha
                waqtiga la soo dhaafay marka aad sheekooyin sheegayso. Aad baad u fiicantahay, sii wad.&rdquo;
              </p>
              <p lang="en" className="font-body text-xs text-deep-brown/45 leading-relaxed">
                &ldquo;Your vocabulary is growing fast! Today, focus a little on past tense verbs when
                telling stories. You&apos;re doing great, keep going.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
