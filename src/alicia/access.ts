import { ficheHasDomain } from '../fiches/recipe-domain'

export const ALICIA_DOMAIN = 'alicia'

export function canAccessAlicia(account: string | null): boolean {
  return account === 'admin' || account === 'full'
}

export function ficheUsesAlicia(recipe: unknown): boolean {
  return ficheHasDomain(recipe, domain => domain === ALICIA_DOMAIN)
}
