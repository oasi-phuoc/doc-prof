import type { MathItem, WorksheetPage } from '@/math/types'
import CSC_ORAL_VARIANTS from './content/po-csc-variants.json'
import { threeThemesDialogue } from './three-themes-dialogues'
import type { TcfExercise, TcfPoDialogue, TcfPoEntretien, TcfPoImageInteraction, TcfPoLecture, TcfPoTroisThemes, TcfReplique, TcfRepliqueLocuteur } from './types'

const cscOralVariants: Readonly<Partial<Record<string, Partial<Record<string, string>>>>> = CSC_ORAL_VARIANTS

export type OralCorrectionExercise = TcfPoImageInteraction | TcfPoDialogue | TcfPoEntretien | TcfPoLecture | TcfPoTroisThemes

export function oralCorrectionExercise(exercise: TcfExercise | undefined): OralCorrectionExercise | undefined {
  switch (exercise?.type_exercice) {
    case 'image_interaction':
    case 'dialogue':
      return exercise.support.repliques.some(({ texte, variantes }) => texte.trim() || variantes?.some(line => line.trim())) ? exercise : undefined
    case 'entretien':
      return exercise.support.echanges?.some(({ question, reponse }) => question.trim() && reponse.trim()) ? exercise : undefined
    case 'trois_themes':
      return exercise.support.themes.some(({ theme }) => threeThemesDialogue(theme)) ? exercise : undefined
    case 'lecture_progressive':
      return exercise.support.texte.trim() ? exercise : undefined
  }
}

/** Une clé par activité, conservée quand son support est réparti sur plusieurs feuilles. */
export function oralInteractionsOf(page: WorksheetPage): { key: string; exercise: OralCorrectionExercise }[] {
  const blocks = page.blocks?.length ? page.blocks : [{ items: page.items, sourceBlockIndex: 0, exerciseIndex: 0 }]
  const exercises = new Map<string, OralCorrectionExercise>()
  for (const [index, block] of blocks.entries()) {
    for (const item of block.items) {
      const exercise = oralExerciseOf(item) ?? grammarOralDescription(item)
      if (!exercise) continue
      const key = `${page.domain}:${page.configIndex ?? block.exerciseIndex}:${block.sourceBlockIndex ?? index}:${exercise.id}`
      exercises.set(key, exercise)
    }
  }
  return [...exercises].map(([key, exercise]) => ({ key, exercise }))
}

export function isOralOnlyWorksheet(page: WorksheetPage): boolean {
  return page.items.length > 0 && page.items.every(oralExerciseOf)
}

function oralExerciseOf({ tcf }: MathItem): OralCorrectionExercise | undefined {
  return oralCorrectionExercise(tcf?.kind === 'support' ? tcf.exercise : tcf?.kind === 'dialogue' ? tcf.oralExercise : undefined)
}

