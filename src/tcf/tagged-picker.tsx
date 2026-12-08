/** Catégories de banque et barème des exercices CE / PE. */
import { tcfCeDefaultQuestionCount } from './ce-questions'
import {
  tcfCeTagForSlot,
  tcfPeTagsForSlot,
  type TcfCeTag,
  type TcfPeTag,
} from './content-tags'
import { tcfSlotByTypeId } from './catalog'
import { tcfSlotBank } from './loader'
import type { TcfExercise, TcfNiveau } from './types'

export function tcfTaggedSlotKind(
  typeId: string,
  niveau?: TcfNiveau,
): { competence: 'CE' | 'PE'; tag: TcfCeTag | TcfPeTag; tags: Array<TcfCeTag | TcfPeTag> } | null {
  const slot = tcfSlotByTypeId[typeId]
  if (!slot || slot.numero == null) return null
  if (slot.competence === 'CE') {
    const tag = tcfCeTagForSlot(slot.numero)
    return tag ? { competence: 'CE', tag, tags: [tag] } : null
  }
  if (slot.competence === 'PE') {
    const tags = tcfPeTagsForSlot(slot.numero, niveau)
    const tag = tags[0]
    return tag ? { competence: 'PE', tag, tags } : null
  }
  return null
}

/** CE / PE tagués : points différenciables (sauf PE = total unique). */
export function tcfCeCanDifferentiatePoints(typeId: string): boolean {
  return tcfTaggedSlotKind(typeId)?.competence === 'CE'
}

export function tcfIsPeTaggedSlot(typeId: string): boolean {
  return tcfTaggedSlotKind(typeId)?.competence === 'PE'
}

/** Nombre de questions pour le barème Différents (CE). */
export function tcfCeQuestionCountHint(
  typeId: string,
  niveau: TcfNiveau,
  bankId?: string,
  exercise?: TcfExercise,
  questionCount?: number,
  domain?: string,
): number {
  const defaultCount = tcfCeDefaultQuestionCount(domain)
  const full = (() => {
    if (exercise?.questions?.length) return exercise.questions.length
    const slot = tcfSlotByTypeId[typeId]
    if (!slot) return defaultCount
    if (bankId) {
      const found = tcfSlotBank(['A0-A1', 'A1-A2', 'A2-B1'] as const, slot, domain).find((e) => e.id === bankId)
      if (found?.questions?.length) return found.questions.length
    }
    const pool = tcfSlotBank(niveau, slot, domain)
    const lens = pool.map((e) => e.questions?.length ?? 0).filter((n) => n > 0)
    if (lens.length === 0) return defaultCount
    return Math.max(...lens)
  })()
  if (questionCount != null && Number.isFinite(questionCount) && questionCount > 0) {
    return Math.min(Math.round(questionCount), full)
  }
  return exercise ? full : Math.min(defaultCount, full)
}
