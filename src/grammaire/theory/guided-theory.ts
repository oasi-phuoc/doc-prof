import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { StudyTheoryRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'

type GrammarStudyLayout = 'dialogue' | 'marks' | 'forms' | 'map'
type GrammarStudyLevel = 'A1' | 'A2' | 'B1'

export type GrammarStudyPresentation = {
  title?: string
  level?: GrammarStudyLevel
  layout?: GrammarStudyLayout
  number?: number
  objective?: string
  reminder?: string
  strict?: true
  source?: true
  frames?: 'black'
}

export type GuidedGrammarTheory = {
  title: string
  level: GrammarStudyLevel
  frames?: GrammarStudyPresentation['frames']
  stages: readonly {
    role: StudyTheoryRole
    layout?: GrammarStudyLayout
    blocks: readonly GrammarTheoryBlock[]
  }[]
  pageStarts: Record<'a4' | 'a5', readonly StudyTheoryRole[]>
}

const numberByRole: Partial<Record<StudyTheoryRole, number>> = {
  recall: 1,
  discovery: 2,
  rule: 3,
  example: 4,
  practice: 5,
  warning: 6,
  summary: 7,
}

export function guidedGrammarItems(guide: GuidedGrammarTheory, paper: 'a4' | 'a5'): MathItem[] {
  const presentation = { title: guide.title, level: guide.level, frames: guide.frames, strict: true } as const
  const base = { layout: 'theory', answer: '', noPoints: true, grammarTheoryFalc: true } as const
  const items: MathItem[] = [{
    ...base,
    prompt: `${guide.title}-titre`,
    theoryBlock: { kind: 'heading', text: guide.title },
    grammarStudy: presentation,
  }]
  for (const { role, layout, blocks } of guide.stages) {
    const previous = items.at(-1)
    if (previous && guide.pageStarts[paper].includes(role)) previous.theoryPageBreakAfter = true
    for (const block of blocks) {
      items.push({
        ...base,
        prompt: `${guide.title}-${items.length}`,
        theoryBlock: block,
        studyTheoryRole: role,
        grammarStudy: { ...presentation, layout, number: numberByRole[role] },
      })
    }
  }
  return items
}
