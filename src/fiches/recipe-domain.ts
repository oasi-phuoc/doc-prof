export function ficheHasDomain(recipe: unknown, isDomain: (domain: unknown) => boolean): boolean {
  if (!recipe || typeof recipe !== 'object') return false
  const { pages, libreSnapshot } = recipe as { pages?: unknown; libreSnapshot?: unknown }
  const matches = (block: unknown) =>
    Boolean(block && typeof block === 'object' && 'domain' in block && isDomain(block.domain))
  return [pages, libreSnapshot].some(section => Array.isArray(section) && section.some((page: unknown) =>
    matches(page) || Boolean(page && typeof page === 'object' && 'extraBlocks' in page &&
      Array.isArray(page.extraBlocks) && page.extraBlocks.some(matches))))
}
