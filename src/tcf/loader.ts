import { listeningPool } from '@/fle/comprehension/questions'
import fleTracks from '@/fle/dossier/pistes.json'
import { normalizeEditorialBank } from './editorial-json.mjs'
import { TCF_CFR_DOMAIN, TCF_CSC_DOMAIN, TCF_NIVEAUX, tcfPosition, tcfSlotShownInMenu, type TcfSlotMeta } from './catalog'
import { cfrMatchingPrimaryId, cfrPreparedMatching } from './cfr-ce-documents'
import CSC_QUESTIONS from './content/ce-csc-questions.json'
import {
  tcfCeEntriesWithTag,
  tcfCeTagForSlot,
  tcfPeEntriesWithAnyTag,
  tcfPeTagsForSlot,
  type TcfCeTag,
} from './content-tags'
import { isTcfExerciseShape, validateTcfExercise } from './validate'
import { tcfFalcExercise, tcfFalcQuestion } from './question-wording'
import { grammarListeningForTcf, isGrammarListening } from './grammar-listening'
import type { TcfCompetence, TcfExercise, TcfNiveau, TcfQuestion, TcfTypeExercice } from './types'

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
      out.push(tcfFalcExercise(entry))
    })
  }
  for (const entry of grammarListeningForTcf) {
    const { errors } = validateTcfExercise(entry)
    if (errors.length) console.warn(`[TCF] ${entry.id} : ${errors.join(' ')}`)
    else out.push(entry)
  }
  return out
}

// Les pistes communes gardent le même texte, les mêmes choix et le même corrigé.
const usedByFle = new Set(Object.values(fleTracks).flat().map(([id])=>id))
const BANK: readonly TcfExercise[] = loadAll().map(exercise=>{
  if (exercise.competence !== 'CO' || !(usedByFle.has(exercise.id) || isGrammarListening(exercise))) return exercise
  if (exercise.type_exercice !== 'complet' && exercise.type_exercice !== 'association_images' &&
      exercise.type_exercice !== 'images_a_reconnaitre') return exercise
  const expanded = { ...exercise, questions: listeningPool(exercise) }
  return validateTcfExercise(expanded).errors.length ? exercise : expanded
})
const cscQuestions = CSC_QUESTIONS as Readonly<Partial<Record<string, {
  tag?: TcfCeTag
  questions: TcfQuestion[]
}>>>
const CSC_READING_BANK = new Map(BANK.flatMap((exercise) => {
  const additions = cscQuestions[exercise.id]
  if (exercise.competence !== 'CE' || exercise.niveau !== 'A0-A1' || !additions?.questions.length) return []
  const expanded = { ...exercise, questions: [...exercise.questions, ...additions.questions.map(tcfFalcQuestion)],
    ...(additions.tag ? { tags: [...exercise.tags ?? [], additions.tag] } : {}) }
  const { errors } = validateTcfExercise(expanded)
  if (errors.length) {
    console.warn(`[TCF CSC] ${exercise.id} : ${errors.join(' ')}`)
    return []
  }
  return [[exercise.id, expanded] as const]
}))

const exerciseForDomain = (exercise: TcfExercise, domain?: string): TcfExercise => {
  if (domain === TCF_CSC_DOMAIN) return CSC_READING_BANK.get(exercise.id) ?? exercise
  if (domain === TCF_CFR_DOMAIN && cfrPreparedMatching(exercise.id)) {
    const theme = exercise.theme?.replace(/\s+- partie [12]$/u, '')
    if (theme !== exercise.theme) return { ...exercise, theme }
  }
  return exercise
}

export function tcfBank(
  niveau: TcfNiveau,
  competence?: TcfCompetence,
  typeExercice?: TcfTypeExercice,
  domain?: string,
): TcfExercise[] {
  return BANK.filter(
    (ex) =>
      ex.niveau === niveau &&
      (domain !== TCF_CFR_DOMAIN || cfrMatchingPrimaryId(ex.id) === ex.id) &&
      (competence == null || ex.competence === competence) &&
      (typeExercice == null || ex.type_exercice === typeExercice),
  ).map((exercise) => exerciseForDomain(exercise, domain))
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
  domain?: string,
): TcfExercise[] {
  const niveaux = typeof niveau === 'string' ? [niveau] : niveau
  if (slot.competence === 'PE' && slot.numero != null) {
    return niveaux
      .filter((n) => tcfSlotShownInMenu(slot.typeId, n))
      .flatMap((n) => tcfPeEntriesWithAnyTag(tcfBank(n, 'PE'), tcfPeTagsForSlot(slot.numero, n)))
  }
  const pool = niveaux.flatMap((n) => tcfBank(n, slot.competence, undefined, domain))
  if (slot.competence === 'CE') {
    const tag = tcfCeTagForSlot(slot.numero)
    return tag ? tcfCeEntriesWithTag(pool, tag) : pool
  }
  if (slot.competence === 'CO' && slot.numero != null) {
    return pool.filter((ex) => tcfPosition(ex.id) === slot.numero)
  }
  return pool
}

export function tcfExerciseById(id: string | undefined, domain?: string): TcfExercise | undefined {
  const exercise = id ? BANK.find((ex) => ex.id === id) : undefined
  return exercise && exerciseForDomain(exercise, domain)
}
