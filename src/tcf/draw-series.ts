import { createRng, pick, randomSeed, shuffle, type Rng } from '@/math/rng'
import {
  tcfCourtAudioEntries,
  tcfLongAudioEntries,
  tcfMoyenAudioEntries,
  tcfObjetAudioEntries,
  tcfScenarioAudioEntries,
  type TcfAudioEntry,
} from './audio-bank'
import { associationThemedDecoyImages } from './association-image-themes'
import { resolveTcfAudioReference } from './audio-replacements'
import { TCF_NIVEAUX } from './catalog'
import {
  tcfCoConsigneForType,
} from './consignes'
import { filledForms, switchQuestionForm } from './formes'
import { tcfBank, tcfBankAllLevels, tcfCoBankForLevel } from './loader'
import { tcfObjectTheme } from './object-pool'
import { emptyTcfExercise, tcfExerciseId } from './templates'
import type {
  TcfCoAssociation,
  TcfCoComplet,
  TcfCoImages,
  TcfCoSixCourts,
  TcfCoTroisMoyens,
  TcfCompetence,
  TcfExercise,
  TcfNiveau,
  TcfQuestion,
  TcfSituation,
  TcfTypeExercice,
} from './types'

export const TCF_LONG_DEFAULT_QUESTIONS = 5

export type TcfComposeOpts = {
  /** Chemins audio épinglés (slots vides → tirage). */
  audioSlots?: readonly (string | undefined)[]
  /** Nombre de questions pour un audio long (défaut 5). */
  questionCount?: number
  /** Le domaine TCF B1 n’utilise que les audios de son niveau. */
  sameLevel?: boolean
}

function coSources(niveau: TcfNiveau, opts: TcfComposeOpts): TcfExercise[] {
  return tcfCoBankForLevel(niveau, opts.sameLevel)
}

/**
 * Résout N entrées : chemins épinglés (tous niveaux) d’abord,
 * puis tirage sans doublon dans `fillPool` (niveau préféré).
 */
function pickAudioSlots(
  fillPool: TcfAudioEntry[],
  count: number,
  rng: Rng,
  pinned: readonly (string | undefined)[] | undefined,
  /** Banque complète pour résoudre un audio choisi hors niveau. */
  lookupPool: TcfAudioEntry[] = fillPool,
): TcfAudioEntry[] | null {
  if (fillPool.length < count && !(pinned?.some((p) => p?.trim()))) return null
  const byPath = new Map(lookupPool.map((e) => [e.audio, e]))
  const used = new Set<string>()
  const out: Array<TcfAudioEntry | null> = Array.from({ length: count }, () => null)
  for (let i = 0; i < count; i++) {
    const path = resolveTcfAudioReference(pinned?.[i])
    const pinnedEntry = path ? byPath.get(path) : undefined
    if (pinnedEntry && !used.has(pinnedEntry.audio)) {
      out[i] = pinnedEntry
      used.add(pinnedEntry.audio)
    }
  }
  const remaining = shuffle(
    rng,
    fillPool.filter((e) => !used.has(e.audio)),
  )
  let ri = 0
  for (let i = 0; i < count; i++) {
    if (out[i]) continue
    const next = remaining[ri++]
    if (!next) return null
    out[i] = next
    used.add(next.audio)
  }
  return out as TcfAudioEntry[]
}

function withNiveau(ex: TcfExercise, niveau: TcfNiveau): TcfExercise {
  return { ...structuredClone(ex), niveau }
}

/** Le niveau courant s’il a assez d’entrées, sinon tous les niveaux. */
function enoughEntries(niveau: TcfNiveau, items: TcfAudioEntry[], min: number): TcfAudioEntry[] {
  const here = items.filter((e) => e.exercise.niveau === niveau)
  return here.length >= min ? here : items
}

/** Préfère QCM texte (défaut CSC) si une variante Texte est remplie. */
export function asQcmTextePrefer(q: TcfQuestion): TcfQuestion {
  const clone = structuredClone(q)
  if (clone.type_reponse === 'qcm_texte') return clone
  if (filledForms(clone).includes('qcm_texte')) return switchQuestionForm(clone, 'qcm_texte')
  return clone
}

export function drawQuestionsInBankOrder(pool: TcfQuestion[], count: number, rng: Rng): TcfQuestion[] {
  const indices = shuffle(rng, pool.map((_, index) => index)).slice(0, count).sort((a, b) => a - b)
  return indices.map((index) => pool[index]!)
}

/** Unité dialogue = 1 piste audio taguée `scenario` + 1 scène associée (hors leurres). */
type DialogueUnit = {
  audio: string
  transcription: string
  image: string
  sourceId: string
  niveau: TcfNiveau
  sceneKey: string
}

