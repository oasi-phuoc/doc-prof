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

export function schoolCalendarPractice(
  lesson: SchoolLesson,
  kind: 'relier' | 'classer' | 'ordre',
  count: number,
  rng: Rng,
  matchEdits?: Readonly<Record<string, SanteMatchEdit>>,
): MathItem[] {
  const id = lesson.id
  if (id !== 'jours-mois' && id !== 'temps-saisons') return []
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
    const words = shuffle(rng, vocabulary.flatMap((group) => group.words)).flatMap(({ label, image }) => image ? [{
      id: label,
      label: matchEdits?.[label]?.label ?? label,
      src: matchEdits?.[label]?.imageSrc || image,
    }] : [])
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
