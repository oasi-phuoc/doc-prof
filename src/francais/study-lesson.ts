import type { MathItem } from '@/math/types'
import { theorySpacerDivisor, type GrammarTheoryBlock, type TheoryImageCell } from './grammar-theory'
import type { StudyTheoryRole } from './theory-study'

export function studyParagraph(text: string): GrammarTheoryBlock {
  return { kind: 'paragraph', text }
}

export function studyExamples(items: readonly string[], marker: 'trait' | 'numeros' = 'trait'): GrammarTheoryBlock {
  return { kind: 'examples', marker, items: [...items] }
}

export function studyWords(words: readonly (readonly [string, string])[]): Extract<GrammarTheoryBlock, { kind: 'table' }> {
  return {
    kind: 'table', headers: ['Mot', 'Sens'], rowHeader: true,
    rows: words.map(([word, definition]) => [`{c}${word}{/c}`, definition]),
  }
}

export function studyColumnWidths(widths: unknown, table: Extract<GrammarTheoryBlock, { kind: 'table' }>): number[] | undefined {
  const count = Math.max(table.headers.length, ...table.rows.map(row => row.length)) + Number(Boolean(table.illustrations?.some(Boolean)))
  if (!Array.isArray(widths) || widths.length !== count ||
    widths.some(width => !Number.isFinite(width) || width <= 0 || width >= 100)) return undefined
  return widths
}

export function studyPictures(label: string, pictures: readonly TheoryImageCell[]): GrammarTheoryBlock[] {
  return Array.from({ length: Math.ceil(pictures.length / 2) }, (_, index) => ({
    kind: 'image-row', label, cells: pictures.slice(index * 2, index * 2 + 2),
  }))
}

export type StudyLessonSection = {
  role: StudyTheoryRole
  blocks: readonly GrammarTheoryBlock[]
  newPage?: boolean
}

export function studyLessonItems(title: string, sections: readonly StudyLessonSection[]): MathItem[] {
  const presentation = { title, strict: true } as const
  const item = (block: GrammarTheoryBlock, index: number, role?: StudyTheoryRole): MathItem => ({
    layout: 'theory', prompt: `${title}-${index}`, answer: '', noPoints: true,
    grammarTheoryFalc: true, grammarStudy: presentation, studyTheoryRole: role, theoryBlock: block,
  })
  const items = [item({ kind: 'heading', text: title }, 0)]
  for (const { role, blocks, newPage } of sections) {
    const content = blocks.filter(block => block.kind !== 'paragraph' || !theorySpacerDivisor(block.text))
    if (!content.length) continue
    if (newPage && items.length > 1) items[items.length - 1]!.theoryPageBreakAfter = true
    for (const block of content) items.push(item(block, items.length, role))
  }
  return items
}
