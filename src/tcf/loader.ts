import { normalizeEditorialBank } from './editorial-json.mjs'
import { TCF_NIVEAUX, tcfPosition, tcfSlotShownInMenu, type TcfSlotMeta } from './catalog'
import {
  tcfCeEntriesWithTag,
  tcfCeTagForSlot,
  tcfPeEntriesWithAnyTag,
  tcfPeTagsForSlot,
} from './content-tags'
import { isTcfExerciseShape, validateTcfExercise } from './validate'
import type { TcfCompetence, TcfExercise, TcfNiveau, TcfTypeExercice } from './types'

/**
 * Banques TCF : `src/tcf/content/{a0-a1,a1-a2,a2-b1}/{ce,co,pe,po}.json`.
 * Chaque fichier contient un tableau d’exercices. Les entrées invalides
 * sont écartées (avertissement console) pour ne jamais casser une fiche.
 */
const FILES = import.meta.glob('./content/*/*.json', { eager: true, import: 'default' })

function loadAll(): TcfExercise[] {
  const out: TcfExercise[] = []
  for (const [path, source] of Object.entries(FILES)) {
    const raw = normalizeEditorialBank(source)
    const match = path.match(/\/(a0-a1|a1-a2|a2-b1)\/(ce|co|pe|po)\.json$/)
    const niveau = TCF_NIVEAUX.find((n) => n.dossier === match?.[1])?.id
    if (!match || !niveau) continue
    const competence = match[2]!.toUpperCase()
    if (!Array.isArray(raw)) {
      console.warn(`[TCF] ${path} : un tableau d’exercices est attendu.`)
      continue
    }
    raw.forEach((entry, index) => {
      if (!isTcfExerciseShape(entry) || entry.niveau !== niveau || entry.competence !== competence) {
        console.warn(`[TCF] ${path} #${index + 1} : enveloppe invalide (niveau, compétence ou type).`)
        return
      }
      const { errors } = validateTcfExercise(entry)
      if (errors.length > 0) {
        console.warn(`[TCF] ${path} · ${entry.id} : ${errors.join(' ')}`)
        return
      }
      out.push(entry)
    })
  }
  return out
}

const BANK: readonly TcfExercise[] = loadAll()

export function tcfBank(
  niveau: TcfNiveau,
  competence?: TcfCompetence,
  typeExercice?: TcfTypeExercice,
): TcfExercise[] {
  return BANK.filter(
    (ex) =>
      ex.niveau === niveau &&
      (competence == null || ex.competence === competence) &&
      (typeExercice == null || ex.type_exercice === typeExercice),
  )
}

/** Tous niveaux confondus (A0-A1, A1-A2, A2-B1), dans l’ordre des niveaux. */
export function tcfBankAllLevels(competence: TcfCompetence): TcfExercise[] {
  return TCF_NIVEAUX.flatMap((n) => tcfBank(n.id, competence))
}

export function tcfExerciseAllowedAtLevel(exercise: TcfExercise, niveau: TcfNiveau, sameLevel = false): boolean {
  return exercise.niveau === niveau || (!sameLevel && !exercise.tags?.includes('niveau-strict'))
}

export function tcfCoBankForLevel(niveau: TcfNiveau, sameLevel = false): TcfExercise[] {
  return sameLevel ? tcfBank(niveau, 'CO') : tcfBankAllLevels('CO').filter(ex => tcfExerciseAllowedAtLevel(ex, niveau))
}

/** Exercices proposés pour un emplacement (filtre par tag CE/PE, position CO héritée ailleurs). */
export function tcfSlotBank(
  niveau: TcfNiveau | readonly TcfNiveau[],
  slot: TcfSlotMeta,
): TcfExercise[] {
  const niveaux = typeof niveau === 'string' ? [niveau] : niveau
  if (slot.competence === 'PE' && slot.numero != null) {
    return niveaux
      .filter((n) => tcfSlotShownInMenu(slot.typeId, n))
      .flatMap((n) => tcfPeEntriesWithAnyTag(tcfBank(n, 'PE'), tcfPeTagsForSlot(slot.numero, n)))
  }
  const pool = niveaux.flatMap((n) => tcfBank(n, slot.competence))
  if (slot.competence === 'CE') {
    const tag = tcfCeTagForSlot(slot.numero)
    return tag ? tcfCeEntriesWithTag(pool, tag) : pool
  }
  if (slot.competence === 'CO' && slot.numero != null) {
    return pool.filter((ex) => tcfPosition(ex.id) === slot.numero)
  }
  return pool
}

export function tcfExerciseById(id: string | undefined): TcfExercise | undefined {
  return id ? BANK.find((ex) => ex.id === id) : undefined
}
