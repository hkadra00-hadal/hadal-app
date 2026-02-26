/* ─── /api/word-of-day ────────────────────────────────────────────────────────
   Generates a level-matched Word of the Day with phonetic guide, example,
   and memory trick tailored for Somali speakers.
   Calls Anthropic API directly via fetch — no SDK dependency.
   Receives: POST { level: number }
   Returns:  JSON WordOfDay object
─────────────────────────────────────────────────────────────────────────── */

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

const LEVEL_DESCRIPTIONS: Record<number, string> = {
  1: "Complete Beginner — very common everyday words (hello, water, eat, home, family)",
  2: "Basic — simple useful words (appointment, explain, understand, helpful)",
  3: "Intermediate — everyday vocabulary (negotiate, recommend, available, schedule)",
  4: "Advanced — richer vocabulary (articulate, perseverance, collaborate, nuance)",
  5: "Near-Fluent — sophisticated words (eloquent, resilient, indispensable, meticulous)",
};

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(getFallbackWord(), { status: 200 });
  }

  try {
    const body = await req.json() as { level?: number };
    const level = body.level ?? 1;
    const levelDesc = LEVEL_DESCRIPTIONS[level] ?? LEVEL_DESCRIPTIONS[1];

    const prompt = `You are generating a Word of the Day for Hadal, an English learning app for native Somali speakers.

User level: ${level} — ${levelDesc}

Generate ONE word that is:
- Appropriate for level ${level}
- Genuinely useful in daily life for Somali diaspora (UK, US, Canada, Nordic countries)
- Not a word already very well-known to beginners (avoid: hello, yes, no, thank you)

Return ONLY valid JSON — no markdown, no code blocks, no explanation:
{
  "word": "appointment",
  "partOfSpeech": "noun",
  "phonetic": "uh-POINT-ment",
  "soDefinition": "Ballan ama wakhtiga la ballansan yahay ee la kulanka xirfadlayaha",
  "enDefinition": "A scheduled meeting or arrangement to see someone at a specific time",
  "soExample": "Waxaan leeyahay appointment dhakhtar ah berri subaxnimo.",
  "enExample": "I have a doctor's appointment tomorrow morning.",
  "memoryTrick": "Think of 'point' — you are pointing to a specific time on the calendar.",
  "soMemoryTrick": "Feker 'point' — waad tilmaamaysaa wakhtiga gaar ah ee kalandarka."
}

Phonetic guide rules:
- Use CAPS for stressed syllables
- Use simple English spelling readable by Somali speakers
- Separate syllables with hyphens
- Example: "comfortable" → "KUM-fer-tuh-bul"

The memory trick should connect to something familiar — a Somali word that sounds similar, a visual image, or a cultural reference.`;

    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 600,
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
    return Response.json(getFallbackWord());
  }
}

function getFallbackWord() {
  return {
    word: "resilient",
    partOfSpeech: "adjective",
    phonetic: "reh-ZIL-ee-ent",
    soDefinition: "Awood u leh in la soo kabsado xaaladda adka ka dib",
    enDefinition: "Able to recover quickly from difficult situations",
    soExample: "Shacabka Soomaaliyeed waa dad aad u xoog badan.",
    enExample: "The Somali people are incredibly resilient.",
    memoryTrick: "Think of a spring that bounces back — it's resilient!",
    soMemoryTrick: "Feker gargaar dub ah oo dib u soo laaba — taasi waa xoogga!",
  };
}
