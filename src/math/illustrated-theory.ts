import lessons from './illustrated-lessons.json'

export type IllustratedLesson = {
  diagram: string
  value?: string
  title?: string
  words?: string[][]
  explanation: string
  question: string
  solution: string
  help?: { diagram: string; value?: string; text: string }
}

export const illustratedLessons: Readonly<Record<string, IllustratedLesson>> = lessons

export function illustratedPart(type: string, index: number) {
  const illustratedKey = `${type}:${index}`
  return illustratedLessons[illustratedKey] ? { illustratedKey } : {}
}

export function oneIllustratedPage(lesson: import('./theory-lessons').MathTheoryLesson) {
  return Boolean(lesson.numberWords || lesson.numberStudy || lesson.additionSheet || lesson.multiplicationTables)
}