function associationDialoguePool(sources: readonly TcfExercise[]): DialogueUnit[] {
  const out: DialogueUnit[] = []
  for (const entry of tcfScenarioAudioEntries(sources)) {
    const scene = entry.scenarioScene
    if (!scene) continue
    out.push({
      audio: entry.audio,
      transcription: scene.transcription,
      image: scene.image,
      sceneKey: scene.sceneKey,
      sourceId: entry.exercise.id,
      niveau: entry.exercise.niveau,
    })
  }
  const seen = new Set<string>()
  return out.filter((u) => {
    if (seen.has(u.audio)) return false
    seen.add(u.audio)
    return true
  })
}

function enoughDialogueUnits(niveau: TcfNiveau, items: DialogueUnit[], min: number): DialogueUnit[] {
  const here = items.filter((u) => u.niveau === niveau)
  return new Set(here.map((u) => u.sceneKey)).size >= min ? here : items
}

/** Résout N unités scénario : chemins épinglés d’abord, puis tirage. */
function pickDialogueSlots(
  fillPool: DialogueUnit[],
  count: number,
  rng: Rng,
  pinned: readonly (string | undefined)[] | undefined,
  lookupPool: DialogueUnit[] = fillPool,
): DialogueUnit[] | null {
  if (fillPool.length < count && !(pinned?.some((p) => p?.trim()))) return null
  const byPath = new Map(lookupPool.map((u) => [u.audio, u]))
  const used = new Set<string>()
  const usedImages = new Set<string>()
  const usedScenes = new Set<string>()
  const out: Array<DialogueUnit | null> = Array.from({ length: count }, () => null)
  for (let i = 0; i < count; i++) {
    const path = resolveTcfAudioReference(pinned?.[i])
    const pinnedUnit = path ? byPath.get(path) : undefined
    if (pinnedUnit && (used.has(pinnedUnit.audio) || usedImages.has(pinnedUnit.image) || usedScenes.has(pinnedUnit.sceneKey))) return null
    if (pinnedUnit && !used.has(pinnedUnit.audio)) {
      out[i] = pinnedUnit
      used.add(pinnedUnit.audio)
      usedImages.add(pinnedUnit.image)
      usedScenes.add(pinnedUnit.sceneKey)
    }
  }
  const remaining = shuffle(
    rng,
    fillPool.filter((u) => !used.has(u.audio)),
  )
  let ri = 0
  for (let i = 0; i < count; i++) {
    if (out[i]) continue
    let next: DialogueUnit | undefined
    while (ri < remaining.length) {
      const candidate = remaining[ri++]!
      if (usedImages.has(candidate.image) || usedScenes.has(candidate.sceneKey)) continue
      next = candidate
      break
    }
    if (!next) return null
    out[i] = next
    used.add(next.audio)
    usedImages.add(next.image)
    usedScenes.add(next.sceneKey)
  }
  return out as DialogueUnit[]
}

/**
 * Compose « association scénarios » : 4 pistes taguées `scenario` (image liée)
 * + 2 scènes leurres (dialogue null) → 6 images, 1 point chacune.
 */
export function drawAssociationCompose(
  niveau: TcfNiveau,
  rng: Rng = createRng(randomSeed()),
  opts: TcfComposeOpts = {},
): TcfCoAssociation | null {
  const all = associationDialoguePool(coSources(niveau, opts))
  const pool = enoughDialogueUnits(niveau, all, 4)
  let picked: DialogueUnit[] | null = null
  let leurrePool: string[] = []
  // Retain pinned recordings while trying another fill if a combination has
  // fewer than two valid decoys; never fall back to an unrelated illustration.
  for (let attempt = 0; attempt < 16; attempt++) {
    const candidate = pickDialogueSlots(pool, 4, rng, opts.audioSlots, all)
    if (!candidate) return null
    const available = associationThemedDecoyImages(candidate)
    if (available.length < 2) continue
    picked = candidate
    leurrePool = available
    break
  }
  if (!picked) return null
  const usedImages = new Set(picked.map((u) => u.image))
  if (usedImages.size !== picked.length) return null
  // Réemplois contrôlés : thème entendu, concept absent, source inchangée.
  const leurres = shuffle(rng, leurrePool).slice(0, 2)

  const matched: TcfSituation[] = picked.map((u, i) => ({
    id: `d${i + 1}`,
    image: u.image,
    dialogue: i + 1,
  }))
  const decoys: TcfSituation[] = leurres.map((image, i) => ({
    id: `l${i + 1}`,
    image,
    dialogue: null,
  }))
  const situations = shuffle(rng, [...matched, ...decoys])

  return {
    id: `tcf-co-assoc-draw-${niveau.toLowerCase()}`,
    niveau,
    competence: 'CO',
    type_exercice: 'association_images',
    theme: 'Conversations entre locuteurs',
    scenario: 'vie-quotidienne',
    scene: 'Situations illustrées',
    consigne: tcfCoConsigneForType('association_images') ?? '',
    points: 6,
    support: {
      nb_dialogues: 4,
      audios: picked.map((u) => u.audio),
      transcription: picked.map((u) => u.transcription),
    },
    questions: [],
    situations,
    consigne_supplementaire: null,
  }
}

