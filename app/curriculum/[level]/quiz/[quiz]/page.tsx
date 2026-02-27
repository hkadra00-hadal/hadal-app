'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { isQuizUnlocked, saveQuizScore, getLevelProgress } from '@/app/lib/curriculum/progress'
import { preloadLevel, getQuizData } from '@/app/lib/curriculum/index'
import type { Quiz, QuizQuestion } from '@/app/lib/curriculum/types'

type AnswerState = {
  selected: string
  submitted: boolean
  correct: boolean
}

// Strip punctuation + lowercase so "Goodbye!" === "goodbye"
function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/[.,!?;:'"()\-]/g, '').replace(/\s+/g, ' ').trim()
}

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const levelNum = Number(params.level)
  const quizNum = Number(params.quiz)

  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<AnswerState[]>([])
  const [inputValue, setInputValue] = useState('')
  const [quizDone, setQuizDone] = useState(false)
  const [score, setScore] = useState(0)
  const [prevBest, setPrevBest] = useState<number | undefined>(undefined)

  useEffect(() => {
    if (isNaN(levelNum) || isNaN(quizNum)) {
      router.replace('/curriculum/1')
      return
    }
    if (!isQuizUnlocked(levelNum, quizNum)) {
      router.replace(`/curriculum/${levelNum}`)
      return
    }
    preloadLevel(levelNum).then(() => {
      const data = getQuizData(levelNum, quizNum)
      if (!data) {
        router.replace(`/curriculum/${levelNum}`)
        return
      }
      setQuiz(data)
      setAnswers(data.questions.map(() => ({ selected: '', submitted: false, correct: false })))
      const lp = getLevelProgress(levelNum)
      setPrevBest(lp.quizScores[quizNum])
    })
  }, [levelNum, quizNum, router])

  if (!quiz) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sky-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const question = quiz.questions[currentQ]
  const currentAnswer = answers[currentQ]

  function submitAnswer(value: string) {
    const correct = normalize(value) === normalize(question.answer)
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
    if (!quiz) return
    if (currentQ + 1 < quiz.questions.length) {
      setCurrentQ(currentQ + 1)
      setInputValue('')
    } else {
      // Calculate score
      const correctCount = answers.filter((a) => a.correct).length
      const pct = Math.round((correctCount / quiz.questions.length) * 100)
      setScore(pct)
      saveQuizScore(levelNum, quizNum, pct)
      setQuizDone(true)
    }
  }

  const passed = score >= 60

  if (quizDone) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 ${passed ? 'bg-sky-blue' : 'bg-sandy-brown/20'}`}>
            {passed ? (
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M8 24L20 36L40 12" stroke="#6B4C2A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M24 16V26M24 32v2" stroke="#6B4C2A" strokeWidth="4" strokeLinecap="round" />
                <circle cx="24" cy="24" r="20" stroke="#6B4C2A" strokeWidth="3" />
              </svg>
            )}
          </div>

          <h1 className="font-display text-3xl font-bold text-deep-brown mb-2" lang="so">
            {passed ? 'Hambalyo!' : 'Ku celi!'}
          </h1>
          <p className="text-deep-brown/60 mb-1" lang="en">
            {passed ? 'You passed the quiz!' : 'You can try again!'}
          </p>

          <div className="my-8">
            <span className="font-display text-6xl font-bold text-deep-brown">{score}%</span>
            <p className="text-deep-brown/50 mt-1">
              {answers.filter((a) => a.correct).length}/{quiz.questions.length} correct
            </p>
            {prevBest !== undefined && prevBest < score && (
              <p className="text-sky-blue text-sm font-semibold mt-2">
                New best score!
              </p>
            )}
          </div>

          {passed ? (
            <div className="space-y-3">
              <p className="text-sm text-deep-brown/70 leading-relaxed" lang="so">
                Aad baad u wanaagsan tahay! Waxaad dhamaysatay imtixaankan. Haddeer casharrada xiga ayaa kuu furmayaan.
              </p>
              <p className="text-xs text-deep-brown/50" lang="en">
                Excellent! You've passed this quiz. The next set of lessons is now unlocked.
              </p>
              <div className="flex gap-3 mt-6">
                <Link
                  href={`/curriculum/${levelNum}`}
                  className="flex-1 py-3 bg-sky-blue text-deep-brown font-bold rounded-xl text-center hover:bg-ocean-light active:scale-95"
                  style={{ transition: 'opacity 0.2s, transform 0.2s' }}
                >
                  <span lang="so">Sii wad</span>
                  <span className="block text-xs font-normal opacity-70" lang="en">Continue Learning</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-deep-brown/70 leading-relaxed" lang="so">
                Ha niyad jabsan! Ku celi imtixaanka. Waxaad u baahan tahay 60% si aad u guulaysato.
              </p>
              <p className="text-xs text-deep-brown/50" lang="en">
                Don't give up! You need 60% to pass. Review the lessons and try again.
              </p>
              <div className="flex gap-3 mt-6">
                <Link
                  href={`/curriculum/${levelNum}`}
                  className="flex-1 py-3 bg-sand text-deep-brown font-semibold rounded-xl text-center border border-sandy-brown/30 hover:border-sandy-brown"
                  style={{ transition: 'opacity 0.2s' }}
                >
                  <span lang="so">Casharrada dib u eeg</span>
                  <span className="block text-xs font-normal opacity-70" lang="en">Review Lessons</span>
                </Link>
                <button
                  onClick={() => {
                    setCurrentQ(0)
                    setAnswers(quiz.questions.map(() => ({ selected: '', submitted: false, correct: false })))
                    setQuizDone(false)
                    setScore(0)
                    setInputValue('')
                  }}
                  className="flex-1 py-3 bg-sky-blue text-deep-brown font-bold rounded-xl hover:bg-ocean-light active:scale-95"
                  style={{ transition: 'opacity 0.2s, transform 0.2s' }}
                >
                  <span lang="so">Ku celi</span>
                  <span className="block text-xs font-normal opacity-70" lang="en">Retry Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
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
              <span className="text-sm font-semibold text-deep-brown" lang="so">
                {quiz.title.so}
              </span>
              <span className="text-xs text-deep-brown/50">
                {currentQ + 1} / {quiz.questions.length}
              </span>
            </div>
            <div className="h-2 bg-sandy-brown/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-blue rounded-full"
                style={{ width: `${((currentQ) / quiz.questions.length) * 100}%`, transition: 'width 0.4s' }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-sandy-brown/20 rounded-2xl p-6 shadow-[0_4px_24px_rgba(107,76,42,0.08)]">
          {/* Question */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-deep-brown/40 uppercase tracking-wide mb-3">
              {question.type === 'multiple-choice' ? 'Multiple Choice' :
               question.type === 'fill-blank' ? 'Fill in the Blank' :
               'Translate'}
            </p>
            <p className="font-bold text-deep-brown text-lg leading-relaxed" lang="so">
              {question.soQuestion}
            </p>
            <p className="text-sm text-deep-brown/60 mt-1" lang="en">
              {question.enQuestion}
            </p>
          </div>

          {/* Answer area */}
          {question.type === 'multiple-choice' && question.options && (
            <div className="grid grid-cols-1 gap-2 mb-4">
              {question.options.map((opt) => {
                let btnStyle = 'bg-sand border-sandy-brown/30 hover:border-sandy-brown'
                if (currentAnswer.submitted) {
                  if (opt === question.answer) btnStyle = 'bg-sky-blue/30 border-sky-blue'
                  else if (opt === currentAnswer.selected && opt !== question.answer)
                    btnStyle = 'bg-red-50 border-red-300'
                } else if (currentAnswer.selected === opt) {
                  btnStyle = 'bg-ocean-light/30 border-ocean-light'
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
                placeholder={question.type === 'fill-blank' ? 'Buuxi meeshaas banaan...' : 'Turjum...'}
                className={`
                  w-full px-4 py-3 rounded-xl border text-sm text-deep-brown
                  ${currentAnswer.submitted
                    ? currentAnswer.correct
                      ? 'bg-sky-blue/20 border-sky-blue'
                      : 'bg-red-50 border-red-300'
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

          {/* Feedback */}
          {currentAnswer.submitted && (
            <div
              className={`p-3 rounded-xl mb-4 ${currentAnswer.correct ? 'bg-sky-blue/10 border border-sky-blue/30' : 'bg-red-50 border border-red-200'}`}
            >
              <p className={`text-sm font-semibold ${currentAnswer.correct ? 'text-sky-blue' : 'text-red-600'}`}>
                {currentAnswer.correct
                  ? 'Sax! / Correct!'
                  : `Khalad. Jawaabta saxda ah: ${question.answer}`}
              </p>
              <p className="text-xs text-deep-brown/70 mt-1" lang="so">{question.soExplanation}</p>
              <p className="text-xs text-deep-brown/50" lang="en">{question.enExplanation}</p>
            </div>
          )}

          {/* Next button */}
          {currentAnswer.submitted && (
            <button
              onClick={nextQuestion}
              className="w-full py-3 bg-deep-brown text-white font-bold rounded-xl hover:bg-deep-brown/90 active:scale-95"
              style={{ transition: 'opacity 0.2s, transform 0.2s' }}
            >
              {currentQ + 1 < quiz.questions.length ? (
                <>
                  <span lang="so">Su&apos;aasha Xiga</span>
                  <span className="block text-xs font-normal opacity-70" lang="en">Next Question</span>
                </>
              ) : (
                <>
                  <span lang="so">Natiijada Eeg</span>
                  <span className="block text-xs font-normal opacity-70" lang="en">See Results</span>
                </>
              )}
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
