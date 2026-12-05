import type { ExerciseType, Topic } from '@/math/types'
import { santeDefinitionInstructions } from '@/sante/pratique-catalogue'
import { SCHOOL_LESSONS } from './lecons'
import { VIE_SCOLAIRE_DOMAIN, isVieScolaireType, type SchoolLesson } from './types'

const BASE_SCHOOL_KINDS = [
  ['theorie', 'Théorie', 'Lisez la fiche.'],
  ['lexique', 'Vocabulaire illustré', 'Lisez les mots et leur définition.'],
  ['pratique', 'Phrases à compléter', 'Complétez les phrases.'],
  ['co', 'Compréhension orale', 'Écoutez deux fois. Répondez aux questions.'],
  ['ce', 'Compréhension écrite', 'Lisez le document. Répondez aux questions.'],
  ['pe', 'Production écrite', 'Écrivez le message demandé.'],
  ['po', 'Production orale', 'Préparez vos idées. Jouez la situation à deux.'],
] as const

const CALENDAR_PRACTICE_KINDS = [
  ['relier', 'Relier les images aux mots', 'Reliez chaque image au mot qui correspond.'],
  ['classer', 'Classer les mots', 'Classez les mots dans les bonnes colonnes.'],
  ['definition', 'Définitions', santeDefinitionInstructions['definition-images']],
  ['articles', 'Choisir l’article', 'Complétez avec « le », « la », « l’ » ou « les ».'],
  ['ordre', 'Remettre les mots dans l’ordre', 'Remettez les mots dans l’ordre pour former une phrase.'],
] as const

export const SCHOOL_KINDS = [...BASE_SCHOOL_KINDS.slice(0, 3), ...CALENDAR_PRACTICE_KINDS, ...BASE_SCHOOL_KINDS.slice(3)] as const

export type SchoolKind = typeof SCHOOL_KINDS[number][0]

function schoolVocabularyCount(lesson: SchoolLesson) {
  return lesson.orderedVocabulary ? lesson.words.length : Math.min(lesson.words.length, 6)
}

export function schoolQuestionLimits(lesson: SchoolLesson, kind: SchoolKind): { preferredCount: number; maxCount: number } {
  const count = kind === 'lexique' ? schoolVocabularyCount(lesson) : kind === 'pratique' ? lesson.completion.length : 1
  if (kind === 'relier') return { preferredCount: 4, maxCount: 6 }
  if (kind === 'classer') return { preferredCount: 8, maxCount: 8 }
  if (kind === 'definition') return { preferredCount: 3, maxCount: 6 }
  if (kind === 'articles') return { preferredCount: 8, maxCount: 12 }
  if (kind === 'ordre') return { preferredCount: 5, maxCount: 12 }
  return { preferredCount: count, maxCount: count }
}

export const SCHOOL_TOPICS: Topic[] = SCHOOL_LESSONS.map((lesson) => ({
  id: `vie-scolaire-${lesson.id}`,
  label: `${lesson.level} · ${lesson.title}`,
  domain: VIE_SCOLAIRE_DOMAIN,
}))

export const SCHOOL_EXERCISE_TYPES: ExerciseType[] = SCHOOL_LESSONS.flatMap((lesson) =>
  (lesson.id === 'jours-mois' || lesson.id === 'temps-saisons' ? SCHOOL_KINDS : BASE_SCHOOL_KINDS)
    .filter(([kind]) => kind !== 'articles' || lesson.id === 'temps-saisons')
    .map(([kind, label, instruction]) => ({
      id: `vie-scolaire-${lesson.id}-${kind}`,
      topic: `vie-scolaire-${lesson.id}`,
      label: kind === 'theorie' ? lesson.title : label,
      description: lesson.objective,
      instruction,
      visual: 'texte',
      preferredColumns: kind === 'lexique' ? 2 : 1,
      ...schoolQuestionLimits(lesson, kind),
      supportsNumberRange: false,
    })),
)

export function isSchoolKind(typeId: string, kind: SchoolKind): boolean {
  return isVieScolaireType(typeId) && typeId.endsWith(`-${kind}`)
}
