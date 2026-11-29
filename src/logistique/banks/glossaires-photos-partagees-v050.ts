import type { LogistiqueUnit } from '../approved-banks'

// Codes des modules dont la photo montre la même notion dans un contexte compatible.
const sources: Readonly<Partial<Record<string, Readonly<Record<string, string>>>>> = {
  '610': { Terminal: '607' },
  '611': { Consolidation: '601', Implantation: '408' },
  '612': { Groupage: '604' },
  '615': { Hub: '608', NPA: '605' },
  '616': { 'Centre de distribution': '402', 'Identifiant d’envoi': '605' },
  '702': { 'Capital immobilisé': '401' },
  '704': { 'Analyse ABC': '311', Rupture: '401' },
  '802': { 'Indicateur de choc': '307', Statut: '310' },
  '803': { PCP: '505', 'Ordre de fabrication': '505' },
  '809': { Capacité: '505', Cadence: '503' },
}

export function shareLogistiqueGlossaryPhotos(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  const glossaries = new Map(units.filter((unit) => unit.kind === 'glossaire')
    .map(({ module, illustrations }) => [module, illustrations]))
  return units.map((unit) => {
    const terms = sources[unit.module]
    if (unit.kind !== 'glossaire' || !terms) return unit
    const photos = Object.entries(terms).flatMap(([term, source]) => {
      const photo = glossaries.get(source)?.[term]
      return photo ? [[term, photo] as const] : []
    })
    return { ...unit, revision: `${unit.module}-glossaire-illustre-v008`,
      illustrations: { ...unit.illustrations, ...Object.fromEntries(photos) } }
  })
}
