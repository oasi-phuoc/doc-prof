import { canonicalLogistiqueDomain } from '../logistique/domains'
import { ficheHasBlock, ficheHasDomain } from './recipe-domain'

export const FULL_RESTRICTED_TOPIC = 'addition'

export function fullDomainAllowed(domain: unknown): boolean {
  return typeof domain === 'string' && canonicalLogistiqueDomain(domain) === undefined
}

export function isAdditionActivity({ topic, exerciseType }: { topic?: unknown; exerciseType?: unknown }): boolean {
  return topic === FULL_RESTRICTED_TOPIC || (!topic && typeof exerciseType === 'string' &&
    /^(?:math-theorie-)?addition(?:-|$)/u.test(exerciseType))
}

export function fullRecipeAllowed(recipe: unknown): boolean {
  return !ficheHasDomain(recipe, domain => typeof domain === 'string' && !fullDomainAllowed(domain)) &&
    !ficheHasBlock(recipe, isAdditionActivity)
}
