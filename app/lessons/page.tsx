'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import DashboardNavbar from '@/app/components/DashboardNavbar'
import {
  getProgress,
  getLevelProgress,
  isLessonUnlocked,
  isQuizUnlocked,
  isTestUnlocked,
} from '@/app/lib/curriculum/progress'
import { preloadLevel } from '@/app/lib/curriculum/index'
import type { LevelData } from '@/app/lib/curriculum/types'
import type { LessonProgress } from '@/app/lib/curriculum/progress'

interface HadalUser {
  name: string
  email: string
  level: number
}

const GUEST_USER: HadalUser = { name: 'Barasho', email: '', level: 1 }

/* ─── Loading screen ─────────────────────────────────────────────────────── */
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="26" height="20" rx="8" fill="#6B4C2A" />
          <path d="M 10 22 L 6 30 L 22 22 Z" fill="#6B4C2A" />
          <circle cx="10" cy="12" r="2" fill="#F5ECD7" />
          <circle cx="16" cy="12" r="2" fill="#F5ECD7" />
          <circle cx="22" cy="12" r="2" fill="#F5ECD7" />
        </svg>
        <div className="flex gap-2" aria-label="Loading">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="w-2 h-2 rounded-full bg-sandy-brown animate-pulse"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── No data screen ─────────────────────────────────────────────────────── */
function NoDataScreen({ level }: { level: number }) {
  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-sand flex items-center justify-center mx-auto mb-5">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M14 4L16.5 10.5L23 11.5L18.5 16L19.5 22.5L14 19.5L8.5 22.5L9.5 16L5 11.5L11.5 10.5L14 4Z"
              stroke="#6B4C2A" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="font-display font-bold text-xl text-deep-brown mb-1" lang="so">
          Heer {level} ayaa dhici doona
        </p>
        <p className="font-body text-sm text-deep-brown/50 mb-1" lang="en">
          Level {level} is coming soon
        </p>
        <p className="font-body text-xs text-deep-brown/40 leading-relaxed mb-6" lang="en">
          Content for this level hasn&apos;t been published yet. Complete Level {level - 1} to keep your progress tracked, and check back soon.
        </p>
        <Link
          href="/lessons"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-deep-brown text-sand rounded-full text-sm font-semibold"
          style={{ transition: 'opacity 0.2s' }}
        >
          <span lang="so">Ku laabo casharka 1</span>
        </Link>
      </div>
    </div>
  )
}

/* ─── Lock icon ──────────────────────────────────────────────────────────── */
function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0" aria-hidden="true">
      <rect x="2" y="6" width="10" height="7" rx="2" fill="#C4A882" opacity="0.45" />
      <path d="M4.5 6V4.5a2.5 2.5 0 015 0V6" stroke="#C4A882" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* ─── Check icon ─────────────────────────────────────────────────────────── */
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8L6.5 11.5L13 4.5" stroke="#6B4C2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ─── Chevron icon ───────────────────────────────────────────────────────── */
function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-deep-brown/30 flex-shrink-0" aria-hidden="true">
      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ─── Progress bar ───────────────────────────────────────────────────────── */
