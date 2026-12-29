import { createRng, pick, shuffle } from '@/math/rng'
import { itemSignature, questionHistory } from './distinct'
import type { ExerciseBlock, LogistiqueFormatSelection, LogistiquePresentation, MathItem, PageConfig } from '@/math/types'
import { isLogistiqueDomain, logistiquePresentationFor, logistiqueTypeForDomain, logistiqueVisualPath, type LogistiqueType } from './catalog'
import { logistiqueVerdicts, validLogistiqueChoice } from './choices'
import { logistiqueStoryQuestionChoices } from './evaluation'
import { generateLogistique, logistiqueQuestionItems } from './generate'
import { validLogistiqueMatching } from './matching'
import { logistiqueCasePoints, validLogistiqueExerciseTable } from './tables'
import { logistiqueWordingMode, type LogistiqueWordingMode } from './wording'
import { blockPointsTotal } from '@/tpm/test'
import { logistiqueVisualAnswers, validLogistiqueVisualExercise } from './visual-exercises'

export type LogistiqueQuestionFormat = 'open' | 'qcm' | 'qcm-multiple' | 'vrai-faux' | 'associer-textes'

export function newLogistiqueQuestion(module: string, kind: LogistiqueType['kind'], format: LogistiqueQuestionFormat): MathItem {
  const match = format === 'associer-textes'
  const select = format !== 'open' && !match
  return {
    libreId: `log-question-${crypto.randomUUID()}`,
    logistiqueLocalModule: module,
    logistiqueRetained: true,
    libreCorrectionPending: true,
    layout: match ? 'vocab-match' : select ? 'select' : 'text',
    prompt: '',
    answer: '',
    ...(select ? { options: format === 'vrai-faux' ? [...logistiqueVerdicts] : ['', '', '', ''] } : {}),
    ...(format === 'qcm-multiple' ? { logistiqueChoice: { kind: 'multiple', correct: [] } } : {}),
    ...(format === 'vrai-faux' ? { logistiqueChoice: { kind: 'true-false' } } : {}),
    ...(match ? { logistiqueMatching: true, labels: [], options: [], vocabPairs: [] } : {}),
    ...(kind === 'maths' ? { calcAnswer: '', responseAnswer: '' } : {}),
  }
}

export function completeLogistiquePrompt(item: MathItem): boolean {
  if (!item.prompt?.trim()) return false
  if (item.logistiqueVisualExercise) return validLogistiqueVisualExercise(item.logistiqueVisualExercise, logistiqueVisualPath)
  if (item.logistiquePhotoPresentation && (!item.logistiqueImage?.alt.trim() || item.logistiqueImage.visibility !== 'both')) return false
  if (item.logistiqueMatching) return Boolean(item.vocabPairs?.length) && validLogistiqueMatching(item)
  if (item.layout !== 'select') return true
  const choices = item.options?.map((option) => option.trim()) ?? []
  return choices.length >= 2 && choices.every(Boolean) && new Set(choices).size === choices.length
}

export function reviewableLogistiqueAnswer(item: MathItem): boolean {
  if (item.logistiqueVisualExercise) return completeLogistiquePrompt(item) && item.answer === logistiqueVisualAnswers(item.logistiqueVisualExercise)
  if (item.logistiqueMatching) return completeLogistiquePrompt(item) && validLogistiqueMatching(item)
  if (item.logistiqueTable && item.calcAnswer === undefined) {
    return completeLogistiquePrompt(item) && validLogistiqueExerciseTable(item.logistiqueTable) &&
      (item.logistiqueTable.questions?.every(({ responseLines }) =>
        responseLines?.kind !== 'numbered' || responseLines.answers.every((answer) => answer.trim())) ?? true)
  }
  if (item.logistiqueChoice) {
    const choice = item.logistiqueChoice
    return completeLogistiquePrompt(item) && validLogistiqueChoice(item) && Boolean(item.answer.trim()) &&
      (choice.kind !== 'true-false' || choice.justification === undefined || Boolean(choice.justification.trim()))
  }
  return completeLogistiquePrompt(item) && Boolean(item.answer.trim()) &&
    (item.calcAnswer === undefined || Boolean(item.calcAnswer.trim())) &&
    (item.logistiqueResponseLines?.kind !== 'numbered' || item.logistiqueResponseLines.answers.every((answer) => answer.trim())) &&
    (item.layout !== 'select' || Boolean(item.options?.includes(item.answer)))
}

