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
