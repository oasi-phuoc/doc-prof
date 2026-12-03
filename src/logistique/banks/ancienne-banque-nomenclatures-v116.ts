import { etapeCalcul } from './ancienne-banque-calculs-v101'
import { rediger } from './ancienne-banque-formats-v098'
import { activite, cfc } from './ancienne-banque-formats-v116'

const frenchInteger = new Intl.NumberFormat('fr-CH')
const entier = (n: number) => frenchInteger.format(n)

type Bom = Readonly<Record<string, readonly (readonly [name: string, count: number])[]>>
type Structure = {
  ref: number
  produit: string
  variante: string
  volume: number
  racine: string
  structure: Bom
  demandes: readonly { nom: string; cibles: readonly string[] }[]
}
const demandes = (...names: string[]) => names.map(nom => ({ nom, cibles: [nom] }))

export const structuresV116: readonly Structure[] = [
  { ref: 2557, produit: 'Produit 3', variante: 'Ensembles Z et Y', volume: 78, racine: 'Produit 3', structure: {
    'Produit 3': [['Z', 9], ['Y', 5]],
    Z: [['A1', 4], ['A2', 6], ['B1', 2], ['C1', 5], ['C2', 7]],
    Y: [['A1', 3], ['A2', 6], ['B1', 5], ['B2', 4], ['C3', 7]],
  }, demandes: demandes('A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'C3') },
  { ref: 2559, produit: 'Adaptateur', variante: 'Vis P6-15Y', volume: 136, racine: 'Adaptateur', structure: {
    Adaptateur: [['E1', 5], ['E2', 3], ['P6-15Y', 7]], E1: [['SG1', 6], ['SG2', 9], ['P6-15Y', 3]],
    E2: [['SG3', 4], ['SG4', 3]], SG1: [], SG2: [['P6-15Y', 5]], SG3: [['P6-15Y', 9]], SG4: [['P6-15Y', 7]],
  }, demandes: [...demandes('P6-15Y'), { nom: 'sous-groupes SG', cibles: ['SG1', 'SG2', 'SG3', 'SG4'] }] },
  { ref: 2563, produit: 'Valve E1', variante: 'Pièces S1 à S5', volume: 113, racine: 'E1', structure: {
    E1: [['M2', 5], ['S2', 9], ['M1', 6]], M2: [['RU1', 8], ['S3', 6]], RU1: [['S4', 3], ['S2', 1]],
    M1: [['S4', 2], ['RU2', 4]], RU2: [['S1', 5], ['S3', 3], ['S5', 2]],
  }, demandes: demandes('S1', 'S2', 'S3', 'S4', 'S5') },
  { ref: 2566, produit: 'Adaptateur', variante: 'Vis M4x12Z', volume: 56, racine: 'Adaptateur', structure: {
    Adaptateur: [['E1', 6], ['E2', 4], ['M4x12Z', 6]], E1: [['SG1', 4], ['SG2', 8]], E2: [['SG3', 2], ['SG5', 3]],
    SG1: [['M4x12Z', 4]], SG2: [['M4x12Z', 7]], SG3: [['M4x12Z', 4]], SG5: [['M4x12Z', 5]],
  }, demandes: [...demandes('M4x12Z'), { nom: 'sous-groupes SG', cibles: ['SG1', 'SG2', 'SG3', 'SG5'] }] },
  { ref: 2567, produit: 'Valve E1', variante: 'Pièces P1 à P5', volume: 188, racine: 'E1', structure: {
    E1: [['Z1', 2], ['Z2', 4], ['P4', 2]], Z1: [['XP1', 9], ['P3', 8]], XP1: [['P2', 4], ['P1', 3]],
    Z2: [['XP2', 3], ['P2', 7], ['P4', 3]], XP2: [['P5', 6], ['P3', 5]],
  }, demandes: demandes('P1', 'P2', 'P3', 'P4', 'P5') },
  { ref: 2571, produit: 'Adaptateur', variante: 'Vis MT2x14', volume: 33, racine: 'Adaptateur', structure: {
    Adaptateur: [['E1', 4], ['E2', 3], ['MT2x14', 8]], E1: [['SG1', 3], ['SG2', 7], ['MT2x14', 2]],
    E2: [['SG3', 1], ['SG4', 7], ['SG5', 4]], SG1: [['MT2x14', 6]], SG2: [], SG3: [], SG4: [['MT2x14', 5]], SG5: [['MT2x14', 2]],
  }, demandes: [...demandes('MT2x14'), { nom: 'sous-groupes SG', cibles: ['SG1', 'SG2', 'SG3', 'SG4', 'SG5'] }] },
  { ref: 2572, produit: 'Produit 3', variante: 'Ensembles A et B', volume: 134, racine: 'Produit 3', structure: {
    'Produit 3': [['A', 4], ['B', 5]], A: [['A1', 3], ['A2', 2], ['A3', 5], ['B1', 1], ['C2', 4]],
    B: [['A1', 4], ['B1', 3], ['B2', 4], ['C1', 5], ['C2', 2]],
  }, demandes: demandes('A1', 'A2', 'A3', 'B1', 'B2', 'C1', 'C2') },
]

function chemins(structure: Bom, noeud: string, cibles: readonly string[], facteurs: number[] = []): number[][] {
  if (cibles.includes(noeud)) return [facteurs]
  return (structure[noeud] ?? []).flatMap(([child, count]) => chemins(structure, child, cibles, [...facteurs, count]))
}

function calculBesoins(produit: Structure, demande: Structure['demandes'][number]) {
  const { volume, racine, structure } = produit
  const contributions = chemins(structure, racine, demande.cibles)
  const parUnite = contributions.reduce((sum, path) => sum + path.reduce((acc, amount) => acc * amount, 1), 0)
  const detail = contributions.map((path) => path.length > 1 ? `(${path.join(' × ')})` : path[0]).join(' + ')
  return etapeCalcul(`Calculez la quantité totale de ${demande.nom} à préparer pour ${volume} produits complets.`,
    `Vous préparez ${volume} produits. Combien faut-il de pièces ou groupes « ${demande.nom} » en tout ?`,
    `Pour un produit : ${detail} = ${parUnite}. Pour le lot : ${parUnite} × ${volume}.`,
    `${entier(parUnite * volume)} unités.`)
}

function activiteNomenclature(produit: Structure) {
  const { ref, variante, volume, structure, racine } = produit
  const rows: [string, string][] = Object.entries(structure).filter(([, pieces]) => pieces.length).map(([k, pieces]) =>
    [k, pieces.map(([piece, n]) => `${n} × ${piece}`).join(' · ')])
  const questions = produit.demandes.map((demande) => calculBesoins(produit, demande))
  return activite(ref, '505', `nomenclature-${ref}`, `Préparer un lot · ${variante}`,
    `L’ordre de fabrication demande ${volume} unités « ${produit.produit} ». La colonne de droite décrit le contenu d’une unité de chaque ensemble indiqué à gauche.`,
    `Préparez les pièces de ${volume} produits « ${produit.produit} ». Le tableau montre ce que contient chaque ensemble.`,
    ['Ensemble', 'Pièces par ensemble'], rows, [
      rediger('comprendre', 2, 'Lisez la première ligne. Quels sont les ensembles directs du produit complet ?',
        'Regardez la première ligne du tableau. Quels ensembles faut-il préparer juste avant le montage du produit ?',
        structure[racine]!.filter(([piece]) => Object.hasOwn(structure, piece)).map(([piece, n]) => `${n} × ${piece}`).join(' · '),
        [1, 'les ensembles directs et leurs quantités']),
      { ...questions[0]!, figure: { src: `/assets/logistique/500/505/commun/log-505-nomenclature-${ref}-schema-v116.webp`,
        alt: 'Nomenclature d’origine avec les ensembles, les composants et les quantités par branche.', caption: '' } },
      ...questions.slice(1),
    ], cfc)
}

export const nomenclaturesV116 = structuresV116.map(activiteNomenclature)
