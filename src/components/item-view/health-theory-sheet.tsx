import { StudyTheoryLayout } from '@/components/generator/StudyTheoryLayout'
import { studyExamples, studyLessonItems, studyParagraph } from '@/francais/study-lesson'
import type { MathTheoryLesson } from '@/math/theory-lessons'
import type { PreviewMode } from '@/math/types'
import { santeTheoryPractice, santeTheorySummary } from '@/sante/theory-summaries'
import { healthWordsTable } from '@/sante/theory-layout'
import { TheoryBlockView } from './problems'

export function HealthTheorySheet({ lesson, image, mode, page }: {
  lesson: MathTheoryLesson
  image?: string
  mode?: PreviewMode
  page?: 1 | 2
}) {
  const { title, heading, goal, steps, example } = lesson
  const symptomNames = lesson.words.map(([word]) => word.toLocaleLowerCase('fr-CH')).join(', ')
  const summary = santeTheorySummary(title) ?? (steps.length
    ? ([...new Set([steps[0], steps.at(-1)])].filter(Boolean).join(' '))
    : `Voici des symptômes possibles : ${symptomNames}. Si j’en parle à un professionnel de santé, je décris ce que je ressens.`)
  const practice = lesson.studyPractice ?? santeTheoryPractice(title)
  const sections: Parameters<typeof studyLessonItems>[1] = [
    { role: 'objective', blocks: goal ? [studyParagraph(goal)] : [] },
    { role: 'words', blocks: lesson.words.length ? [healthWordsTable(lesson)] : [] },
    { role: 'discovery', blocks: [
      ...(heading && heading !== title ? [studyParagraph(heading)] : []),
      ...(image ? [{ kind: 'image' as const, src: image, alt: lesson.visualAlt, caption: '' }] : []),
    ] },
    { role: 'rule', blocks: steps.length ? [studyExamples(steps, 'numeros')] : [] },
    { role: 'example', blocks: example ? [studyParagraph(example)] : [] },
    { role: 'practice', blocks: practice ? [practice] : [] },
    { role: 'summary', blocks: [studyParagraph(summary)] },
  ]
  const items = studyLessonItems(title, page === 1 ? sections.slice(0, 3) : page === 2 ? sections.slice(3) : sections)
  return <StudyTheoryLayout opening={page !== 2} items={items} content={items.map((item, index) =>
    <TheoryBlockView item={item} mode={mode} study key={index} />)} />
}
