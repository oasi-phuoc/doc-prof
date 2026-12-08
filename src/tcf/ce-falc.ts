import FALC_TEXTS from './content/ce-csc-falc.json'
import { tcfExerciseById } from './loader'
import type { TcfCeExercise } from './types'

const texts: Readonly<Partial<Record<string, string | { text: string; previous: string }>>> = FALC_TEXTS

/** Met à jour les anciennes copies du texte de la banque, y compris les fiches figées. */
export function refreshCscCeSupport(exercise: TcfCeExercise): TcfCeExercise {
  const entry = texts[exercise.id]
  if (!entry || typeof entry === 'string') return exercise
  const source = tcfExerciseById(exercise.id)
  if (source?.competence !== 'CE') return exercise
  const original = exercise.support.texte
  if (original !== entry.previous && original !== source.support.texte.replaceAll('\n', '')) return exercise
  return { ...exercise, support: { ...exercise.support, texte: source.support.texte } } as TcfCeExercise
}

/** Une reformulation éditoriale correspond au support de la banque, pas à une adaptation locale. */
export function ceFalcTextFor(exercise: TcfCeExercise): string | undefined {
  const entry = texts[exercise.id]
  if (!entry) return undefined
  const source = tcfExerciseById(exercise.id)
  return source?.competence === 'CE' && source.support.texte === exercise.support.texte
    ? typeof entry === 'string' ? entry : entry.text : undefined
}
