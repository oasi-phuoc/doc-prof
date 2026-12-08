import type { WorksheetPage } from '@/math/types'
import CSC_ORAL_VARIANTS from './content/po-csc-variants.json'
import type { TcfPoImageInteraction, TcfRepliqueLocuteur } from './types'

const cscOralVariants: Readonly<Partial<Record<string, Partial<Record<string, string>>>>> = CSC_ORAL_VARIANTS

/** Interactions d’une feuille, pour le corrigé sur page séparée. */
export function imageInteractionsOf(page: WorksheetPage | undefined): TcfPoImageInteraction[] {
  if (!page) return []
  const items = page.blocks?.length ? page.blocks.flatMap((b) => b.items) : page.items
  const out: TcfPoImageInteraction[] = []
  for (const item of items) {
    const t = item.tcf
    if (t?.kind === 'support' && t.exercise.type_exercice === 'image_interaction') out.push(t.exercise)
  }
  return out
}

/** Première lettre en majuscule, pour le nom du rôle. */
export function roleLabel(raw: string): string {
  const t = raw.trim()
  if (!t) return 'Rôle'
  return t.charAt(0).toUpperCase() + t.slice(1)
}

const frenchSentences = new Intl.Segmenter('fr', { granularity: 'sentence' })
const simplePhrases = new Map<string, string[]>([
  ['Qu’est-ce qui vous ferait plaisir ?', ['Je peux vous aider ?']],
  ['Qu’est-ce que je peux faire pour vous ?', ['Je peux vous aider ?']],
  ['Vous désirez ?', ['Qu’est-ce que vous voulez ?']],
  ['Laquelle vous convient le mieux ?', ['Laquelle vous préférez ?']],
  ['Vous pouvez régler par carte.', ['Vous pouvez payer par carte.']],
  ['Je vous prie de patienter.', ['Attendez un peu, s’il vous plaît.']],
  ['« Le Monde des ados » coûte 5 francs, « Stars Live » 4 francs et « Science & Vie Junior » 7 francs.',
    ['« Le Monde des ados » coûte 5 francs.', '« Stars Live » coûte 4 francs.', '« Science & Vie Junior » coûte 7 francs.']],
  ['Il y a une visite de la vieille ville à pied et un tour en bateau sur la Rade, près du Jet d’eau.',
    ['Vous pouvez visiter la vieille ville à pied.', 'Vous pouvez aussi faire un tour en bateau sur la Rade, près du Jet d’eau.']],
  ['Ce soir, nous avons « Le Grand Lac », un film d’aventure, et « Deux cœurs à Genève », une comédie romantique.',
    ['Ce soir, il y a « Le Grand Lac ».', 'C’est un film d’aventure.', 'Il y a aussi « Deux cœurs à Genève ».', 'C’est une comédie romantique.']],
  ['Le matin de 9 h à 12 h, ou le soir de 18 h à 20 h, du lundi au jeudi.',
    ['C’est du lundi au jeudi.', 'Vous pouvez venir le matin de 9 h à 12 h.', 'Vous pouvez aussi venir le soir de 18 h à 20 h.']],
  ['Il y a « Intouchables », c’est une comédie, ou « La nouvelle guerre des boutons », un film d’aventure.',
    ['Il y a « Intouchables ».', 'C’est une comédie.', 'Il y a aussi « La nouvelle guerre des boutons ».', 'C’est un film d’aventure.']],
  ['Il y a un train à 8 h 02, un à 9 h 37 et un à 10 h 07.',
    ['Un train part à 8 h 02.', 'Un autre part à 9 h 37.', 'Il y a aussi un train à 10 h 07.']],
  ['Il y a un concert de rock le samedi 12 et un concert de jazz le vendredi 20.',
    ['Le concert de rock est le samedi 12.', 'Le concert de jazz est le vendredi 20.']],
  ['Le menu coûte 12 francs : une boisson chaude, un jus d’orange et deux croissants ou une tartine.',
    ['Le menu coûte 12 francs.', 'Il y a une boisson chaude et un jus d’orange.', 'Vous pouvez choisir deux croissants ou une tartine.']],
  ['Des animaux, des plantes, des minéraux… Et au Musée d’archéologie, il y a une exposition sur l’Égypte ancienne.',
    ['Il y a des animaux, des plantes et des minéraux.', 'Le Musée d’archéologie présente une exposition sur l’Égypte ancienne.']],
  ['Pas grand-chose : tu dors chez moi, tu paies seulement le train et un peu pour les repas.',
    ['Tu dors chez moi.', 'Tu paies seulement le train et un peu pour les repas.']],
  ['Je cherche un appartement de trois pièces à louer, pour ma femme, mes deux enfants et moi.',
    ['Je cherche un appartement de trois pièces à louer.', 'C’est pour ma femme, mes deux enfants et moi.']],
  ['Nous avons deux modèles intéressants : le Nova à 199 dollars et le Sky à 349 dollars.',
    ['Nous avons deux modèles.', 'Le Nova coûte 199 dollars.', 'Le Sky coûte 349 dollars.']],
  ['C’est la rentrée et il me faut des cahiers, des stylos et une trousse pour mon fils.',
    ['C’est la rentrée.', 'Mon fils a besoin de cahiers, de stylos et d’une trousse.']],
  ['Du mardi au samedi, de 10 h à 14 h et de 18 h à 22 h.',
    ['C’est ouvert du mardi au samedi.', 'De 10 h à 14 h.', 'Puis de 18 h à 22 h.']],
  ['On commence entre 8 h et 9 h, et on finit entre 17 h et 18 h.',
    ['On commence entre 8 h et 9 h.', 'On finit entre 17 h et 18 h.']],
])

