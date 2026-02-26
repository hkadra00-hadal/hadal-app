/* ─── Hadal Homepage ─────────────────────────────────────────────────────────
   This page is the composition root — it assembles all homepage sections.
   Every section is a Server Component. No client-side JavaScript needed here.

   Section order:
     1. Navbar       — sticky header with logo, nav links, auth buttons
     2. HeroSection  — headline, tagline (SO + EN), illustration, CTAs
     3. FeaturesSection — three feature cards: Conversation, Word, Vocab
     4. LevelsSection   — five-level visual learning path
     5. AICoachSection  — how the invisible correction technique works
     6. ClosingSection  — bilingual motivational CTA
     7. Footer          — links, logo, copyright
─────────────────────────────────────────────────────────────────────────── */

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import LevelsSection from "./components/LevelsSection";
import AICoachSection from "./components/AICoachSection";
import ClosingSection from "./components/ClosingSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <LevelsSection />
      <AICoachSection />
      <ClosingSection />
      <Footer />
    </main>
  );
}
