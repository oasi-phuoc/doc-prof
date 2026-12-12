import type { MathTheoryLesson } from './theory-lessons'

const longerGeometryLessons = new Set([
  'agrandissement', 'propriete-ovale', 'propriete-rectangle', 'translation', 'rotation', 'symetrie-axiale', 'symetrie-centrale',
])

export function mathStudySummaryOnThirdPage(lesson: MathTheoryLesson, a5: boolean): boolean {
  const hasSeveralTables = (lesson.studyExplanationTables?.length ?? 0) > 1
  return hasSeveralTables && (a5 || lesson.illustration === 'reperage-quatre-cadrans') ||
    Boolean(a5 && lesson.illustration && longerGeometryLessons.has(lesson.illustration))
}
