/* ─── /api/vocabulary ─────────────────────────────────────────────────────────
   Generates a vocabulary set and mini-quiz for a given topic and level.
   Calls Anthropic API directly via fetch — no SDK dependency.
   Receives: POST { level: number, topic: string }
   Returns:  JSON { words: VocabWord[], quiz: QuizQuestion[] }
─────────────────────────────────────────────────────────────────────────── */

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

const LEVEL_NAMES: Record<number, string> = {
  1: "Complete Beginner",
  2: "Basic",
  3: "Intermediate",
  4: "Advanced",
  5: "Near-Fluent",
};

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(getFallbackVocab());
  }

  try {
    const body = await req.json() as { level?: number; topic?: string };
    const level = body.level ?? 1;
    const topic = body.topic ?? "Family";
    const levelName = LEVEL_NAMES[level] ?? "Beginner";

    const prompt = `You are generating vocabulary content for Hadal, an English learning app for native Somali speakers.

User level: ${level} (${levelName})
Topic: ${topic}

Generate vocabulary appropriate for this level:
- Level 1–2: Very simple common words
- Level 3–4: Practical everyday vocabulary
- Level 5: Sophisticated expressions

All content must be relevant to Somali diaspora life in English-speaking countries.

Return ONLY valid JSON — no markdown, no code blocks:
{
  "words": [
    {
      "word": "pediatrician",
      "soTranslation": "dhakhtar caruurta",
      "phonetic": "pee-dee-uh-TRISH-un",
      "enExample": "The pediatrician said my son is healthy.",
      "soExample": "Dhakhtarka caruurtu wuxuu yiri wiilkaygu caafimaad qaba."
    }
  ],
  "quiz": [
    {
      "question": "Your child is sick. What type of doctor do you call?",
      "soQuestion": "Ilmahaagu xanuunsanayaa. Dhakhtar noocee ah ayaad wacaysaa?",
      "options": ["A pediatrician", "A surgeon", "A dentist", "A pharmacist"],
      "correctIndex": 0,
      "explanation": "A pediatrician specializes in children's health.",
      "soExplanation": "Dhakhtarka caruurtu wuxuu ku takhasusay caafimaadka caruurta."
    }
  ]
}

Generate exactly 6 words and 3 quiz questions.
Quiz questions test real-life understanding, not just translation.
Make everything culturally relevant for Somali diaspora.`;

    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json() as {
      content: Array<{ type: string; text: string }>;
    };
    const text = data.content[0]?.text ?? "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON in response");

    return Response.json(JSON.parse(jsonMatch[0]));
  } catch {
    return Response.json(getFallbackVocab());
  }
}

function getFallbackVocab() {
  return {
    words: [
      {
        word: "family",
        soTranslation: "qoys",
        phonetic: "FAM-ih-lee",
        enExample: "My family is very important to me.",
        soExample: "Qoyskaygii aad buu muhiim iigu yahay.",
      },
      {
        word: "community",
        soTranslation: "bulshada",
        phonetic: "kuh-MYOO-nih-tee",
        enExample: "Our community supports each other.",
        soExample: "Bulshadeenu waxay is caawisaa.",
      },
    ],
    quiz: [
      {
        question: "Which word means 'qoys' in English?",
        soQuestion: "Ereyga Ingiriisiga ah ee macnaheedu yahay 'qoys' kee?",
        options: ["family", "friend", "neighbor", "community"],
        correctIndex: 0,
        explanation: "'Family' means the people you are related to.",
        soExplanation: "'Family' waxay la macnaysaa dadka aad xigto la tahay.",
      },
    ],
  };
}