export function availableLogistiqueQuestions(candidates: readonly MathItem[], existing: readonly MathItem[]): MathItem[] {
  const ids = new Set<string>()
  const history = questionHistory(existing)
  for (const item of existing) {
    if (item.logistiqueSource) ids.add(item.logistiqueSource.id)
  }
  return candidates.filter((item) => item.logistiqueSource &&
    !ids.has(item.logistiqueSource.id) && history.accepts(itemSignature(item)))
}

const logistiquePromptKey = (item: MathItem) => item.prompt?.normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase()

function uniqueBankQuestions(candidates: readonly MathItem[], existing: readonly MathItem[]) {
  const seen = questionHistory()
  return availableLogistiqueQuestions(candidates, existing).filter((item) => {
    const keys = itemSignature(item)
    if (!seen.accepts(keys)) return false
    seen.remember(keys)
    return true
  })
}

export function logistiqueCompositionBank(config: PageConfig, type: LogistiqueType, modules: string[]): MathItem[] {
  const presentation = logistiquePresentationFor(config)
  const questions = logistiqueQuestionItems(type, modules, config.logistiqueBankRevision, presentation,
    logistiqueWordingMode(config, type.diploma))
  if (presentation !== 'tous' && !Array.isArray(presentation)) return questions
  return generateLogistique({ ...config, count: questions.length, logistiqueSelection: { modules } }, 20261203).items
}

export function logistiqueItemPresentation(item: MathItem): LogistiquePresentation | undefined {
  return item.logistiquePhotoPresentation ?? item.logistiqueVisualExercise?.presentation ?? item.logistiqueTable?.presentation ??
    (item.logistiqueGaps ? item.logistiqueGaps.words ? 'avec-liste' : 'sans-liste'
      : item.logistiqueResponseLines?.kind === 'simple' ? 'lignes-simples'
      : item.logistiqueResponseLines?.kind === 'numbered' ? 'lignes-numerotees'
      : item.logistiqueChoice?.kind === 'multiple' ? 'qcm-multiple'
      : item.logistiqueChoice?.kind === 'true-false' ? 'vrai-faux'
      : item.logistiqueMatching ? 'associer-textes'
      : item.options?.length ? 'qcm' : undefined)
}

export function logistiqueReplacementChoices(type: LogistiqueType, previous: MathItem, existing: readonly MathItem[], revision?: string,
  wording?: LogistiqueWordingMode, formatSelection?: LogistiqueFormatSelection) {
  if (previous.libreLocked) return []
  const module = previous.logistiqueSource?.module ?? previous.logistiqueLocalModule ?? type.module
  const presentation = logistiqueItemPresentation(previous)
  const mixed = formatSelection === 'tous' || Array.isArray(formatSelection)
  const used = new Set(existing.map(logistiquePromptKey))
  const candidates = logistiqueQuestionItems(type, [module], revision, mixed ? formatSelection : presentation, wording)
  return availableLogistiqueQuestions(candidates, existing).filter((candidate) => {
    const prompt = logistiquePromptKey(candidate)
    if (used.has(prompt) || (!mixed && logistiqueItemPresentation(candidate) !== presentation) ||
        !compatibleLogistiqueReplacement(previous, candidate)) return false
    used.add(prompt)
    return true
  })
}

export function compatibleLogistiqueReplacement(previous: MathItem, candidate: MathItem): boolean {
  const before = logistiqueCasePoints(previous.logistiqueTable)
  const after = logistiqueCasePoints(candidate.logistiqueTable)
  return after === undefined ? before === undefined : after === previous.points
}

export function assignLogistiqueReplacement(previous: MathItem, replacement: MathItem, protect: boolean): MathItem {
  const { pointsLocked, minutes } = previous.logistiqueAssessment ?? {}
  return {
    ...replacement, libreId: previous.libreId, libreLocked: protect || undefined, logistiqueRetained: protect ? undefined : true,
    points: previous.points, noPoints: previous.noPoints,
    logistiqueAssessment: pointsLocked || minutes !== undefined
      ? { ...replacement.logistiqueAssessment, pointsLocked, minutes } : replacement.logistiqueAssessment,
  }
}

export function selectLogistiqueLot(candidates: MathItem[], count: number, seed: number): MathItem[] {
  return uniqueBankQuestions(shuffle(createRng(seed), candidates), []).slice(0, count)
}

export function logistiqueQuestionModule(item: MathItem, fallback: string): string {
  return item.logistiqueSource?.module ?? item.logistiqueLocalModule ?? fallback
}

