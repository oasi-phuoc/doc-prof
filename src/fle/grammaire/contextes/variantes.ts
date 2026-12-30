import { formationEmploi } from './variantes-formation-emploi'
import { santeComparaisons } from './variantes-sante-comparaisons'
import { collecteSorties } from './variantes-collecte-sorties'
import { demarchesSorties } from './variantes-demarches-sorties'
import { variantesA1 } from './variantes-a1'
import { achatsLocation } from './variantes-achats-location'

export type Variantes = Record<string, [titre: string, consigne: string, corrige: string, explication: string][]>

export const variantesA2: Variantes = {
  ...achatsLocation,
  ...demarchesSorties,
  ...collecteSorties,
  ...santeComparaisons,
  ...formationEmploi,
}

export const variantes: Variantes = {
  ...variantesA1,
  ...variantesA2,
}