function grammarOralDescription({ grammar }: MathItem): TcfPoDialogue | undefined {
  const unit = grammar?.unit
  if (!unit) return undefined
  const isProduction = grammar?.presentation === 'open-oral' && unit.kind === 'production' && unit.mode === 'oral'
  const isScenario = grammar?.presentation === 'scenario-set' && unit.kind === 'scenario' && unit.contract === 'open'
  if (!isProduction && !isScenario) return undefined
  return {
    id: unit.id,
    competence: 'PO',
    niveau: 'A0-A1',
    type_exercice: 'dialogue',
    scene: unit.prompt.split('\n')[0],
    consigne: unit.task,
    questions: [],
    support: {
      situation: isScenario ? unit.situation : unit.prompt,
      images: isProduction ? unit.imageSupports?.map(({ src }) => src) : undefined,
      descriptions_images: isProduction ? unit.imageSupports?.map(({ alt }) => alt) : undefined,
      repliques: [],
    },
  }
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

export function oralSentences(text: string): string[] {
  return [...frenchSentences.segment(text.replace(/\s+/g, ' '))].map(({ segment }) => segment.trim()).filter(Boolean)
}

function simpleLines(text: string): string[] {
  return oralSentences(text).flatMap(sentence => simplePhrases.get(sentence) ?? [sentence])
}

export function oralRoleInformation(exercise: OralCorrectionExercise) {
  if (exercise.type_exercice === 'trois_themes') {
    return { examinateur: 'La personne qui répond', eleve: 'La personne qui pose les questions', place: '', goal: 'Posez une question sur chaque thème.' }
  }
  if (exercise.type_exercice === 'image_interaction') {
    const { je_suis, vous_etes, lieu, vous_voulez } = exercise.support
    return { examinateur: je_suis, eleve: vous_etes, place: lieu, goal: vous_voulez }
  }
  const situation = exercise.type_exercice === 'dialogue' ? exercise.support.situation : ''
  const partner = situation.match(/(?:joue le rôle de |joue |jouez avec )(.+?)(?:[.!?]|$)/iu)?.[1]
  return { examinateur: partner || 'La personne qui pose les questions', eleve: 'La personne qui répond', place: '', goal: '' }
}

export function oralRepliesOf(exercise: OralCorrectionExercise): (TcfReplique & { topic?: string })[] {
  if (exercise.type_exercice === 'lecture_progressive') return []
  if (exercise.type_exercice === 'trois_themes') return exercise.support.themes.flatMap(({ theme }) =>
    (threeThemesDialogue(theme) ?? []).flatMap(([question, answer]) => [
      { locuteur: 'eleve', texte: question, topic: theme },
      { locuteur: 'examinateur', texte: answer, topic: theme },
    ]))
  if (exercise.type_exercice === 'entretien') return (exercise.support.echanges ?? [])
    .filter(({ question, reponse }) => question.trim() && reponse.trim())
    .flatMap(({ question, reponse }) => [{ locuteur: 'examinateur', texte: question }, { locuteur: 'eleve', texte: reponse }])
  const replies = exercise.support.repliques.filter(({ texte, variantes }) => texte.trim() || variantes?.some(line => line.trim()))
  if (!replies.length || replies.some(turn => turn.locuteur !== replies[0]!.locuteur)) return replies
  return replies[0]!.locuteur === 'eleve'
    ? [{ locuteur: 'examinateur', texte: 'Qu’est-ce que vous pouvez dire dans cette situation ?' }, ...replies]
    : [...replies, { locuteur: 'eleve', texte: 'Vous pouvez répéter la question, s’il vous plaît ?' }]
}

export type InteractionTurn = {
  number: number
  speaker: TcfRepliqueLocuteur
  lines: string[]
  alternatives?: string[][]
  topic?: string
}

/** Un numéro par tour de parole, commun aux deux rôles. */
export function interactionTurns(exercise: OralCorrectionExercise, includeAlternatives = false): InteractionTurn[] {
  const cscVariants = includeAlternatives ? cscOralVariants[exercise.id] : undefined
  const turns: InteractionTurn[] = []
  for (const { locuteur, texte, variantes, topic } of oralRepliesOf(exercise)) {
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
    turns.push({ number: turns.length + 1, speaker: locuteur, lines, alternatives, topic })
  }
  return turns
}

export function interactionCorrectionPages(exercise: OralCorrectionExercise, speaker: TcfRepliqueLocuteur, includeAlternatives: boolean, fontScale = 1): InteractionTurn[][] {
  const turns = interactionTurns(exercise, includeAlternatives).filter((turn) => turn.speaker === speaker)
  const pages: InteractionTurn[][] = [[]]
  const scale = Math.max(1, fontScale)
  const pageBudget = Math.floor(24 / scale)
  let remaining = pageBudget
  for (const turn of turns) {
    const cost = 1 + (turn.topic && turn.topic !== pages.at(-1)!.at(-1)?.topic ? 1 : 0) +
      (turn.alternatives?.length ? 1 : 0) + [...turn.lines, ...(turn.alternatives?.flat() ?? [])]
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
