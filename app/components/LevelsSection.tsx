/* ─── Level data ─────────────────────────────────────────────────────────────
   Five learning levels with Somali names, English names, and descriptions
   in both languages. Somali text is primary — displayed first and larger.
─────────────────────────────────────────────────────────────────────────── */
const levels = [
  {
    number: 1,
    so: "Biloowga",
    en: "Complete Beginner",
    soDescription: "Ingiriisi ma garatid? Waa caadi. Waxaan halkan wada bilaabnaa.",
    enDescription: "No English? No problem. We start here together.",
    nodeColor: "#7EC8E3",
    textColor: "white",
    glow: "0 0 0 6px rgba(126, 200, 227, 0.18)",
  },
  {
    number: 2,
    so: "Aasaasiga",
    en: "Basic",
    soDescription: "Salaamaha, jumlado fudud, ereyada maalinlaha ah.",
    enDescription: "Greetings, simple phrases, everyday words.",
    nodeColor: "#A8D5E2",
    textColor: "#6B4C2A",
    glow: "0 0 0 6px rgba(168, 213, 226, 0.18)",
  },
  {
    number: 3,
    so: "Dhexe",
    en: "Intermediate",
    soDescription: "Sheekooyin dhab ah, kalsooni dhab ah.",
    enDescription: "Real conversations, real confidence.",
    nodeColor: "#C4A882",
    textColor: "white",
    glow: "0 0 0 6px rgba(196, 168, 130, 0.18)",
  },
  {
    number: 4,
    so: "Horumarsan",
    en: "Advanced",
    soDescription: "Mowduucyo kakan, faahfaahin, iyo af-ingiriisi.",
    enDescription: "Complex topics, nuance, and fluency.",
    nodeColor: "#F5ECD7",
    textColor: "#6B4C2A",
    glow: "0 0 0 6px rgba(245, 236, 215, 0.20), inset 0 0 0 2px #C4A882",
  },
  {
    number: 5,
    so: "Xeel-dheer",
    en: "Near-Fluent",
    soDescription: "Xagga ugu sareeya. Ku hadal si kalsooni leh sida had iyo jeer u bateen.",
    enDescription: "The summit. Speak like you've always known.",
    nodeColor: "#FAFAF8",
    textColor: "#6B4C2A",
    glow: "0 0 0 6px rgba(250, 250, 248, 0.20), inset 0 0 0 2.5px #7EC8E3",
  },
];

