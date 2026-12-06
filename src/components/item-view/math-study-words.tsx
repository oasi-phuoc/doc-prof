import { mathStudyWords } from '@/math/study-words'
import type { MathTheoryLesson } from '@/math/theory-lessons'
import { TheoryBlockView } from './problems'

export function MathStudyWords({ lesson }: { lesson: MathTheoryLesson }) {
  return <TheoryBlockView item={{ layout: 'theory', answer: '', theoryBlock: mathStudyWords(lesson) }} study />
}
