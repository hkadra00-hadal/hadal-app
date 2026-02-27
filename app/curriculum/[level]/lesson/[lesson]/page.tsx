'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  isLessonUnlocked,
  markLessonComplete,
  getLevelProgress,
} from '@/app/lib/curriculum/progress'
import { preloadLevel, getLessonData } from '@/app/lib/curriculum/index'
import type { Lesson, Exercise } from '@/app/lib/curriculum/types'
import AILessonSidebar from '@/app/components/AILessonSidebar'

// Strip punctuation and lowercase before comparing — so "Goodbye!" === "goodbye"
function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/[.,!?;:'"()\-]/g, '').replace(/\s+/g, ' ').trim()
}

// --- Exercise components ---

function FillBlankExercise({
  exercise,
  onScore,
}: {
  exercise: Extract<Exercise, { type: 'fill-blank' }>
  onScore: (correct: number, total: number) => void
}) {
  const [answers, setAnswers] = useState<string[]>(exercise.items.map(() => ''))
  const [checked, setChecked] = useState(false)
  const [showError, setShowError] = useState(false)

  function check() {
    if (answers.some((a) => a === '')) {
      setShowError(true)
      return
    }
    setShowError(false)
    setChecked(true)
    const correct = exercise.items.filter((item, i) => answers[i] === item.answer).length
    onScore(correct, exercise.items.length)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-deep-brown" lang="so">{exercise.instruction.so}</p>
      <p className="text-xs text-deep-brown/60" lang="en">{exercise.instruction.en}</p>
      {exercise.items.map((item, i) => {
        const correct = checked ? answers[i] === item.answer : null
        const parts = item.sentence.split('___')
        return (
          <div key={i} className="bg-sand rounded-xl p-3">
            <div className="flex flex-wrap items-center gap-1 text-sm text-deep-brown">
              <span>{parts[0]}</span>
              <select
                value={answers[i]}
                onChange={(e) => {
                  const next = [...answers]
                  next[i] = e.target.value
                  setAnswers(next)
                }}
                disabled={checked}
                className={`
                  px-2 py-0.5 rounded-lg border text-sm
                  ${correct === true ? 'bg-sky-blue/30 border-sky-blue' : correct === false ? 'bg-red-50 border-red-300' : 'bg-white border-sandy-brown/40'}
                  focus:outline-none
                `}
              >
                <option value="">--</option>
                {item.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <span>{parts[1]}</span>
            </div>
            {checked && correct === false && (
              <p className="text-xs text-red-600 mt-1">
                Correct: <strong>{item.answer}</strong>
              </p>
            )}
          </div>
        )
      })}
      {!checked && (
        <>
          <button
            onClick={check}
            className="px-4 py-2 bg-sky-blue text-deep-brown text-sm font-semibold rounded-xl hover:bg-ocean-light active:scale-95"
            style={{ transition: 'opacity 0.2s, transform 0.2s' }}
          >
            Hubi / Check
          </button>
          {showError && (
            <p className="text-xs font-semibold mt-1" style={{ color: '#C0392B' }}>
              Dhammaan dooro. / Please select all answers first.
            </p>
          )}
        </>
      )}
    </div>
  )
}

function MatchExercise({
  exercise,
  onScore,
}: {
  exercise: Extract<Exercise, { type: 'match' }>
  onScore: (correct: number, total: number) => void
}) {
  const [selected, setSelected] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)
  const [showError, setShowError] = useState(false)
  // Shuffle once on mount only
  const [soOptions] = useState(() => [...exercise.pairs].sort(() => Math.random() - 0.5))

  function check() {
    const allMatched = exercise.pairs.every((p) => !!selected[p.en])
    if (!allMatched) {
      setShowError(true)
      return
    }
    setShowError(false)
    setChecked(true)
    const correct = exercise.pairs.filter((p) => selected[p.en] === p.so).length
    onScore(correct, exercise.pairs.length)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-deep-brown" lang="so">{exercise.instruction.so}</p>
      <p className="text-xs text-deep-brown/60" lang="en">{exercise.instruction.en}</p>
      <div className="space-y-2">
        {exercise.pairs.map((pair) => {
          const isCorrect = checked ? selected[pair.en] === pair.so : null
          return (
            <div key={pair.en} className="flex items-center gap-3">
              <span className="flex-1 text-sm text-deep-brown bg-sand px-3 py-2 rounded-xl">{pair.en}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="#C4A882" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <select
                value={selected[pair.en] ?? ''}
                onChange={(e) => setSelected((prev) => ({ ...prev, [pair.en]: e.target.value }))}
                disabled={checked}
                className={`
                  flex-1 px-3 py-2 rounded-xl border text-sm
                  ${isCorrect === true ? 'bg-sky-blue/20 border-sky-blue' : isCorrect === false ? 'bg-red-50 border-red-300' : 'bg-white border-sandy-brown/40'}
                  focus:outline-none
                `}
              >
                <option value="">--</option>
                {soOptions.map((p) => (
                  <option key={p.so} value={p.so}>{p.so}</option>
                ))}
              </select>
            </div>
          )
        })}
      </div>
      {!checked && (
        <>
          <button
            onClick={check}
            className="px-4 py-2 bg-sky-blue text-deep-brown text-sm font-semibold rounded-xl hover:bg-ocean-light active:scale-95"
            style={{ transition: 'opacity 0.2s, transform 0.2s' }}
          >
            Hubi / Check
          </button>
          {showError && (
            <p className="text-xs font-semibold mt-1" style={{ color: '#C0392B' }}>
              Dhammaan waxyaabaha u hurdee. / Please match all pairs first.
            </p>
          )}
        </>
      )}
    </div>
  )
}

