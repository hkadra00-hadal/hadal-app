/* ─── /api/pronunciation ──────────────────────────────────────────────────────
   Generates pronunciation guidance for a specific English sound.
   Designed specifically for challenges Somali speakers face.
   Calls Anthropic API directly via fetch — no SDK dependency.
   Receives: POST { sound: string, level: number }
   Returns:  JSON PronunciationGuide object
─────────────────────────────────────────────────────────────────────────── */

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(getFallbackGuide());
  }

  try {
    const body = await req.json() as { sound?: string; level?: number };
    const sound = body.sound ?? "P Sound";
    const level = body.level ?? 1;

    const prompt = `You are creating pronunciation guidance for Hadal, an English app for native Somali speakers.

Sound to teach: "${sound}"
User level: ${level}

Somali language context for your reference:
- Somali has no P sound (only B) — P/B confusion is very common
- Somali has no V sound (often replaced with W or F)
- TH sounds do not exist in Somali (voiced: "the", voiceless: "think")
- English vowel LENGTH distinctions are challenging (ship vs sheep)
- Somali is a phonetic language — each letter always sounds the same
- Somali speakers are used to retroflex and pharyngeal sounds

Return ONLY valid JSON — no markdown, no code blocks:
{
  "soundName": "The P Sound",
  "soSoundName": "Codka P-ga",
  "challenge": "Somali has no P sound — the language only has B. This means Somali speakers often say B when they mean P.",
  "soChallenge": "Af-Soomaaliga P-ga ma jiro — afku wuxuu leeyahay B oo keliya. Taani waxay keentaa in Soomaalidda inta badan ay dhahaan B marka ay rabaan P.",
  "mouthPosition": "Press your lips firmly together, then release with a small puff of air. Hold your hand in front of your mouth — you should feel the air burst. Your vocal cords do NOT vibrate for P.",
  "soMouthPosition": "Xidh bushimaha si adag, markaas ka sii daa neef yar. Gacantaada ka hortaag afkaaga — waa inaad dareentaa hawada. Xididadaada codku ma garaacaan P-ga.",
  "somaliReference": "Think of the Somali word 'baa' — now say it but hold your lips shut a moment longer before releasing. That tiny extra air burst is the P sound.",
  "practiceWords": [
    { "word": "pen", "phonetic": "PEN", "tip": "Hold your hand in front of your mouth — feel the puff of air!" },
    { "word": "paper", "phonetic": "PAY-per", "tip": "Two P sounds — feel two puffs of air" },
    { "word": "people", "phonetic": "PEE-pul", "tip": "Start and end with P sounds" },
    { "word": "pay", "phonetic": "PAY", "tip": "Short and clear — one clean puff" },
    { "word": "place", "phonetic": "PLAYSS", "tip": "P then L — the puff comes first" }
  ],
  "practiceSentences": [
    { "sentence": "Please put the paper on the plate.", "phonetic": "PLEEZ put thuh PAY-per on thuh PLAYT", "tip": "Four P sounds — count them as you say it" },
    { "sentence": "Peter paid for the parking permit.", "phonetic": "PEE-ter PAYD for thuh PAR-king PER-mit", "tip": "Five P sounds — go slowly at first" }
  ]
}

Make the guidance warm, encouraging, and specific to Somali speakers.
The Somali reference must connect the new sound to something already familiar.
Generate exactly 5 practice words and 2 practice sentences.`;

    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1200,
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
    return Response.json(getFallbackGuide());
  }
}

function getFallbackGuide() {
  return {
    soundName: "The P Sound",
    soSoundName: "Codka P-ga",
    challenge: "Somali has no P sound — speakers often replace P with B.",
    soChallenge: "Af-Soomaaliga P-ga ma jiro — dadku badanaa B ayay ku baddalaan.",
    mouthPosition: "Press lips together, then release with a puff of air. Hold your hand in front to feel it.",
    soMouthPosition: "Xidh bushimaha, markaas ka sii daa neef yar. Gacantaada ka hortaag si aad u dareento.",
    somaliReference: "Think of B in Somali — hold your lips a moment longer and add a puff of air. That's the P!",
    practiceWords: [
      { word: "pen", phonetic: "PEN", tip: "Feel the air on your hand" },
      { word: "pay", phonetic: "PAY", tip: "One clean puff" },
      { word: "people", phonetic: "PEE-pul", tip: "Two P sounds" },
      { word: "paper", phonetic: "PAY-per", tip: "Feel two puffs" },
      { word: "place", phonetic: "PLAYSS", tip: "P then L quickly" },
    ],
    practiceSentences: [
      { sentence: "Please put the paper on the plate.", phonetic: "PLEEZ put thuh PAY-per on thuh PLAYT", tip: "Four P sounds" },
      { sentence: "The pen is in my pocket.", phonetic: "thuh PEN iz in my PAH-kit", tip: "Two P sounds" },
    ],
  };
}
