import type { Rng } from '@/math/rng'
import type { LogistiqueStory } from './evaluation'
import type { LogistiqueStoryStep } from './inventory-story'

export const weighingStoryModules = ['308', '106', '403'] as const
export const returnsStoryModules = ['209', '307', '312'] as const

export const initialWeighingStory: LogistiqueStory & { template: 'pesage' } = {
  template: 'pesage', company: 'Entrepôt des Sources', article: 'pièces métalliques',
  expected: 2, received: 118, held: 22, ordered: 20,
}

export const initialReturnsStory: LogistiqueStory & { template: 'retours' } = {
  template: 'retours', company: 'Atelier du Verger', article: 'boîtes de rangement',
  expected: 18, received: 16, held: 3, ordered: 42,
}

export function weighingStoryVariant(story: LogistiqueStory, rng: Rng): LogistiqueStory {
  const expected = 1 + Math.floor(rng() * 4)
  const units = 24 + Math.floor(rng() * 40)
  const held = 15 + Math.floor(rng() * 12)
  const ordered = 8 + Math.floor(rng() * 13)
  return { ...story, expected, received: held + units * expected, held, ordered }
}

export function weighingStorySteps(story: LogistiqueStory): Record<(typeof weighingStoryModules)[number], LogistiqueStoryStep> {
  const net = story.received - story.held
  const pieces = net / story.expected
  const locations = Math.ceil(pieces / story.ordered)
  const sorting = 'Réemployer la palette et trier le carton.'

  return {
    '308': {
      passage: 'Au quai, vous comptez les pièces par pesage.',
      prompt: `La livraison pèse ${story.received} kg avec son emballage. La tare est de ${story.held} kg. Chaque pièce pèse exactement ${story.expected} kg. Calculez la masse nette et le nombre de pièces.`,
      calculation: `${story.received} − ${story.held} = ${net} kg\n${net} ÷ ${story.expected} = ${pieces} pièces`,
      answer: `La masse nette est de ${net} kg. Le lot contient ${pieces} pièces.`,
      points: 4,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 4, objective: '308 — Compter des pièces par pesage',
        criteria: 'Masse nette exacte avec son unité (2 points), nombre de pièces exact (2 points).' },
    },
    '106': {
      passage: 'Après déballage, la palette est intacte et le carton est propre.',
      prompt: 'Le site a un parc de réemploi et un bac à carton. Cochez l’action qui utilise les deux.',
      options: [
        'Jeter les deux aux déchets mélangés.',
        sorting,
        'Déposer les deux dans le bac à carton.',
      ],
      answer: sorting,
      points: 1,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 1, objective: '106 — Trier et réemployer les emballages',
        criteria: 'Palette réemployée et carton trié (1 point).' },
    },
    '403': {
      passage: 'Vous préparez les emplacements du rayonnage pour ranger le lot.',
      prompt: `Rangez ${pieces} pièces. Un emplacement peut contenir au maximum ${story.ordered} pièces. Calculez le nombre minimal d’emplacements. S’il reste des pièces, réservez aussi un emplacement pour elles.`,
      calculation: `${pieces} ÷ ${story.ordered}, arrondi à l’entier supérieur : ${locations}`,
      answer: `Il faut ${locations} emplacement${locations === 1 ? '' : 's'}.`,
      points: 2,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 2.5, objective: '403 — Prévoir les emplacements nécessaires',
        criteria: 'Division adaptée à la capacité (1 point), nombre minimal d’emplacements exact (1 point).' },
    },
  }
}

export function returnsStorySteps(story: LogistiqueStory): Record<(typeof returnsStoryModules)[number], LogistiqueStoryStep> {
  const available = story.received - story.held
  const stock = story.ordered + available
  const damageProcedure = 'Écarter les pièces abîmées et décrire les dommages constatés.'

  return {
    '209': {
      passage: 'Vous ouvrez le dossier de retour.',
      prompt: `Le client annonce le retour de ${story.expected} unités (R-217). Rédigez un accusé de réception. Indiquez la référence, la quantité et la prochaine étape.`,
      answer: `Bonjour, nous avons enregistré votre demande de retour R-217 pour ${story.expected} unités. Nous confirmerons le résultat après avoir reçu et contrôlé la marchandise.`,
      points: 3,
      assessment: { bloom: 'creer', difficulty: 'moyen', minutes: 4, objective: '209 — Accuser réception d’un retour client',
        criteria: 'Référence R-217 (1 point), quantité annoncée (1 point), réception et contrôle annoncés (1 point).' },
    },
    '307': {
      passage: `Vous recevez ${story.received} unités et contrôlez leur état.`,
      prompt: 'Cochez la marche à suivre si vous trouvez une pièce abîmée.',
      options: [
        'Remettre la pièce dans le stock disponible et fermer le dossier.',
        'Réparer la pièce avant de noter son état.',
        damageProcedure,
      ],
      answer: damageProcedure,
      points: 1,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 1, objective: '307 — Isoler et constater un dommage',
        criteria: 'Mise à l’écart et constat factuel (1 point).' },
    },
    '312': {
      passage: 'Le contrôle est terminé. Le service valide la remise en stock des unités en bon état.',
      prompt: `Vous avez reçu ${story.received} unités, dont ${story.held} restent bloquées. Avant la remise en stock, ${story.ordered} unités étaient déjà disponibles. Calculez la quantité réintégrée puis le nouveau stock disponible.`,
      calculation: `${story.received} − ${story.held} = ${available} unités réintégrées\n${story.ordered} + ${available} = ${stock} unités disponibles`,
      answer: `Vous réintégrez ${available} unités. Le nouveau stock disponible est de ${stock} unités.`,
      points: 4,
      assessment: { bloom: 'appliquer', difficulty: 'facile', minutes: 3, objective: '312 — Mettre le stock disponible à jour',
        criteria: 'Quantité réintégrée exacte (2 points), nouveau stock disponible exact (2 points).' },
    },
  }
}