export function logistiqueRemainingSlots(items: readonly MathItem[], defaultModule: string, quantities: Record<string, number>) {
  const remaining = { ...quantities }
  for (const item of items) {
    const code = logistiqueQuestionModule(item, defaultModule)
    const available = remaining[code]
    if (available !== undefined) remaining[code] = available - 1
  }
  return remaining
}

export function isProtectedLogistiqueQuestion(item: MathItem): boolean {
  return Boolean(item.libreLocked || item.logistiqueRetained || item.logistiqueManual)
}

// Un autre identifiant de banque peut mener au même énoncé ou au même corrigé.
function reservedQuestions(config: PageConfig, type: LogistiqueType, modules: string[], reserved: readonly MathItem[]) {
  const ids = new Set(reserved.flatMap(item => item.logistiqueSource ? [item.logistiqueSource.id] : []))
  if (!reserved.length) return ids
  const history = questionHistory(reserved)
  const bank = logistiqueQuestionItems(type, modules, config.logistiqueBankRevision,
    logistiquePresentationFor(config), logistiqueWordingMode(config, type.diploma))
  for (const item of bank) if (item.logistiqueSource && !history.accepts(itemSignature(item))) ids.add(item.logistiqueSource.id)
  return ids
}

export function logistiqueOpenPlaces(config: Pick<ExerciseBlock, 'logistiqueSelection' | 'count'>, items: readonly MathItem[], module: string) {
  const quotas = config.logistiqueSelection?.quantities
  const remaining = quotas && logistiqueRemainingSlots(items, module, quotas)
  const open = remaining
    ? Object.values(remaining).reduce((total, count) => total + Math.max(0, count), 0)
    : Math.max(0, config.count - items.length)
  return { open, remaining }
}

export function fillLogistiqueEvaluation(config: PageConfig, items: readonly MathItem[], seed: number,
  otherItems: readonly MathItem[] = []): { items: MathItem[] } | { missing: number; modules: string[] } | null {
  const type = logistiqueTypeForDomain(config.exerciseType, config.domain)
  if (!type || config.logistiqueEvaluation?.mode === 'histoire') return null
  const { open, remaining } = logistiqueOpenPlaces(config, items, type.module)
  if (!open) return null
  const modules = (config.logistiqueSelection?.modules ?? [type.module]).filter((code) => !remaining || remaining[code]! > 0)
  const quantities = remaining && Object.fromEntries(modules.map((code) => [code, remaining[code]!]))
  const existing = [...items, ...otherItems]
  const bank = logistiqueCompositionBank(config, type, modules)
  const allowed = new Set(uniqueBankQuestions(bank, existing).map(({ logistiqueSource }) => logistiqueSource!.id))
  const exclusions = new Set(bank.map(({ logistiqueSource }) => logistiqueSource!.id).filter((id) => !allowed.has(id)))
  const draw = generateLogistique({ ...config, count: open, logistiqueSelection: { modules, quantities } }, seed, undefined, exclusions)
  const fresh = availableLogistiqueQuestions(draw.items, existing)
  if (fresh.length !== open) {
    const missingModules = remaining ? modules.filter((code) =>
      fresh.filter((item) => logistiqueQuestionModule(item, type.module) === code).length < quantities![code]!) : []
    return { missing: open - fresh.length, modules: missingModules }
  }
  return { items: [...items, ...fresh] }
}

export const LOGISTIQUE_COMPOSITION_MAX_ITEMS = 100

type PointDraw = { items: MathItem[]; total: number } | { error: 'protected' | 'unscored' | 'empty' }
type PointSelection = { count: number; item?: MathItem; prefix?: PointSelection; suffix?: PointSelection }

