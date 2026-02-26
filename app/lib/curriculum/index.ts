// Data access functions for the Hadal curriculum system.
// Level data files are loaded lazily to avoid importing unused levels.

import type { LevelData, Lesson, Quiz, FinalTest } from './types'

// Dynamic imports for each level — only loaded when needed
async function loadLevelModule(level: number): Promise<{ levelData: LevelData } | null> {
  try {
    switch (level) {
      case 1: return await import('./levels/level-01')
      case 2: return await import('./levels/level-02')
      case 3: return await import('./levels/level-03')
      // Levels 4–15 will be added as content is created
      default: return null
    }
  } catch {
    return null
  }
}

// Synchronous cache — populated at build time via static imports
// Each level module is loaded and cached the first time it is requested.
const cache: Partial<Record<number, LevelData>> = {}

// Synchronous getter — works in Client Components after the module is cached.
// For Server Components, use the async version.
export function getLevelData(level: number): LevelData | null {
  if (cache[level]) return cache[level]!
  return null
}

export function getLessonData(level: number, lesson: number): Lesson | null {
  const ld = getLevelData(level)
  if (!ld) return null
  return ld.lessons.find((l) => l.lessonNumber === lesson) ?? null
}

export function getQuizData(level: number, quiz: number): Quiz | null {
  const ld = getLevelData(level)
  if (!ld) return null
  return ld.quizzes.find((q) => q.quizNumber === quiz) ?? null
}

export function getFinalTestData(level: number): FinalTest | null {
  const ld = getLevelData(level)
  if (!ld) return null
  return ld.finalTest
}

// Async loader — use in useEffect to pre-warm the cache
export async function preloadLevel(level: number): Promise<LevelData | null> {
  if (cache[level]) return cache[level]!
  const mod = await loadLevelModule(level)
  if (mod) {
    cache[level] = mod.levelData
    return mod.levelData
  }
  return null
}