function TranslateExercise({
  exercise,
  onScore,
}: {
  exercise: Extract<Exercise, { type: 'translate' }>
  onScore: (correct: number, total: number) => void
}) {
  const [answers, setAnswers] = useState<string[]>(exercise.items.map(() => ''))
  const [checked, setChecked] = useState(false)
  const [showError, setShowError] = useState(false)

  function check() {
    if (answers.some((a) => !a.trim())) {
      setShowError(true)
      return
    }
    setShowError(false)
    setChecked(true)
    // normalize: strip punctuation + lowercase before comparing
    const correct = exercise.items.filter(
      (item, i) => normalize(answers[i]) === normalize(item.answer)
    ).length
    onScore(correct, exercise.items.length)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-deep-brown" lang="so">{exercise.instruction.so}</p>
      <p className="text-xs text-deep-brown/60" lang="en">{exercise.instruction.en}</p>
      {exercise.items.map((item, i) => {
        const correct = checked
          ? normalize(answers[i]) === normalize(item.answer)
          : null
        return (
          <div key={i} className="space-y-1">
            <p className="text-sm text-deep-brown bg-sand px-3 py-2 rounded-xl">
              <span className="text-xs text-deep-brown/40 mr-2">{item.lang === 'so' ? 'SO' : 'EN'}</span>
              {item.source}
            </p>
            <input
              type="text"
              value={answers[i]}
              onChange={(e) => {
                const next = [...answers]
                next[i] = e.target.value
                setAnswers(next)
              }}
              disabled={checked}
              placeholder={item.lang === 'so' ? 'Turjum Ingiriisiga...' : 'Turjum Soomaaliga...'}
              className={`
                w-full px-3 py-2 rounded-xl border text-sm
                ${correct === true ? 'bg-sky-blue/20 border-sky-blue' : correct === false ? 'bg-red-50 border-red-300' : 'bg-white border-sandy-brown/40'}
                focus:outline-none focus:border-sky-blue
              `}
            />
            {checked && correct === false && (
              <p className="text-xs text-red-600">Answer: <strong>{item.answer}</strong></p>
            )}
          </div>
        )
      })}
      {!checked && (
        <>
          <button
            onClick={check}
            className="px-4 py-2 bg-sky-blue text-deep-brown text-sm font-semibold rounded-xl hover:bg-ocean-light active:scale-95"
            style={{ transition: 'opacity 0.2s, transform 0.2s' }}
          >
            Hubi / Check
          </button>
          {showError && (
            <p className="text-xs font-semibold mt-1" style={{ color: '#C0392B' }}>
              Dhammaan buuxi. / Please fill in all answers first.
            </p>
          )}
        </>
      )}
    </div>
  )
}

