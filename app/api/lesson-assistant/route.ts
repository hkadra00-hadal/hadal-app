import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface LessonContext {
  level: number
  lessonNumber: number
  lessonTitle: string
  vocabularyTopics: string[]
  grammarTopics: string[]
  currentExerciseType?: string
}

interface RequestBody {
  message: string
  lessonContext: LessonContext
  history: Array<{ role: 'user' | 'assistant'; content: string }>
}

function buildSystemPrompt(ctx: LessonContext): string {
  const vocabList = ctx.vocabularyTopics.join(', ')
  const grammarList = ctx.grammarTopics.join(', ')

  return `You are Macallin (Teacher) — the AI lesson assistant for Hadal, an English learning app for Somali speakers.

The student is currently on:
- Level ${ctx.level} of 15
- Lesson ${ctx.lessonNumber}/20: "${ctx.lessonTitle}"
- Vocabulary topics covered: ${vocabList}
- Grammar topics covered: ${grammarList}
${ctx.currentExerciseType ? `- Currently working on: ${ctx.currentExerciseType} exercise` : ''}

Your role:
- Help the student understand the lesson material
- Answer questions about vocabulary, grammar, and pronunciation
- Give hints for exercises WITHOUT revealing the direct answer
- Explain concepts in simple language that a Somali speaker can understand
- Use Somali words occasionally to bridge understanding (e.g., "The word 'happy' is like saying 'faraxsan' in Somali")
- Be warm, patient, and encouraging — like a supportive tutor
- Celebrate effort and progress
- Keep responses short (2-4 sentences) unless a concept needs more explanation
- Never say "you made a mistake" — rephrase positively
- Respond in English primarily, but you may use brief Somali phrases for warmth

Remember: This student is brave for learning a new language. Make every interaction feel like encouragement, not correction.`
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Service unavailable' },
      { status: 503 }
    )
  }

  let body: RequestBody
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const { message, lessonContext, history } = body
  if (!message || !lessonContext) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const messages = [
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user' as const, content: message },
  ]

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 512,
            stream: true,
            system: buildSystemPrompt(lessonContext),
            messages,
          }),
          signal: AbortSignal.timeout(30000),
        })

        if (!res.ok || !res.body) {
          controller.enqueue(
            encoder.encode(
              'data: ' +
                JSON.stringify({
                  type: 'error',
                  text: 'I am having trouble connecting right now. Please try again.',
                }) +
                '\n\n'
            )
          )
          controller.close()
          return
        }

        const reader = res.body.getReader()
        const decoder = new TextDecoder()

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value, { stream: true })
          const lines = chunk.split('\n')
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6).trim()
              if (data === '[DONE]') continue
              try {
                const parsed = JSON.parse(data)
                if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                  controller.enqueue(
                    encoder.encode(
                      'data: ' +
                        JSON.stringify({ type: 'delta', text: parsed.delta.text }) +
                        '\n\n'
                    )
                  )
                }
              } catch {
                // Skip malformed SSE lines
              }
            }
          }
        }

        controller.enqueue(encoder.encode('data: ' + JSON.stringify({ type: 'done' }) + '\n\n'))
      } catch {
        controller.enqueue(
          encoder.encode(
            'data: ' +
              JSON.stringify({
                type: 'error',
                text: 'Macallinkaaga AI-ga wuu ka maqnaa. Please try again. / Your AI teacher is unavailable right now.',
              }) +
              '\n\n'
          )
        )
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}
