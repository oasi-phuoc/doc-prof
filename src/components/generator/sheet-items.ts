import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import type { TcfExercise } from '@/tcf/types'
export { worksheetBlockColumns } from '@/math/worksheet-columns'

export type WorksheetLocation = { configIndex: number; offset: number }

const sheetsByConfig = new WeakMap<readonly WorksheetPage[], Map<number, number[]>>()

function sheetIndices(worksheets: readonly WorksheetPage[], configIndex: number): readonly number[] {
  let index = sheetsByConfig.get(worksheets)
  if (!index) {
    index = new Map()
    worksheets.forEach((sheet, position) => {
      const config = sheet.configIndex ?? position
      const entries = index!.get(config) ?? []
      entries.push(position)
      index!.set(config, entries)
    })
    sheetsByConfig.set(worksheets, index)
  }
  return index.get(configIndex) ?? []
}

export function worksheetLocationAt(worksheets: readonly WorksheetPage[], sheetIndex: number): WorksheetLocation {
  const index = Math.min(Math.max(0, sheetIndex), Math.max(0, worksheets.length - 1))
  const configIndex = worksheets[index]?.configIndex ?? index
  return { configIndex, offset: Math.max(0, sheetIndices(worksheets, configIndex).indexOf(index)) }
}

export function worksheetIndexAt(worksheets: readonly WorksheetPage[], { configIndex, offset }: WorksheetLocation): number {
  const matching = sheetIndices(worksheets, configIndex)
  if (matching.length) return matching[Math.min(offset, matching.length - 1)]!
  return Math.max(0, worksheets.findLastIndex((sheet, index) => (sheet.configIndex ?? index) < configIndex))
}

export type SheetBlockItems = Pick<WorksheetBlock, 'items' | 'instruction' | 'givens' | 'soutienSourceWords'>

type BlockPart = { block: WorksheetBlock; continuation: boolean }

function joinBlockParts(parts: BlockPart[]): SheetBlockItems {
  parts.sort((a, b) => (a.block.itemOffset ?? 0) - (b.block.itemOffset ?? 0))
  const first = parts[0]!.block
  const base = { givens: first.givens, soutienSourceWords: first.soutienSourceWords }
  const split = parts.some(({ block, continuation }) => continuation || (block.itemOffset ?? 0) > 0)
  if (!split) return { ...base, items: first.items, instruction: first.instruction }
  // Graded texts/dialogues repeat supports on continuation sheets. Numeric offsets alone
  // would overwrite the preceding question with that repeated support.
  if (parts.every(({ block }) => block.items.every(item =>
    item.grammar?.unit.kind === 'reading' || item.grammar?.unit.kind === 'scenario'))) {
    const seen = new Set<string>(), items: MathItem[] = []
    for (const { block } of parts) for (const item of block.items) {
      const q = item.grammar!, part = q.readingPart ?? q.scenarioPart
      const key = q.id + ':' + (part?.kind === 'question' ? part.questionId : 'support')
      if (seen.has(key)) continue
      seen.add(key)
      items.push(item)
    }
    return { ...base, items, instruction: parts.find(({ block }) => block.instruction.trim())?.block.instruction ?? '' }
  }
  const items: MathItem[] = []
  let instruction = first.instruction
  for (const { block } of parts) {
    const offset = block.itemOffset ?? 0
    if (offset === 0 && block.instruction.trim()) instruction = block.instruction
    for (const [index, item] of block.items.entries()) {
      items[block.logistiqueTheorySlices?.[index]?.sourceIndex ?? offset + index] = item
    }
  }
  return { ...base, items: items.filter((item) => item != null), instruction }
}

/** Gather only the requested exercise, including its continuation sheets and reading documents. */
export function blockItemsForConfig(
  worksheets: readonly WorksheetPage[],
  configIndex: number,
  blockIndex: number,
): SheetBlockItems | null {
  const documents = new Map<number, BlockPart[]>()
  for (const index of sheetIndices(worksheets, configIndex)) {
    const sheet = worksheets[index]!
    sheet.blocks.forEach((block, position) => {
      if ((block.sourceBlockIndex ?? position) !== blockIndex) return
      const document = block.sourceDocumentIndex ?? 0
      const group = documents.get(document) ?? []
      group.push({ block, continuation: Boolean(sheet.isContinuation) })
      documents.set(document, group)
    })
  }
  if (!documents.size) return null
  const parts = [...documents.values()].map(joinBlockParts)
  const first = parts[0]!
  return parts.length === 1 ? first : { ...first, items: parts.flatMap(part => part.items) }
}

/** Exercice affiché (item support), y compris s’il est sur la première feuille d’une suite. */
export function tcfExerciseOnConfig(
  worksheets: readonly WorksheetPage[],
  configIndex: number,
  blockIndex: number,
): TcfExercise | undefined {
  for (const index of sheetIndices(worksheets, configIndex)) {
    const sheet = worksheets[index]!
    const block = sheet.blocks.find((entry, position) => (entry.sourceBlockIndex ?? position) === blockIndex)
    for (const item of block?.items ?? []) {
      const tcf = item.tcf
      if (tcf?.kind === 'support') return tcf.exercise
    }
  }
  return undefined
}