function ChooseExercise({
  exercise,
  onScore,
}: {
  exercise: Extract<Exercise, { type: 'choose' }>
  onScore: (correct: number, total: number) => void
}) {
  const [selected, setSelected] = useState<number[]>(exercise.items.map(() => -1))
  const [checked, setChecked] = useState(false)
  const [showError, setShowError] = useState(false)

  function check() {
    if (selected.some((s) => s === -1)) {
      setShowError(true)
      return
    }
    setShowError(false)
    setChecked(true)
    const correct = exercise.items.filter((item, i) => selected[i] === item.correct).length
    onScore(correct, exercise.items.length)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-deep-brown" lang="so">{exercise.instruction.so}</p>
      <p className="text-xs text-deep-brown/60" lang="en">{exercise.instruction.en}</p>
      {exercise.items.map((item, i) => (
        <div key={i} className="bg-sand rounded-xl p-3 space-y-2">
          <p className="text-sm text-deep-brown">{item.sentence}</p>
          <div className="grid grid-cols-2 gap-2">
            {item.options.map((opt, j) => {
              let style = 'bg-white border-sandy-brown/30'
              if (checked) {
                if (j === item.correct) style = 'bg-sky-blue/30 border-sky-blue'
                else if (selected[i] === j && j !== item.correct) style = 'bg-red-50 border-red-300'
              } else if (selected[i] === j) {
                style = 'bg-ocean-light/40 border-ocean-light'
              }
              return (
                <button
                  key={j}
                  onClick={() => {
                    if (checked) return
                    const next = [...selected]
                    next[i] = j
                    setSelected(next)
                  }}
                  className={`px-3 py-2 rounded-xl border text-sm text-left text-deep-brown ${style}`}
                  style={{ transition: 'opacity 0.15s' }}
                >
                  {opt}
                </button>
              )
            })}
          </div>
          {checked && (
            <p className="text-xs text-deep-brown/60 italic">{item.explanation}</p>
          )}
        </div>
      ))}
      {!checked && (
        <>
          <button
            onClick={check}
            className="px-4 py-2 bg-sky-blue text-deep-brown text-sm font-semibold rounded-xl hover:bg-ocean-light active:scale-95"
            style={{ transition: 'opacity 0.2s, transform 0.2s' }}
          >
            Hubi / Check
          </button>
          {showError && (
            <p className="text-xs font-semibold mt-1" style={{ color: '#C0392B' }}>
              Su&apos;aal kasta ka jawaab. / Please answer every question first.
            </p>
          )}
        </>
      )}
    </div>
  )
}

function WriteExercise({ exercise }: { exercise: Extract<Exercise, { type: 'write' }> }) {
  const [answers, setAnswers] = useState<string[]>(exercise.prompts.map(() => ''))
  const [submitted, setSubmitted] = useState(false)
  const [showError, setShowError] = useState(false)

  function handleSubmit() {
    if (answers.some((a) => !a.trim())) {
      setShowError(true)
      return
    }
    setShowError(false)
    setSubmitted(true)
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-deep-brown" lang="so">{exercise.instruction.so}</p>
      <p className="text-xs text-deep-brown/60" lang="en">{exercise.instruction.en}</p>
      {exercise.prompts.map((prompt, i) => (
        <div key={i} className="space-y-1">
          <p className="text-sm font-medium text-deep-brown">{prompt.prompt}</p>
          <p className="text-xs text-deep-brown/50 italic">{prompt.hint}</p>
          <textarea
            value={answers[i]}
            onChange={(e) => {
              const next = [...answers]
              next[i] = e.target.value
              setAnswers(next)
            }}
            disabled={submitted}
            rows={2}
            className="w-full px-3 py-2 rounded-xl border border-sandy-brown/40 bg-white text-sm text-deep-brown resize-none focus:outline-none focus:border-sky-blue"
          />
        </div>
      ))}
      {!submitted && (
        <>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-sky-blue text-deep-brown text-sm font-semibold rounded-xl hover:bg-ocean-light active:scale-95"
            style={{ transition: 'opacity 0.2s, transform 0.2s' }}
          >
            Dhamee / Submit
          </button>
          {showError && (
            <p className="text-xs font-semibold mt-1" style={{ color: '#C0392B' }}>
              Dhammaan su&apos;aalaha ka jawaab. / Please answer all prompts first.
            </p>
          )}
        </>
      )}
      {submitted && (
        <p className="text-sm text-sky-blue font-semibold">
          Aad baad u shaqaysay! / Great work! Your writing has been saved.
        </p>
      )}
    </div>
  )
}