// Pour chaque total, garder la combinaison la plus courte préserve la capacité
// pour les modules suivants.
export function drawLogistiqueToPoints(config: PageConfig, type: LogistiqueType, items: readonly MathItem[],
  candidates: readonly MathItem[], otherItems: readonly MathItem[], maximum: number, defaultPoints: number, seed: number): PointDraw {
  if (!defaultPoints) return { error: 'unscored' }
  const kept = items.filter((item) => isProtectedLogistiqueQuestion(item) || item.logistiqueAssessment?.pointsLocked)
  const scale = [defaultPoints, ...candidates.map(({ points }) => points), ...kept.map(({ points }) => points)]
    .every((points) => points === undefined || Number.isInteger(points * 2)) ? 2 : 100
  const units = (points: number) => Math.ceil(points * scale - 1e-8)
  const reserved = units(blockPointsTotal(kept, defaultPoints))
  const budget = Math.round(maximum * scale) - reserved
  if (budget < 0) return { error: 'protected' }
  const capacity = LOGISTIQUE_COMPOSITION_MAX_ITEMS - kept.length
  const rng = createRng(seed)
  const pool = uniqueBankQuestions(shuffle(rng, [...candidates]), [...kept, ...otherItems])
  const quotas = config.logistiqueSelection?.quantities
  const remaining = quotas && logistiqueRemainingSlots(kept, type.module, quotas)
  if (remaining && Object.values(remaining).some((count) => count < 0)) return { error: 'protected' }
  const groups = remaining ? Object.entries(remaining).map(([module, count]) => ({
    limit: Math.min(count, capacity), items: pool.filter((item) => logistiqueQuestionModule(item, type.module) === module),
  })) : [{ items: pool, limit: capacity }]
  let sums = new Map<number, PointSelection>([[0, { count: 0 }]])
  for (const group of groups) {
    if (group.limit < 1) continue
    const local = new Map<number, PointSelection>([[0, { count: 0 }]])
    for (const item of group.items) {
      const cost = units(blockPointsTotal([item], defaultPoints))
      if (cost < 1 || cost > budget) continue
      for (const [score, selection] of [...local]) {
        const count = selection.count + 1
        const total = score + cost
        if (total <= budget && count <= group.limit && count < (local.get(total)?.count ?? Infinity)) {
          local.set(total, { count, item, prefix: selection })
        }
      }
    }
    const combined = new Map(sums)
    for (const [before, prefix] of sums) for (const [after, suffix] of local) {
      const count = prefix.count + suffix.count
      const total = before + after
      if (total <= budget && count <= capacity && count < (combined.get(total)?.count ?? Infinity)) {
        combined.set(total, { count, prefix, suffix })
      }
    }
    sums = combined
  }
  let best = 0
  for (const score of sums.keys()) best = Math.max(best, score)
  const drawn: MathItem[] = []
  function unpack(selection?: PointSelection) {
    if (!selection) return
    unpack(selection.prefix)
    if (selection.item) drawn.push(selection.item)
    unpack(selection.suffix)
  }
  unpack(sums.get(best))
  if (!drawn.length && !kept.length) return { error: 'empty' }
  const chosen = shuffle(rng, drawn)
  const preserved = new Set(kept)
  const next = items.flatMap((item) => {
    if (preserved.has(item)) return [item]
    const replacement = chosen.shift()
    return replacement ? [{ ...replacement, libreId: item.libreId }] : []
  })
  const result = [...next, ...chosen]
  return { items: result, total: blockPointsTotal(result, defaultPoints) }
}

