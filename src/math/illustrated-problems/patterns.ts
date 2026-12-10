type Draw = (x: number, y: number, z: number, w: number) => number[]

export type ProblemPattern = {
  steps: string[]
  labels: string[]
  draw: Draw
  integerDivision?: 'full' | 'remainder' | 'capacity'
}

const two = (x: number, y: number) => [x * 3, y * 2]
const difference = (x: number, y: number) => [x * 3 + y, y]
const quotient = (x: number, y: number) => [x * y, y]
const withRemainder = (x: number, y: number) => [x * y + 1, y]
const divisionLabels = ['Quantité totale', 'Nombre de parts']

export const problemPatterns = {
  A: { steps: ['a + b'], labels: ['Au départ', 'Ajout'], draw: two },
  T: { steps: ['a + b'], labels: ['Première quantité', 'Deuxième quantité'], draw: two },
  D: { steps: ['a − b'], labels: ['Au départ', 'Retrait'], draw: difference },
  E: { steps: ['a − b'], labels: ['Première valeur', 'Valeur de comparaison'], draw: difference },
  M: { steps: ['a × b'], labels: ['Nombre de groupes', 'Par groupe'], draw: (x, y) => [x, y] },
  Q: { steps: ['a ÷ b'], labels: divisionLabels, draw: quotient },
  G: { steps: ['a ÷ b'], labels: ['Quantité totale', 'Taille d’un groupe'], draw: quotient },
  U: { steps: ['a ÷ b'], labels: ['Valeur totale', 'Nombre d’unités'], draw: quotient },
  E2: { steps: ['a ÷ b'], labels: ['Valeur à comparer', 'Valeur de référence'], draw: quotient },
  F: { steps: ['a ÷ b'], labels: ['Quantité disponible', 'Taille d’un groupe'], draw: withRemainder, integerDivision: 'full' },
  R: { steps: ['a ÷ b'], labels: ['Quantité disponible', 'Taille d’un groupe'], draw: withRemainder, integerDivision: 'remainder' },
  C: { steps: ['a ÷ b'], labels: ['Quantité à transporter', 'Capacité maximale'], draw: withRemainder, integerDivision: 'capacity' },
  D2: { steps: ['a ÷ b', 'r1 ÷ c'], labels: ['Quantité totale', 'Premier partage', 'Second partage'], draw: (x, y, z) => [x * y * z, y, z] },
  AS: { steps: ['a + b', 'r1 − c'], labels: ['Au départ', 'Ajout', 'Retrait'], draw: (x, y, z) => [x * 3 + z, y, z] },
  SA: { steps: ['a − b', 'r1 + c'], labels: ['Au départ', 'Retrait', 'Ajout'], draw: (x, y, z) => [x * 3 + y, y, z] },
  SB: { steps: ['b + c', 'a − r1'], labels: ['Total disponible', 'Première utilisation', 'Deuxième utilisation'], draw: (x, y, z) => [x * 2 + y + z, y, z] },
  MA: { steps: ['a × b', 'r1 + c'], labels: ['Nombre de groupes', 'Par groupe', 'En plus'], draw: (x, y, z) => [x, y, z] },
  AM: { steps: ['a + b', 'r1 × c'], labels: ['Premiers groupes', 'Autres groupes', 'Par groupe'], draw: (x, y, z) => [x, y, z] },
  AB: { steps: ['b × c', 'a + r1'], labels: ['Valeur de départ', 'Nombre d’unités', 'Par unité'], draw: (x, y, z) => [x * 2, y, z] },
  AD: { steps: ['a + b', 'r1 ÷ c'], labels: ['Première quantité', 'Deuxième quantité', 'Nombre de parts'], draw: (x, y, z) => [x * z - y, y, z] },
  DA: { steps: ['a ÷ b', 'r1 + c'], labels: ['Quantité à partager', 'Nombre de parts', 'En plus'], draw: (x, y, z) => [x * y, y, z] },
  ABd: { steps: ['b ÷ c', 'a + r1'], labels: ['Valeur de départ', 'Quantité à partager', 'Nombre de parts'], draw: (x, y, z) => [x, y * z, z] },
  MS: { steps: ['a × b', 'r1 − c'], labels: ['Nombre de groupes', 'Par groupe', 'Retrait'], draw: (x, y, z) => [x, y + 1, z] },
  SM: { steps: ['a − b', 'r1 × c'], labels: ['Groupes au départ', 'Groupes retirés', 'Par groupe restant'], draw: (x, y, z) => [x + y, y, z] },
  MB: { steps: ['b × c', 'a − r1'], labels: ['Disponible au départ', 'Nombre de groupes', 'Utilisé par groupe'], draw: (x, y, z) => [x * 2 + y * z, y, z] },
  SD: { steps: ['a − b', 'r1 ÷ c'], labels: ['Au départ', 'Quantité mise de côté', 'Nombre de parts'], draw: (x, y, z) => [x * z + y, y, z] },
  DS: { steps: ['a ÷ b', 'r1 − c'], labels: ['Quantité à partager', 'Nombre de parts', 'Retrait sur une part'], draw: (x, y, z) => [(x + z) * y, y, z] },
  SBd: { steps: ['b ÷ c', 'a − r1'], labels: ['Disponible au départ', 'Quantité à partager', 'Nombre de parts'], draw: (x, y, z) => [x * 2 + y, y * z, z] },
  MD: { steps: ['a × b', 'r1 ÷ c'], labels: ['Nombre de groupes', 'Par groupe', 'Nombre ou taille des parts'], draw: (x, y, z) => [x, y * z, z] },
  DM: { steps: ['a ÷ b', 'r1 × c'], labels: ['Valeur totale', 'Nombre initial', 'Nouveau nombre'], draw: (x, y, z) => [x * y, y, z] },
  MDp: { steps: ['b ÷ c', 'a × r1'], labels: ['Nombre de groupes', 'Quantité par groupe', 'Parts dans un groupe'], draw: (x, y, z) => [x, y * z, z] },
  MAS: { steps: ['a × b', 'r1 + c', 'r2 − d'], labels: ['Nombre de groupes', 'Par groupe', 'Ajout', 'Retrait'], draw: (x, y, z, w) => [x, y, z, w] },
  MSD: { steps: ['a × b', 'r1 − c', 'r2 ÷ d'], labels: ['Nombre de groupes', 'Par groupe', 'Retrait', 'Nombre de parts'],
    draw: (x, y, _z, w) => [x, y, x * y % w || w, w] },
  MASD: { steps: ['a × b', 'r1 + c', 'r2 − d', 'r3 ÷ e'], labels: ['Nombre de groupes', 'Par groupe', 'Ajout', 'Retrait', 'Nombre de parts'],
    draw: (x, y, z, w) => [x, y, z, (x * y + z) % w || w, w] },
} satisfies Record<string, ProblemPattern>
