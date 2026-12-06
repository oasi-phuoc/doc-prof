import { studyWords } from '@/francais/study-lesson'
import type { MathTheoryLesson } from '@/math/theory-lessons'

export function healthWordsTable(lesson: MathTheoryLesson) {
  return {
    ...studyWords(lesson.words.map(([word, definition]) => [word, definition])),
    illustrations: lesson.words.map(([, , , visual]) => visual ?? null), illustrationLabel: 'Image',
    columnWidths: lesson.studyWordWidths,
  }
}