/**
 * Compose « 6 audios courts » : tire 6 pistes taguées `court`, une question
 * au hasard dans le pool de chaque piste (QCM texte par défaut).
 */
export function drawSixCourtsCompose(
  niveau: TcfNiveau,
  rng: Rng = createRng(randomSeed()),
  opts: TcfComposeOpts = {},
): TcfCoSixCourts | null {
  const all = tcfCourtAudioEntries(coSources(niveau, opts))
  const pool = enoughEntries(niveau, all, 6)
  const picked = pickAudioSlots(pool, 6, rng, opts.audioSlots, all)
  if (!picked) return null
  const questions: TcfQuestion[] = picked.map((entry, i) => {
    const fromPool = entry.questionPool ?? []
    const chosen = pick(rng, fromPool)
    const q = asQcmTextePrefer(chosen)
    return { ...q, audio: i + 1 }
  })
  return {
    id: `tcf-co-six-courts-draw-${niveau.toLowerCase()}`,
    niveau,
    competence: 'CO',
    type_exercice: 'six_courts',
    theme: 'Mini-audios',
    scenario: 'vie-quotidienne',
    scene: 'Six extraits courts',
    consigne: tcfCoConsigneForType('six_courts') ?? '',
    points: 6,
    support: { audios: picked.map((e) => e.audio) },
    questions,
    consigne_supplementaire: null,
  }
}

/**
 * Compose « 3 audios moyens » : tire 3 pistes taguées `moyen`, deux questions
 * au hasard dans le pool de chaque piste (QCM texte par défaut).
 */
export function drawTroisMoyensCompose(
  niveau: TcfNiveau,
  rng: Rng = createRng(randomSeed()),
  opts: TcfComposeOpts = {},
): TcfCoTroisMoyens | null {
  const all = tcfMoyenAudioEntries(coSources(niveau, opts))
  const pool = enoughEntries(niveau, all, 3)
  const picked = pickAudioSlots(pool, 3, rng, opts.audioSlots, all)
  if (!picked) return null
  const questions: TcfQuestion[] = []
  for (let i = 0; i < picked.length; i++) {
    const fromPool = picked[i]!.questionPool ?? []
    if (fromPool.length < 2) continue
    const chosen = drawQuestionsInBankOrder(fromPool, 2, rng)
    for (const q of chosen) {
      questions.push({ ...asQcmTextePrefer(q), audio: i + 1 })
    }
  }
  if (questions.length !== 6) return null
  return {
    id: `tcf-co-trois-moyens-draw-${niveau.toLowerCase()}`,
    niveau,
    competence: 'CO',
    type_exercice: 'trois_moyens',
    theme: 'Audios moyens',
    scenario: 'vie-quotidienne',
    scene: 'Trois extraits moyens',
    consigne: tcfCoConsigneForType('trois_moyens') ?? '',
    points: 6,
    support: { audios: picked.map((e) => e.audio) },
    questions,
    consigne_supplementaire: null,
  }
}

/**
 * Compose « 1 audio long » : tire une piste taguée `long`, N questions
 * (défaut 5) dans son pool (QCM texte par défaut).
 */
export function drawUnLongCompose(
  niveau: TcfNiveau,
  rng: Rng = createRng(randomSeed()),
  opts: TcfComposeOpts = {},
): TcfCoComplet | null {
  const want = Math.max(1, Math.min(20, opts.questionCount ?? TCF_LONG_DEFAULT_QUESTIONS))
  const all = tcfLongAudioEntries(coSources(niveau, opts))
  const pool = enoughEntries(niveau, all, 1)
  const picked = pickAudioSlots(pool, 1, rng, opts.audioSlots, all)
  if (!picked?.[0]) return null
  const entry = picked[0]
  const fromPool = entry.questionPool ?? []
  if (fromPool.length === 0) return null
  const n = Math.min(want, fromPool.length)
  const chosen = drawQuestionsInBankOrder(fromPool, n, rng).map(asQcmTextePrefer)
  const trRaw = entry.exercise.type_exercice === 'complet' ? entry.exercise.support.transcription : ''
  const transcription = Array.isArray(trRaw)
    ? (trRaw[Math.max(0, (entry.dialogueIndex ?? 1) - 1)] ?? trRaw[0] ?? '')
    : String(trRaw ?? '')
  return {
    id: `tcf-co-long-draw-${niveau.toLowerCase()}`,
    niveau,
    competence: 'CO',
    type_exercice: 'complet',
    theme: entry.exercise.theme ?? 'Document audio',
    scenario: entry.exercise.scenario ?? 'vie-quotidienne',
    scene: entry.label,
    consigne: tcfCoConsigneForType('complet') ?? '',
    points: n,
    support: { audio: entry.audio, transcription },
    questions: chosen,
    consigne_supplementaire: null,
  }
}

