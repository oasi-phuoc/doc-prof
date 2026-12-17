import { pageAsConfig, pageBlocks, replacePageBlock } from '@/math/page-model'
import type { PageConfig } from '@/math/types'
import { currentLogistiquePublication, logistiquePublication } from './approved-banks'
import { isLogistiqueDomain, isLogistiqueTheoryOption, validLogistiqueCataloguePages } from './catalog'
import { generateLogistique, logistiqueHasFalc, logistiqueHasTheoryOption, logistiqueHasSummary } from './generate'

export function validLogistiquePages(pages: readonly PageConfig[]): boolean {
  return validLogistiqueCataloguePages(pages) && pages.every((page) =>
    !isLogistiqueDomain(page.domain) || [page, ...(page.extraBlocks ?? [])].every((block) =>
      logistiquePublication(block.logistiqueBankRevision) &&
      (block.logistiqueTheoryView !== 'falc' || logistiqueHasFalc(block.exerciseType, block.logistiqueBankRevision)) &&
      (block.logistiqueTheoryView !== 'resume' || logistiqueHasSummary(block.exerciseType, block.logistiqueBankRevision)) &&
      (!isLogistiqueTheoryOption(block.logistiqueTheoryView) ||
        logistiqueHasTheoryOption(block.exerciseType, block.logistiqueTheoryView, block.logistiqueBankRevision))),
  )
}

export function freezeLogistiquePages(pages: PageConfig[], evaluation = false): PageConfig[] {
  return pages.map((page) => {
    if (!isLogistiqueDomain(page.domain)) return page
    return pageBlocks(page).reduce<PageConfig>((current, block, index) => {
      const freezeStory = evaluation && block.logistiqueEvaluation?.mode === 'histoire' && block.libreItems === undefined
      if (block.logistiqueBankRevision && !freezeStory) return current
      const frozen = { ...block, logistiqueBankRevision: block.logistiqueBankRevision ?? currentLogistiquePublication.revision }
      if (freezeStory) frozen.libreItems = generateLogistique(pageAsConfig(page, frozen), 1).items
      return replacePageBlock(current, index, frozen)
    }, page)
  })
}
