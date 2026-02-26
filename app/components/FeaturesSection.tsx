/* ─── Feature Card Icons ─────────────────────────────────────────────────────
   Inline SVGs use stroke="currentColor" so they inherit the parent's color.
   All icons: 48×48, 2px stroke, rounded caps and joins, no fill by default.
─────────────────────────────────────────────────────────────────────────── */

function ConversationIcon({ className }: { className?: string }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Primary speech bubble */}
      <path
        d="M 6 8 C 6 5.8 7.8 4 10 4 L 34 4 C 36.2 4 38 5.8 38 8 L 38 22 C 38 24.2 36.2 26 34 26 L 18 26 L 10 34 L 12 26 L 10 26 C 7.8 26 6 24.2 6 22 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Secondary bubble — reply */}
      <path
        d="M 26 30 L 38 30 C 40.2 30 42 31.8 42 34 L 42 40 C 42 42.2 40.2 44 38 44 L 28 44 L 24 48 L 25.5 44 C 23.3 44 21.5 42.2 21.5 40 L 21.5 35.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dot indicators inside primary bubble */}
      <circle cx="17" cy="15" r="2" fill="currentColor" />
      <circle cx="24" cy="15" r="2" fill="currentColor" />
      <circle cx="31" cy="15" r="2" fill="currentColor" />
    </svg>
  );
}

function WordOfDayIcon({ className }: { className?: string }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Open book */}
      <path
        d="M 24 38 L 24 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Left page */}
      <path
        d="M 24 12 C 20 10 10 10 6 12 L 6 40 C 10 38 20 38 24 40"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right page */}
      <path
        d="M 24 12 C 28 10 38 10 42 12 L 42 40 C 38 38 28 38 24 40"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sun above the book — represents daily brightness */}
      <circle cx="38" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M 38 1 L 38 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 44.2 3.8 L 42.8 5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 45 10 L 43 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function VocabularyIcon({ className }: { className?: string }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Back card — slightly rotated */}
      <rect
        x="6"
        y="14"
        width="32"
        height="22"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.35"
        transform="rotate(-4 6 14)"
      />
      {/* Middle card */}
      <rect
        x="7"
        y="16"
        width="32"
        height="22"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.6"
        transform="rotate(2 7 16)"
      />
      {/* Front card — straight, most prominent */}
      <rect x="8" y="18" width="32" height="22" rx="5" stroke="currentColor" strokeWidth="2" />
      {/* Text lines on front card suggesting vocabulary */}
      <path
        d="M 14 26 L 34 26"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M 14 32 L 28 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
      {/* Checkmark — mastery indicator */}
      <path
        d="M 36 10 L 39 13 L 44 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Feature card data ───────────────────────────────────────────────────── */
const features = [
  {
    id: "conversation",
    Icon: ConversationIcon,
    iconColor: "text-sky-blue",
    iconBg: "rgba(126, 200, 227, 0.15)",
    somaliTitle: "Sheekooyin Maalinleh",
    enTitle: "Daily Conversations",
    somaliDescription:
      "Ku dhaqso xaalado Ingiriisi ee nolosha dhabta ah maalin kasta — wareysiga shaqada, dhakhtarka, iibsiga, wicitaannada telefoonka, iyo wax badan. Xaalad cusub kulankasta.",
    enDescription:
      "Practice real-life English scenarios every day — job interviews, doctor visits, shopping, phone calls, and more. A new scenario every session.",
  },
  {
    id: "word",
    Icon: WordOfDayIcon,
    iconColor: "text-deep-brown",
    iconBg: "rgba(196, 168, 130, 0.25)",
    somaliTitle: "Erayga Maalinta",
    enTitle: "Word of the Day",
    somaliDescription:
      "Eray cusub oo Ingiriisi ah oo ku habboon heerkaaga, maalin kasta. Hagida codka Soomaalidu akhriyi karto, xasuus-mar, iyo dib-u-eegis toos ah 3 iyo 7 maalmood kadib.",
    enDescription:
      "A new English word matched to your level, every day. With a phonetic guide Somali speakers can read, a memory trick, and automatic review after 3 and 7 days.",
  },
  {
    id: "vocab",
    Icon: VocabularyIcon,
    iconColor: "text-deep-brown",
    iconBg: "rgba(168, 213, 226, 0.25)",
    somaliTitle: "Dhismaha Ereyada",
    enTitle: "Vocabulary Builder",
    somaliDescription:
      "Ereyada waxaa ku urursan xaalado nolosha dhabta ah — qoyska, shaqada, caafimaadka, iibsiga, bulshada. Liis kala duwan ma aha. Ereyada aad dhab ahaantii u baahan tahay.",
    enDescription:
      "Words grouped by real-life situations — family, work, health, shopping, community. Not random lists. Words you actually need.",
  },
];

