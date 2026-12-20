import { pageBlocks, replacePageBlocks, setPageBlock } from '@/math/page-model'
import type { ExerciseBlock, PageConfig } from '@/math/types'
import { TCM_CFR_DOCUMENT_TITLE } from '@/tcm-cfr/test'
import { TCM_CSC_DOCUMENT_TITLE } from '@/tcm-csc/test'
import { arithmeticActivityId, worksheetActivityIds } from '@/components/generator/libre/flat-items'
import { TPM_DOCUMENT_TITLE } from './test'

const formats = {
  tpm: { cover: 'tpm-consignes', title: TPM_DOCUMENT_TITLE },
  'tcm-cfr': { cover: 'tcm-cfr-consignes', title: TCM_CFR_DOCUMENT_TITLE },
  'tcm-csc': { cover: 'tcm-csc-consignes', title: TCM_CSC_DOCUMENT_TITLE },
} as const

export function mathAssessmentFormat(pages: readonly PageConfig[], evaluation: boolean) {
  const first = pages[0]
  if (!evaluation || pages.length < 2 || !first || !Object.hasOwn(formats, first.domain)) return null
  const format = formats[first.domain as keyof typeof formats]
  if (first.exerciseType !== format.cover || !pages.every((page) => page.domain === first.domain)) return null
  return { ...format, custom: first.customMathAssessment === true }
}

export function markMathAssessmentCopy(pages: PageConfig[]): PageConfig[] {
  return pages.map((page, index) => index === 0 ? { ...page, customMathAssessment: true } : page)
}

/** Le tirage dépend de la position. Le décalage compense le déplacement pour garder les valeurs. */
function movedBlock(block: ExerciseBlock, previousPosition: number, nextPosition: number, blockStep: number, id: string): ExerciseBlock {
  const delta = (previousPosition - nextPosition) * blockStep
  return {
    ...block,
    libreId: id,
    contentSeed: (block.contentSeed ?? 0) + delta,
    contentSeedTwin: block.contentSeedTwin == null ? undefined : block.contentSeedTwin + delta,
  }
}

export function renumberMathAssessment(pages: PageConfig[]): PageConfig[] {
  const numbers = new Map<number, number>()
  let next = 1
  return pages.map((page, pageIndex) => pageIndex === 0 ? page : pageBlocks(page).reduce<PageConfig>((result, block, index) => {
    const previous = block.exerciseNo
    let exerciseNo = previous == null ? undefined : numbers.get(previous)
    if (exerciseNo == null) {
      exerciseNo = next++
      if (previous != null) numbers.set(previous, exerciseNo)
    }
    return setPageBlock(result, index, { exerciseNo })
  }, page))
}

export function moveMathAssessmentPage(pages: PageConfig[], seed: number, from: number, to: number): PageConfig[] {
  const next = moveAssessmentPages(pages, seed, from, to)
  return next === pages ? pages : renumberMathAssessment(next)
}

export function moveAssessmentPages(pages: PageConfig[], seed: number, from: number, to: number): PageConfig[] {
  if (from < 1 || to < 1 || from >= pages.length || to >= pages.length || from === to) return pages
  const reserved = worksheetActivityIds(pages)
  const order = pages.map((_, index) => index)
  order.splice(to, 0, order.splice(from, 1)[0]!)
  return order.map((previous, next) => {
    const page = pages[previous]!
    if (previous === next) return page
    return pageBlocks(page).reduce<PageConfig>((result, block, index) => setPageBlock(result, index,
      movedBlock(block, previous, next, 7919, arithmeticActivityId(block, seed, previous, index, reserved))), page)
  })
}

export function mathAssessmentBlockGroups(page: PageConfig): number[][] {
  const blocks = pageBlocks(page)
  const groups: number[][] = []
  blocks.forEach(({ exerciseNo }, index) => {
    if (exerciseNo != null && blocks[index - 1]?.exerciseNo === exerciseNo) groups.at(-1)!.push(index)
    else groups.push([index])
  })
  return groups
}

export function moveMathAssessmentBlock(pages: PageConfig[], seed: number, pageIndex: number, blockIndex: number, delta: -1 | 1) {
  const page = pages[pageIndex]
  if (!page || pageIndex < 1) return null
  const groups = mathAssessmentBlockGroups(page)
  const from = groups.findIndex((group) => group.includes(blockIndex))
  const to = from + delta
  if (from < 0 || to < 0 || to >= groups.length) return null
  const nextGroups = [...groups]
  nextGroups.splice(to, 0, nextGroups.splice(from, 1)[0]!)
  const order = nextGroups.flat()
  const blocks = pageBlocks(page)
  const reserved = worksheetActivityIds(pages)
  const next = order.map((previous, index) => movedBlock(blocks[previous]!, previous, index, 10007,
    arithmeticActivityId(blocks[previous]!, seed, pageIndex, previous, reserved)))
  return { pages: renumberMathAssessment(pages.map((item, index) => index === pageIndex ? replacePageBlocks(page, next) : item)),
    blockIndex: order.indexOf(blockIndex) }
}
