export const LOGISTIQUE_EVALUATION_DOMAIN = 'logistique-eva'
export const LOGISTIQUE_PQ_DOMAIN = 'logistique-pq'

export const LOGISTIQUE_BANKS = [
  { id: 'logistique-afp', label: 'Logistique AFP', diploma: 'AFP' },
  { id: 'logistique-cfc', label: 'Logistique CFC', diploma: 'CFC' },
] as const

export const LOGISTIQUE_DOMAIN_OPTIONS = [
  ...LOGISTIQUE_BANKS,
  { id: LOGISTIQUE_EVALUATION_DOMAIN, label: 'Logistique Évaluation' },
  { id: LOGISTIQUE_PQ_DOMAIN, label: 'Logistique PQ' },
] as const

export function canonicalLogistiqueDomain(value: string) {
  const key = value.trim().toLowerCase().replace(/^logisitique-/, 'logistique-')
  return LOGISTIQUE_DOMAIN_OPTIONS.find(({ id }) => id === key)?.id
}

export function logistiqueAccessDomains(value: string | undefined) {
  if (!value?.trim()) return LOGISTIQUE_DOMAIN_OPTIONS.map(({ id }) => id)
  return [...new Set(value.split(/[,;|]/).flatMap((token) => {
    const domain = canonicalLogistiqueDomain(token)
    return domain ? [domain] : []
  }))]
}