/**
 * Compose « objets » : 1 piste taguée `objet` + 5 images Oui / Non
 * (3 objets nommés et 2 absents, sélectionnés dans les illustrations validées).
 */
export function drawObjetsCompose(
  niveau: TcfNiveau,
  rng: Rng = createRng(randomSeed()),
  opts: TcfComposeOpts = {},
): TcfCoImages | null {
  const all = tcfObjetAudioEntries(coSources(niveau, opts))
  const pool = enoughEntries(niveau, all, 1)
  const picked = pickAudioSlots(pool, 1, rng, opts.audioSlots, all)
  if (!picked?.[0]) return null
  const entry = picked[0]
  const source = entry.exercise
  const objects = entry.objectPool
  if (!objects) return null
  let heard = shuffle(rng, objects.heard).slice(0, 3)
  const themedAbsent = () => objects.absent.filter((o) => heard.some((h) => tcfObjectTheme(h.family) === tcfObjectTheme(o.family)))
  if (themedAbsent().length < 2) {
    // Include a heard concept from the theme supplying the distractors.
    const anchor = objects.heard.find((h) => objects.absent.filter((o) => tcfObjectTheme(h.family) === tcfObjectTheme(o.family)).length >= 2)
    if (!anchor) return null
    heard = [anchor, ...shuffle(rng, objects.heard.filter((o) => o.id !== anchor.id)).slice(0, 2)]
  }
  const images = [
    ...heard.map((o) => ({ id: `objet-${o.id}`, image: o.image, correct: true })),
    ...shuffle(rng, themedAbsent()).slice(0, 2).map((o) => ({ id: `objet-${o.id}`, image: o.image, correct: false })),
  ]
  return {
    id: `tcf-co-objets-draw-${niveau.toLowerCase()}`,
    niveau,
    competence: 'CO',
    type_exercice: 'images_a_reconnaitre',
    theme: source.theme,
    scenario: source.scenario,
    scene: entry.label,
    consigne: tcfCoConsigneForType('images_a_reconnaitre') ?? '',
    points: 5,
    support: { audio: entry.audio, transcription: objects.transcription },
    questions: [],
    melanger: true,
    images: shuffle(rng, images),
  }
}

/**
 * Un tirage pour le type choisi.
 * six_courts : 6 pistes `court` + 1 question chacune.
 * trois_moyens : 3 pistes `moyen` + 2 questions chacune.
 * complet : 1 piste `long` + N questions.
 * Images objets / association : composition dédiée.
 */
export function drawTcfSeries(
  niveau: TcfNiveau,
  competence: TcfCompetence,
  typeExercice: TcfTypeExercice,
  domain?: string,
): TcfExercise {
  const rng = createRng(randomSeed())
  const blank = () =>
    emptyTcfExercise(niveau, competence, typeExercice, tcfExerciseId(niveau, competence, 1))

  if (competence === 'CO' && typeExercice === 'six_courts') {
    return drawSixCourtsCompose(niveau, rng) ?? blank()
  }

  if (competence === 'CO' && typeExercice === 'trois_moyens') {
    return drawTroisMoyensCompose(niveau, rng) ?? blank()
  }

  if (competence === 'CO' && typeExercice === 'complet') {
    return drawUnLongCompose(niveau, rng) ?? blank()
  }

  if (competence === 'CO' && typeExercice === 'images_a_reconnaitre') {
    return drawObjetsCompose(niveau, rng) ?? blank()
  }

  if (competence === 'CO' && typeExercice === 'association_images') {
    const composed = drawAssociationCompose(niveau, rng)
    if (composed) return composed
    const ready = tcfBankAllLevels('CO').filter((ex) => ex.type_exercice === 'association_images')
    const source = shuffle(rng, ready)[0]
    return source ? withNiveau(source, niveau) : blank()
  }

  const here = tcfBank(niveau, competence, typeExercice, domain)
  const pool = here.length ? here : TCF_NIVEAUX.flatMap(({ id }) => tcfBank(id, competence, typeExercice, domain))
  const source = shuffle(rng, pool)[0]
  return source ? withNiveau(source, niveau) : blank()
}
