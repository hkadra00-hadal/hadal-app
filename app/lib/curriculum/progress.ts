'use client'

// localStorage-backed curriculum progress utilities

export interface LessonProgress {
  completedLessons: number[] // lesson numbers 1-20
  quizScores: Record<number, number> // quizNumber -> best % score
  testScore?: number
  testPassed: boolean
  lastTestAttempt?: number // timestamp for 24h cooldown
}

export interface CurriculumProgress {
  currentLevel: number
  levels: Record<number, LessonProgress>
}

const STORAGE_KEY = 'hadal_curriculum'
const TEST_COOLDOWN_MS = 24 * 60 * 60 * 1000 // 24 hours

function emptyLevelProgress(): LessonProgress {
  return {
    completedLessons: [],
    quizScores: {},
    testPassed: false,
  }
}

export function getProgress(): CurriculumProgress {
  if (typeof window === 'undefined') {
    return { currentLevel: 1, levels: {} }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { currentLevel: 1, levels: {} }
    return JSON.parse(raw) as CurriculumProgress
  } catch {
    return { currentLevel: 1, levels: {} }
  }
}

export function saveProgress(progress: CurriculumProgress): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function markLessonComplete(level: number, lesson: number): void {
  const progress = getProgress()
  if (!progress.levels[level]) {
    progress.levels[level] = emptyLevelProgress()
  }
  const lp = progress.levels[level]
  if (!lp.completedLessons.includes(lesson)) {
    lp.completedLessons.push(lesson)
    lp.completedLessons.sort((a, b) => a - b)
  }
  saveProgress(progress)
}

export function saveQuizScore(level: number, quiz: number, score: number): void {
  const progress = getProgress()
  if (!progress.levels[level]) {
    progress.levels[level] = emptyLevelProgress()
  }
  const lp = progress.levels[level]
  const prev = lp.quizScores[quiz] ?? 0
  lp.quizScores[quiz] = Math.max(prev, score)
  saveProgress(progress)
}

export function saveTestScore(level: number, score: number): void {
  const progress = getProgress()
  if (!progress.levels[level]) {
    progress.levels[level] = emptyLevelProgress()
  }
  const lp = progress.levels[level]
  lp.testScore = score
  lp.lastTestAttempt = Date.now()
  if (score >= 70) {
    lp.testPassed = true
    // Unlock next level by advancing currentLevel
    if (progress.currentLevel === level) {
      progress.currentLevel = level + 1
    }
  }
  saveProgress(progress)
}

export function isLevelUnlocked(level: number): boolean {
  if (level === 1) return true
  const progress = getProgress()
  // Level N unlocked if level N-1 test is passed
  const prevLevel = progress.levels[level - 1]
  if (!prevLevel) return false
  return prevLevel.testPassed
}

// Lesson 1 is always unlocked. Subsequent lessons unlock after completing the previous one.
// Lessons 6, 11, 16 are unlocked only after passing quiz 1, 2, 3 respectively.
export function isLessonUnlocked(level: number, lesson: number): boolean {
  if (!isLevelUnlocked(level)) return false
  if (lesson === 1) return true

  const progress = getProgress()
  const lp = progress.levels[level]

  if (!lp) return lesson === 1

  // Quiz gates: lesson 6 needs quiz 1 passed, lesson 11 needs quiz 2, lesson 16 needs quiz 3
  if (lesson === 6) {
    return (lp.quizScores[1] ?? 0) >= 60
  }
  if (lesson === 11) {
    return (lp.quizScores[2] ?? 0) >= 60
  }
  if (lesson === 16) {
    return (lp.quizScores[3] ?? 0) >= 60
  }

  // Otherwise, previous lesson must be completed
  return lp.completedLessons.includes(lesson - 1)
}

export function isQuizUnlocked(level: number, quizNumber: number): boolean {
  if (!isLevelUnlocked(level)) return false
  const progress = getProgress()
  const lp = progress.levels[level]
  if (!lp) return false
  // Quiz 1 unlocks after lesson 5, quiz 2 after 10, quiz 3 after 15, quiz 4 after 20
  const requiredLesson = quizNumber * 5
  return lp.completedLessons.includes(requiredLesson)
}

export function isTestUnlocked(level: number): boolean {
  if (!isLevelUnlocked(level)) return false
  const progress = getProgress()
  const lp = progress.levels[level]
  if (!lp) return false
  // All 20 lessons must be completed and quiz 4 passed
  return (
    lp.completedLessons.length >= 20 &&
    (lp.quizScores[4] ?? 0) >= 60
  )
}

export function canRetakeTest(level: number): boolean {
  const progress = getProgress()
  const lp = progress.levels[level]
  if (!lp) return true
  if (!lp.lastTestAttempt) return true
  return Date.now() - lp.lastTestAttempt >= TEST_COOLDOWN_MS
}

export function getTimeUntilRetake(level: number): number {
  const progress = getProgress()
  const lp = progress.levels[level]
  if (!lp?.lastTestAttempt) return 0
  const elapsed = Date.now() - lp.lastTestAttempt
  return Math.max(0, TEST_COOLDOWN_MS - elapsed)
}

export function getLevelProgress(level: number): LessonProgress {
  const progress = getProgress()
  return progress.levels[level] ?? emptyLevelProgress()
}
