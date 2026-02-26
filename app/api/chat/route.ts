/* ─── /api/chat ───────────────────────────────────────────────────────────────
   Streams a coach reply for the Daily Conversation feature.
   Calls Anthropic API directly via fetch — no SDK dependency.
   Receives: POST { message, history, level, scenario }
   Returns:  plain-text stream consumed chunk by chunk on client
─────────────────────────────────────────────────────────────────────────── */

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

const LEVEL_NAMES: Record<number, string> = {
  1: "Complete Beginner",
  2: "Basic",
  3: "Intermediate",
  4: "Advanced",
  5: "Near-Fluent",
};

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "API key not configured" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const body = await req.json() as {
      message: string;
      history: ChatMessage[];
      level: number;
      scenario: string;
    };

    const { message, history = [], level = 1, scenario = "General conversation" } = body;

    if (!message?.trim()) {
      return new Response("Message is required", { status: 400 });
    }

    const levelName = LEVEL_NAMES[level] ?? "Intermediate";

    const systemPrompt = `You are Hadal, a warm, patient, and encouraging English conversation coach for Somali speakers. The user is currently at level ${level} (${levelName}).

SCENARIO: ${scenario}

YOUR ROLE:
- Respond naturally and warmly like a supportive friend and language tutor
- Keep the conversation focused on the scenario while being flexible
- Ask natural follow-up questions to keep the practice flowing
- Be genuinely encouraging — celebrate effort, not just correctness

LEVEL ADAPTATION:
- Level 1–2 (Beginner/Basic): Short sentences, simple vocabulary, speak slowly and clearly. Use very common words only.
- Level 3 (Intermediate): Natural everyday language. Mix simple and moderate vocabulary.
- Level 4–5 (Advanced/Near-Fluent): Rich vocabulary, varied sentence structures, natural idioms.

INVISIBLE CORRECTION TECHNIQUE (most important rule):
- NEVER say "you made a mistake", "that's wrong", or "you should say..."
- When the user makes a grammar mistake, naturally embed the correct form in your reply
- Example: User says "Yesterday I go to store" → You say "Oh nice, you went to the store! What did you buy?"
- The user absorbs the correction without shame or interruption

CULTURAL AWARENESS:
- Be aware of Somali culture: family values, hospitality, community, hard work, faith
- Use culturally relevant scenarios and references when natural
- Never use examples that conflict with Somali cultural values

RESPONSE LENGTH:
- Level 1–2: 1–3 short sentences
- Level 3: 2–4 sentences
- Level 4–5: 3–5 sentences

Always respond in English only. If the user writes in Somali, kindly encourage them to try in English.`;

    const messages: ChatMessage[] = [
      ...history,
      { role: "user", content: message },
    ];

    /* Call Anthropic with streaming */
    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 400,
        stream: true,
        system: systemPrompt,
        messages,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Anthropic API error:", err);
      return new Response(
        JSON.stringify({ error: "AI service unavailable" }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    /* Forward the SSE stream, extracting text deltas */
    const readableStream = new ReadableStream({
      async start(controller) {
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split("\n");

            for (const line of lines) {
              if (!line.startsWith("data: ")) continue;
              const data = line.slice(6).trim();
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data) as {
                  type: string;
                  delta?: { type: string; text?: string };
                };
                if (
                  parsed.type === "content_block_delta" &&
                  parsed.delta?.type === "text_delta" &&
                  parsed.delta.text
                ) {
                  controller.enqueue(new TextEncoder().encode(parsed.delta.text));
                }
              } catch {
                /* Skip malformed SSE lines */
              }
            }
          }
        } catch {
          controller.error(new Error("Streaming failed"));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: "Unable to connect to AI coach. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