/* ─── FeaturesSection ────────────────────────────────────────────────────────
   Three feature cards arranged in a responsive grid.
   Somali text appears first and larger throughout; English below and lighter.
─────────────────────────────────────────────────────────────────────────── */
export default function FeaturesSection() {
  return (
    <section id="features" className="w-full bg-warm-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">

        {/* ── Section heading ── */}
        <div className="text-center mb-14">
          {/* Eyebrow — bilingual */}
          <div className="inline-flex flex-col items-center mb-3">
            <span
              lang="so"
              className="font-body text-sm font-semibold tracking-widest uppercase text-sky-blue leading-tight"
            >
              Waxa aad baranayso
            </span>
            <span
              lang="en"
              className="font-body text-xs font-medium tracking-wider uppercase text-sky-blue/60 leading-tight"
            >
              What you will learn
            </span>
          </div>

          {/* Heading — Somali first and larger */}
          <h2 className="font-display font-bold tracking-tight text-deep-brown">
            <span lang="so" className="block text-3xl md:text-5xl lg:text-6xl">
              Saddex qalab xooggan.
            </span>
            <span lang="en" className="block text-2xl md:text-3xl lg:text-4xl text-deep-brown/50 mt-1">
              Three powerful tools.
            </span>
            <span lang="so" className="block text-xl md:text-2xl lg:text-3xl text-deep-brown/70 mt-2">
              Hal safar barasho.
            </span>
            <span lang="en" className="block text-lg md:text-xl lg:text-2xl text-deep-brown/40 mt-0.5">
              One learning journey.
            </span>
          </h2>
        </div>

        {/* ── Feature cards grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map(
            ({ id, Icon, iconColor, iconBg, somaliTitle, enTitle, somaliDescription, enDescription }) => (
              <article
                key={id}
                className="flex flex-col gap-5 rounded-2xl p-7 md:p-8 bg-sand hover:bg-sand transition-[transform,opacity] duration-200 hover:-translate-y-1 group"
                style={{
                  boxShadow:
                    "0 4px 24px rgba(107, 76, 42, 0.10), 0 1px 4px rgba(107, 76, 42, 0.07)",
                }}
              >
                {/* Icon container */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-[transform] duration-200 group-hover:scale-105"
                  style={{ backgroundColor: iconBg }}
                >
                  <Icon className={iconColor} />
                </div>

                {/* Text content */}
                <div className="flex flex-col gap-1.5">
                  {/* Somali title — primary, display font, larger */}
                  <h3
                    lang="so"
                    className="font-display font-bold text-xl text-deep-brown tracking-tight leading-tight"
                  >
                    {somaliTitle}
                  </h3>
                  {/* English title — secondary, smaller, lighter */}
                  <p
                    lang="en"
                    className="font-body text-sm font-medium text-deep-brown/50"
                  >
                    {enTitle}
                  </p>

                  {/* Somali description — primary */}
                  <p
                    lang="so"
                    className="font-body text-sm md:text-base leading-relaxed text-deep-brown/80 mt-2"
                  >
                    {somaliDescription}
                  </p>
                  {/* English description — lighter, slightly smaller */}
                  <p
                    lang="en"
                    className="font-body text-xs md:text-sm leading-relaxed text-deep-brown/50"
                  >
                    {enDescription}
                  </p>
                </div>

                {/* Arrow indicator — appears on hover */}
                <div className="mt-auto flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-[opacity] duration-200">
                  <span className="flex flex-col">
                    <span lang="so" className="font-body text-sm font-semibold text-deep-brown leading-tight">
                      Wax badan ogrow
                    </span>
                    <span lang="en" className="font-body text-xs font-normal text-deep-brown/50 leading-tight">
                      Learn more
                    </span>
                  </span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 3 7 L 11 7 M 8 4 L 11 7 L 8 10"
                      stroke="#6B4C2A"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
