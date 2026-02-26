# CLAUDE.md — Hadal App Permanent Build Guide

This file is the single source of truth for building Hadal. Read it fully before writing any code. Every decision — design, architecture, AI integration, copy — must align with what is written here.

---

## Project Overview

**App name:** Hadal (meaning "Speech" in Somali)
**Mission:** Help native Somali speakers learn to speak English confidently. Speaking comes first — reading and writing are secondary. Every design and feature decision must serve that mission.
**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Anthropic Claude API

---

## Current Project State

```
hadal-app/
├── app/
│   ├── favicon.ico
│   ├── globals.css        # Tailwind v4 import, needs custom theme tokens
│   ├── layout.tsx         # Root layout, Geist fonts loaded, needs update
│   └── page.tsx           # Default Next.js scaffold — replace entirely
├── public/
│   ├── file.svg / globe.svg / next.svg / vercel.svg / window.svg
│   └── (add custom SVG illustrations here)
├── next.config.ts         # Empty config — add as needed
├── package.json           # next@16.1.6, react@19.2.3, tailwind@^4
├── tsconfig.json
└── .gitignore
```

The `app/api/` directory does not exist yet — it must be created. No `.env.local` file exists yet.

---

## Target Users

- Native Somali speakers, many in diaspora communities
- Primarily on mobile phones, often on slow internet
- Mid-range Android and iPhone devices
- Motivated, busy — sessions must be **10–15 minutes maximum**
- They need short, effective, culturally familiar interactions

---

## Learning Levels

| Level | Name | Description |
|-------|------|-------------|
| 1 | Complete Beginner | No English baseline |
| 2 | Basic | Simple greetings and phrases |
| 3 | Intermediate | Everyday conversation |
| 4 | Advanced | Complex topics and nuance |
| 5 | Near-Fluent | Refinement and fluency |

- The app **adapts level automatically** — users are never explicitly "tested"
- After every session the AI **silently re-evaluates** the user and adjusts difficulty
- The level change must be invisible to the user

---

## Features to Build

### 1. Daily Conversation Practice
Real-life scenarios: job interviews, doctor visits, shopping, phone calls, etc.

### 2. Word of the Day
- Pronunciation guide (phonetic, readable by Somali speakers)
- Spaced repetition review at **3 days** and **7 days** automatically

### 3. Vocabulary Builder
- Grouped by **life situations**, never random lists
- Scenarios: family, work, health, shopping, community

### 4. Pronunciation Coach
- Focus on sounds hardest for Somali speakers:
  - **P vs B** (Somali has no P sound)
  - **TH sounds** (voiced and voiceless)
  - **V sounds**
  - **Vowel length** distinctions
- Explain mouth/tongue placement
- Provide Somali reference sounds where possible

### 5. Listening Challenges
- Audio clips played at **slow speed first**, then **normal speed**
- Comprehension questions after each clip

### 6. AI Conversation Mode
- Full chat interface — one dedicated page
- AI corrects mistakes by **modeling the correct form**, never by lecturing
- Example: User says "Yesterday I go to store" → AI replies "Oh nice, you went to the store! What did you buy?"
- After every conversation: short encouraging summary of what they did well + one thing to practice

---

## AI Integration — Anthropic Claude API

**Model:** `claude-sonnet-4-20250514`

**Security rule:** The API key lives in `.env.local` as `ANTHROPIC_API_KEY`. It must **never** be exposed to the frontend. All Claude API calls go through **Next.js API routes** only.

### API Routes to Create

All routes live in `app/api/`:

| Route | File | Purpose |
|-------|------|---------|
| `/api/chat` | `app/api/chat/route.ts` | AI Conversation Coach — main chat interface |
| `/api/word-of-day` | `app/api/word-of-day/route.ts` | Daily word generation matched to user level |
| `/api/vocabulary` | `app/api/vocabulary/route.ts` | Vocabulary coaching with contextual sentences and mini quizzes |
| `/api/lesson-plan` | `app/api/lesson-plan/route.ts` | Personalized 10–15 minute session builder |
| `/api/encouragement` | `app/api/encouragement/route.ts` | Milestone and streak celebration messages |