function simpleLines(text: string): string[] {
  return [...frenchSentences.segment(text.replace(/\s+/g, ' '))].flatMap(({ segment }) => {
    const sentence = segment.trim()
    return simplePhrases.get(sentence) ?? [sentence]
  })
}

export type InteractionTurn = {
  number: number
  speaker: TcfRepliqueLocuteur
  lines: string[]
  alternatives?: string[][]
}

/** Un numéro par tour de parole, commun aux deux rôles. */
export function interactionTurns(exercise: TcfPoImageInteraction, includeAlternatives = false): InteractionTurn[] {
  const cscVariants = includeAlternatives ? cscOralVariants[exercise.id] : undefined
  const turns: InteractionTurn[] = []
  for (const { locuteur, texte, variantes } of exercise.support.repliques) {
    const text = texte.trim() || variantes?.find(variant => variant.trim())?.trim()
    if (!text) continue
    const lines = simpleLines(text)
    const seen = new Set<string>([lines.join(' ')])
    const cscVariant = cscVariants?.[text] ?? ''
    const alternatives = includeAlternatives ? [cscVariant, ...variantes ?? []].flatMap((variant) => {
      if (!variant.trim()) return []
      const phrases = simpleLines(variant.trim())
      const key = phrases.join(' ')
      if (seen.has(key)) return []
      seen.add(key)
      return [phrases]
    }) : undefined
    turns.push({ number: turns.length + 1, speaker: locuteur, lines, alternatives })
  }
  return turns
}

export function interactionCorrectionPages(exercise: TcfPoImageInteraction, speaker: TcfRepliqueLocuteur, csc: boolean, fontScale = 1): InteractionTurn[][] {
  const turns = interactionTurns(exercise, csc).filter((turn) => turn.speaker === speaker)
  if (!csc) return [turns]
  const pages: InteractionTurn[][] = [[]]
  const scale = Math.max(1, fontScale)
  const pageBudget = Math.floor(24 / scale)
  let remaining = pageBudget
  for (const turn of turns) {
    const cost = 1 + (turn.alternatives?.length ? 1 : 0) + [...turn.lines, ...(turn.alternatives?.flat() ?? [])]
      .reduce((lines, phrase) => lines + Math.max(1, Math.ceil(phrase.length * scale / 55)), 0)
    if (cost > remaining && pages.at(-1)!.length) {
      pages.push([])
      remaining = pageBudget
    }
    pages.at(-1)!.push(turn)
    remaining -= cost
  }
  return pages
}
