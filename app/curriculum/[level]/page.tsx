'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  getLevelProgress,
  isLessonUnlocked,
  isQuizUnlocked,
  isTestUnlocked,
  isLevelUnlocked,
} from '@/app/lib/curriculum/progress'
import { preloadLevel, getLevelData } from '@/app/lib/curriculum/index'
import type { LevelData } from '@/app/lib/curriculum/types'

export default function LevelOverviewPage() {
  const params = useParams()
  const router = useRouter()
  const levelNum = Number(params.level)

  const [levelData, setLevelData] = useState<LevelData | null>(null)
  const [progress, setProgress] = useState({ completedLessons: [] as number[], quizScores: {} as Record<number, number>, testPassed: false })
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    if (isNaN(levelNum) || levelNum < 1 || levelNum > 15) {
      router.replace('/curriculum/1')
      return
    }
    if (!isLevelUnlocked(levelNum)) {
      router.replace('/curriculum/1')
      return
    }
    setUnlocked(true)
    preloadLevel(levelNum).then((data) => {
      setLevelData(data)
      setProgress(getLevelProgress(levelNum))
    })
  }, [levelNum, router])

  if (!unlocked || !levelData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sky-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const completedCount = progress.completedLessons.length
  const progressPercent = Math.round((completedCount / 20) * 100)

  const quizLabels: Record<number, string> = {
    1: 'Imtixaan 1',
    2: 'Imtixaan 2',
    3: 'Imtixaan 3',
    4: 'Imtixaan 4',
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-sandy-brown/20 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-deep-brown/60 hover:text-deep-brown text-sm"
            style={{ transition: 'opacity 0.2s' }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Dashboard
          </Link>
          <span className="text-deep-brown/20">/</span>
          <span className="text-deep-brown text-sm font-medium">
            <span lang="so">{levelData.title.so}</span>
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Level header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-ocean-light/30 rounded-full">
            <span className="text-xs font-semibold text-deep-brown">Heer {levelNum} / Level {levelNum}</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-deep-brown tracking-tight mb-1">
            <span lang="so">{levelData.title.so}</span>
          </h1>
          <p className="text-sm text-deep-brown/60" lang="en">{levelData.title.en}</p>
          <p className="mt-2 text-deep-brown/80 leading-relaxed" lang="so">{levelData.description.so}</p>
          <p className="text-sm text-deep-brown/50 leading-relaxed" lang="en">{levelData.description.en}</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8 p-5 bg-sand rounded-2xl border border-sandy-brown/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-deep-brown" lang="so">Horumarkaaga</span>
            <span className="text-sm text-deep-brown/60" lang="en">{completedCount}/20 lessons</span>
          </div>
          <div className="h-3 bg-sandy-brown/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-blue rounded-full"
              style={{ width: `${progressPercent}%`, transition: 'width 0.5s' }}
            />
          </div>
          <div className="flex gap-6 mt-4 text-sm">
            <div>
              <span className="font-bold text-deep-brown">{completedCount}</span>
              <span className="text-deep-brown/50 ml-1">lessons done</span>
            </div>
            <div>
              <span className="font-bold text-deep-brown">{Object.values(progress.quizScores).filter((s) => s >= 60).length}</span>
              <span className="text-deep-brown/50 ml-1">quizzes passed</span>
            </div>
            {progress.testPassed && (
              <div className="text-sky-blue font-semibold">Level complete</div>
            )}
          </div>
        </div>

        {/* Lessons + Quizzes */}
        <div className="space-y-3">
          {[1, 2, 3, 4].map((group) => {
            const startLesson = (group - 1) * 5 + 1
            const endLesson = group * 5
            const groupLessons = levelData.lessons.slice(startLesson - 1, endLesson)
            const quizUnlocked = isQuizUnlocked(levelNum, group)
            const quizScore = progress.quizScores[group]
            const quizPassed = (quizScore ?? 0) >= 60

            return (
              <div key={group}>
                {groupLessons.map((lesson) => {
                  const lessonUnlocked = isLessonUnlocked(levelNum, lesson.lessonNumber)
                  const lessonDone = progress.completedLessons.includes(lesson.lessonNumber)
                  const isCurrent =
                    !lessonDone &&
                    lessonUnlocked &&
                    !progress.completedLessons.includes(lesson.lessonNumber - 1) ||
                    (lesson.lessonNumber === 1 && !lessonDone && lessonUnlocked)

                  return (
                    <Link
                      key={lesson.lessonNumber}
                      href={lessonUnlocked ? `/curriculum/${levelNum}/lesson/${lesson.lessonNumber}` : '#'}
                      className={`
                        flex items-center gap-4 p-4 rounded-2xl border
                        ${lessonDone
                          ? 'bg-sky-blue/10 border-sky-blue/30 hover:bg-sky-blue/20'
                          : lessonUnlocked
                          ? 'bg-sand border-sandy-brown/30 hover:border-sandy-brown/60 hover:shadow-[0_2px_12px_rgba(107,76,42,0.08)]'
                          : 'bg-white border-sandy-brown/10 opacity-50 cursor-not-allowed'
                        }
                      `}
                      style={{ transition: 'opacity 0.2s, transform 0.2s' }}
                      onClick={(e) => { if (!lessonUnlocked) e.preventDefault() }}
                      aria-disabled={!lessonUnlocked}
                    >
                      {/* Lesson number circle */}
                      <div
                        className={`
                          w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm
                          ${lessonDone
                            ? 'bg-sky-blue text-deep-brown'
                            : lessonUnlocked
                            ? 'bg-sandy-brown/30 text-deep-brown'
                            : 'bg-sandy-brown/10 text-deep-brown/30'
                          }
                        `}
                      >
                        {lessonDone ? (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8L6.5 11.5L13 4.5" stroke="#6B4C2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          lesson.lessonNumber
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-deep-brown text-sm truncate" lang="so">
                          {lesson.title.so}
                        </p>
                        <p className="text-xs text-deep-brown/50 truncate" lang="en">
                          {lesson.title.en}
                        </p>
                      </div>

                      {lessonUnlocked && !lessonDone && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-deep-brown/30 flex-shrink-0">
                          <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {!lessonUnlocked && (
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                          <rect x="2" y="6" width="10" height="7" rx="2" fill="#C4A882" opacity="0.4" />
                          <path d="M4.5 6V4.5a2.5 2.5 0 015 0V6" stroke="#C4A882" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      )}
                    </Link>
                  )
                })}

                {/* Quiz card */}
                <Link
                  href={quizUnlocked ? `/curriculum/${levelNum}/quiz/${group}` : '#'}
                  className={`
                    flex items-center gap-4 p-4 rounded-2xl border-2
                    ${quizPassed
                      ? 'bg-ocean-light/20 border-ocean-light/60 hover:bg-ocean-light/30'
                      : quizUnlocked
                      ? 'bg-sand border-sandy-brown border-dashed hover:border-sandy-brown/80'
                      : 'bg-white border-sandy-brown/10 opacity-40 cursor-not-allowed'
                    }
                  `}
                  style={{ transition: 'opacity 0.2s' }}
                  onClick={(e) => { if (!quizUnlocked) e.preventDefault() }}
                  aria-disabled={!quizUnlocked}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${quizPassed ? 'bg-ocean-light' : 'bg-sandy-brown/20'}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="6" stroke="#6B4C2A" strokeWidth="1.5" />
                      <path d="M6 6.5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L8 8.8V10" stroke="#6B4C2A" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="8" cy="12" r="0.75" fill="#6B4C2A" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-deep-brown text-sm" lang="so">{quizLabels[group]}</p>
                    <p className="text-xs text-deep-brown/50" lang="en">
                      Quiz {group} — covers lessons {startLesson}–{endLesson}
                      {quizScore !== undefined && ` — Best: ${quizScore}%`}
                    </p>
                  </div>
                  {quizPassed && (
                    <span className="text-xs font-semibold text-ocean-light bg-deep-brown px-2 py-0.5 rounded-full">
                      {quizScore}%
                    </span>
                  )}
                </Link>
              </div>
            )
          })}

          {/* Final Test */}
          <div className="mt-4">
            {(() => {
              const testUnlocked = isTestUnlocked(levelNum)
              return (
                <Link
                  href={testUnlocked ? `/curriculum/${levelNum}/test` : '#'}
                  className={`
                    flex items-center gap-4 p-5 rounded-2xl border-2
                    ${progress.testPassed
                      ? 'bg-deep-brown text-white border-deep-brown'
                      : testUnlocked
                      ? 'bg-sand border-deep-brown hover:bg-sandy-brown/20'
                      : 'bg-white border-sandy-brown/20 opacity-50 cursor-not-allowed'
                    }
                  `}
                  style={{ transition: 'opacity 0.2s' }}
                  onClick={(e) => { if (!testUnlocked) e.preventDefault() }}
                  aria-disabled={!testUnlocked}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${progress.testPassed ? 'bg-white/20' : 'bg-deep-brown/10'}`}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 2L12.4 7.3L18 8.1L14 12L15.1 17.5L10 14.9L4.9 17.5L6 12L2 8.1L7.6 7.3L10 2Z" stroke={progress.testPassed ? 'white' : '#6B4C2A'} strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold text-sm ${progress.testPassed ? 'text-white' : 'text-deep-brown'}`} lang="so">
                      {levelData.finalTest.title.so}
                    </p>
                    <p className={`text-xs ${progress.testPassed ? 'text-white/70' : 'text-deep-brown/50'}`} lang="en">
                      Final Level Test — 25 questions — Need 70% to pass
                      {progress.testPassed && ' — Passed'}
                    </p>
                  </div>
                  {!testUnlocked && (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <rect x="2" y="6" width="10" height="7" rx="2" fill="#C4A882" opacity="0.4" />
                      <path d="M4.5 6V4.5a2.5 2.5 0 015 0V6" stroke="#C4A882" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  )}
                </Link>
              )
            })()}
          </div>
        </div>

        {/* AI assistant and community links */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <Link
            href="/conversation"
            className="p-4 bg-sky-blue/10 border border-sky-blue/30 rounded-2xl hover:bg-sky-blue/20"
            style={{ transition: 'opacity 0.2s' }}
          >
            <p className="font-semibold text-deep-brown text-sm" lang="so">Wadahadalka AI</p>
            <p className="text-xs text-deep-brown/50" lang="en">Practice with AI Coach</p>
          </Link>
          <Link
            href="/community"
            className="p-4 bg-ocean-light/10 border border-ocean-light/30 rounded-2xl hover:bg-ocean-light/20"
            style={{ transition: 'opacity 0.2s' }}
          >
            <p className="font-semibold text-deep-brown text-sm" lang="so">Bulshada</p>
            <p className="text-xs text-deep-brown/50" lang="en">Community Chat</p>
          </Link>
        </div>
      </main>
    </div>
  )
}
