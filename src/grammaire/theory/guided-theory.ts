import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { StudyTheoryRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'

type GrammarStudyLayout = 'dialogue' | 'marks' | 'forms' | 'map' | 'illustrated-questions' | 'mind-map' | 'summary-cards' | 'rule-cards'
type GrammarStudyLevel = 'A1' | 'A2' | 'B1'

type GrammarStudySpacing = {
  cardWidthPercent: number
  cardColumns: number[]
  exampleGapPx: number
}

export type GrammarStudyPresentation = {
  title?: string
  level?: GrammarStudyLevel
  blackFrames?: true
  spacing?: GrammarStudySpacing
  sectionEnd?: true
  layout?: GrammarStudyLayout
  number?: number
  objective?: string
  reminder?: string
  intro?: string
  strict?: true
  source?: true
}

export type GuidedGrammarTheory = {
  title: string
  level?: GrammarStudyLevel
  blackFrames?: true
  spacing?: GrammarStudySpacing
  stages: readonly {
    role: StudyTheoryRole
    layout?: GrammarStudyLayout
    intro?: string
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
  const presentation = { title: guide.title, level: guide.level, blackFrames: guide.blackFrames, spacing: guide.spacing, strict: true } as const
  const base = { layout: 'theory', answer: '', noPoints: true, grammarTheoryFalc: true } as const
  const items: MathItem[] = [{
    ...base,
    prompt: `${guide.title}-titre`,
    theoryBlock: { kind: 'heading', text: guide.title },
    grammarStudy: presentation,
  }]
  for (const [stageIndex, { role, layout, intro, blocks }] of guide.stages.entries()) {
    const previous = items.at(-1)
    if (previous && guide.pageStarts[paper].includes(role) && (!guide.blackFrames || previous.grammarStudy?.sectionEnd)) {
      previous.theoryPageBreakAfter = true
    }
    const sharesOpeningRow = role === 'objective' && guide.stages[stageIndex + 1]?.role === 'words'
    for (const [blockIndex, block] of blocks.entries()) {
      const sectionEnd = guide.blackFrames && !sharesOpeningRow && blockIndex === blocks.length - 1 ? true : undefined
      items.push({
        ...base,
        prompt: `${guide.title}-${items.length}`,
        theoryBlock: block,
        studyTheoryRole: role,
        grammarStudy: { ...presentation, layout, intro, sectionEnd, number: guide.blackFrames ? undefined : numberByRole[role] },
      })
    }
  }
  return items
}
