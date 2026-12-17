import { ALL_PROPERTIES_THEORY } from './shape-properties'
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

export const illustratedLessons: Readonly<Record<string, IllustratedLesson>> = {
  ...lessons,
  // La frise complète la théorie sur les durées et reste disponible dans les anciennes fiches.
  'math-theorie-conversions-temps:1': lessons['math-theorie-conversions-frises:0'],
}

export const shapeIllustrationKey = (id: string) => `math-theorie-proprietes-formes-${id}:0`

export function illustratedPart(type: string, index: number, illustration?: string) {
  if (type === ALL_PROPERTIES_THEORY && illustration?.startsWith('propriete-')) {
    return { illustratedKey: shapeIllustrationKey(illustration.slice('propriete-'.length)) }
  }
  const illustratedKey = `${type}:${index}`
  return illustratedLessons[illustratedKey] ? { illustratedKey } : {}
}

export function oneIllustratedPage(lesson: import('./theory-lessons').MathTheoryLesson) {
  return Boolean(lesson.numberWords || lesson.numberStudy || lesson.additionSheet || lesson.multiplicationTables)
}