Every route must have:
- Proper error handling with meaningful status codes
- Loading state support (stream where appropriate)
- Timeout handling
- Fallback messages if Claude is slow or unavailable
- No exposed secrets

### AI Conversation Coach
- Knows the user's current level and adjusts complexity automatically
- Responds warmly, naturally, like a supportive tutor
- **Never says "you made a mistake"**
- Embeds corrections invisibly in the reply
- End-of-session summary: encouragement + one practice tip

### AI Word of the Day
- Level-matched word generated fresh each day
- Provides: word, simple definition, real-life example sentence, phonetic pronunciation guide, memory trick
- Spaced repetition: resurfaces the word at day 3 and day 7

### AI Vocabulary Coach
- Generates contextual example sentences
- Creates mini quiz questions
- Adapts difficulty to user performance in real time
- Slows down and encourages when user struggles
- Increases challenge when user is doing well

### AI Pronunciation Feedback
- When user types or speaks a word: specific guidance on mouth position, tongue placement
- Reference to similar Somali sound where possible
- Focus on the hardest sounds for Somali speakers

### AI Lesson Planner
- Runs at the start of every session
- Reviews: what the user has learned, what they struggled with, what they haven't practiced recently
- Builds a personalized 10–15 minute plan
- No two sessions are exactly the same

### AI Encouragement Engine
- Tracks streaks, milestones, word mastery counts
- Generates **specific** congratulations — not generic corporate copy
- Push notification messages feel like a friend texting
- Examples of triggers: 7-day streak, 50 words mastered, first conversation completed

### AI Cultural Intelligence
- Always maintains awareness of Somali culture, values, and context
- Uses familiar scenarios: family, community, faith, hospitality, hard work
- **Never** uses examples that conflict with common Somali values
- Celebrates both Somali identity and the English learning journey — addition, not replacement
- Occasionally shares interesting comparisons between English and Somali language structures

---

## Design System

### Color Palette
Use **only** these colors. Never use default Tailwind blues, indigos, grays, or purples.

| Token | Hex | Use |
|-------|-----|-----|
| `sand` | `#F5ECD7` | Primary warm beige — backgrounds, cards |
| `sandy-brown` | `#C4A882` | Soft accent, borders, subtle dividers |
| `deep-brown` | `#6B4C2A` | Primary text, headings, strong UI elements |
| `ocean-light` | `#A8D5E2` | Calm accent — highlights, chips, tags |
| `sky-blue` | `#7EC8E3` | Bright accent — CTAs, active states, links |
| `white` | `#FAFAF8` | Page backgrounds |

Define these as CSS custom properties in `globals.css` and as Tailwind theme tokens.

### Typography
- **Display / Headings:** Bold, expressive — use a Google Font with character (e.g., Playfair Display, Fraunces, or Sora Bold)
- **Body / UI:** Clean, highly readable sans-serif (e.g., Inter, DM Sans, or Plus Jakarta Sans)
- **Never** use the same font for headings and body
- Large headings: `tracking-tight` (tight letter spacing)
- Body text: `leading-relaxed` or `leading-loose` (generous line height)

### Illustrations and Icons
- Use real custom **SVG illustrations** — no emojis anywhere in the entire app
- Illustrations: warm, diverse, modern, African aesthetic
- Icons: custom SVG, consistent stroke weight, always labeled

### Shadows
- Layered, color-tinted shadows — never flat `shadow-sm` defaults
- Example: `box-shadow: 0 4px 24px rgba(107, 76, 42, 0.12), 0 1px 4px rgba(107, 76, 42, 0.08)`

### Interactive States
Every button and interactive element must have:
- `hover:` state
- `focus-visible:` state (keyboard accessible)
- `active:` state (pressed feedback)
- Transitions only on `transform` and `opacity` — **never `transition-all`**

