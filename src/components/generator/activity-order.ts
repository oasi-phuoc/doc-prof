import { pageBlocks, replacePageBlocks, swapPageExercises } from '@/math/page-model'
import { PAGE_SEED_STEP } from '@/math/rng'
import type { PageConfig } from '@/math/types'
import { arithmeticActivityId, worksheetActivityIds } from './libre/flat-items'

/** Déplacer une activité sans changer le tirage, les champs en cours ni les deux versions A5. */
export function moveActivity(pages: PageConfig[], seed: number, page: number, block: number | null, delta: -1 | 1) {
  const current = pages[page]
  if (!current) return pages
  const from = block ?? page
  const to = from + delta
  const entries = block == null ? pages : pageBlocks(current)
  if (!entries[from] || !entries[to]) return pages
  const reserved = worksheetActivityIds(pages)
  const swap = (index: number) => index === from ? to : index === to ? from : index
  return pages.map((entry, pageIndex) => {
    if (block !== null) {
      if (pageIndex !== page) return entry
      const prepared = pageBlocks(entry).map((item, index) => index === from || index === to
        ? { ...item, libreId: arithmeticActivityId(item, seed, page, index, reserved) } : item)
      return swapPageExercises(replacePageBlocks(entry, prepared), from, to)
    }
    const previousPage = swap(pageIndex)
    if (previousPage === pageIndex) return entry
    const source = pages[previousPage]!
    const offset = (previousPage - pageIndex) * PAGE_SEED_STEP
    return replacePageBlocks(source, pageBlocks(source).map((item, position) => ({
      ...item,
      libreId: arithmeticActivityId(item, seed, previousPage, position, reserved),
      contentSeed: (item.contentSeed ?? 0) + offset,
      contentSeedTwin: item.contentSeedTwin == null ? undefined : item.contentSeedTwin + offset,
    })))
  })
}
