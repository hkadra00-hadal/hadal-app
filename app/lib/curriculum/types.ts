// All TypeScript interfaces for the Hadal curriculum system

export interface VocabWord {
  en: string
  so: string
  phonetic: string
  pos: string // part of speech
}

export interface ExampleSentence {
  en: string
  so: string
}

export interface GrammarNote {
  title: { so: string; en: string }
  content: { so: string; en: string }
  examples: string[]
}

export type Exercise =
  | {
      type: 'fill-blank'
      instruction: { so: string; en: string }
      items: Array<{ sentence: string; answer: string; options: string[] }>
    }
  | {
      type: 'match'
      instruction: { so: string; en: string }
      pairs: Array<{ en: string; so: string }>
    }
  | {
      type: 'translate'
      instruction: { so: string; en: string }
      items: Array<{ source: string; lang: 'so' | 'en'; answer: string }>
    }
  | {
      type: 'choose'
      instruction: { so: string; en: string }
      items: Array<{
        sentence: string
        options: string[]
        correct: number
        explanation: string
      }>
    }
  | {
      type: 'write'
      instruction: { so: string; en: string }
      prompts: Array<{ prompt: string; hint: string }>
    }

export interface Lesson {
  level: number
  lessonNumber: number
  title: { so: string; en: string }
  goal: { so: string; en: string }
  introduction: { so: string; en: string }
  explanation: { so: string; en: string }
  vocabulary: VocabWord[]
  sentences: ExampleSentence[]
  grammarNotes: GrammarNote[]
  exercises: Exercise[]
  summary: { so: string; en: string }
  nextLessonPreview: { so: string; en: string }
}

export interface QuizQuestion {
  type: 'multiple-choice' | 'fill-blank' | 'translate'
  soQuestion: string
  enQuestion: string
  options?: string[]
  answer: string
  soExplanation: string
  enExplanation: string
}

export interface Quiz {
  quizNumber: number
  coversLessons: [number, number]
  title: { so: string; en: string }
  questions: QuizQuestion[]
}

export interface FinalTest {
  title: { so: string; en: string }
  questions: QuizQuestion[]
}

export interface LevelData {
  level: number
  title: { so: string; en: string }
  description: { so: string; en: string }
  lessons: Lesson[]
  quizzes: Quiz[]
  finalTest: FinalTest
}
