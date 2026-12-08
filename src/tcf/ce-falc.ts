import CSC_FALC_TEXTS from './content/ce-csc-falc.json'
import CFR_FALC_TEXTS from './content/ce-cfr-falc.json'
import B1_FALC_TEXTS from './content/ce-b1-falc.json'
import { tcfExerciseById } from './loader'
import type { TcfCeExercise } from './types'

const cscTexts: Readonly<Partial<Record<string, string | { text: string; previous: string }>>> = CSC_FALC_TEXTS
const cfrTexts: Readonly<Partial<Record<string, string>>> = CFR_FALC_TEXTS
const b1Texts: Readonly<Partial<Record<string, string>>> = B1_FALC_TEXTS

/** Met à jour les anciennes copies du texte de la banque, y compris les fiches figées. */
export function refreshCscCeSupport(exercise: TcfCeExercise): TcfCeExercise {
  const entry = cscTexts[exercise.id]
  if (!entry || typeof entry === 'string') return exercise
  const source = tcfExerciseById(exercise.id)
  if (source?.competence !== 'CE') return exercise
  const original = exercise.support.texte
  if (original !== entry.previous && original !== source.support.texte.replaceAll('\n', '')) return exercise
  return { ...exercise, support: { ...exercise.support, texte: source.support.texte } } as TcfCeExercise
}

/** Une reformulation éditoriale correspond au support de la banque, pas à une adaptation locale. */
export function ceFalcTextFor(exercise: TcfCeExercise): string | undefined {
  const entry = cscTexts[exercise.id] ?? cfrTexts[exercise.id] ?? b1Texts[exercise.id]
  if (!entry) return undefined
  const source = tcfExerciseById(exercise.id)
  return source?.competence === 'CE' && source.support.texte === exercise.support.texte
    ? typeof entry === 'string' ? entry : entry.text : undefined
}
