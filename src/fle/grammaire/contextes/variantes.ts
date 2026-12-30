import { variantesA1 } from './variantes-a1'
import { achatsLocation } from './variantes-achats-location'
import { communicationB1 } from './variantes-b1-communication'
import { evenementsB1 } from './variantes-b1-evenements'
import { collecteSorties } from './variantes-collecte-sorties'
import { demarchesSorties } from './variantes-demarches-sorties'
import { formationEmploi } from './variantes-formation-emploi'
import { santeComparaisons } from './variantes-sante-comparaisons'

export type Variantes = Record<string, [titre: string, consigne: string, corrige: string, explication: string][]>

export const variantesA2: Variantes = {
  ...achatsLocation,
  ...demarchesSorties,
  ...collecteSorties,
  ...santeComparaisons,
  ...formationEmploi,
}

export const variantesB1: Variantes = {
  ...evenementsB1,
  ...communicationB1,
}

export const variantes: Variantes = {
  ...variantesA1,
  ...variantesA2,
  ...variantesB1,
}
