import type { LogistiqueStory } from './evaluation'
import type { LogistiqueStoryStep } from './inventory-story'

export const dispatchStoryModules = ['602', '603', '605'] as const

export const initialDispatchStory: LogistiqueStory & { template: 'expedition' } = {
  template: 'expedition', company: 'Atelier du Rhône', article: 'pièces de rechange',
  expected: 74, received: 11, held: 2, ordered: 8,
}

export function dispatchStorySteps(story: LogistiqueStory): Record<(typeof dispatchStoryModules)[number], LogistiqueStoryStep> {
  const available = story.received - story.held
  const boxesRequired = Math.ceil(story.expected / story.ordered)
  const boxesPrepared = Math.min(boxesRequired, available)
  const packed = Math.min(story.expected, boxesPrepared * story.ordered)
  const remaining = story.expected - packed
  const bandsPerBox = 2
  const postage = 7
  const count = (quantity: number, word: string) => `${quantity} ${word}${quantity > 1 ? 's' : ''}`
  return {
    '602': {
      passage: '',
      prompt: `La commande contient ${count(story.expected, 'pièce')}. Limite par carton : ${count(story.ordered, 'pièce')}. Vous avez ${count(story.received, 'carton')}, dont ${story.held} à écarter. Combien en faut-il ? Combien pouvez-vous en préparer ?`,
      calculation: `${story.expected} ÷ ${story.ordered} → ${boxesRequired} (arrondi supérieur)\n${story.received} − ${story.held} = ${available} utilisables, donc ${boxesPrepared} préparés`,
      answer: `Il faut ${count(boxesRequired, 'carton')}. Vous en préparez ${boxesPrepared}.`,
      points: 4,
      assessment: { bloom: 'appliquer', difficulty: 'moyen', minutes: 4,
        objective: '602 — Dimensionner un conditionnement',
        criteria: 'Arrondi supérieur en cas de dernier carton incomplet, cartons endommagés écartés, quantité préparée exacte.' },
    },
    '603': {
      passage: 'Vous préparez le cerclage des cartons utilisables.',
      prompt: `Il faut ${count(boxesRequired, 'carton')}. Vous en avez ${available} en bon état. Comptez ${bandsPerBox} bandes de cerclage par carton préparé. Combien de bandes prenez-vous ?`,
      calculation: `${boxesPrepared} cartons peuvent être préparés.\n${boxesPrepared} × ${bandsPerBox} = ${boxesPrepared * bandsPerBox} bandes`,
      answer: `Prévoyez ${count(boxesPrepared * bandsPerBox, 'bande')} de cerclage.`,
      points: 3,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 3,
        objective: '603 — Prévoir le matériel de cerclage',
        criteria: 'Nombre de cartons réellement préparés et nombre de bandes exacts.' },
    },
    '605': {
      passage: 'Vous payez l’affranchissement des colis préparés.',
      prompt: `Vous expédiez ${boxesPrepared} colis à CHF ${postage} chacun (tarif d’exercice). La commande compte ${count(story.expected, 'pièce')}. Chaque colis contient au plus ${count(story.ordered, 'pièce')}. Calculez l’affranchissement total. Combien de pièces restent à expédier ?`,
      calculation: `${boxesPrepared} × ${postage} = CHF ${boxesPrepared * postage}\n${boxesPrepared} × ${story.ordered} places, soit ${packed} pièces expédiées au maximum\n${story.expected} − ${packed} = ${remaining} pièces à expédier`,
      answer: `L’affranchissement coûte CHF ${boxesPrepared * postage}. Il reste ${count(remaining, 'pièce')} à expédier.`,
      points: 3,
      assessment: { bloom: 'appliquer', difficulty: 'moyen', minutes: 4,
        objective: '605 — Calculer l’affranchissement et le reliquat',
        criteria: 'Prix total, limite de la commande et quantité restante exacts.' },
    },
  }
}
