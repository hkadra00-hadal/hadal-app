'use client'

import { useState, useRef, useEffect } from 'react'

interface LessonContext {
  level: number
  lessonNumber: number
  lessonTitle: string
  vocabularyTopics: string[]
  grammarTopics: string[]
  currentExerciseType?: string
}

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface Props {
  lessonContext: LessonContext
}

export default function AILessonSidebar({ lessonContext }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Assalamu Alaikum! I am Macallin, your AI lesson helper. I am here to help you with Lesson ${lessonContext.lessonNumber}: "${lessonContext.lessonTitle}". Ask me anything about the vocabulary, grammar, or exercises.`,
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Open by default on desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    if (mq.matches) setIsOpen(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  async function sendMessage() {
    const text = input.trim()
    if (!text || isLoading) return

    const userMsg: ChatMessage = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    const history = messages.slice(1) // exclude the initial greeting

    let assistantText = ''
    const placeholder: ChatMessage = { role: 'assistant', content: '' }
    setMessages((prev) => [...prev, placeholder])

    try {
      const res = await fetch('/api/lesson-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          lessonContext,
          history,
        }),
      })

      if (!res.body) throw new Error('No stream')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const parsed = JSON.parse(line.slice(6))
              if (parsed.type === 'delta') {
                assistantText += parsed.text
                setMessages((prev) => {
                  const updated = [...prev]
                  updated[updated.length - 1] = {
                    role: 'assistant',
                    content: assistantText,
                  }
                  return updated
                })
              }
            } catch {
              // Skip malformed lines
            }
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = {
          role: 'assistant',
          content: 'Waxaa jirtay cilad. Please try again. / There was an error. Please try again.',
        }
        return updated
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-sky-blue text-deep-brown font-bold shadow-[0_4px_24px_rgba(107,76,42,0.2)] flex items-center justify-center"
        style={{ transition: 'opacity 0.2s, transform 0.2s' }}
        aria-label={isOpen ? 'Close AI helper' : 'Open AI helper'}
      >
        {isOpen ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4L16 16M16 4L4 16" stroke="#6B4C2A" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="9" stroke="#6B4C2A" strokeWidth="2" />
            <path d="M11 7v5M11 14.5v.5" stroke="#6B4C2A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {/* Sidebar / slide-up panel */}
      <div
        className={`
          fixed z-40
          lg:relative lg:w-80 lg:flex-shrink-0
          ${isOpen ? 'bottom-0 right-0 w-full lg:block' : 'hidden lg:hidden'}
        `}
      >
        <div
          className="
            bg-white border border-sandy-brown/30 rounded-t-2xl lg:rounded-2xl
            shadow-[0_-4px_32px_rgba(107,76,42,0.12)] lg:shadow-[0_4px_32px_rgba(107,76,42,0.12)]
            flex flex-col
            h-[70vh] lg:h-[calc(100vh-8rem)] lg:sticky lg:top-8
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-sandy-brown/20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-sky-blue flex items-center justify-center flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="5" r="3" fill="#6B4C2A" />
                  <path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#6B4C2A" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-deep-brown font-display">Macallin AI</p>
                <p className="text-xs text-deep-brown/50" lang="en">Lesson Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-1 text-deep-brown/40 hover:text-deep-brown"
              style={{ transition: 'opacity 0.2s' }}
              aria-label="Close"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`
                    max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed
                    ${msg.role === 'user'
                      ? 'bg-sky-blue text-deep-brown rounded-br-sm'
                      : 'bg-sand text-deep-brown rounded-bl-sm'
                    }
                  `}
                >
                  {msg.content || (
                    <span className="flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-deep-brown/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-deep-brown/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-deep-brown/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-sandy-brown/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') sendMessage() }}
                placeholder="Su'aal weydii... / Ask a question..."
                disabled={isLoading}
                className="
                  flex-1 px-3 py-2 rounded-xl border border-sandy-brown/30
                  bg-sand text-deep-brown text-sm placeholder:text-deep-brown/40
                  focus:outline-none focus:border-sky-blue
                  disabled:opacity-50
                "
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                className="
                  w-10 h-10 rounded-xl bg-sky-blue flex items-center justify-center flex-shrink-0
                  hover:bg-ocean-light active:scale-95
                  disabled:opacity-40 disabled:cursor-not-allowed
                "
                style={{ transition: 'opacity 0.2s, transform 0.2s' }}
                aria-label="Send"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8L14 8M9 3L14 8L9 13" stroke="#6B4C2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
