import type { MathTheoryLesson } from './theory-lessons'

const longerGeometryLessons = new Set([
  'agrandissement', 'propriete-ovale', 'propriete-rectangle', 'translation', 'rotation', 'symetrie-axiale', 'symetrie-centrale',
])

export function mathStudySummaryOnThirdPage(lesson: MathTheoryLesson, a5: boolean): boolean {
  return a5 && ((lesson.studyExplanationTables?.length ?? 0) > 1 ||
    Boolean(lesson.illustration && longerGeometryLessons.has(lesson.illustration)))
}
