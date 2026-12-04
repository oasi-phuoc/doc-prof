import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { TcfExercise } from '@/tcf/types'
import type { SantePracticeActivity } from './pratique-types'

export type SanteLevel = 'A1' | 'A2' | 'B1'

export type SanteReadingDraft = {
  id: string
  title: string
  genre: 'e' | 'w' | 'a' | 'p'
  text: string
  questions: [question: string, answer: string, distractor1: string, distractor2: string][]
}

export type SanteActivity = {
  id: string
  topic: string
  label: string
  level: SanteLevel
  instruction?: string
  sourceId?: string
  supportTitle?: string
  questionIndexes?: readonly number[]
  grammarCoSource?: 'medecin'
  theory?: GrammarTheoryBlock[]
  exercise?: TcfExercise
  practice?: SantePracticeActivity
}

/** Type d’exercice du domaine Sciences et santé. */
export function isSanteType(typeId: string): boolean {
  return typeId.startsWith('sante-')
}
