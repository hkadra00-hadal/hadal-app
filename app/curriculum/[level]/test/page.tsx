'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  isTestUnlocked,
  canRetakeTest,
  getTimeUntilRetake,
  saveTestScore,
  getLevelProgress,
} from '@/app/lib/curriculum/progress'
import { preloadLevel, getFinalTestData } from '@/app/lib/curriculum/index'
import type { FinalTest, QuizQuestion } from '@/app/lib/curriculum/types'

type AnswerState = {
  selected: string
  submitted: boolean
  correct: boolean
}

function Countdown({ ms }: { ms: number }) {
  const [remaining, setRemaining] = useState(ms)

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1000) {
          clearInterval(interval)
          return 0
        }
        return prev - 1000
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const hours = Math.floor(remaining / 3600000)
  const minutes = Math.floor((remaining % 3600000) / 60000)
  const seconds = Math.floor((remaining % 60000) / 1000)

  return (
    <span className="font-mono font-bold text-deep-brown">
      {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </span>
  )
}

export default function FinalTestPage() {
  const params = useParams()
  const router = useRouter()
  const levelNum = Number(params.level)

  const [test, setTest] = useState<FinalTest | null>(null)
  const [canTake, setCanTake] = useState(false)
  const [cooldownMs, setCooldownMs] = useState(0)
  const [previouslyPassed, setPreviouslyPassed] = useState(false)
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<AnswerState[]>([])
  const [inputValue, setInputValue] = useState('')
  const [testDone, setTestDone] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    if (isNaN(levelNum)) { router.replace('/curriculum/1'); return }
    if (!isTestUnlocked(levelNum)) { router.replace(`/curriculum/${levelNum}`); return }

    preloadLevel(levelNum).then(() => {
      const data = getFinalTestData(levelNum)
      if (!data) { router.replace(`/curriculum/${levelNum}`); return }

      setTest(data)
      setAnswers(data.questions.map(() => ({ selected: '', submitted: false, correct: false })))

      const lp = getLevelProgress(levelNum)
      setPreviouslyPassed(lp.testPassed)
      const canDo = canRetakeTest(levelNum)
      setCanTake(canDo)
      if (!canDo) {
        setCooldownMs(getTimeUntilRetake(levelNum))
      }
    })
  }, [levelNum, router])

  if (!test) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sky-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // Cooldown screen
  if (!canTake && !testDone) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-sand border-2 border-sandy-brown/30 flex items-center justify-center mx-auto mb-6">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="12" stroke="#6B4C2A" strokeWidth="2" />
              <path d="M16 10V16L20 18" stroke="#6B4C2A" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-deep-brown mb-2" lang="so">Sugi karta</h1>
          <p className="text-deep-brown/60 mb-6" lang="en">Please wait before retaking the test</p>
          <div className="bg-sand rounded-2xl p-6 mb-6">
            <p className="text-sm text-deep-brown/60 mb-2" lang="so">Waqtiga hartay:</p>
            <Countdown ms={cooldownMs} />
          </div>
          <p className="text-sm text-deep-brown/60 leading-relaxed" lang="so">
            Isticmaal waqtigan si aad dib ugu eegto casharrada. Imtixaanka xiga waxaad u baahan tahay 70%.
          </p>
          <p className="text-xs text-deep-brown/40 mt-1" lang="en">
            Use this time to review your lessons. You need 70% to pass the final test.
          </p>
          <Link
            href={`/curriculum/${levelNum}`}
            className="mt-6 inline-block px-6 py-3 bg-sky-blue text-deep-brown font-bold rounded-xl hover:bg-ocean-light active:scale-95"
            style={{ transition: 'opacity 0.2s, transform 0.2s' }}
          >
            <span lang="so">Casharrada Dib u Eeg</span>
          </Link>
        </div>
      </div>
    )
  }

  const question = test.questions[currentQ]
  const currentAnswer = answers[currentQ]
  const passed = score >= 70

  // Results screen
  if (testDone) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {passed ? (
            <>
              {/* Certificate card */}
              <div className="bg-deep-brown text-white rounded-3xl p-8 mb-6 shadow-[0_8px_40px_rgba(107,76,42,0.3)]">
                <div className="w-20 h-20 rounded-full bg-sky-blue mx-auto flex items-center justify-center mb-4">
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <path d="M18 3L21.6 10.9L30 12.1L24 18L25.7 26.3L18 22.4L10.3 26.3L12 18L6 12.1L14.4 10.9L18 3Z" fill="#6B4C2A" />
                  </svg>
                </div>
                <h1 className="font-display text-3xl font-bold mb-2" lang="so">Hambalyo!</h1>
                <p className="text-white/70 mb-4" lang="en">You passed Level {levelNum}!</p>
                <div className="text-5xl font-bold font-display mb-2">{score}%</div>
                <p className="text-white/60 text-sm">
                  {answers.filter((a) => a.correct).length}/{test.questions.length} correct
                </p>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-xs text-white/50 uppercase tracking-wide">Certificate of Completion</p>
                  <p className="text-sm mt-1">Heer {levelNum} — {test.title.so}</p>
                </div>
              </div>

              <p className="text-sm text-deep-brown/70 leading-relaxed mb-6" lang="so">
                Aad baad u wanaagsan tahay! Heerka {levelNum + 1} hadda wuu furmay. Sii wad safarkaaada.
              </p>
              <p className="text-xs text-deep-brown/50 mb-6" lang="en">
                Level {levelNum + 1} is now unlocked. Keep going — you are doing great!
              </p>

              <div className="flex gap-3">
                <Link
                  href="/dashboard"
                  className="flex-1 py-3 bg-sand text-deep-brown font-semibold rounded-xl border border-sandy-brown/30 text-center hover:border-sandy-brown"
                  style={{ transition: 'opacity 0.2s' }}
                >
                  Dashboard
                </Link>
                {levelNum < 15 && (
                  <Link
                    href={`/curriculum/${levelNum + 1}`}
                    className="flex-1 py-3 bg-sky-blue text-deep-brown font-bold rounded-xl text-center hover:bg-ocean-light active:scale-95"
                    style={{ transition: 'opacity 0.2s, transform 0.2s' }}
                  >
                    <span lang="so">Heerka Xiga</span>
                    <span className="block text-xs font-normal opacity-70" lang="en">Level {levelNum + 1}</span>
                  </Link>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-sand border-2 border-sandy-brown/30 flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 10V18M16 22v2" stroke="#6B4C2A" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="16" cy="16" r="12" stroke="#6B4C2A" strokeWidth="2" />
                </svg>
              </div>
              <h1 className="font-display text-2xl font-bold text-deep-brown mb-2" lang="so">Ku celi!</h1>
              <p className="text-deep-brown/60 mb-1" lang="en">Keep practicing — you got this!</p>
              <div className="my-6">
                <span className="font-display text-5xl font-bold text-deep-brown">{score}%</span>
                <p className="text-deep-brown/50 mt-1 text-sm">You need 70% to pass</p>
              </div>
              <p className="text-sm text-deep-brown/70 leading-relaxed mb-6" lang="so">
                Ha niyad jabsan! Waxaad u baahan tahay 70% si aad u guulaysato. Dib ugu noqo casharrada oo ku celi 24 saac gudahood.
              </p>
              <Link
                href={`/curriculum/${levelNum}`}
                className="inline-block px-6 py-3 bg-sky-blue text-deep-brown font-bold rounded-xl hover:bg-ocean-light active:scale-95"
                style={{ transition: 'opacity 0.2s, transform 0.2s' }}
              >
                <span lang="so">Casharrada Dib u Eeg</span>
              </Link>
            </>
          )}
        </div>
      </div>
    )
  }

  // Test question screen
  function submitAnswer(value: string) {
    const correct = value.trim().toLowerCase() === question.answer.trim().toLowerCase()
    const updated = [...answers]
    updated[currentQ] = { selected: value, submitted: true, correct }
    setAnswers(updated)
  }

  function handleOptionClick(opt: string) {
    if (currentAnswer.submitted) return
    submitAnswer(opt)
  }

  function handleInputSubmit() {
    if (!inputValue.trim() || currentAnswer.submitted) return
    submitAnswer(inputValue.trim())
    setInputValue('')
  }

  function nextQuestion() {
    if (!test) return
    if (currentQ + 1 < test.questions.length) {
      setCurrentQ(currentQ + 1)
      setInputValue('')
    } else {
      const correctCount = answers.filter((a) => a.correct).length
      const pct = Math.round((correctCount / test.questions.length) * 100)
      setScore(pct)
      saveTestScore(levelNum, pct)
      setTestDone(true)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-sandy-brown/20 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <Link
            href={`/curriculum/${levelNum}`}
            className="text-deep-brown/60 hover:text-deep-brown"
            style={{ transition: 'opacity 0.2s' }}
            aria-label="Back"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12 4L7 10L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <div>
                <span className="text-sm font-bold text-deep-brown" lang="so">{test.title.so}</span>
                <span className="ml-2 px-2 py-0.5 bg-deep-brown/10 text-deep-brown text-xs rounded-full">Final Test</span>
              </div>
              <span className="text-xs text-deep-brown/50">
                {currentQ + 1} / {test.questions.length}
              </span>
            </div>
            <div className="h-2 bg-sandy-brown/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-deep-brown rounded-full"
                style={{ width: `${(currentQ / test.questions.length) * 100}%`, transition: 'width 0.4s' }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-sandy-brown/20 rounded-2xl p-6 shadow-[0_4px_24px_rgba(107,76,42,0.08)]">
          <div className="mb-6">
            <p className="text-xs font-semibold text-deep-brown/40 uppercase tracking-wide mb-3">
              {question.type === 'multiple-choice' ? 'Multiple Choice' :
               question.type === 'fill-blank' ? 'Fill in the Blank' : 'Translate'}
            </p>
            <p className="font-bold text-deep-brown text-lg leading-relaxed" lang="so">{question.soQuestion}</p>
            <p className="text-sm text-deep-brown/60 mt-1" lang="en">{question.enQuestion}</p>
          </div>

          {question.type === 'multiple-choice' && question.options && (
            <div className="grid grid-cols-1 gap-2 mb-4">
              {question.options.map((opt) => {
                let btnStyle = 'bg-sand border-sandy-brown/30 hover:border-sandy-brown'
                if (currentAnswer.submitted) {
                  if (opt === question.answer) btnStyle = 'bg-sky-blue/30 border-sky-blue'
                  else if (opt === currentAnswer.selected && opt !== question.answer)
                    btnStyle = 'bg-red-50 border-red-300'
                }
                return (
                  <button
                    key={opt}
                    onClick={() => handleOptionClick(opt)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm text-deep-brown ${btnStyle}`}
                    style={{ transition: 'opacity 0.15s' }}
                    disabled={currentAnswer.submitted}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          )}

          {(question.type === 'fill-blank' || question.type === 'translate') && (
            <div className="mb-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleInputSubmit() }}
                disabled={currentAnswer.submitted}
                placeholder="Jawaabtaada..."
                className={`
                  w-full px-4 py-3 rounded-xl border text-sm text-deep-brown
                  ${currentAnswer.submitted
                    ? currentAnswer.correct ? 'bg-sky-blue/20 border-sky-blue' : 'bg-red-50 border-red-300'
                    : 'bg-white border-sandy-brown/40 focus:border-sky-blue'
                  }
                  focus:outline-none
                `}
              />
              {!currentAnswer.submitted && (
                <button
                  onClick={handleInputSubmit}
                  className="mt-2 px-4 py-2 bg-sky-blue text-deep-brown text-sm font-semibold rounded-xl hover:bg-ocean-light active:scale-95"
                  style={{ transition: 'opacity 0.2s, transform 0.2s' }}
                >
                  Hubi / Submit
                </button>
              )}
            </div>
          )}

          {currentAnswer.submitted && (
            <div className={`p-3 rounded-xl mb-4 ${currentAnswer.correct ? 'bg-sky-blue/10 border border-sky-blue/30' : 'bg-red-50 border border-red-200'}`}>
              <p className={`text-sm font-semibold ${currentAnswer.correct ? 'text-sky-blue' : 'text-red-600'}`}>
                {currentAnswer.correct ? 'Sax! / Correct!' : `Khalad. Jawaabta saxda ah: ${question.answer}`}
              </p>
              <p className="text-xs text-deep-brown/70 mt-1" lang="so">{question.soExplanation}</p>
              <p className="text-xs text-deep-brown/50" lang="en">{question.enExplanation}</p>
            </div>
          )}

          {currentAnswer.submitted && (
            <button
              onClick={nextQuestion}
              className="w-full py-3 bg-deep-brown text-white font-bold rounded-xl hover:bg-deep-brown/90 active:scale-95"
              style={{ transition: 'opacity 0.2s, transform 0.2s' }}
            >
              {currentQ + 1 < test.questions.length ? (
                <><span lang="so">Su&apos;aasha Xiga</span><span className="block text-xs font-normal opacity-70" lang="en">Next Question</span></>
              ) : (
                <><span lang="so">Natiijada Eeg</span><span className="block text-xs font-normal opacity-70" lang="en">See Results</span></>
              )}
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
