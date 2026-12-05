import { phraseOrderItem } from '@/francais/phrase'
import { joinPhrase, tagged } from '@/francais/phrase-sentences'
import { shuffle, type Rng } from '@/math/rng'
import type { MathItem } from '@/math/types'
import { santeMatchingItem } from '@/sante/pratique'
import type { SanteMatchEdit } from '@/sante/pratique-types'
import type { SchoolLesson } from './types'

const classifications = {
  'jours-mois': [
    { label: 'Jours de la semaine', start: 0, end: 7 },
    { label: 'Mois de l’année', start: 7, end: 19 },
  ],
  'temps-saisons': [
    { label: 'Saisons', start: 0, end: 4 },
    { label: 'Mots de la météo', start: 4, end: 12 },
  ],
}

const calendarSentences = [
  'La/determinant réunion/nom est/verbe jeudi/nom',
  'Nous/pronom avons/verbe sport/nom le/determinant mardi/nom',
  'La/determinant fête/nom commence/verbe le/determinant 12/nom juin/nom',
  'Demain/adverbe c’/pronom est/verbe mercredi/nom',
  'Janvier/nom vient/verbe après/preposition décembre/nom',
  'L’école/nom ouvre/verbe le/determinant 1er/nom septembre/nom',
  'Tu/pronom rends/verbe le/determinant livre/nom lundi/nom',
  'On/pronom écrit/verbe la/determinant date/nom au/preposition tableau/nom',
  'Mon/determinant anniversaire/nom est/verbe en/preposition février/nom',
  'Vendredi/nom vient/verbe avant/preposition samedi/nom',
  'Les/determinant vacances/nom commencent/verbe en/preposition juillet/nom',
  'La/determinant bibliothèque/nom ferme/verbe le/determinant dimanche/nom',
]

const weatherSentences = [
  'Il/pronom neige/verbe dans/preposition la/determinant cour/nom',
  'Nous/pronom sommes/verbe en/preposition hiver/nom',
  'Le/determinant vent/nom fait/verbe voler/verbe les/determinant feuilles/nom',
  'Tu/pronom prends/verbe ton/determinant parapluie/nom',
  'Le/determinant ciel/nom est/verbe gris/adjectif',
  'Les/determinant fleurs/nom poussent/verbe au/preposition printemps/nom',
  'Je/pronom mets/verbe des/determinant gants/nom',
  'Il/pronom fait/verbe chaud/adjectif cet/determinant été/nom',
  'La/determinant pluie/nom mouille/verbe le/determinant terrain/nom',
  'Elles/pronom jouent/verbe à/preposition l’ombre/nom',
  'En/preposition automne/nom les/determinant feuilles/nom tombent/verbe',
  'Le/determinant soleil/nom revient/verbe après/preposition la/determinant pluie/nom',
]

const weatherArticles = [
  ['Avant de sortir, je regarde ', 'la', 'météo.'],
  ['Nous observons ', 'les', 'nuages dans le ciel.'],
  ['On entend ', 'le', 'tonnerre depuis la salle.'],
  ['Les flocons tombent. ', 'La', 'neige couvre la cour.'],
  ['Je plie mon parapluie quand ', 'la', 'pluie s’arrête.'],
  ['À la récréation, je préfère ', 'l’', 'ombre.'],
  ['Après le printemps, c’est ', 'l’', 'été.'],
  ['En septembre, ', 'l’', 'automne commence.'],
  ['Je ferme la fenêtre parce que ', 'le', 'vent souffle fort.'],
  ['Quand ', 'le', 'soleil brille, je mets ma casquette.'],
  ['En automne, ', 'les', 'feuilles changent de couleur.'],
  ['Derrière les vitres, nous voyons ', 'l’', 'orage au loin.'],
] as const

function calendarWordId(label: string): string {
  return label.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr').replace(/[^a-z0-9]+/g, '-')
}

