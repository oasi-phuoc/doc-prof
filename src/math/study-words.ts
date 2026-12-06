import { studyWords } from '@/francais/study-lesson'
import { ADDITION_THEORY, type MathTheoryLesson } from './theory-lessons'

const additionMarkers = {
  introduction: ['2', '+', '3'],
  decomposition: ['20', '4', '24'],
  trou: ['2', '□', '5'],
  colonne: ['2', '7', '42'],
} as const

export function mathStudyWords(lesson: MathTheoryLesson) {
  const addition = lesson.additionSheet?.lesson
  const words = addition
    ? ADDITION_THEORY[addition].content.legend.map((term, index) => [additionMarkers[addition][index]!, term] as const)
    : lesson.words
  return {
    ...studyWords(words.map(([word, meaning]) => [word, meaning])),
    illustrations: !addition && !lesson.hideVisual ? lesson.words.map(([, , , visual]) => visual ?? null) : undefined,
    illustrationLabel: 'Image',
    columnWidths: lesson.studyWordWidths,
  }
}
