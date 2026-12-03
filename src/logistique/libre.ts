import { createRng, pick, shuffle } from '@/math/rng'
import type { ExerciseBlock, LogistiqueFormatSelection, LogistiquePresentation, MathItem, PageConfig } from '@/math/types'
import { isLogistiqueDomain, logistiqueTypeForDomain, logistiqueVisualPath, type LogistiqueType } from './catalog'
import { logistiqueVerdicts, validLogistiqueChoice } from './choices'
import { logistiqueStoryQuestionChoices } from './evaluation'
import { generateLogistique, logistiqueQuestionItems } from './generate'
import { validLogistiqueMatching } from './matching'
import { logistiqueCasePoints, validLogistiqueExerciseTable } from './tables'
import type { LogistiqueWordingMode } from './wording'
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
  const legacyPrompts = new Set<string>()
  for (const item of existing) {
    if (item.logistiqueSource) ids.add(item.logistiqueSource.id)
    else if (item.prompt) legacyPrompts.add(item.prompt)
  }
  return candidates.filter((item) => item.logistiqueSource &&
    !ids.has(item.logistiqueSource.id) && !legacyPrompts.has(item.prompt ?? ''))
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
  const promptKey = (item: MathItem) => item.prompt?.normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase()
  const used = new Set(existing.map(promptKey))
  const candidates = logistiqueQuestionItems(type, [module], revision, mixed ? formatSelection : presentation, wording)
  return availableLogistiqueQuestions(candidates, existing).filter((candidate) => {
    const prompt = promptKey(candidate)
    const documentPoints = logistiqueCasePoints(candidate.logistiqueTable)
    if (used.has(prompt) || (!mixed && logistiqueItemPresentation(candidate) !== presentation) ||
        (documentPoints !== undefined && documentPoints !== previous.points) ||
        (documentPoints === undefined && logistiqueCasePoints(previous.logistiqueTable) !== undefined)) return false
    used.add(prompt)
    return true
  })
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
  return shuffle(createRng(seed), candidates).slice(0, count)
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
  return Boolean(item.libreLocked || item.logistiqueRetained)
}

/** Reprend uniquement les places à renouveler. Un tirage incomplet laisse l’activité en l’état. */
export function redrawLogistiqueEvaluation(config: PageConfig, items: readonly MathItem[], seed: number,
  otherItems: readonly MathItem[] = [], target?: string): MathItem[] | null {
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
      config.logistiqueBankRevision, config.logistiqueWordingMode)
    if (!choices.length) return null
    const replacement = assignLogistiqueReplacement(old, pick(createRng(seed), choices), false)
    return items.with(index, { ...replacement, logistiqueRetained: undefined })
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
  const excluded = ids([...kept, ...otherItems])
  let fresh = generateLogistique(draw, seed, undefined, new Set([...excluded, ...ids(items)])).items
  if (fresh.length !== count) fresh = generateLogistique(draw, seed, undefined, new Set(excluded)).items
  if (fresh.length !== count) return null
  const result = items.flatMap((old) => {
    if (isProtectedLogistiqueQuestion(old)) return [old]
    const sameModule = remaining ? fresh.findIndex((item) => questionModule(item) === questionModule(old)) : 0
    const [replacement] = fresh.splice(Math.max(0, sameModule), 1)
    return replacement ? [{ ...replacement, libreId: old.libreId }] : []
  })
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
  const excluded = new Set(retained.flatMap((item) => item.logistiqueSource ? [item.logistiqueSource.id] : []))
  const draw = generateLogistique({ ...config, logistiqueSelection: undefined, logistiqueEvaluation: undefined }, seed, undefined, excluded)
  return { libreItems: [...draw.items, ...retained], libreInstruction: config.libreInstruction }
}