function ProgressBar({ completed }: { completed: number }) {
  const pct = Math.round((completed / 20) * 100)
  return (
    <div className="mb-8 p-5 bg-sand rounded-2xl border border-sandy-brown/20"
      style={{ boxShadow: '0 2px 12px rgba(107,76,42,0.06)' }}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-body font-semibold text-sm text-deep-brown" lang="so">Horumarkaaga</p>
          <p className="font-body text-xs text-deep-brown/50" lang="en">Your progress</p>
        </div>
        <span className="font-display font-bold text-2xl text-deep-brown">{completed}<span className="text-base text-deep-brown/35 font-body font-normal">/20</span></span>
      </div>
      {/* Track */}
      <div className="h-3 bg-sandy-brown/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-sky-blue rounded-full"
          style={{ width: `${pct}%`, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </div>
      {/* Dots at 5, 10, 15, 20 */}
      <div className="relative mt-1">
        {[25, 50, 75, 100].map((pos) => (
          <span
            key={pos}
            className="absolute -top-4 w-1 h-1 rounded-full bg-sandy-brown/40"
            style={{ left: `calc(${pos}% - 2px)` }}
          />
        ))}
      </div>
      <p className="font-body text-xs text-deep-brown/45 mt-3" lang="en">{pct}% complete</p>
    </div>
  )
}

/* ─── Lessons Page ───────────────────────────────────────────────────────── */
export default function LessonsPage() {
  const [user, setUser] = useState<HadalUser | null>(null)
  const [levelData, setLevelData] = useState<LevelData | null>(null)
  const [progress, setProgress] = useState<LessonProgress>({ completedLessons: [], quizScores: {}, testPassed: false })
  const [curriculumLevel, setCurriculumLevel] = useState<number>(1)
  const [ready, setReady] = useState(false)
  const [levelUnavailable, setLevelUnavailable] = useState(false)

  useEffect(() => {
    // Load user
    try {
      const raw = localStorage.getItem('hadal_user')
      setUser(raw ? (JSON.parse(raw) as HadalUser) : GUEST_USER)
    } catch {
      setUser(GUEST_USER)
    }

    // Load curriculum progress and level data
    const cp = getProgress()
    const lvl = cp.currentLevel || 1
    setCurriculumLevel(lvl)
    setProgress(getLevelProgress(lvl))

    preloadLevel(lvl).then((data) => {
      if (!data) {
        setLevelUnavailable(true)
      } else {
        setLevelData(data)
      }
      setReady(true)
    })
  }, [])

  function handleLogout() {
    localStorage.removeItem('hadal_user')
    window.location.href = '/'
  }

  if (!ready || !user) return <LoadingScreen />
  if (levelUnavailable) return <NoDataScreen level={curriculumLevel} />

  const levelName = levelData ? levelData.title : { so: `Heer ${curriculumLevel}`, en: `Level ${curriculumLevel}` }
  const completedCount = progress.completedLessons.length
  const quizzesPassed = Object.values(progress.quizScores).filter((s) => s >= 60).length
  const testUnlocked = isTestUnlocked(curriculumLevel)

  const quizLabels: Record<number, { so: string; en: string }> = {
    1: { so: 'Imtixaanka 1', en: 'Quiz 1 — Lessons 1–5' },
    2: { so: 'Imtixaanka 2', en: 'Quiz 2 — Lessons 6–10' },
    3: { so: 'Imtixaanka 3', en: 'Quiz 3 — Lessons 11–15' },
    4: { so: 'Imtixaanka 4', en: 'Quiz 4 — Lessons 16–20' },
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <DashboardNavbar userName={user.name} onLogout={handleLogout} />

      <main className="mx-auto max-w-2xl px-5 py-8 md:py-12">

        {/* ── Breadcrumb ── */}
        <nav className="flex items-center gap-2 mb-6 text-sm text-deep-brown/50" aria-label="Breadcrumb">
          <Link href="/dashboard" className="hover:text-deep-brown" style={{ transition: 'opacity 0.15s' }}>
            Dashboard
          </Link>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M4.5 2.5L7.5 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-deep-brown font-medium" lang="so">Casharrada</span>
        </nav>

        {/* ── Level header ── */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-sky-blue/15">
            <span className="w-5 h-5 rounded-full bg-sky-blue flex items-center justify-center font-display font-bold text-xs text-deep-brown flex-shrink-0">
              {curriculumLevel}
            </span>
            <span className="font-body text-xs font-semibold text-sky-blue" lang="en">
              Level {curriculumLevel}
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-deep-brown leading-tight mb-1">
            <span lang="so">{levelName.so}</span>
          </h1>
          <p className="font-body text-sm text-deep-brown/50 mb-3" lang="en">{levelName.en}</p>
          {levelData && (
            <>
              <p className="font-body text-base text-deep-brown/75 leading-relaxed" lang="so">{levelData.description.so}</p>
              <p className="font-body text-xs text-deep-brown/45 leading-relaxed mt-1" lang="en">{levelData.description.en}</p>
            </>
          )}
        </div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { value: completedCount, label: { so: 'Casharro', en: 'done' } },
            { value: quizzesPassed, label: { so: 'Imtixaano', en: 'passed' } },
            { value: `${Math.round((completedCount / 20) * 100)}%`, label: { so: 'Horumar', en: 'progress' } },
          ].map(({ value, label }, i) => (
            <div key={i} className="bg-sand border border-sandy-brown/20 rounded-2xl p-3 text-center"
              style={{ boxShadow: '0 1px 6px rgba(107,76,42,0.05)' }}>
              <p className="font-display font-bold text-xl text-deep-brown">{value}</p>
              <p className="font-body text-[11px] font-semibold text-deep-brown/60 leading-tight mt-0.5" lang="so">{label.so}</p>
              <p className="font-body text-[10px] text-deep-brown/35 leading-tight" lang="en">{label.en}</p>
            </div>
          ))}
        </div>

        {/* ── Progress bar ── */}
        <ProgressBar completed={completedCount} />

        {/* ── Lesson list ── */}
        <div className="space-y-2.5">
          {levelData && [1, 2, 3, 4].map((group) => {
            const startLesson = (group - 1) * 5 + 1
            const endLesson = group * 5
            const groupLessons = levelData.lessons.slice(startLesson - 1, endLesson)
            const quizUnlocked = isQuizUnlocked(curriculumLevel, group)
            const quizScore = progress.quizScores[group]
            const quizPassed = (quizScore ?? 0) >= 60
            const quizLabel = quizLabels[group]

            return (
              <div key={group} className="space-y-2.5">
                {/* Lesson cards */}
                {groupLessons.map((lesson) => {
                  const lessonUnlocked = isLessonUnlocked(curriculumLevel, lesson.lessonNumber)
                  const lessonDone = progress.completedLessons.includes(lesson.lessonNumber)
                  const href = `/curriculum/${curriculumLevel}/lesson/${lesson.lessonNumber}`

                  return (
                    <Link
                      key={lesson.lessonNumber}
                      href={lessonUnlocked ? href : '#'}
                      onClick={(e) => { if (!lessonUnlocked) e.preventDefault() }}
                      aria-disabled={!lessonUnlocked}
                      className={`
                        flex items-center gap-4 p-4 rounded-2xl border
                        ${lessonDone
                          ? 'bg-sky-blue/10 border-sky-blue/30 hover:bg-sky-blue/18'
                          : lessonUnlocked
                          ? 'bg-sand border-sandy-brown/25 hover:border-sandy-brown/60 hover:shadow-[0_3px_14px_rgba(107,76,42,0.09)]'
                          : 'bg-white border-sandy-brown/10 opacity-45 cursor-not-allowed'
                        }
                      `}
                      style={{ transition: 'opacity 0.2s, box-shadow 0.2s' }}
                    >
                      {/* Number / check / lock circle */}
                      <div
                        className={`
                          w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm
                          ${lessonDone
                            ? 'bg-sky-blue text-deep-brown'
                            : lessonUnlocked
                            ? 'bg-sandy-brown/25 text-deep-brown'
                            : 'bg-sandy-brown/10 text-deep-brown/25'
                          }
                        `}
                      >
                        {lessonDone ? <CheckIcon /> : lesson.lessonNumber}
                      </div>

                      {/* Title */}
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-semibold text-sm text-deep-brown truncate" lang="so">
                          {lesson.title.so}
                        </p>
                        <p className="font-body text-xs text-deep-brown/45 truncate" lang="en">
                          {lesson.title.en}
                        </p>
                      </div>

                      {/* Right icon */}
                      {lessonUnlocked && !lessonDone && <ChevronRightIcon />}
                      {!lessonUnlocked && <LockIcon />}
                    </Link>
                  )
                })}

                {/* Quiz marker */}
                <Link
                  href={quizUnlocked ? `/curriculum/${curriculumLevel}/quiz/${group}` : '#'}
                  onClick={(e) => { if (!quizUnlocked) e.preventDefault() }}
                  aria-disabled={!quizUnlocked}
                  className={`
                    flex items-center gap-4 p-4 rounded-2xl border-2
                    ${quizPassed
                      ? 'bg-ocean-light/20 border-ocean-light/50 hover:bg-ocean-light/28'
                      : quizUnlocked
                      ? 'bg-sand border-dashed border-sandy-brown hover:border-deep-brown/40'
                      : 'bg-white border-dashed border-sandy-brown/15 opacity-40 cursor-not-allowed'
                    }
                  `}
                  style={{ transition: 'opacity 0.2s' }}
                >
                  {/* Quiz icon */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${quizPassed ? 'bg-ocean-light' : 'bg-sandy-brown/20'}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="6" stroke="#6B4C2A" strokeWidth="1.5" />
                      <path d="M6 6.5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L8 8.8V10" stroke="#6B4C2A" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="8" cy="12" r="0.75" fill="#6B4C2A" />
                    </svg>
                  </div>

                  <div className="flex-1">
                    <p className="font-body font-semibold text-sm text-deep-brown" lang="so">
                      {quizLabel.so}
                    </p>
                    <p className="font-body text-xs text-deep-brown/50" lang="en">
                      {quizLabel.en}
                      {quizScore !== undefined && ` — ${quizPassed ? 'Passed' : 'Failed'}: ${quizScore}%`}
                    </p>
                  </div>

                  {quizPassed && (
                    <span className="text-xs font-bold text-deep-brown bg-ocean-light px-2.5 py-0.5 rounded-full flex-shrink-0">
                      {quizScore}%
                    </span>
                  )}
                  {!quizUnlocked && <LockIcon />}
                </Link>

                {/* Spacer between groups */}
                {group < 4 && (
                  <div className="flex items-center gap-2 py-1 px-2">
                    <div className="flex-1 h-px bg-sandy-brown/15" />
                    <span className="font-body text-[10px] text-deep-brown/30 uppercase tracking-widest">
                      {group * 5} / 20
                    </span>
                    <div className="flex-1 h-px bg-sandy-brown/15" />
                  </div>
                )}
              </div>
            )
          })}

          {/* ── Final Test ── */}
          {levelData && (
            <div className="mt-4 pt-4 border-t border-sandy-brown/15">
              <Link
                href={testUnlocked ? `/curriculum/${curriculumLevel}/test` : '#'}
                onClick={(e) => { if (!testUnlocked) e.preventDefault() }}
                aria-disabled={!testUnlocked}
                className={`
                  flex items-center gap-4 p-5 rounded-2xl border-2
                  ${progress.testPassed
                    ? 'bg-deep-brown border-deep-brown text-sand'
                    : testUnlocked
                    ? 'bg-sand border-deep-brown hover:bg-sandy-brown/20'
                    : 'bg-white border-sandy-brown/15 opacity-45 cursor-not-allowed'
                  }
                `}
                style={{ transition: 'opacity 0.2s' }}
              >
                {/* Trophy icon */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${progress.testPassed ? 'bg-white/15' : 'bg-deep-brown/10'}`}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M11 2L13.5 7.8L20 8.8L15.5 13.2L16.8 19.6L11 16.5L5.2 19.6L6.5 13.2L2 8.8L8.5 7.8L11 2Z"
                      stroke={progress.testPassed ? '#F5ECD7' : '#6B4C2A'}
                      strokeWidth="1.5"
                      strokeLinejoin="round" />
                  </svg>
                </div>

                <div className="flex-1">
                  <p className={`font-body font-bold text-sm ${progress.testPassed ? 'text-sand' : 'text-deep-brown'}`} lang="so">
                    {levelData.finalTest.title.so}
                  </p>
                  <p className={`font-body text-xs mt-0.5 ${progress.testPassed ? 'text-sand/65' : 'text-deep-brown/50'}`} lang="en">
                    Final Level Test — 25 questions — Need 70% to pass
                    {progress.testPassed && ' — Passed'}
                  </p>
                  {!testUnlocked && !progress.testPassed && (
                    <p className="font-body text-xs text-deep-brown/40 mt-0.5" lang="en">
                      Complete all 20 lessons and 4 quizzes to unlock
                    </p>
                  )}
                </div>

                {!testUnlocked && <LockIcon />}
                {progress.testPassed && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10L8.5 14.5L16 5.5" stroke="#F5ECD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </Link>
            </div>
          )}

          {/* ── Level complete message ── */}
          {progress.testPassed && (
            <div className="mt-4 p-5 bg-sky-blue/15 border border-sky-blue/30 rounded-2xl text-center">
              <p className="font-display font-bold text-lg text-deep-brown mb-1" lang="so">
                Hambalyo! Heerka {curriculumLevel} waad dhammeysay!
              </p>
              <p className="font-body text-sm text-deep-brown/60 mb-4" lang="en">
                Congratulations! Level {curriculumLevel} is complete. Level {curriculumLevel + 1} is now unlocked.
              </p>
              <Link
                href="/lessons"
                onClick={() => {
                  // Reload to pick up next level
                  window.location.reload()
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-deep-brown text-sand rounded-full text-sm font-semibold"
                style={{ transition: 'opacity 0.2s' }}
              >
                <span lang="so">Heerka {curriculumLevel + 1} bilow</span>
              </Link>
            </div>
          )}
        </div>

        {/* ── Bottom links ── */}
        <div className="mt-10 grid grid-cols-2 gap-4">
          <Link
            href="/conversation"
            className="flex flex-col gap-1 p-4 bg-sand border border-sandy-brown/20 rounded-2xl hover:border-sandy-brown/50 hover:shadow-[0_2px_10px_rgba(107,76,42,0.07)]"
            style={{ transition: 'box-shadow 0.2s' }}
          >
            <p className="font-body font-semibold text-sm text-deep-brown" lang="so">Wadahadalka AI</p>
            <p className="font-body text-xs text-deep-brown/45" lang="en">Practice with AI</p>
          </Link>
          <Link
            href="/community"
            className="flex flex-col gap-1 p-4 bg-sand border border-sandy-brown/20 rounded-2xl hover:border-sandy-brown/50 hover:shadow-[0_2px_10px_rgba(107,76,42,0.07)]"
            style={{ transition: 'box-shadow 0.2s' }}
          >
            <p className="font-body font-semibold text-sm text-deep-brown" lang="so">Bulshada</p>
            <p className="font-body text-xs text-deep-brown/45" lang="en">Community Chat</p>
          </Link>
        </div>

      </main>
    </div>
  )
}
