import type { WorksheetPage } from '@/math/types'

export function paginateAcmWorksheet(worksheet: WorksheetPage, singleRow = false): WorksheetPage[] {
  const hasIllustrations = worksheet.blocks.some(({ items }) => {
    const activity = items[0]?.acm
    return activity?.stepImages && activity.stepImages.length === activity.steps.length
  })
  if (!hasIllustrations) return [worksheet]

  // The first page also carries the header and materials. Keep rows of two intact.
  const firstPageSteps = 2
  const continuationSteps = singleRow ? 2 : 4
  const pages = worksheet.blocks.flatMap((block, sourceBlockIndex) => {
    const source = { ...block, sourceBlockIndex }
    const item = block.items[0]
    const activity = item?.acm
    if (!activity?.stepImages || activity.stepImages.length !== activity.steps.length) {
      return [{ ...worksheet, blocks: [source], items: source.items }]
    }

    const illustrations = activity.stepImages
    if (activity.steps.length <= firstPageSteps) return [{ ...worksheet, blocks: [source], items: source.items }]

    const pageCount = 1 + Math.ceil((activity.steps.length - firstPageSteps) / continuationSteps)
    return Array.from({ length: pageCount }, (_, index) => {
      const offset = index === 0 ? 0 : firstPageSteps + (index - 1) * continuationSteps
      const end = offset + (index === 0 ? firstPageSteps : continuationSteps)
      const title = index ? `${activity.title} (suite)` : activity.title
      const items = [{
        ...item,
        acmStepOffset: offset,
        acm: { ...activity, title, steps: activity.steps.slice(offset, end), stepImages: illustrations.slice(offset, end) },
      }]
      const section = { ...source, title, items, instruction: index ? '' : source.instruction }
      return { ...worksheet, blocks: [section], items }
    })
  })
  return pages.map((page, index) => ({ ...page, isContinuation: index > 0 }))
}
