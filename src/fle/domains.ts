import type { Domain } from '@/math/types'

/** Même catalogue de niveaux pour le générateur et les droits des fiches. */
export const FLE_DOMAIN_OPTIONS = [
  { id: 'fle-a1', label: 'FLE A1', level: 'A1' },
  { id: 'fle-a2', label: 'FLE A2', level: 'A2' },
  { id: 'fle-b1', label: 'FLE B1', level: 'B1' },
] as const

export type FleDomain = typeof FLE_DOMAIN_OPTIONS[number]['id']

export function isFleDomain(value: unknown): value is FleDomain {
  return FLE_DOMAIN_OPTIONS.some(({ id }) => id === value)
}

export function fleLevelForDomain(domain: FleDomain) {
  return FLE_DOMAIN_OPTIONS.find(({ id }) => id === domain)!.level
}

/** Ces banques sont des thèmes FLE, sans droit d’accès distinct. */
export const fleSections = [
  { id: 'santé', label: 'Sciences et santé' },
  { id: 'vie-scolaire', label: 'Vie scolaire' },
  { id: 'société', label: 'Société suisse' },
] as const

export function isFleSection(value: string) {
  return fleSections.some(({ id }) => id === value)
}

/** Une fiche garde son niveau FLE, chaque bloc reprend les outils de sa banque. */
export function fleSourceDomain(domain: Domain, id: string): Domain {
  if (domain === 'soutien-fr' && isSchoolGrammar(id)) return 'grammaire'
  if (isFleDomain(domain)) {
    if (id.startsWith('gram-')) return 'grammaire'
    if (id.startsWith('sante-')) return 'santé'
    if (id.startsWith('vie-scolaire-')) return 'vie-scolaire'
    if (id.startsWith('societe-')) return 'société'
  }
  return domain
}

/** Les années HarmoS sont des degrés scolaires, pas des niveaux de langue. */
export function isSchoolGrammar(id: string) {
  return id === 'gram-phrase' || id === 'gram-classes' || id === 'gram-fonctions' ||
    id.startsWith('gram-harmos') || id.startsWith('gram-ex-harmos-')
}
