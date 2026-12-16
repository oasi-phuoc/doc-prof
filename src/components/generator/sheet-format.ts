import { isIndependentListProfile, liveEditorProfile, usesIndependentHalves } from './libre/profiles'
import { pageBlocks, setPageBlock } from '@/math/page-model'
import type { ExerciseBlock, PageConfig, WorksheetPage } from '@/math/types'
import { isLogistiqueDomain } from '@/logistique/catalog'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'

/** Format de la feuille imprimable. */
export type SheetFormat = 'a4-portrait' | 'a5-double-landscape'

export const SHEET_FORMAT_LABELS: Record<SheetFormat, string> = {
  'a4-portrait': 'Portrait A4',
  'a5-double-landscape': 'Paysage — double A5',
}

export function isA5DoubleFormat(format: SheetFormat | undefined): boolean {
  return format === 'a5-double-landscape'
}

export type A5WorksheetPair = { configIndex: number; left?: WorksheetPage; right?: WorksheetPage }
const a5ConfigByPage = new WeakMap<PageConfig, Partial<Record<'left' | 'right', PageConfig>>>()

type IndexedPair = { pair: A5WorksheetPair; index: number }
const a5PairsByConfig = new WeakMap<readonly A5WorksheetPair[], Map<number, IndexedPair[]>>()
const emptyPairs: readonly IndexedPair[] = []

export function a5PairsAtConfig(pairs: readonly A5WorksheetPair[], configIndex: number): readonly IndexedPair[] {
  let groups = a5PairsByConfig.get(pairs)
  if (!groups) {
    groups = new Map()
    for (const [index, pair] of pairs.entries()) {
      const entries = groups.get(pair.configIndex) ?? []
      entries.push({ pair, index })
      groups.set(pair.configIndex, entries)
    }
    a5PairsByConfig.set(pairs, groups)
  }
  return groups.get(configIndex) ?? emptyPairs
}

export function pairA5Worksheets(left: WorksheetPage[], right: WorksheetPage[]): A5WorksheetPair[] {
  const groups = new Map<number, { left: WorksheetPage[]; right: WorksheetPage[] }>()
  function add(sheets: WorksheetPage[], side: 'left' | 'right') {
    sheets.forEach((sheet, index) => {
      const config = sheet.configIndex ?? index
      const group = groups.get(config) ?? { left: [], right: [] }
      group[side].push(sheet)
      groups.set(config, group)
    })
  }
  add(left, 'left')
  add(right, 'right')
  return [...groups].sort(([a], [b]) => a - b).flatMap(([configIndex, group]) =>
    Array.from({ length: Math.max(group.left.length, group.right.length) }, (_, index) => ({
      configIndex, left: group.left[index], right: group.right[index],
    })))
}

/**
 * Prépare une PageConfig pour une moitié A5.
 * Les tirages utilisent la graine de leur moitié. Les fiches libres de
 * Logistique reproduisent leurs questions et leurs médias sur les deux moitiés.
 */
export function pageForA5Half(page: PageConfig, half: 'left' | 'right'): PageConfig {
  const pair = a5ConfigByPage.get(page) ?? {}
  if (pair[half]) return pair[half]
  const blocks = pageBlocks(page)
  const logistics = isLogistiqueDomain(page.domain)
  let next: PageConfig = { ...page, worksheetPaper: 'a5' }
  blocks.forEach((block, index) => {
    const profile = liveEditorProfile(page.domain, block.exerciseType, 'a5-double-landscape', block.grammarPresentation)
    // Les deux exemplaires d’un document grammatical personnalisé utilisent sa sélection enregistrée.
    const useTwinSeed = half === 'right' && !(profile === 'grammaire-graduee' && block.grammarSnapshot?.editedInLibre)
    const seed = (useTwinSeed ? block.contentSeedTwin : undefined) ?? block.contentSeed ?? 0
    const independent = usesIndependentHalves(profile)
    /** Une référence a le même contenu dans les deux exemplaires. */
    const sharedReference = profile === 'theorie'
    const sharedPhrase = profile === 'phrase' && Boolean(block.phraseItems?.length)
    const sharedLegacyQuestions = logistics && !block.libreId
    const rightLibre = independent && half === 'right' ? block.a5RightLibre : undefined
    const sharedEvaluation = independent && page.domain === LOGISTIQUE_EVALUATION_DOMAIN
    const keepCustomized = independent && half === 'left' && (isIndependentListProfile(profile)
      ? Boolean(block.libreItems?.length) : block.libreItems?.some(({ libreId }) => libreId))
    const sharedItems = sharedEvaluation && half === 'right'
      ? block.libreItems?.map((item) => item.libreId ? { ...item, libreId: undefined } : item)
      : block.libreItems
    const positionSelection = block.positionSceneSelection
    next = setPageBlock(next, index, {
      contentSeed: seed,
      contentSeedTwin: undefined,
      ...(half === 'right' && block.realMapTwin && {
        realMapId: block.realMapTwin.planId,
        realMapQuestionSelection: block.realMapTwin.questionSelection,
      }),
      realMapTwin: undefined,
      ...(half === 'right' && positionSelection?.rightQuestionIds && {
        positionSceneSelection: { ...positionSelection, questionIds: positionSelection.rightQuestionIds },
      }),
      a5RightLibre: undefined,
      count: rightLibre?.count ?? block.count,
      calliText: undefined,
      gameEntries: undefined,
      gameText: undefined,
      gameSelectedIds: undefined,
      phraseItems: sharedPhrase ? block.phraseItems : undefined,
      phraseInstruction: sharedPhrase ? block.phraseInstruction : undefined,
      libreId: rightLibre?.id ?? (keepCustomized ? block.libreId : undefined),
      libreItems: rightLibre?.items ?? (keepCustomized || sharedReference || sharedLegacyQuestions || sharedEvaluation ? sharedItems : undefined),
      libreInstruction: rightLibre?.instruction ?? (keepCustomized || sharedReference || sharedLegacyQuestions || sharedEvaluation ? block.libreInstruction : undefined),
    })
  })
  pair[half] = next
  a5ConfigByPage.set(page, pair)
  return next
}

/**
 * Prépare un refresh sur une moitié A5 sans faire bouger l’autre.
 * Si la jumelle n’existait pas encore, on fige d’abord le tirage courant
 * sur la moitié non ciblée.
 */
export function patchBlockSeedForHalf(
  block: ExerciseBlock,
  half: 'left' | 'right',
  nextSeed: number,
): Partial<ExerciseBlock> {
  const current = block.contentSeed ?? 0
  if (half === 'right') {
    return { contentSeedTwin: nextSeed }
  }
  if (block.contentSeedTwin == null) {
    return { contentSeed: nextSeed, contentSeedTwin: current }
  }
  return { contentSeed: nextSeed }
}
