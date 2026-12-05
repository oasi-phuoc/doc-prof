import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import type { TcfExercise } from '@/tcf/types'
import { isGuidedColumnType, isSingleColumnPractice } from '@/math/guided-practice'
import { isFundamentalPractice, SHAPE_PRACTICE } from '@/math/fundamental-practice'
import { NUMBER_LINE, NUMBER_SEQUENCE } from '@/math/numeracy-workshop'
import { MISSING_SIGNS } from '@/math/illustrated-arithmetic'
import { READ_PROBLEM, UNDERSTAND_PROBLEM } from '@/math/problem-study'

const internalGridLayouts: ReadonlySet<MathItem['layout']> = new Set([
  'vocab-table', 'letter-grid', 'syllable-table', 'vocab-match', 'syllable-complete',
  'listen-check', 'syllable-sound', 'syllable-pronounce', 'mark-letter', 'phrase-scramble',
  'determinant-fill', 'dictee-grid', 'count-sound', 'read-phrases', 'audio-match', 'audio-order', 'word-search',
])

export function worksheetBlockColumns({ columns, exerciseType, items }: WorksheetBlock): number {
  if (exerciseType === READ_PROBLEM) return 2
  if (exerciseType === NUMBER_LINE || exerciseType === NUMBER_SEQUENCE || exerciseType === MISSING_SIGNS) return 1
  if (exerciseType === UNDERSTAND_PROBLEM || items.some(item => (item.lineOperands?.length ?? 0) > 2)) return 1
  if (isSingleColumnPractice(exerciseType) ||
    (isFundamentalPractice(exerciseType) && exerciseType !== SHAPE_PRACTICE) ||
    items.some(({ layout }) => internalGridLayouts.has(layout))) return 1
  if (isGuidedColumnType(exerciseType) || exerciseType === SHAPE_PRACTICE) return Math.min(columns ?? 2, 2)
  return columns ?? 1
}

export type SheetBlockItems = {
  items: MathItem[]
  instruction: string
}

/**
 * Items d’un exercice sur toutes les feuilles issues de la même page
 * (y compris les « suite » après un saut manuel).
 * Sans coupure, renvoie la feuille principale seulement.
 */
export function blockItemsForConfig(
  worksheets: readonly WorksheetPage[],
  configIndex: number,
  blockIndex: number,
): SheetBlockItems | null {
  const parts: Array<{
    offset: number
    items: MathItem[]
    instruction: string
    continuation: boolean
    theorySlices: WorksheetBlock['logistiqueTheorySlices']
  }> = []
  worksheets.forEach((sheet, index) => {
    if ((sheet.configIndex ?? index) !== configIndex) return
    const block = sheet.blocks.find((entry, i) => (entry.sourceBlockIndex ?? i) === blockIndex)
    if (!block) return
    parts.push({
      offset: block.itemOffset ?? 0,
      items: block.items,
      instruction: block.instruction,
      continuation: Boolean(sheet.isContinuation) || (block.itemOffset ?? 0) > 0,
      theorySlices: block.logistiqueTheorySlices,
    })
  })
  if (parts.length === 0) return null
  const split = parts.some((part) => part.continuation)
  if (!split) {
    const main = parts[0]!
    return { items: main.items, instruction: main.instruction }
  }
  parts.sort((a, b) => a.offset - b.offset)
  // Graded texts/dialogues repeat supports on continuation sheets. Numeric offsets alone
  // would overwrite the preceding question with that repeated support.
  if (parts.every(part=>part.items.every(item=>item.grammar?.unit.kind==='reading'||item.grammar?.unit.kind==='scenario'))) {
    const seen=new Set<string>(),items:MathItem[]=[]
    for (const part of parts) for (const item of part.items) {
      const q=item.grammar!,p=q.readingPart??q.scenarioPart
      const key=q.id+':'+(p?.kind==='question'?p.questionId:'support')
      if (seen.has(key)) continue
      seen.add(key);items.push(item)
    }
    return {items,instruction:parts.find(part=>part.instruction.trim())?.instruction??''}
  }
  const items: MathItem[] = []
  let instruction = parts[0]!.instruction
  for (const part of parts) {
    if (part.offset === 0 && part.instruction.trim()) instruction = part.instruction
    for (let i = 0; i < part.items.length; i++) {
      items[part.theorySlices?.[i]?.sourceIndex ?? part.offset + i] = part.items[i]!
    }
  }
  return { items: items.filter((item) => item != null), instruction }
}

/** Exercice affiché (item support), y compris s’il est sur la première feuille d’une suite. */
export function tcfExerciseOnConfig(
  worksheets: readonly WorksheetPage[],
  configIndex: number,
  blockIndex: number,
): TcfExercise | undefined {
  for (let index = 0; index < worksheets.length; index++) {
    const sheet = worksheets[index]!
    if ((sheet.configIndex ?? index) !== configIndex) continue
    const block = sheet.blocks.find((entry, position) => (entry.sourceBlockIndex ?? position) === blockIndex)
    for (const item of block?.items ?? []) {
      const tcf = item.tcf
      if (tcf?.kind === 'support') return tcf.exercise
    }
  }
  return undefined
}
