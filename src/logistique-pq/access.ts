import { isLogistiquePqDomain } from '../logistique/domains'

function hasRestrictedDomain(block: unknown) {
  return Boolean(block && typeof block === 'object' && 'domain' in block && isLogistiquePqDomain(block.domain))
}

export function ficheUsesLogistiquePq(recipe: unknown) {
  if (!recipe || typeof recipe !== 'object') return false
  const { pages, libreSnapshot } = recipe as { pages?: unknown; libreSnapshot?: unknown }
  return [pages, libreSnapshot].some((section) => Array.isArray(section) && section.some((page: unknown) =>
    hasRestrictedDomain(page) || Boolean(page && typeof page === 'object' && 'extraBlocks' in page &&
      Array.isArray(page.extraBlocks) && page.extraBlocks.some(hasRestrictedDomain))))
}