// --- Main page ---

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const levelNum = Number(params.level)
  const lessonNum = Number(params.lesson)

  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [exerciseScores, setExerciseScores] = useState<Record<number, { correct: number; total: number }>>({})
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    if (isNaN(levelNum) || isNaN(lessonNum)) {
      router.replace('/curriculum/1')
      return
    }
    if (!isLessonUnlocked(levelNum, lessonNum)) {
      router.replace(`/curriculum/${levelNum}`)
      return
    }
    preloadLevel(levelNum).then(() => {
      const data = getLessonData(levelNum, lessonNum)
      if (!data) {
        router.replace(`/curriculum/${levelNum}`)
        return
      }
      setLesson(data)
      const progress = getLevelProgress(levelNum)
      setCompleted(progress.completedLessons.includes(lessonNum))
    })
  }, [levelNum, lessonNum, router])

  const handleScore = useCallback((exerciseIndex: number, correct: number, total: number) => {
    setExerciseScores((prev) => ({ ...prev, [exerciseIndex]: { correct, total } }))
  }, [])

  function handleMarkComplete() {
    markLessonComplete(levelNum, lessonNum)
    setCompleted(true)
    // Navigate to next lesson or level overview
    if (lessonNum < 20) {
      router.push(`/curriculum/${levelNum}/lesson/${lessonNum + 1}`)
    } else {
      router.push(`/curriculum/${levelNum}`)
    }
  }

  function speakWord(word: string) {
    if (typeof window === 'undefined') return
    const utt = new SpeechSynthesisUtterance(word)
    utt.lang = 'en-US'
    window.speechSynthesis.speak(utt)
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sky-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const lessonContext = {
    level: levelNum,
    lessonNumber: lessonNum,
    lessonTitle: lesson.title.en,
    vocabularyTopics: lesson.vocabulary.slice(0, 5).map((v) => v.en),
    grammarTopics: lesson.grammarNotes.map((g) => g.title.en),
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky header */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-sandy-brown/20">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                href={`/curriculum/${levelNum}`}
                className="flex items-center gap-1 text-deep-brown/60 hover:text-deep-brown text-sm"
                style={{ transition: 'opacity 0.2s' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="hidden sm:block">Level {levelNum}</span>
              </Link>
              <span className="text-deep-brown/20">|</span>
              <span className="text-sm text-deep-brown font-medium">
                Casharka {lessonNum}/20
              </span>
            </div>

            {/* Progress dots */}
            <div className="hidden sm:flex gap-1 flex-1 max-w-48">
              {Array.from({ length: 20 }, (_, i) => {
                const n = i + 1
                const isDone = getLevelProgress(levelNum).completedLessons.includes(n)
                const isCurrent = n === lessonNum
                return (
                  <div
                    key={n}
                    className={`h-1.5 flex-1 rounded-full ${isDone ? 'bg-sky-blue' : isCurrent ? 'bg-sandy-brown' : 'bg-sandy-brown/20'}`}
                  />
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-ocean-light/30 text-deep-brown text-xs font-semibold rounded-full">
                Heer {levelNum}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
        {/* Main content */}
        <main className="flex-1 min-w-0 space-y-8">
          {/* Title */}
          <div>
            <h1 className="font-display text-3xl font-bold text-deep-brown tracking-tight" lang="so">
              {lesson.title.so}
            </h1>
            <p className="text-base text-deep-brown/60 mt-1" lang="en">{lesson.title.en}</p>
            <div className="mt-3 p-3 bg-ocean-light/20 border border-ocean-light/40 rounded-xl">
              <p className="text-sm font-semibold text-deep-brown" lang="so">Ujeedada: {lesson.goal.so}</p>
              <p className="text-xs text-deep-brown/60" lang="en">Goal: {lesson.goal.en}</p>
            </div>
          </div>

          {/* Introduction */}
          <section>
            <h2 className="font-display text-xl font-bold text-deep-brown mb-2" lang="so">Hordhac</h2>
            <p className="text-deep-brown/80 leading-relaxed" lang="so">{lesson.introduction.so}</p>
            <p className="text-sm text-deep-brown/50 leading-relaxed mt-1" lang="en">{lesson.introduction.en}</p>
          </section>

          {/* Explanation */}
          <section>
            <h2 className="font-display text-xl font-bold text-deep-brown mb-2" lang="so">Sharaxaad</h2>
            <p className="text-deep-brown/80 leading-relaxed" lang="so">{lesson.explanation.so}</p>
            <p className="text-sm text-deep-brown/50 leading-relaxed mt-1" lang="en">{lesson.explanation.en}</p>
          </section>

          {/* Vocabulary */}
          <section>
            <h2 className="font-display text-xl font-bold text-deep-brown mb-4" lang="so">Erayada Cusub</h2>
            <p className="text-sm text-deep-brown/50 mb-4" lang="en">New Vocabulary</p>
            <div className="overflow-x-auto rounded-2xl border border-sandy-brown/20">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-sand border-b border-sandy-brown/20">
                    <th className="text-left px-4 py-2 text-deep-brown font-semibold text-xs">English</th>
                    <th className="text-left px-4 py-2 text-deep-brown font-semibold text-xs">Soomaali</th>
                    <th className="text-left px-4 py-2 text-deep-brown font-semibold text-xs">Pronunciation</th>
                    <th className="text-left px-4 py-2 text-deep-brown font-semibold text-xs">Type</th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {lesson.vocabulary.map((word, i) => (
                    <tr key={i} className={`border-b border-sandy-brown/10 ${i % 2 === 0 ? 'bg-white' : 'bg-sand/40'}`}>
                      <td className="px-4 py-2.5 font-semibold text-deep-brown">{word.en}</td>
                      <td className="px-4 py-2.5 text-deep-brown/80">{word.so}</td>
                      <td className="px-4 py-2.5 text-deep-brown/60 font-mono text-xs">{word.phonetic}</td>
                      <td className="px-4 py-2.5 text-deep-brown/40 text-xs italic">{word.pos}</td>
                      <td className="px-2 py-2.5">
                        <button
                          onClick={() => speakWord(word.en)}
                          className="w-7 h-7 rounded-lg bg-sky-blue/20 hover:bg-sky-blue/40 flex items-center justify-center"
                          style={{ transition: 'opacity 0.15s' }}
                          aria-label={`Pronounce ${word.en}`}
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 4H4L7 2V10L4 8H2V4Z" fill="#6B4C2A" />
                            <path d="M8.5 4C9.3 4.8 9.3 7.2 8.5 8" stroke="#6B4C2A" strokeWidth="1.2" strokeLinecap="round" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Example sentences */}
          <section>
            <h2 className="font-display text-xl font-bold text-deep-brown mb-4" lang="so">Jumlado Tusaale ah</h2>
            <p className="text-sm text-deep-brown/50 mb-4" lang="en">Example Sentences</p>
            <div className="space-y-3">
              {lesson.sentences.map((sent, i) => (
                <div key={i} className="flex gap-3 p-3 bg-sand rounded-xl">
                  <span className="w-6 h-6 rounded-full bg-sandy-brown/30 flex items-center justify-center flex-shrink-0 text-xs font-bold text-deep-brown">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-deep-brown">{sent.en}</p>
                    <p className="text-xs text-deep-brown/60">{sent.so}</p>
                  </div>
                  <button
                    onClick={() => speakWord(sent.en)}
                    className="ml-auto w-7 h-7 rounded-lg bg-sky-blue/20 hover:bg-sky-blue/40 flex items-center justify-center flex-shrink-0"
                    style={{ transition: 'opacity 0.15s' }}
                    aria-label="Listen"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 4H4L7 2V10L4 8H2V4Z" fill="#6B4C2A" />
                      <path d="M8.5 4C9.3 4.8 9.3 7.2 8.5 8" stroke="#6B4C2A" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Grammar notes */}
          {lesson.grammarNotes.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-deep-brown mb-4" lang="so">Xeerarka Naxwaha</h2>
              <p className="text-sm text-deep-brown/50 mb-4" lang="en">Grammar Notes</p>
              <div className="space-y-4">
                {lesson.grammarNotes.map((note, i) => (
                  <div key={i} className="border-l-4 border-sky-blue bg-sky-blue/5 rounded-r-2xl pl-4 pr-4 py-3">
                    <p className="font-bold text-deep-brown text-sm" lang="so">{note.title.so}</p>
                    <p className="text-xs text-deep-brown/60 mb-2" lang="en">{note.title.en}</p>
                    <p className="text-sm text-deep-brown/80 leading-relaxed" lang="so">{note.content.so}</p>
                    <p className="text-xs text-deep-brown/50 leading-relaxed" lang="en">{note.content.en}</p>
                    {note.examples.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {note.examples.map((ex, j) => (
                          <p key={j} className="text-xs font-mono text-deep-brown/70 bg-white/60 px-2 py-1 rounded-lg">
                            {ex}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exercises */}
          <section>
            <h2 className="font-display text-xl font-bold text-deep-brown mb-1" lang="so">Jimicsiyaasha</h2>
            <p className="text-sm text-deep-brown/50 mb-6" lang="en">Exercises</p>
            <div className="space-y-8">
              {lesson.exercises.map((exercise, i) => (
                <div key={i} className="bg-white border border-sandy-brown/20 rounded-2xl p-5 shadow-[0_2px_12px_rgba(107,76,42,0.06)]">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-deep-brown text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-xs font-semibold text-deep-brown/40 uppercase tracking-wide">
                      {exercise.type === 'fill-blank' ? 'Fill in the blank' :
                       exercise.type === 'match' ? 'Match' :
                       exercise.type === 'translate' ? 'Translate' :
                       exercise.type === 'choose' ? 'Choose the correct answer' :
                       'Write'}
                    </span>
                    {exerciseScores[i] && (
                      <span className="ml-auto text-xs font-semibold text-sky-blue">
                        {exerciseScores[i].correct}/{exerciseScores[i].total}
                      </span>
                    )}
                  </div>

                  {exercise.type === 'fill-blank' && (
                    <FillBlankExercise
                      exercise={exercise}
                      onScore={(c, t) => handleScore(i, c, t)}
                    />
                  )}
                  {exercise.type === 'match' && (
                    <MatchExercise
                      exercise={exercise}
                      onScore={(c, t) => handleScore(i, c, t)}
                    />
                  )}
                  {exercise.type === 'translate' && (
                    <TranslateExercise
                      exercise={exercise}
                      onScore={(c, t) => handleScore(i, c, t)}
                    />
                  )}
                  {exercise.type === 'choose' && (
                    <ChooseExercise
                      exercise={exercise}
                      onScore={(c, t) => handleScore(i, c, t)}
                    />
                  )}
                  {exercise.type === 'write' && (
                    <WriteExercise exercise={exercise} />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Summary */}
          <section className="bg-deep-brown text-white rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold mb-2" lang="so">Kooban</h2>
            <p className="text-sm text-white/60 mb-3" lang="en">Summary</p>
            <p className="leading-relaxed" lang="so">{lesson.summary.so}</p>
            <p className="text-sm text-white/60 leading-relaxed mt-1" lang="en">{lesson.summary.en}</p>
            <div className="mt-4 pt-4 border-t border-white/20">
              <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Casharka Xiga / Next Lesson</p>
              <p className="text-sm" lang="so">{lesson.nextLessonPreview.so}</p>
              <p className="text-xs text-white/60" lang="en">{lesson.nextLessonPreview.en}</p>
            </div>
          </section>

          {/* Mark complete button */}
          {!completed && (
            <button
              onClick={handleMarkComplete}
              className="w-full py-4 bg-sky-blue text-deep-brown font-bold text-lg rounded-2xl hover:bg-ocean-light active:scale-95 shadow-[0_4px_24px_rgba(107,76,42,0.15)]"
              style={{ transition: 'opacity 0.2s, transform 0.2s' }}
            >
              <span lang="so">Casharka Dhamee</span>
              <span className="block text-sm font-normal opacity-70" lang="en">Mark Complete & Continue</span>
            </button>
          )}
          {completed && (
            <div className="w-full py-4 bg-sky-blue/20 text-deep-brown font-bold text-center rounded-2xl border-2 border-sky-blue">
              <span lang="so">Casharkan waad dhamaysatay</span>
              <span className="block text-sm font-normal opacity-70" lang="en">Lesson completed</span>
            </div>
          )}
        </main>

        {/* AI Sidebar */}
        <AILessonSidebar lessonContext={lessonContext} />
      </div>
    </div>
  )
}