function calendarDefinitions(lesson: SchoolLesson, format: 'definition-images' | 'definition-relier', count: number, rng: Rng,
  edits?: Readonly<Record<string, SanteMatchEdit>>,
): MathItem[] {
  const groups = lesson.id === 'jours-mois' ? classifications['jours-mois'] : classifications['temps-saisons']
  const bank = lesson.words.flatMap(({ label, clue, image }, index) => {
    const id = calendarWordId(label)
    const edit = edits?.[id]
    const src = edit?.imageSrc || image
    if (!src) return []
    return [{ id, label, definition: edit?.label ?? clue, image: { src, alt: label },
      category: groups.findIndex(({ start, end }) => index >= start && index < end) }]
  })
  const selected = shuffle(rng, bank).slice(0, count)
  if (format === 'definition-relier') {
    return [santeMatchingItem(selected.map(({ id, image }) => ({ id, image })),
      selected.map(({ definition }) => definition), rng)]
  }
  return selected.map((word) => {
    const peers = bank.filter((other) => other !== word && other.category === word.category)
    const distractors = shuffle(rng, peers.length >= 2 ? peers : bank.filter((other) => other !== word)).slice(0, 2)
    return {
      layout: 'sante-practice', prompt: word.definition, answer: word.label,
      santePractice: { kind: 'choice', prompt: word.definition, stacked: true,
        choices: shuffle(rng, [word, ...distractors]).map(({ label, image }) => ({ value: label, image, correct: label === word.label })) },
    }
  })
}

export function schoolCalendarPractice(
  lesson: SchoolLesson,
  kind: 'relier' | 'classer' | 'ordre' | 'articles' | 'definition-images' | 'definition-relier',
  count: number,
  rng: Rng,
  matchEdits?: Readonly<Record<string, SanteMatchEdit>>,
): MathItem[] {
  const id = lesson.id
  if (id !== 'jours-mois' && id !== 'temps-saisons') return []
  if (kind === 'definition-images' || kind === 'definition-relier') {
    return calendarDefinitions(lesson, kind, count, rng, matchEdits)
  }
  if (kind === 'articles') {
    return shuffle(rng, weatherArticles).slice(0, count).map(([before, answer, noun]) => {
      const after = answer === 'l’' ? noun : ` ${noun}`
      return { layout: 'sante-practice', prompt: `${before}___${after}`, answer,
        santePractice: { kind: 'gaps', parts: [{ text: before, blank: answer }, { text: after }] } }
    })
  }
  const groups = classifications[id]
  if (kind === 'ordre') {
    return shuffle(rng, id === 'jours-mois' ? calendarSentences : weatherSentences)
      .slice(0, count)
      .map((source) => {
        const tokens = tagged(source)
        return { ...phraseOrderItem(rng, { tokens, sentence: joinPhrase(tokens) }), plainPhraseOrder: true }
      })
  }

  const vocabulary = groups.map(({ label, start, end }, index) => ({
    label,
    words: shuffle(rng, lesson.words.slice(start, end)).slice(0, index === 0 ? Math.ceil(count / 2) : Math.floor(count / 2)),
  }))
  if (kind === 'relier') {
    const words = shuffle(rng, vocabulary.flatMap((group) => group.words)).flatMap(({ label, image }) => {
      const id = calendarWordId(label)
      const edit = matchEdits?.[id]
      const src = edit?.imageSrc || image
      return src ? [{ id, label: edit?.label ?? label, src }] : []
    })
    return [santeMatchingItem(words.map(({ id, label, src }) => ({ id, image: { src, alt: label } })),
      words.map(({ label }) => label), rng)]
  }

  const answers = vocabulary.map(({ label, words }) => ({ label, words: words.map((word) => word.label) }))
  return [{
    layout: 'sante-practice', hideItemNumber: true,
    santePractice: { kind: 'classification', words: shuffle(rng, answers.flatMap(({ words }) => words)), groups: answers },
    answer: answers.map(({ label, words }) => `${label} : ${words.join(', ')}`).join(' · '),
  }]
}
