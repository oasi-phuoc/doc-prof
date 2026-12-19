import type { ExerciseType } from '@/math/types'
import type { FLE_DOMAIN_OPTIONS } from './domains'
import type { FleActivity } from './catalog'

type FleDomainOption = typeof FLE_DOMAIN_OPTIONS[number]

// Les identifiants d’origine restent ceux des fiches et des banques de supports.
// Chaque occurrence dans le menu porte, elle, le thème et le niveau du cours.
export type LessonActivity = {
  type: ExerciseType
  category: FleActivity['category']
  group: string
  label: string
  level: FleDomainOption['level']
  source: string
  use: 'cours' | 'rappel' | 'adaptation'
}