/* ─── LevelsSection ──────────────────────────────────────────────────────────
   Visual progress path showing all five learning levels.
   Somali level names are the primary labels — larger and bolder.
   English names appear below in a lighter style.
   Desktop: horizontal row with SVG connecting path.
   Mobile: vertical column with left-side connecting line.
─────────────────────────────────────────────────────────────────────────── */
export default function LevelsSection() {
  return (
    <section id="levels" className="w-full bg-sand py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">

        {/* ── Section heading ── */}
        <div className="text-center mb-16">
          {/* Eyebrow — bilingual */}
          <div className="inline-flex flex-col items-center mb-3">
            <span
              lang="so"
              className="font-body text-sm font-semibold tracking-widest uppercase text-sky-blue leading-tight"
            >
              Heerarka barasho
            </span>
            <span
              lang="en"
              className="font-body text-xs font-medium tracking-wider uppercase text-sky-blue/60 leading-tight"
            >
              Learning levels
            </span>
          </div>

          {/* Heading — Somali first and larger */}
          <h2 className="font-display font-bold tracking-tight text-deep-brown">
            <span lang="so" className="block text-3xl md:text-5xl lg:text-6xl">
              Jidkaaga barasho.
            </span>
            <span lang="en" className="block text-2xl md:text-3xl lg:text-4xl text-deep-brown/50 mt-1">
              Your learning path.
            </span>
            <span lang="so" className="block text-xl md:text-2xl lg:text-3xl text-deep-brown/70 mt-2">
              Shan heer, hal meesha la gaadho.
            </span>
            <span lang="en" className="block text-lg md:text-xl lg:text-2xl text-deep-brown/40 mt-0.5">
              Five levels, one destination.
            </span>
          </h2>

          {/* Body — Somali first */}
          <div className="mt-6 max-w-xl mx-auto flex flex-col gap-1">
            <p lang="so" className="font-body text-base text-deep-brown/75 leading-relaxed">
              Abka si iskiis ah ayuu isu habeeyaa heerkaaga — mar weligaa ma dareemaysid in laguu
              imtixaanayo. Sii hadal oo aad kor u kici doontaa.
            </p>
            <p lang="en" className="font-body text-sm text-deep-brown/45 leading-relaxed">
              The app adapts automatically to your level — you&apos;ll never feel tested. Just keep
              speaking and you&apos;ll rise.
            </p>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────────
            DESKTOP LAYOUT (md+): horizontal row with SVG wavy path
        ───────────────────────────────────────────────────────────────── */}
        <div className="hidden md:block relative">
          {/* SVG connecting path behind the nodes */}
          <div className="absolute left-0 right-0 top-8 flex items-center pointer-events-none">
            <svg
              viewBox="0 0 1000 50"
              preserveAspectRatio="none"
              className="w-full h-12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Wavy dashed path — represents the learning journey */}
              <path
                d="M 50 25 C 100 5 150 45 250 25 S 350 5 450 25 S 550 45 650 25 S 750 5 850 25 S 930 35 950 25"
                stroke="#C4A882"
                strokeWidth="2.5"
                strokeDasharray="10 6"
                strokeLinecap="round"
                opacity="0.6"
              />
            </svg>
          </div>

          {/* Level nodes */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            {levels.map((level) => (
              <div
                key={level.number}
                className="flex flex-col items-center gap-4 flex-1"
              >
                {/* Circle node */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: level.nodeColor,
                    boxShadow: level.glow,
                  }}
                >
                  <span
                    className="font-display font-bold text-2xl"
                    style={{ color: level.textColor }}
                  >
                    {level.number}
                  </span>
                </div>

                {/* Labels — Somali primary, English secondary */}
                <div className="text-center px-2">
                  <p
                    lang="so"
                    className="font-display font-bold text-base text-deep-brown tracking-tight mb-0.5"
                  >
                    {level.so}
                  </p>
                  <p
                    lang="en"
                    className="font-body text-xs font-medium text-deep-brown/50 mb-2"
                  >
                    {level.en}
                  </p>
                  <p
                    lang="so"
                    className="font-body text-xs text-deep-brown/65 leading-snug mb-0.5"
                  >
                    {level.soDescription}
                  </p>
                  <p
                    lang="en"
                    className="font-body text-xs text-deep-brown/40 leading-snug"
                  >
                    {level.enDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────────
            MOBILE LAYOUT: vertical column with left connecting line
        ───────────────────────────────────────────────────────────────── */}
        <div className="md:hidden relative">
          {/* Vertical connecting line */}
          <div
            className="absolute left-7 top-8 bottom-8 w-0.5 pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(to bottom, #C4A882 0, #C4A882 8px, transparent 8px, transparent 14px)",
              opacity: 0.6,
            }}
            aria-hidden="true"
          />

          {/* Level nodes — vertical */}
          <div className="relative flex flex-col gap-8">
            {levels.map((level) => (
              <div
                key={level.number}
                className="flex items-start gap-5 relative z-10"
              >
                {/* Circle node */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: level.nodeColor,
                    boxShadow: level.glow,
                  }}
                >
                  <span
                    className="font-display font-bold text-xl"
                    style={{ color: level.textColor }}
                  >
                    {level.number}
                  </span>
                </div>

                {/* Labels — Somali primary, English secondary */}
                <div className="pt-1">
                  <p
                    lang="so"
                    className="font-display font-bold text-lg text-deep-brown tracking-tight mb-0.5"
                  >
                    {level.so}
                  </p>
                  <p
                    lang="en"
                    className="font-body text-xs font-medium text-deep-brown/50 mb-2"
                  >
                    {level.en}
                  </p>
                  <p
                    lang="so"
                    className="font-body text-sm text-deep-brown/70 leading-relaxed"
                  >
                    {level.soDescription}
                  </p>
                  <p
                    lang="en"
                    className="font-body text-xs text-deep-brown/45 leading-relaxed mt-0.5"
                  >
                    {level.enDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
