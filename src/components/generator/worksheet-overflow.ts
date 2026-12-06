import { TCF_B1_DOMAIN, TCF_CFR_DOMAIN, TCF_CSC_DOMAIN } from '@/tcf/catalog'
import { usesMathAutoPagination } from '@/math/worksheet-math-pagination'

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
