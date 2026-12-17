import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import type { TcfExercise } from '@/tcf/types'
export { worksheetBlockColumns } from '@/math/worksheet-columns'

export type WorksheetLocation = { configIndex: number; offset: number }

type SheetEntry = { sheet: WorksheetPage; index: number }
const sheetsByConfig = new WeakMap<readonly WorksheetPage[], Map<number, SheetEntry[]>>()
const emptySheets: readonly SheetEntry[] = []

export function worksheetSheetsAtConfig(worksheets: readonly WorksheetPage[], configIndex: number): readonly SheetEntry[] {
  let index = sheetsByConfig.get(worksheets)
  if (!index) {
    const groups = new Map<number, SheetEntry[]>()
    for (const [position, sheet] of worksheets.entries()) {
      const config = sheet.configIndex ?? position
      const entries = groups.get(config) ?? []
      entries.push({ sheet, index: position })
      groups.set(config, entries)
    }
    sheetsByConfig.set(worksheets, groups)
    index = groups
  }
  return index.get(configIndex) ?? emptySheets
}

export function worksheetLocationAt(worksheets: readonly WorksheetPage[], sheetIndex: number): WorksheetLocation {
  const index = Math.min(Math.max(0, sheetIndex), Math.max(0, worksheets.length - 1))
  const configIndex = worksheets[index]?.configIndex ?? index
  const offset = worksheetSheetsAtConfig(worksheets, configIndex).findIndex(entry => entry.index === index)
  return { configIndex, offset: Math.max(0, offset) }
}

export function worksheetIndexAt(worksheets: readonly WorksheetPage[], { configIndex, offset }: WorksheetLocation): number {
  const matching = worksheetSheetsAtConfig(worksheets, configIndex)
  if (matching.length) return matching[Math.min(offset, matching.length - 1)]!.index
  return Math.max(0, worksheets.findLastIndex((sheet, index) => (sheet.configIndex ?? index) < configIndex))
}

export type SheetBlockItems = Pick<WorksheetBlock, 'items' | 'instruction' | 'givens' | 'soutienSourceWords'>

type BlockPart = { block: WorksheetBlock; continuation: boolean }
const itemsByActivity = new WeakMap<readonly SheetEntry[], Map<number, SheetBlockItems | null>>()

function joinBlockParts(parts: BlockPart[]): SheetBlockItems {
  parts.sort((a, b) => (a.block.itemOffset ?? 0) - (b.block.itemOffset ?? 0))
  const first = parts[0]!.block
  const base = {
    ...(first.givens !== undefined && { givens: first.givens }),
    ...(first.soutienSourceWords !== undefined && { soutienSourceWords: first.soutienSourceWords }),
  }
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
  const sheets = worksheetSheetsAtConfig(worksheets, configIndex)
  if (!sheets.length) return null
  const activities = itemsByActivity.get(sheets) ?? new Map<number, SheetBlockItems | null>()
  if (activities.has(blockIndex)) return activities.get(blockIndex)!
  const result = collectBlockItems(sheets, blockIndex)
  activities.set(blockIndex, result)
  itemsByActivity.set(sheets, activities)
  return result
}

function collectBlockItems(sheets: readonly SheetEntry[], blockIndex: number): SheetBlockItems | null {
  const documents = new Map<number, BlockPart[]>()
  for (const { sheet } of sheets) {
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
  for (const { sheet } of worksheetSheetsAtConfig(worksheets, configIndex)) {
    const block = sheet.blocks.find((entry, position) => (entry.sourceBlockIndex ?? position) === blockIndex)
    for (const item of block?.items ?? []) {
      const tcf = item.tcf
      if (tcf?.kind === 'support') return tcf.exercise
    }
  }
  return undefined
}
