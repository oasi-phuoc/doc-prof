import type { Rng } from '@/math/rng'
import type { LogistiqueStory } from './evaluation'
import type { LogistiqueStoryStep } from './inventory-story'

export const supplyStoryModules = ['311', '302', '304'] as const
export const postalStoryModules = ['611', '615', '614'] as const

export const initialSupplyStory = {
  template: 'approvisionnement', company: 'Atelier des Tilleuls', article: 'rouleaux d’étiquettes',
  expected: 96, received: 70, held: 10, ordered: 12,
} as const satisfies LogistiqueStory

export const initialPostalStory = {
  template: 'depot-postal', company: 'Comptoir des Cèdres', article: 'carnets',
  expected: 93, received: 82, held: 6, ordered: 10,
} as const satisfies LogistiqueStory

export function supplyStoryVariant(story: LogistiqueStory, rng: Rng): LogistiqueStory {
  const held = 2 + Math.floor(rng() * 9)
  const received = 40 + Math.floor(rng() * 55)
  const expected = received - held + 15 + Math.floor(rng() * 46)
  const ordered = 6 + Math.floor(rng() * 11)
  return { ...story, expected, received, held, ordered }
}

export function postalStoryVariant(story: LogistiqueStory, rng: Rng): LogistiqueStory {
  const received = 35 + Math.floor(rng() * 60)
  const held = 1 + Math.floor(rng() * 8)
  const expected = received - held - 8 + Math.floor(rng() * 30)
  const ordered = 6 + Math.floor(rng() * 10)
  return { ...story, expected, received, held, ordered }
}

export function supplyStorySteps({ expected, received, held, ordered }: LogistiqueStory):
  Record<(typeof supplyStoryModules)[number], LogistiqueStoryStep> {
  const available = received - held
  const gap = expected - available
  const cartons = Math.ceil(gap / ordered)
  const identification = 'Comparer la référence de commande et le code article, puis vérifier le nombre de cartons.'
  return {
    '311': {
      passage: 'Vous estimez le besoin de réapprovisionnement.',
      prompt: `Le stock cible est de ${expected} unités. Vous comptez ${received} unités, dont ${held} sont bloqués. Combien de unités sont disponibles ? Combien en manque-t-il pour atteindre le stock cible ?`,
      calculation: `Disponible : ${received} − ${held} = ${available}\nBesoin : ${expected} − ${available} = ${gap}`,
      answer: `${available} unités sont disponibles. Il en manque ${gap} pour atteindre le stock cible.`,
      points: 2,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 3,
        objective: '311 — Estimer le besoin de réapprovisionnement', criteria: 'Stock disponible et besoin exacts (1 point chacun).' },
    },
    '302': {
      passage: 'Le fournisseur vend les unités par cartons complets.',
      prompt: `Il manque ${gap} unités. Le fournisseur met ${ordered} unités dans un carton. Calculez le nombre minimal de cartons à commander et le nombre de unités commandés.`,
      calculation: `${gap} ÷ ${ordered} → ${cartons} cartons (arrondi supérieur)\n${cartons} × ${ordered} = ${cartons * ordered} unités`,
      answer: `Commandez ${cartons} carton(s), soit ${cartons * ordered} unités.`,
      points: 3,
      assessment: { bloom: 'appliquer', difficulty: 'moyen', minutes: 4,
        objective: '302 — Choisir une quantité de commande', criteria: 'Arrondi expliqué, nombre de cartons exact et conversion en unités (1 point chacun).' },
    },
    '304': {
      passage: 'Les cartons de la commande A-158 arrivent au quai.',
      prompt: `La commande A-158 porte sur ${cartons} carton(s) de l’article ET-12. Quel contrôle permet d’identifier la livraison avant le rangement ?`,
      options: ['Comparer le nom du fournisseur, puis ranger tous les cartons reçus.', identification,
        'Compter les cartons et valider la livraison dès que leur nombre correspond.'],
      answer: identification, points: 1,
      assessment: { bloom: 'comprendre', difficulty: 'facile', minutes: 1.5,
        objective: '304 — Rapprocher une livraison de sa commande', criteria: 'Repérer conjointement la référence, le code article et la quantité (1 point).' },
    },
  }
}

export function postalStorySteps({ expected, received, held, ordered }: LogistiqueStory):
  Record<(typeof postalStoryModules)[number], LogistiqueStoryStep> {
  const available = received - held
  const prepared = Math.min(expected, available)
  const cartons = Math.ceil(prepared / ordered)
  const depot = 'Le point A, qui accepte le nombre de colis et remet un justificatif du dépôt.'
  return {
    '611': {
      passage: 'Vous préparez les unités disponibles pour la commande.',
      prompt: `La commande demande ${expected} unités. Vous en comptez ${received}, dont ${held} sont isolés pour contrôle. Combien pouvez-vous préparer ? Combien restent à livrer au client ?`,
      calculation: `Disponible : ${received} − ${held} = ${available}\nPréparé : min(${expected}, ${available}) = ${prepared}\nReliquat : ${expected} − ${prepared} = ${expected - prepared}`,
      answer: `Préparez ${prepared} unités. Il en reste ${expected - prepared} à livrer.`,
      points: 3,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 3,
        objective: '611 — Préparer une commande avec un stock partiellement indisponible',
        criteria: 'Stock utilisable, quantité préparée et reliquat exacts (1 point chacun).' },
    },
    '615': {
      passage: 'Vous répartissez les unités préparés dans les colis.',
      prompt: `Vous expédiez ${prepared} unités. Chaque colis contient au plus ${ordered} unités. Calculez le nombre de colis et le nombre de unités dans le dernier colis lorsque les précédents sont pleins.`,
      calculation: `${prepared} ÷ ${ordered} → ${cartons} colis (arrondi supérieur)\nDernier colis : ${prepared} − (${cartons} − 1) × ${ordered} = ${prepared - (cartons - 1) * ordered} unités`,
      answer: `Préparez ${cartons} colis. Le dernier contient ${prepared - (cartons - 1) * ordered} unité(s).`,
      points: 3,
      assessment: { bloom: 'appliquer', difficulty: 'moyen', minutes: 4,
        objective: '615 — Répartir un envoi en colis', criteria: 'Arrondi expliqué, nombre de colis et contenu du dernier colis exacts (1 point chacun).' },
    },
    '614': {
      passage: 'Vous choisissez où déposer les colis et comment garder une trace.',
      prompt: `Le dépôt porte sur ${cartons} colis. Le point A accepte ce nombre de colis et délivre un justificatif. Le point B n’accepte pas ce nombre de colis. Le dépôt dans le bac C ne fournit pas de justificatif. Quel choix répond aux deux consignes de votre dépôt ?`,
      options: ['Le point B, même si le dépôt complet n’est pas accepté.', 'Le bac C, sans justificatif.', depot],
      answer: depot, points: 2,
      assessment: { bloom: 'analyser', difficulty: 'facile', minutes: 2,
        objective: '614 — Choisir un dépôt qui accepte l’envoi et fournit sa preuve',
        criteria: 'Choisir le seul point qui accepte le lot et remet une preuve (2 points).' },
    },
  }
}
