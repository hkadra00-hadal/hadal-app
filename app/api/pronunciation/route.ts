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

  const body = await req.json() as { sound?: string; level?: number };
  const sound = body.sound ?? "P Sound";
  const level = body.level ?? 1;

  if (!apiKey) {
    return Response.json(getFallbackGuide(sound));
  }

  try {
    const prompt = `You are creating pronunciation guidance for Hadal, an English learning app built for native Somali speakers.

Sound to teach: "${sound}"
User level: ${level}

Somali language context:
- Somali has no P sound (only B) — P/B confusion is very common
- Somali has no V sound (often replaced with W or F)
- TH sounds do not exist in Somali (voiced: "the", voiceless: "think")
- English vowel length distinctions are challenging (ship vs sheep)
- Somali is a phonetic language — each letter always sounds the same
- Somali speakers are used to retroflex and pharyngeal sounds

Create a detailed, warm, encouraging guide SPECIFICALLY for the "${sound}" sound.
Do NOT default to P sound content — tailor everything to the requested sound.

Return ONLY valid JSON — no markdown, no code blocks. Use exactly this structure:
{
  "soundName": "<English name of the ${sound} sound>",
  "soSoundName": "<Somali name for this sound>",
  "challenge": "<why this specific sound is hard for Somali speakers, in English>",
  "soChallenge": "<same challenge explanation in Somali>",
  "mouthPosition": "<exact mouth, tongue, lip position instructions for ${sound}, in English>",
  "soMouthPosition": "<same mouth position instructions in Somali>",
  "somaliReference": "<connect ${sound} to a familiar Somali sound or word — help them start from something they know>",
  "practiceWords": [
    { "word": "<word with ${sound}>", "phonetic": "<phonetic spelling>", "tip": "<practice tip>" },
    ... exactly 5 words
  ],
  "practiceSentences": [
    { "sentence": "<sentence with multiple ${sound} sounds>", "phonetic": "<phonetic>", "tip": "<tip>" },
    ... exactly 2 sentences
  ]
}

Make the guidance warm, specific, and practical. Connect every explanation to what Somali speakers already know.`;

    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1400,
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
    return Response.json(getFallbackGuide(sound));
  }
}