### Spacing
- Use a consistent 4px base grid via Tailwind spacing scale
- Padding and margins must be intentional and uniform across components

### Overall Feel
Bright, premium, fun, deeply welcoming — like a product made specifically for and by this community.

---

## Homepage Requirements

Build a complete, stunning homepage at `app/page.tsx`:

### 1. Hero Section
- Hadal logo (SVG)
- Tagline in **both Somali and English**
- Hero illustration: person speaking confidently (custom SVG)
- Two buttons: "Sign Up" and "Log In"
- Full-bleed, mobile-first layout

### 2. Features Section
Three visual cards with custom illustrated icons:
- Daily Conversation
- Word of the Day
- Vocabulary Builder

### 3. Learning Levels Section
Visual progress path showing all 5 levels:
- Level 1: Complete Beginner
- Level 2: Basic
- Level 3: Intermediate
- Level 4: Advanced
- Level 5: Near-Fluent

### 4. AI Coach Section
Visual example of how the conversation correction works:
- Show the "invisible correction" technique in action
- Make it feel exciting and approachable

### 5. Motivational Closing Section
- Warm, encouraging message in **both Somali and English**
- Invite the user to start their journey
- CTA button to sign up

---

## Navigation Rules

- Main nav accessible from every page
- Every screen has a clear way to go back
- Active states show the user exactly where they are
- Deep links must work correctly
- Page transitions: smooth, consistent, instant-feeling
- Users must never feel lost

---

## Performance Rules

- Mobile-first always — test every screen at 375px, 768px, 1280px
- Animations and transitions: only `transform` and `opacity`
- **Never use `transition-all`** (causes layout thrashing)
- Images: lazy loaded (`loading="lazy"` or Next.js `Image` component)
- Every AI API call must show a loading spinner
- Timeout handling on all API calls — show friendly fallback message if Claude is slow
- Error states: friendly message, never blank screen or broken layout
- Forms: validate clearly before submit, never send broken data
- No white screens, no freezes, no crashes

---

## Code Standards

- **Framework:** Next.js App Router (not Pages Router)
- **Language:** TypeScript throughout — no `any` types
- **Styling:** Tailwind CSS v4 with custom theme tokens
- **Component files:** PascalCase names, one component per file
- **API routes:** Descriptive names matching their purpose
- **Comments:** Explain the *why* for non-obvious logic, not the *what*
- **No placeholder logic** that could break later — finish every component before moving on
- **No unfinished components** — every PR-ready state must be fully functional
- Build and test each feature completely before starting the next

---

## Environment Variables

Create `.env.local` at project root (never commit this file):

```
ANTHROPIC_API_KEY=your_key_here
```

The `.gitignore` already includes `.env.local`. Verify before first commit.

---

## Build Order (Recommended)

1. Set up `globals.css` with custom color tokens and typography
2. Update `layout.tsx` — correct metadata, fonts, language tag
3. Build the homepage (`app/page.tsx`) completely
4. Create all five API routes in `app/api/`
5. Build the AI Conversation Coach page
6. Build the Word of the Day page
7. Build the Vocabulary Builder page
8. Build the Pronunciation Coach page
9. Build the Listening Challenges page
10. Build the Lesson Planner flow
11. Build auth pages (Sign Up, Log In)
12. Build user profile and progress tracking
13. Add push notifications and encouragement engine
14. Final performance audit and cross-device testing

---

## What Never to Do

- Never use default Tailwind blue, indigo, purple, or gray as primary colors
- Never use emojis anywhere in the app
- Never expose `ANTHROPIC_API_KEY` in client-side code
- Never use `transition-all` in CSS
- Never use `any` TypeScript type
- Never leave a component unfinished
- Never use placeholder AI logic — always wire to real API
- Never make the user feel tested or judged
- Never use examples that conflict with Somali cultural values
- Never use the same font for headings and body text
- Never call Claude from the frontend directly
