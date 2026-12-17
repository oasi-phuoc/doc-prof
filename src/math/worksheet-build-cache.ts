import type { TcfExercise } from '@/tcf/types'
import type { AlgebraGiven, ExerciseBlock, MathItem, PageConfig, WorksheetBlock, WorksheetDocument, WorksheetPage } from './types'

export type ActivityDraw = {
  title: string
  instruction: string
  items: MathItem[]
  givens?: AlgebraGiven[]
  document?: WorksheetDocument
  bankQuestionCap?: number
  tcfQuestionPageBreakBefore?: number[]
}

export type ResolvedDocuments = { input: PageConfig; seed: number; parts: TcfExercise[] | null }

export type BuiltActivity = {
  block: ExerciseBlock
  input: PageConfig
  seed: number
  worksheetSeed: number
  start: number
  end: number
  draw: ActivityDraw
  result: WorksheetBlock
}

export type BuiltConfigPage = {
  key: object
  activities: BuiltActivity[]
  documents: (ResolvedDocuments | undefined)[]
  sheets: WorksheetPage[]
  end: number
}

export type WorksheetBuildCache = {
  pages: BuiltConfigPage[]
  wordSources: Map<string, { config: PageConfig; seed: number; worksheetSeed: number; items: MathItem[] }>
  sheets?: WorksheetPage[]
}

export const worksheetBuildCache = (): WorksheetBuildCache => ({ pages: [], wordSources: new Map() })

// Recipes and rendered blocks consist of immutable data. Shared references are the fast path.
export function sameWorksheetData<T>(left: T, right: T): boolean {
  if (Object.is(left, right)) return true
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false
  const proto = Object.getPrototypeOf(left)
  if (proto !== Object.getPrototypeOf(right)) return false
  if (Array.isArray(left)) {
    if (!Array.isArray(right) || left.length !== right.length) return false
  } else if (proto !== Object.prototype && proto !== null) return false
  const keys = Object.keys(left) as (keyof T)[]
  return keys.length === Object.keys(right).length &&
    keys.every(key => Object.hasOwn(right, key) && sameWorksheetData(left[key], right[key]))
}

// The effective seed is checked separately, and these options are applied after the draw.
const presentationOnlyFields = new Set<keyof PageConfig>([
  'contentSeed', 'contentSeedTwin', 'exerciseNo', 'a5RightLibre',
  'inlineBlankPx', 'questionGapPx', 'columnGapPx', 'questionPaddingPx', 'columnPaddingPx', 'activityLayout',
  'answerLineHeightPx', 'answerLineWidthPx', 'answerLineAutoWidth',
  'correctionInstruction', 'correctionPosition', 'oralAnswerModes', 'problemDraftGrids', 'realMapSeparatePages',
  'solidViewDoublePerspective', 'perimeterOutlineColor',
])

// The math generator applies these overrides to the drawn questions afterwards.
const mathOverlayFields = new Set<keyof PageConfig>(['libreId', 'libreItems', 'libreInstruction'])

// A loaded recipe omits unset fields. The editor can write them back as undefined.
export function sameActivityInput(previous: PageConfig, current: PageConfig, drawOnly = false): boolean {
  const keys = new Set([...Object.keys(previous), ...Object.keys(current)] as (keyof PageConfig)[])
  const mathOverlay = drawOnly && (current.domain === 'algèbre' || current.domain === 'géométrie')
  for (const key of keys) {
    if (drawOnly && presentationOnlyFields.has(key)) continue
    if (mathOverlay && mathOverlayFields.has(key)) continue
    if (!sameWorksheetData(previous[key], current[key])) return false
  }
  return true
}

const paginationOverlays = new Set<keyof PageConfig>([
  ...mathOverlayFields, 'a5RightLibre', 'extraBlocks',
])

function samePaginationSettings(previous: Partial<PageConfig>, current: Partial<PageConfig>): boolean {
  if (previous === current) return true
  const keys = new Set([...Object.keys(previous), ...Object.keys(current)] as (keyof PageConfig)[])
  for (const key of keys) {
    if (!paginationOverlays.has(key) && !sameWorksheetData(previous[key], current[key])) return false
  }
  const before = previous.a5RightLibre
  const after = current.a5RightLibre
  return (before?.count ?? previous.count) === (after?.count ?? current.count) &&
    (!before || !after || before.items.length === after.items.length) &&
    (!previous.libreItems || !current.libreItems || previous.libreItems.length === current.libreItems.length)
}

/** An edit to question content can start from the current preview's measured pagination. */
export function sameMathPaginationInputs(previous: PageConfig, current: PageConfig): boolean {
  if (previous.domain !== current.domain || (current.domain !== 'algèbre' && current.domain !== 'géométrie')) return false
  if (!samePaginationSettings(previous, current)) return false
  const before = previous.extraBlocks ?? []
  const after = current.extraBlocks ?? []
  return before.length === after.length && before.every((block, index) => samePaginationSettings(block, after[index]!))
}

export function reuseWorksheetPage(page: WorksheetPage, previous?: WorksheetPage): WorksheetPage {
  if (!previous || page === previous) return page
  if (page.configIndex !== previous.configIndex) return page
  if (sameWorksheetData(page, previous)) return previous
  const retainedItems = new Map<MathItem, MathItem>()
  const blocks = page.blocks.map((block, index) => {
    const existing = previous.blocks[index]
    if (!existing || existing === block || existing.exerciseType !== block.exerciseType) return block
    if (sameWorksheetData(existing, block)) {
      if (block.items !== existing.items) {
        block.items.forEach((item, position) => retainedItems.set(item, existing.items[position]!))
      }
      return existing
    }
    const items = block.items.map((item, position) => {
      const prior = existing.items[position]
      if (!prior || item === prior || !sameWorksheetData(item, prior)) return item
      retainedItems.set(item, prior)
      return prior
    })
    return items.some((item, position) => item !== block.items[position]) ? { ...block, items } : block
  })
  const items = retainedItems.size ? page.items.map(item => retainedItems.get(item) ?? item) : page.items
  return blocks.some((block, index) => block !== page.blocks[index]) ? { ...page, blocks, items } : page
}
