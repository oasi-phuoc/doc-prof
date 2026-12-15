import { TCF_B1_DOMAIN, TCF_CFR_DOMAIN, TCF_CSC_DOMAIN } from '@/tcf/catalog'
import { usesMathAutoPagination, type AlgebraPageMetrics } from '@/math/worksheet-math-pagination'

const tcfDomains = new Set<string>(['tcf', TCF_CSC_DOMAIN, TCF_CFR_DOMAIN, TCF_B1_DOMAIN])

export function usesWorksheetPageLimit(domain: string | undefined): boolean {
  return domain != null && !tcfDomains.has(domain)
}

export function worksheetPanelOverflows(panel: HTMLElement): boolean {
  const body = panel.querySelector<HTMLElement>(':scope > .sheet-body')
  if (!body || panel.clientHeight === 0) return false

  const footer = panel.querySelector<HTMLElement>(':scope > .doc-footer')
  const availableHeight = body.clientHeight
  const contentOverflows = body.scrollHeight > availableHeight + 2 ||
    Array.from(body.querySelectorAll<HTMLElement>('.exercise-grid')).some(grid =>
      Math.max(grid.scrollHeight, grid.offsetHeight) > availableHeight + 2)
  const footerOverlaps = footer && footer.getBoundingClientRect().bottom > panel.getBoundingClientRect().bottom + 1

  return contentOverflows || Boolean(footerOverlaps) || panel.scrollHeight > panel.clientHeight + 2
}

export function worksheetExceedsPageLimit(root: ParentNode): boolean {
  return Array.from(root.querySelectorAll<HTMLElement>('[data-worksheet-domain]'))
    .some(panel => usesWorksheetPageLimit(panel.dataset.worksheetDomain) && worksheetPanelOverflows(panel))
}

export function mathOverflowLimit(panel: HTMLElement): number | undefined {
  const items = Number(panel.dataset.worksheetQuestions)
  if (!usesMathAutoPagination(panel.dataset.worksheetDomain) || !(items > 1)) return
  const body = panel.querySelector<HTMLElement>(':scope > .sheet-body')
  const ratio = body && body.scrollHeight > 0 ? body.clientHeight / body.scrollHeight : 1
  return Math.max(1, Math.min(items - 1, Math.floor(items * ratio)))
}


/** Mesure les rangées avec les dimensions de la fiche, indépendamment du zoom de l’aperçu. */
export function measureAlgebraPages(panels: readonly HTMLElement[], configIndex: number): AlgebraPageMetrics | undefined {
  const metrics: AlgebraPageMetrics = { blocks: {} }
  for (const panel of panels) {
    if (panel.dataset.algebraFlow !== 'true' || Number(panel.dataset.worksheetConfig) !== configIndex) continue
    const body = panel.querySelector<HTMLElement>(':scope > .sheet-body')
    if (!body?.clientHeight) continue
    const usesFirstBody = configIndex === 0 && panel.dataset.worksheetContinuation !== 'true'
    const bodyKey = usesFirstBody ? 'firstBody' : 'laterBody'
    metrics[bodyKey] = Math.min(metrics[bodyKey] ?? Infinity, body.clientHeight)
    const blockGap = Number.parseFloat(getComputedStyle(body).rowGap) || 0
    for (const section of body.querySelectorAll<HTMLElement>(':scope > [data-question-offset]')) {
      const grid = section.querySelector<HTMLElement>(':scope > .exercise-grid')
      const items = grid?.querySelectorAll<HTMLElement>(':scope > .exercise-item')
      if (!grid || !items?.length) continue
      const offset = Number(section.dataset.questionOffset)
      const blockIndex = Number(section.dataset.sourceBlockIndex)
      const block = metrics.blocks[blockIndex] ??= { rows: {} }
      const heading = offset === 0 ? 'first' : 'continued'
      block[heading] = Math.max(block[heading] ?? 0, section.offsetHeight - grid.offsetHeight + blockGap)
      const gap = Number.parseFloat(getComputedStyle(grid).rowGap) || 0
      const rows: Array<{ index: number; top: number }> = []
      items.forEach((item, index) => {
        if (item.offsetTop !== rows.at(-1)?.top) rows.push({ index: offset + index, top: item.offsetTop })
      })
      // Les positions des lignes incluent aussi les marges des questions.
      const bottom = rows[0]!.top + grid.offsetHeight + gap
      rows.forEach(({ index, top }, row) => {
        const height = (rows[row + 1]?.top ?? bottom) - top
        block.rows[index] = Math.max(block.rows[index] ?? 0, height)
      })
    }
  }
  return Object.keys(metrics.blocks).length ? metrics : undefined
}