/* ─── Sound-specific fallbacks ───────────────────────────────────────────────
   Each entry is keyed to match the enTitle values in the SOUNDS array on the
   pronunciation page. If a key doesn't match, we return a generic fallback.
─────────────────────────────────────────────────────────────────────────── */
function getFallbackGuide(sound: string) {
  const guides: Record<string, object> = {
    "P Sound": {
      soundName: "The P Sound",
      soSoundName: "Codka P-ga",
      challenge: "Somali has no P sound — the language only has B. Somali speakers often say B when they mean P.",
      soChallenge: "Af-Soomaaliga P-ga ma jiro — afku wuxuu leeyahay B oo keliya. Taani waxay keentaa in dadku dhahaan B marka ay rabaan P.",
      mouthPosition: "Press your lips firmly together, then release with a small puff of air. Hold your hand in front of your mouth — you should feel the air burst. Your vocal cords do NOT vibrate for P.",
      soMouthPosition: "Xidh bushimaha si adag, markaas ka sii daa neef yar. Gacantaada ka hortaag afkaaga — waa inaad dareentaa hawada. Xididadaada codku ma garaacaan P-ga.",
      somaliReference: "Think of the Somali B sound — now say it but keep your lips pressed together a moment longer before releasing. That extra air burst is the P.",
      practiceWords: [
        { word: "pen", phonetic: "PEN", tip: "Hold your hand in front of your mouth — feel the puff of air!" },
        { word: "paper", phonetic: "PAY-per", tip: "Two P sounds — feel two puffs of air" },
        { word: "people", phonetic: "PEE-pul", tip: "Start and end with P sounds" },
        { word: "pay", phonetic: "PAY", tip: "Short and clear — one clean puff" },
        { word: "place", phonetic: "PLAYSS", tip: "P then L — the puff comes first" },
      ],
      practiceSentences: [
        { sentence: "Please put the paper on the plate.", phonetic: "PLEEZ put thuh PAY-per on thuh PLAYT", tip: "Four P sounds — count them as you say it" },
        { sentence: "Peter paid for the parking permit.", phonetic: "PEE-ter PAYD for thuh PAR-king PER-mit", tip: "Five P sounds — go slowly at first" },
      ],
    },
    "TH (voiced)": {
      soundName: "The Voiced TH Sound",
      soSoundName: "Codka TH-da (codka leh)",
      challenge: "Somali has no TH sound at all. This voiced TH (in 'the', 'this', 'they') requires the tongue between the teeth — an unfamiliar position for Somali speakers.",
      soChallenge: "Af-Soomaaliga TH ma jiro. Codkan (ee 'the', 'this', 'they') wuxuu u baahan yahay in carrabka u dhexeeyo ilkaha — meel Soomaaliddu aan caadi u ahayn.",
      mouthPosition: "Place the tip of your tongue lightly between your upper and lower front teeth. Then blow air while making your voice vibrate. Your tongue should be flat and relaxed — not tense.",
      soMouthPosition: "Dhig canaahtaada carrabka u dhexeysa ilkaha hore. Markaas neef si aad u samayso codka. Carrabku waa inuu jilaacsan yahay — ha adkayn.",
      somaliReference: "Try saying the Somali 'dh' sound, but push your tongue forward until it touches your teeth. The airflow is similar.",
      practiceWords: [
        { word: "the", phonetic: "DHUH", tip: "Tongue between teeth, then release — most common English word!" },
        { word: "this", phonetic: "DHISS", tip: "Tongue out, then pull back quickly" },
        { word: "they", phonetic: "DHAY", tip: "Voice on, tongue visible briefly" },
        { word: "there", phonetic: "DHAIR", tip: "Long vowel after the TH" },
        { word: "breathe", phonetic: "BREETH", tip: "TH at the end — keep voicing" },
      ],
      practiceSentences: [
        { sentence: "They are going to the store.", phonetic: "DHAY ar GOH-ing too thuh STOR", tip: "Two TH sounds — 'They' and 'the'" },
        { sentence: "This is their house over there.", phonetic: "DHISS iz DHAIR hows OH-ver DHAIR", tip: "Three TH sounds — go slowly" },
      ],
    },
    "TH (voiceless)": {
      soundName: "The Voiceless TH Sound",
      soSoundName: "Codka TH-da (aamusan)",
      challenge: "This TH (in 'think', 'three', 'thank') is voiceless — only breath, no vocal vibration. Somali speakers often replace it with S or T.",
      soChallenge: "TH-dan (ee 'think', 'three', 'thank') waa aamusan — neef kaliya, codi ma laha. Soomaaliddu badanaa waxay u bedelaan S ama T.",
      mouthPosition: "Place the tip of your tongue lightly between your teeth. Blow air out — but do NOT make your voice vibrate. It's like whispering the sound.",
      soMouthPosition: "Dhig canaahtaada carrabka u dhexeysa ilkaha. Neef sii daa — laakiin ha codaynin. Waa sida codka si dhis ah loo dhadhaminayo.",
      somaliReference: "Think of blowing on hot food to cool it down — that gentle, silent stream of air is the start of this TH sound.",
      practiceWords: [
        { word: "think", phonetic: "THINK", tip: "No voice — just breath through teeth" },
        { word: "three", phonetic: "THREE", tip: "Tongue out, then quickly to R" },
        { word: "thank", phonetic: "THANK", tip: "Feel the air on your hand" },
        { word: "through", phonetic: "THROO", tip: "TH then R — two sounds together" },
        { word: "both", phonetic: "BOHTH", tip: "TH at the end — quiet finish" },
      ],
      practiceSentences: [
        { sentence: "I think three things are important.", phonetic: "I THINK three THINGS ar im-POR-tant", tip: "Three TH sounds — all voiceless" },
        { sentence: "Thank you for thinking of that.", phonetic: "THANK yoo for THINK-ing ov THAT", tip: "Three TH sounds — stay voiceless" },
      ],
    },
    "V Sound": {
      soundName: "The V Sound",
      soSoundName: "Codka V-ga",
      challenge: "Somali has no V sound. Speakers often replace V with W or F. V requires the upper teeth to touch the lower lip — different from both W and F.",
      soChallenge: "Af-Soomaaliga V ma jiro. Dadku badanaa V waxay ku bedelaan W ama F. V-ga wuxuu u baahan yahay in ilkaha hoose ay taabato dubinta hoose.",
      mouthPosition: "Rest your upper front teeth gently on your lower lip. Then blow air while making your voice vibrate. Your lips should NOT be fully closed — just teeth on lip.",
      soMouthPosition: "Dhig ilkahan hore ee kore si tartiib ah dubinta hoose. Markaas neef si aad u samayso codka. Bushimaha ha xidhnayn — ilkaha oo keliya dubinta.",
      somaliReference: "Think of the Somali 'f' sound — same position, but add your voice. Feel your throat vibrate when you do V but not F.",
      practiceWords: [
        { word: "very", phonetic: "VEH-ree", tip: "Upper teeth on lower lip — feel the vibration" },
        { word: "voice", phonetic: "VOYS", tip: "Voice on immediately — feel your throat" },
        { word: "love", phonetic: "LUV", tip: "V at the end — don't let it become F" },
        { word: "village", phonetic: "VIL-ij", tip: "V at the start — teeth on lip" },
        { word: "five", phonetic: "FYVE", tip: "V at the end — voice keeps going" },
      ],
      practiceSentences: [
        { sentence: "I very much love visiting new villages.", phonetic: "I VEH-ree much LUV VIZ-it-ing nyoo VIL-ij-iz", tip: "Four V sounds — teeth on lip each time" },
        { sentence: "The van moved over the valley.", phonetic: "thuh VAN moovd OH-ver thuh VAL-ee", tip: "Three V sounds — check each one" },
      ],
    },
    "Short i vs Long ee": {
      soundName: "Short i vs Long ee",
      soSoundName: "I gaaban vs EE dheer",
      challenge: "English vowel length is very important and changes meaning. 'Ship' and 'sheep' are different words! Somali vowels don't have this same length distinction in all positions.",
      soChallenge: "Dhererka codka afka Ingiriisiga muhiim aad u badan. 'Ship' iyo 'sheep' waa laba eray oo kala duwan! Af-Soomaaliga dhererkan si kastaba ha u leeyahay.",
      mouthPosition: "Short i: relax your mouth, tongue mid-position. Long ee: spread your lips like a smile, tongue pushed forward and high. Feel the difference — ee requires more muscle.",
      soMouthPosition: "I gaaban: deji afkaaga, carrabka dhexdiisa. EE dheer: fidi bushimaha sida muducdda, carrabka kor u qaad. Dareemida farqiga — ee wuxuu u baahan yahay xoog badan.",
      somaliReference: "Long ee is like the Somali word 'ii' (to me). Short i is shorter and more relaxed — like a quick 'i' sound.",
      practiceWords: [
        { word: "ship / sheep", phonetic: "SHIP / SHEEP", tip: "Say both — feel your lips spread wider for sheep" },
        { word: "bit / beat", phonetic: "BIT / BEET", tip: "Bit is short and quick — beat is long and spread" },
        { word: "live / leave", phonetic: "LIV / LEEV", tip: "Live rhymes with give — leave rhymes with weave" },
        { word: "sit / seat", phonetic: "SIT / SEET", tip: "Sit is relaxed — seat has a smile" },
        { word: "his / he's", phonetic: "HIZ / HEEZ", tip: "Short his, long he's — context matters" },
      ],
      practiceSentences: [
        { sentence: "The sheep on the ship feel sick.", phonetic: "thuh SHEEP on thuh SHIP feel SIK", tip: "sheep=long, ship=short, sick=short" },
        { sentence: "Please leave — don't live here.", phonetic: "pleez LEEV — dont LIV heer", tip: "leave=long ee, live=short i" },
      ],
    },
    "W vs V": {
      soundName: "W vs V",
      soSoundName: "W iyo V",
      challenge: "Both W and V exist in Somali-influenced speech but are often confused. W is made with rounded lips and no teeth contact. V requires upper teeth on the lower lip.",
      soChallenge: "W iyo V labaduba caadi Soomaaliddu way ka xumaan. W waxaa la sameeyaa bushimaha oo wareejisan oo aan ilkuhu taaban. V wuxuu u baahan yahay ilkaha kore ee dubinta hoose.",
      mouthPosition: "W: round your lips tightly as if saying 'oo', then open into the next vowel. V: rest upper teeth on lower lip, add voice and breath together.",
      soMouthPosition: "W: goobo bushimaha sida 'oo', markaas fur. V: dhig ilkaha kore dubinta hoose, codso.",
      somaliReference: "W is close to the Somali 'w' sound in words like 'waa'. V is new — remember: teeth on lip = V, round lips = W.",
      practiceWords: [
        { word: "wine / vine", phonetic: "WYN / VYN", tip: "wine=round lips, vine=teeth on lip" },
        { word: "west / vest", phonetic: "WEST / VEST", tip: "west starts rounded, vest starts with teeth" },
        { word: "wet / vet", phonetic: "WET / VET", tip: "Feel the difference in your lip position" },
        { word: "worse / verse", phonetic: "WURS / VURS", tip: "worse=W like Somali w, verse=V new sound" },
        { word: "vow / wow", phonetic: "VOW / WOW", tip: "Same vowel, different consonant — vow has teeth" },
      ],
      practiceSentences: [
        { sentence: "We went to visit the village.", phonetic: "wee WENT too VIZ-it thuh VIL-ij", tip: "W sounds: We, went — V sounds: visit, village" },
        { sentence: "The van and the van drove west.", phonetic: "thuh VAN and thuh WAN drohv WEST", tip: "van=V (teeth), wan=W (round lips)" },
      ],
    },
  };

  // Match by sound name — case-insensitive partial match
  const key = Object.keys(guides).find((k) =>
    k.toLowerCase().includes(sound.toLowerCase()) ||
    sound.toLowerCase().includes(k.toLowerCase().split(" ")[0])
  );

  return key ? guides[key] : guides["P Sound"];
}