/** Reprend uniquement les places à renouveler. Un tirage incomplet laisse l’activité en l’état. */
export function redrawLogistiqueEvaluation(config: PageConfig, items: readonly MathItem[], seed: number,
  otherItems: readonly MathItem[] = [], target?: string, occupiedOnly = false): MathItem[] | null {
  const type = logistiqueTypeForDomain(config.exerciseType, config.domain)
  if (!type) return null
  const selection = config.logistiqueSelection ?? { modules: [type.module] }
  const { modules, quantities } = selection
  const questionModule = (item: MathItem) => logistiqueQuestionModule(item, type.module)
  if (!modules.length) return null
  if (config.logistiqueEvaluation?.mode === 'histoire') {
    const story = config.logistiqueEvaluation.story
    if (!story) return null
    const rng = createRng(seed)
    const next = items.map(item => {
      if (item.libreLocked || (target === undefined ? isProtectedLogistiqueQuestion(item) : item.libreId !== target)) return item
      const choices = logistiqueStoryQuestionChoices(story, modules, item)
      if (!choices.length) return item
      return { ...assignLogistiqueReplacement(item, pick(rng, choices), false), logistiqueRetained: undefined }
    })
    return next.some((item, index) => item !== items[index]) ? next : null
  }

  if (target !== undefined) {
    const index = items.findIndex(({ libreId }) => libreId === target)
    const old = items[index]
    if (!old || !modules.includes(questionModule(old))) return null
    const choices = logistiqueReplacementChoices(type, old, [...items, ...otherItems],
      config.logistiqueBankRevision, config.logistiqueWordingMode, config.logistiquePresentation ?? config.logistiqueGapMode)
    if (!choices.length) return null
    const replacement = assignLogistiqueReplacement(old, pick(createRng(seed), choices), false)
    return items.with(index, { ...replacement, logistiqueRetained: undefined })
  }

  if (occupiedOnly) {
    const rng = createRng(seed)
    const used = [...items, ...otherItems]
    const next = items.map((old) => {
      if (isProtectedLogistiqueQuestion(old) || !modules.includes(questionModule(old))) return old
      const choices = logistiqueReplacementChoices(type, old, used,
        config.logistiqueBankRevision, config.logistiqueWordingMode, logistiquePresentationFor(config))
      if (!choices.length) return old
      const replacement = pick(rng, choices)
      used.push(replacement)
      return { ...assignLogistiqueReplacement(old, replacement, false), logistiqueRetained: undefined }
    })
    return next.some((item, index) => item !== items[index]) ? next : null
  }

  const kept = items.filter(isProtectedLogistiqueQuestion)
  if (kept.some((item) => !modules.includes(questionModule(item)))) return null
  const remaining = quantities && logistiqueRemainingSlots(kept, type.module, quantities)
  if (remaining && Object.values(remaining).some((count) => count < 0)) return null
  const count = remaining ? Object.values(remaining).reduce((sum, amount) => sum + amount, 0)
    : config.count - kept.length
  if (count <= 0) return null
  const drawModules = remaining ? modules.filter((code) => remaining[code]! > 0) : modules
  const draw = {
    ...config, count,
    logistiqueSelection: { modules: drawModules, quantities: remaining
      ? Object.fromEntries(drawModules.map((code) => [code, remaining[code]!])) : undefined },
  }
  const ids = (entries: readonly MathItem[]) => entries.flatMap(({ logistiqueSource }) => logistiqueSource ? [logistiqueSource.id] : [])
  const excluded = reservedQuestions(config, type, drawModules, [...kept, ...otherItems])
  let fresh = generateLogistique(draw, seed, undefined, new Set([...excluded, ...ids(items)])).items
  if (fresh.length !== count) fresh = generateLogistique(draw, seed, undefined, excluded).items
  if (fresh.length !== count) return null
  const result = items.flatMap((old) => {
    if (isProtectedLogistiqueQuestion(old)) return [old]
    const index = fresh.findIndex((item) => (!remaining || questionModule(item) === questionModule(old)) &&
      compatibleLogistiqueReplacement(old, item))
    const replacement = index < 0 ? undefined : fresh.splice(index, 1)[0]
    return replacement ? [{ ...assignLogistiqueReplacement(old, replacement, false), logistiqueRetained: undefined }] : [old]
  })
  if (fresh.length > Math.max(0, config.count - items.length)) return null
  const next = [...result, ...fresh]
  return next.length === items.length && next.every((item, index) =>
    item === items[index] || item.logistiqueSource?.id === items[index]?.logistiqueSource?.id) ? null : next
}

export function retainLogistiqueQuestions(config: PageConfig, seed: number, evaluation: boolean): Partial<ExerciseBlock> {
  if (!isLogistiqueDomain(config.domain)) return {}
  const retained = config.libreItems?.filter(isProtectedLogistiqueQuestion)
  if (!retained?.length) return {}
  if (evaluation) {
    return {
      libreItems: redrawLogistiqueEvaluation(config, config.libreItems!, seed) ?? config.libreItems,
      libreInstruction: config.libreInstruction,
    }
  }
  const type = logistiqueTypeForDomain(config.exerciseType, config.domain)
  if (!type) return {}
  const excluded = reservedQuestions(config, type, [type.module], retained)
  const draw = generateLogistique({ ...config, logistiqueSelection: undefined, logistiqueEvaluation: undefined }, seed, undefined, excluded)
  return { libreItems: [...draw.items, ...retained], libreInstruction: config.libreInstruction }
}

// Une sélection par thème réutilise les quotas par module déjà enregistrés dans les fiches.
// Répartir une place par module à chaque tour, en sautant les banques épuisées.
export function allocateLogistiqueThemes(groups: readonly { codes: string[]; count: number }[],
  capacities: ReadonlyMap<string, number>) {
  const modules: string[] = []
  const quantities: Record<string, number> = {}
  let total = 0
  for (const { codes, count } of groups) {
    if (!Number.isInteger(count) || count < 1 || total + count > LOGISTIQUE_COMPOSITION_MAX_ITEMS) return
    let remaining = count
    while (remaining) {
      const before = remaining
      for (const code of codes) {
        const allocated = quantities[code] ?? 0
        if (allocated >= (capacities.get(code) ?? 0)) continue
        if (!allocated) modules.push(code)
        quantities[code] = allocated + 1
        if (!--remaining) break
      }
      if (before === remaining) return
    }
    total += count
  }
  return total ? { modules, quantities } : undefined
}
