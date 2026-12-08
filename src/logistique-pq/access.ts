import { isLogistiquePqDomain } from '../logistique/domains'
import { ficheHasDomain } from '../fiches/recipe-domain'

export function ficheUsesLogistiquePq(recipe: unknown) {
  return ficheHasDomain(recipe, isLogistiquePqDomain)
}
