import { canDraw, redrawDossier, individualVocabulary } from '@/fle/dossier/worksheet'
import { supportsFor } from '@/fle/co/banque'
import { unitFor } from '@/fle/dossier/parcours'
import { fleActivity } from '@/fle/catalog'
import { lessonBank, exerciseOf } from '@/fle/enchante/bank'
import { CFR_PLAN_TYPE } from '@/math/swiss-routes'
import { useState, type Dispatch, type SetStateAction } from 'react'
import { isPhraseLibreEditable } from '@/francais/PhraseLibreEditor'
import {
  isCalligraphieType,
  reshuffleCalliContent,
} from '@/calligraphie/generate'
import { parseCalliLines } from '@/calligraphie/defaults'
import { reshuffleGameContent } from '@/jeux/bank'
import { isJeuxType } from '@/jeux/templates'
import { hasTcfLockedQuestions, identifyTcfQuestions } from '@/tcf/libre-questions'
import { frenchAssessmentFormat, keepTcfQuestionSettings } from '@/tcf/assessment'
import { tcfExerciseAudios } from '@/tcf/audio-bank'
import { canRerollTcfExercise, isGroupedTcfAudio, rerollUnlockedTcfTracks } from '@/tcf/co-regeneration'
import { isGrammarCoType } from '@/grammaire/exercises/co-themes'
import { isTpfFamilyDomain, tcfNiveauForConfig, TCF_B1_DOMAIN } from '@/tcf/catalog'
import { buildTpfFamilyTestPages, nextLastPoExercise } from '@/tcf/generate'
import { BEACH } from '@/math/beach'
import { BROKEN_LINES } from '@/math/broken-lines'
import { FLOORBOARD_PUZZLE } from '@/math/floorboard-puzzle'
import { PETANQUE } from '@/math/petanque'
import { countingTypes } from '@/math/counting'
import { positionSceneRefreshSeed } from '@/math/position-scenes'
import { reperageExercises } from '@/math/reperage-practice'
import { REAL_MAP_TYPE } from '@/math/guided-practice'
import { pickOtherRealMap } from '@/math/real-map-catalog'
import { pageAsConfig, pageBlocks, replacePageBlock, setPageBlock } from '@/math/page-model'
import { BLOCK_SEED_STEP, PAGE_SEED_STEP, createRng, pick, randomSeed } from '@/math/rng'
import { tpfPlacementExercises } from '@/tcf/tpf-content'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import type {
  ExerciseBlock,
  MathItem,
  PageConfig,
  PreviewMode,
  WorksheetPage,
} from '@/math/types'
import { hasFlatRegeneration, isIndependentListProfile, liveEditorProfile } from '@/components/generator/libre/profiles'
import { arithmeticActivityId, hasLockedItems, identifyItems, rerollFlatActivity, worksheetActivityIds } from '@/components/generator/libre/flat-items'
import { clearLibreContentFreeze } from '@/components/generator/page-helpers'
import { sameActivityInput } from '@/math/worksheet-build-cache'
import { renewedWorksheetSeed } from '@/math/worksheet-renewal'
import { blockItemsForConfig, tcfExerciseOnConfig, type SheetBlockItems } from '@/components/generator/sheet-items'
import { patchBlockSeedForHalf } from '@/components/generator/sheet-format'
import { isTpmFamilyExercise, recalcTpmLibreItems } from '@/tpm/libre-recalc'
import { redrawLogistiqueEvaluation, retainLogistiqueQuestions } from '@/logistique/libre'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'
import { canRerollGrammarSelection, generateGrammarSelection, grammarCutIds, keepRegeneratedGrammarCuts, rerollGrammarSelection } from '@/grammaire/curriculum/generate'
import { GrammarCurriculumError } from '@/grammaire/curriculum/types'
import type { StartWorksheetGeneration } from './useWorksheetGeneration'

export type UseGenerateActionsParams = {
  pages: PageConfig[]
  worksheets: WorksheetPage[]
  previewSource: PageConfig[] | null
  previewWorksheets: WorksheetPage[]
  buildValidationActivity: (pages: PageConfig[], pageIndex: number, blockIndex: number) => SheetBlockItems | null
  generate: StartWorksheetGeneration
  a5Worksheets?: Record<'left' | 'right', WorksheetPage[]>
  setPages: Dispatch<SetStateAction<PageConfig[]>>
  setSeed: Dispatch<SetStateAction<number>>
  setMode: Dispatch<SetStateAction<PreviewMode>>
  setBlockIndex: Dispatch<SetStateAction<number>>
  setLibreSnapshot: Dispatch<SetStateAction<PageConfig[] | null>>
  pageIndex: number
  safeBlockIndex: number
  seed: number
  evalMode: boolean
  libreMode: boolean
  activeBlock: ExerciseBlock
  isPhraseDomain: boolean
  isCalliDomain: boolean
  isJeuxDomain: boolean
  isTcf: boolean
  isGrammaireExercise?: boolean
}

export function useGenerateActions({
  pages,
  worksheets,
  previewSource,
  previewWorksheets,
  buildValidationActivity,
  generate,
  a5Worksheets,
  setPages,
  setSeed,
  setMode,
  setBlockIndex,
  setLibreSnapshot,
  pageIndex,
  safeBlockIndex,
  seed,
  evalMode,
  libreMode,
  activeBlock,
  isPhraseDomain,
  isCalliDomain,
  isJeuxDomain,
  isTcf,
  isGrammaireExercise,
}: UseGenerateActionsParams) {
  const [regenerationNotice, setRegenerationNotice] = useState<{ page: number; block: number; message: string }>()
  const [logistiqueDrawWarning, setLogistiqueDrawWarning] = useState<{ page: number; block: number; type: string }>()
  /** Applique les changements manuels (mode libre / réglages) à la fiche. */
  function validateManual() {
    const phraseEditable = isPhraseDomain && isPhraseLibreEditable(activeBlock.exerciseType)
    const ownEditor = phraseEditable || isCalliDomain || isJeuxDomain || isTcf || Boolean(isGrammaireExercise)
    const page = pages[pageIndex]
    const block = page && pageBlocks(page)[safeBlockIndex]
    if (!block) return
    const nextLocal = (block.contentSeed ?? 0) + 1
    const replacePage = (updated: PageConfig) => pages.map((entry, index) => index === pageIndex ? updated : entry)
    let updated: PageConfig
    if (libreMode && phraseEditable && block.phraseItems?.length) {
      updated = setPageBlock(page, safeBlockIndex, {
        contentSeed: nextLocal,
        phraseItems: block.phraseItems,
        libreItems: undefined,
        libreInstruction: undefined,
      })
    } else if (libreMode && ownEditor) {
      updated = setPageBlock(page, safeBlockIndex, { libreItems: undefined, libreInstruction: undefined })
    } else if (libreMode && block.libreItems?.length) {
      const recalculatesAnswers = isTpmFamilyExercise(block.exerciseType) || page.domain === 'algèbre' || page.domain === 'géométrie'
      updated = setPageBlock(page, safeBlockIndex, {
        libreItems: recalculatesAnswers ? recalcTpmLibreItems(block.libreItems, block.exerciseType) : block.libreItems,
      })
    } else if (libreMode && block.phraseItems?.length) {
      updated = page
    } else {
      updated = setPageBlock(page, safeBlockIndex, {
        contentSeed: nextLocal, libreItems: undefined, libreInstruction: undefined,
      })
      if (libreMode) {
        const built = buildValidationActivity(replacePage(updated), pageIndex, safeBlockIndex)
        if (built?.items.length) {
          updated = setPageBlock(updated, safeBlockIndex, { libreItems: built.items, libreInstruction: built.instruction })
        }
      }
    }
    const next = updated === page ? pages : replacePage(updated)
    setPages(next)
    if (libreMode) {
      const applied = pageBlocks(updated)[safeBlockIndex]!
      setLibreSnapshot(current => {
        const previous = current?.[pageIndex]
        if (!current || current.length !== pages.length) return next
        if (!previous || previous.domain !== page.domain || !pageBlocks(previous)[safeBlockIndex]) return current
        return current.map((entry, index) => index === pageIndex ? replacePageBlock(entry, safeBlockIndex, applied) : entry)
      })
    }
  }

  function sameBlock(page: PageConfig, other: PageConfig | undefined, index: number): boolean {
    if (page === other) return true
    if (!other || page.domain !== other.domain) return false
    const block = pageBlocks(page)[index]
    const previous = pageBlocks(other)[index]
    return Boolean(block && previous && sameActivityInput(pageAsConfig(page, block), pageAsConfig(other, previous)))
  }

  function renderedActivity(page: PageConfig, index: number, blockIndex: number, half?: 'left' | 'right') {
    if (sameBlock(page, (previewSource ?? pages)[index], blockIndex)) {
      const sheets = half ? a5Worksheets?.[half] : previewWorksheets
      if (sheets) return blockItemsForConfig(sheets, index, blockIndex)
    }
    if (!half && sameBlock(page, pages[index], blockIndex)) return blockItemsForConfig(worksheets, index, blockIndex)
    return null
  }

  function redrawEvaluationBlock(blockIndex: number, nextSeed: number, half: 'left' | 'right' | undefined, target: string | undefined, configIndex: number): boolean {
    const page = pages[configIndex]
    if (!evalMode || page?.domain !== LOGISTIQUE_EVALUATION_DOMAIN) return false
    const block = pageBlocks(page)[blockIndex]
    if (!block) return false
    const editedHalf = a5Worksheets ? half ?? 'left' : undefined
    const sheets = editedHalf ? a5Worksheets![editedHalf] : worksheets
    const data = blockItemsForConfig(sheets, configIndex, blockIndex)
    if (!data) return false
    const otherItems = pages.flatMap((entry, index) => pageBlocks(entry).flatMap((_, position) =>
      index === configIndex && position === blockIndex ? [] : blockItemsForConfig(sheets, index, position)?.items ?? []))
    const right = block.a5RightLibre
    const reserved = worksheetActivityIds(pages)
    const id = arithmeticActivityId(block, seed, configIndex, blockIndex, reserved, editedHalf)
    const config = pageAsConfig(page, { ...block, count: editedHalf === 'right' ? right?.count ?? block.count : block.count })
    const next = redrawLogistiqueEvaluation(config, identifyItems(data.items, id),
      seed + nextSeed + configIndex * 7919 + blockIndex * 10007, otherItems, target, libreMode)
    if (!next) {
      setLogistiqueDrawWarning({ page: configIndex, block: blockIndex, type: block.exerciseType })
      return true
    }
    setLogistiqueDrawWarning(undefined)
    if (!libreMode) setMode('student')
    if (configIndex === pageIndex) setBlockIndex(blockIndex)
    const twin = editedHalf === 'left' && !right && a5Worksheets
      ? blockItemsForConfig(a5Worksheets.right, configIndex, blockIndex) : undefined
    const twinId = twin ? arithmeticActivityId(block, seed, configIndex, blockIndex, reserved, 'right') : undefined
    const patch = editedHalf === 'right'
      ? { a5RightLibre: { id, items: identifyItems(next, id), instruction: data.instruction, count: right?.count } }
      : { libreId: id, libreItems: identifyItems(next, id), libreInstruction: data.instruction,
        ...(twin && twinId ? { a5RightLibre: { id: twinId, instruction: twin.instruction, count: block.count,
          items: identifyItems(twin.items.map((item) => ({ ...item, libreId: undefined })), twinId) } } : {}) }
    setPages((current) => current.map((entry, index) => index === configIndex ? setPageBlock(entry, blockIndex, patch) : entry))
    return true
  }

  function canRegenerateBlock(targetBlock: number, half?: 'left' | 'right', configIndex = pageIndex): boolean {
    const page = pages[configIndex]
    if (!page) return false
    const block = pageBlocks(page)[targetBlock]
    if (!block) return false
    const fle = fleActivity(block.exerciseType)
    const dossier = block.fleDossier ?? (fle && individualVocabulary(fle))
    if (dossier) return !half && canDraw(dossier) && !hasLockedItems(block)
    if (fle && exerciseOf(fle) && !block.fleResourceKey) return !hasLockedItems(block)
    if (hasTcfLockedQuestions(block.tcfExercise)) {
      return !half && isTpfFamilyDomain(page.domain) && !tpfPlacementTask(block.exerciseType) &&
        frenchAssessmentFormat(pages, evalMode)?.custom !== false && canRerollTcfExercise(block.tcfExercise, true)
    }
    const profile = liveEditorProfile(page.domain, block.exerciseType, half ? 'a5-double-landscape' : 'a4-portrait', block.grammarPresentation)
    if (profile === 'theorie' || profile === 'informations-tcf') return false
    if (profile === 'grammaire-graduee' && block.grammarSnapshot) {
      const locked = new Set(block.grammarSnapshot.libreLockedQuestionIds)
      return block.grammarSnapshot.questions.some(({ id }) => !locked.has(id)) && canRerollGrammarSelection(block.grammarSnapshot, block)
    }
    if (!hasLockedItems(block)) return true
    if (profile === 'phrase') return Boolean((block.libreItems ?? block.phraseItems)?.some(({ libreLocked }) => !libreLocked))
    if (!hasFlatRegeneration(profile)) return false
    const items = half === 'right' ? block.a5RightLibre?.items : block.libreItems
    if (items?.length && items.every(({ libreLocked }) => libreLocked)) return false
    return true
  }

  /** Régénère uniquement l’exercice ciblé (les autres blocs / pages restent inchangés). */
  function regenerateBlock(targetBlock: number, half?: 'left' | 'right', target?: string | readonly string[], fromPreview = false, configIndex = pageIndex) {
    if (!canRegenerateBlock(targetBlock, half, configIndex)) return
    setRegenerationNotice(undefined)
    const nextSeed = randomSeed()
    if (!Array.isArray(target) && redrawEvaluationBlock(targetBlock, nextSeed, half, typeof target === 'string' ? target : undefined, configIndex)) return
    if (!libreMode) setMode('student')
    if (configIndex === pageIndex) setBlockIndex(targetBlock)
    const page = pages[configIndex]
    if (!page) return
    const updated = redrawBlock(page, pages, configIndex, targetBlock, nextSeed, { half, target })
    if (updated === page && !target) {
      setRegenerationNotice({ page: configIndex, block: targetBlock,
        message: 'Aucun autre tirage avec ces réglages. Vous pouvez élargir les valeurs ou choisir une autre question.' })
    }
    if (updated !== page) {
      setPages(current => current.map((entry, index) => {
        if (index !== configIndex) return entry
        return entry === page ? updated : redrawBlock(entry, current, index, targetBlock, nextSeed, { half, target })
      }))
    }
    if (fromPreview) {
      setLibreSnapshot(current => {
        const previous = current?.[configIndex]
        if (!current || current.length !== pages.length || !previous || previous.domain !== page.domain) return current
        const previousBlock = pageBlocks(previous)[targetBlock]
        const liveBlock = pageBlocks(page)[targetBlock]
        if (previousBlock?.exerciseType !== liveBlock?.exerciseType) return current
        const previewMatches = sameBlock(page, (previewSource ?? pages)[configIndex], targetBlock)
        const next = previewMatches || sameBlock(page, previous, targetBlock)
          ? updated === page ? previous : replacePageBlock(previous, targetBlock, pageBlocks(updated)[targetBlock]!)
          : redrawBlock(previous, current, configIndex, targetBlock, nextSeed, { half, target })
        return next === previous ? current : current.map((entry, index) => index === configIndex ? next : entry)
      })
    }
  }

  function refreshSheet() {
    void generate(async checkpoint => {
      const nextSeed = randomSeed()
      const domain = pages[0]?.domain
      const templateByType = new Map<string, PageConfig[]>()
      if (domain && frenchAssessmentFormat(pages, evalMode)?.custom === false) {
        for (const page of buildTpfFamilyTestPages(domain, nextSeed)) {
          const templates = templateByType.get(page.exerciseType) ?? []
          templates.push(page)
          templateByType.set(page.exerciseType, templates)
        }
      }
      const reserved = worksheetActivityIds(pages)
      const evaluation = evalMode ? evaluationRefreshViews(pages) : []
      const updatedPages: PageConfig[] = []
      for (const [index, page] of pages.entries()) {
        let updated = page
        for (const [targetBlock, block] of pageBlocks(page).entries()) {
          if (page.domain === LOGISTIQUE_EVALUATION_DOMAIN && evaluation.length) {
            updated = refreshEvaluationActivity(updated, block, index, targetBlock, nextSeed, reserved, evaluation)
          } else {
            const template = templateByType.get(block.exerciseType)?.shift()
            updated = redrawBlock(updated, pages, index, targetBlock, nextSeed, { wholeSheet: true, template, reserved })
          }
          const pause = checkpoint()
          if (pause) await pause
        }
        updatedPages.push(updated)
      }
      return {
        pages: updatedPages, seed: domain === 'tcm-csc' ? nextSeed : seed, reuseCurrentDraws: true,
        apply: () => {
          if (domain === 'tcm-csc') setSeed(nextSeed)
          setPages(updatedPages)
          setLibreSnapshot(null)
        },
      }
    })
  }

  function evaluationRefreshViews(current: PageConfig[]) {
    if (!current.some(({ domain }) => domain === LOGISTIQUE_EVALUATION_DOMAIN)) return []
    const halves: ('left' | 'right' | undefined)[] = a5Worksheets ? ['left', 'right'] : [undefined]
    return halves.map((half) => {
      const sheets = half && a5Worksheets ? a5Worksheets[half] : worksheets
      const activities = new Map<string, { items: MathItem[]; instruction: string }>()
      current.forEach((page, index) => pageBlocks(page).forEach((_, blockIndex) => {
        const data = blockItemsForConfig(sheets, index, blockIndex)
        if (data) activities.set(`${index}:${blockIndex}`, { items: data.items, instruction: data.instruction })
      }))
      return { half, activities }
    })
  }

  function refreshEvaluationActivity(
    page: PageConfig, block: ExerciseBlock, index: number, targetBlock: number, nextSeed: number,
    reserved: ReadonlySet<string>, views: ReturnType<typeof evaluationRefreshViews>,
  ): PageConfig {
    const key = `${index}:${targetBlock}`
    let updated = page
    for (const { half, activities } of views) {
      const data = activities.get(key)
      if (!data) continue
      const id = arithmeticActivityId(block, seed, index, targetBlock, reserved, half)
      const count = half === 'right' ? block.a5RightLibre?.count ?? block.count : block.count
      const otherItems = [...activities].flatMap(([slot, activity]) => slot === key ? [] : activity.items)
      const currentItems = identifyItems(data.items, id)
      const fresh = redrawLogistiqueEvaluation(pageAsConfig(page, { ...block, count }), currentItems,
        seed + nextSeed + index * 7919 + targetBlock * 10007, otherItems, undefined, libreMode)
      if (!fresh && (half !== 'right' || updated === page)) continue
      const items = identifyItems(fresh ?? currentItems, id)
      activities.set(key, { ...data, items })
      updated = setPageBlock(updated, targetBlock, half === 'right'
        ? { a5RightLibre: { id, items, instruction: data.instruction, count } }
        : { libreId: id, libreItems: items, libreInstruction: data.instruction })
    }
    return updated
  }

  function redrawBlock(
    page: PageConfig, current: PageConfig[], index: number, targetBlock: number, nextSeed: number,
    options: {
      half?: 'left' | 'right'
      target?: string | readonly string[]
      wholeSheet?: boolean
      template?: PageConfig
      reserved?: ReadonlySet<string>
    },
  ): PageConfig {
    const { half, target, wholeSheet, template, reserved } = options
    const block = pageBlocks(page)[targetBlock]
    if (!block) return page
    const rerollFlat = (entry: PageConfig, editedHalf?: 'left' | 'right', selection = target) =>
      rerollFlatActivity(entry, index, targetBlock, seed, nextSeed, reserved ?? worksheetActivityIds(current),
        selection, editedHalf, renderedActivity(page, index, targetBlock, editedHalf))
    const drawSeed = wholeSheet ? nextSeed + index * 7919 + targetBlock * 10007 : nextSeed
    const math = page.domain === 'algèbre' || page.domain === 'géométrie'
    const fle = fleActivity(block.exerciseType)
    const dossier = block.fleDossier ?? (fle && individualVocabulary(fle))
    if (fle && dossier) {
      if (half || hasLockedItems(block)) return page
      const options = redrawDossier(dossier, drawSeed, supportsFor(unitFor(fle))?.length ?? 0,
        typeof target === 'string' ? target : undefined, unitFor(fle)||fle.topic)
      return options === dossier ? page : setPageBlock(page, targetBlock, { fleDossier: options, libreItems: undefined,
        ...((dossier.scenario!==options.scenario || dossier.track!==options.track) && { tcfFormModes:undefined }),
      })
    }
    if (fle?.kind === 'drill' && block.fleSelection?.drill && !hasLockedItems(block) && !half) {
      return setPageBlock(page, targetBlock, { contentSeed: drawSeed, fleSelection: undefined, libreItems: undefined })
    }
    const exercise = fle && exerciseOf(fle)
    const bank = fle && lessonBank(fle.topic, fle.accord, fle.kind === 'page' ? fle.sheet.id : undefined)
    if (bank && exercise && !block.fleResourceKey && !hasLockedItems(block) && !half) {
      const previous = renderedActivity(page, index, targetBlock)?.items[0]?.flePage?.encounter?.selection
        ?? bank.drawSelection(exercise, seed + index * PAGE_SEED_STEP + targetBlock * BLOCK_SEED_STEP + (block.contentSeed ?? 0), block.fleSelection)
      return setPageBlock(page, targetBlock, {
        contentSeed: drawSeed, fleSelection: bank.drawSelection(exercise, drawSeed, {}, previous), libreItems: undefined, tcfFormModes:undefined,
      })
    }
    const variedSeed = () => {
      if (!math || profile === 'theorie') return nextSeed
      const previous = renderedActivity(page, index, targetBlock, half)
      if (!previous) return nextSeed
      const context = half ? { ...page, worksheetPaper: 'a5' as const } : page
      return renewedWorksheetSeed(pageAsConfig(context, { ...block, coordLibre: false }), seed + index * PAGE_SEED_STEP + targetBlock * BLOCK_SEED_STEP, seed, nextSeed, previous)
    }
    if (template && template.difficulty === block.difficulty) {
      if (hasLockedItems(block)) return page
      return setPageBlock(page, targetBlock, {
        libreItems: undefined, libreInstruction: undefined, contentSeed: nextSeed,
        contentSeedTwin: undefined, tcfExercise: template.tcfExercise, tcfBankId: template.tcfBankId,
      })
    }
    if (!target && !half && isTpfFamilyDomain(page.domain) && !tpfPlacementTask(block.exerciseType)) {
      const assessment = frenchAssessmentFormat(current, evalMode)
      const exercise = block.tcfExercise ?? (assessment?.custom ? tcfExerciseOnConfig(worksheets, index, targetBlock) : undefined)
      if (assessment?.custom !== false && isGroupedTcfAudio(exercise) && exercise.support.audios.length) {
        const previous = identifyTcfQuestions(exercise)
        const next = rerollUnlockedTcfTracks(previous, createRng(drawSeed), page.domain === TCF_B1_DOMAIN)
        if (next === previous) return page
        return setPageBlock(page, targetBlock, {
          ...keepTcfQuestionSettings(previous, next, block),
          tcfExercise: next, tcfAudioSlots: tcfExerciseAudios(next), tcfAudioPickMode: 'libre',
        })
      }
    }
    if (hasTcfLockedQuestions(block.tcfExercise)) return page
    const profile = liveEditorProfile(page.domain, block.exerciseType, half ? 'a5-double-landscape' : 'a4-portrait', block.grammarPresentation)
    if (hasLockedItems(block) && profile !== 'grammaire-graduee' && profile !== 'phrase' && !hasFlatRegeneration(profile)) return page
    if (wholeSheet && block.a5RightLibre?.items.some(({ libreLocked }) => libreLocked)) return page
    if (!target && (block.exerciseType === REAL_MAP_TYPE || block.exerciseType === CFR_PLAN_TYPE)) {
      const redrawMap = (entry: PageConfig, side?: 'left' | 'right') => {
        const active = pageBlocks(entry)[targetBlock]!
        const fallback = side === 'right' && active.realMapTwin ? active.realMapTwin.planId : active.realMapId
        const previous = renderedActivity(page, index, targetBlock, side)?.items[0]?.sionMap?.planId ?? fallback
        const localSeed = side === 'right' ? drawSeed + 7919 : drawSeed
        const planId = pickOtherRealMap(previous, createRng(localSeed)).id
        if (side === 'right') return setPageBlock(entry, targetBlock, {
          ...patchBlockSeedForHalf(active, side, localSeed), realMapTwin: { planId }, a5RightLibre: undefined,
        })
        return setPageBlock(entry, targetBlock, {
          ...(side ? patchBlockSeedForHalf(active, side, localSeed) : { contentSeed: localSeed, contentSeedTwin: undefined }),
          realMapId: planId, realMapQuestionSelection: undefined,
          realMapTwin: side === 'left' ? active.realMapTwin ?? {
            planId: active.realMapId, questionSelection: active.realMapQuestionSelection,
          } : undefined,
          libreItems: undefined, libreInstruction: undefined,
        })
      }
      return wholeSheet && a5Worksheets ? redrawMap(redrawMap(page, 'left'), 'right') : redrawMap(page, half)
    }
    if (!target && block.exerciseType === reperageExercises.positions) {
      const baseSeed = seed + index * PAGE_SEED_STEP + targetBlock * BLOCK_SEED_STEP
      const redrawPositionScene = (entry: PageConfig, side?: 'left' | 'right') => {
        const currentBlock = pageBlocks(entry)[targetBlock]!
        const saved = currentBlock.positionSceneSelection
        const selection = saved && { scene: saved.scene, reference: saved.reference }
        const previous = renderedActivity(page, index, targetBlock, side)?.items[0]?.reperageVisual
        const next = previous?.kind === 'position-scene'
          ? positionSceneRefreshSeed(baseSeed + drawSeed, block.shapeAnswerFormat ?? 'image', block.count, selection, previous) - baseSeed
          : drawSeed
        return setPageBlock(entry, targetBlock, {
          ...(side ? patchBlockSeedForHalf(currentBlock, side, next) : { contentSeed: next, contentSeedTwin: undefined }),
          ...(side === 'right' ? { a5RightLibre: undefined } : { libreItems: undefined, libreInstruction: undefined }),
          positionSceneSelection: saved && (side === 'right' ? { ...saved, rightQuestionIds: [] }
            : { ...selection, rightQuestionIds: side === 'left' ? saved.rightQuestionIds ?? saved.questionIds : undefined }),
        })
      }
      if (wholeSheet && a5Worksheets) return redrawPositionScene(redrawPositionScene(page, 'left'), 'right')
      return redrawPositionScene(page, half)
    }
    if ([countingTypes.french, BEACH, PETANQUE, BROKEN_LINES, FLOORBOARD_PUZZLE].includes(block.exerciseType)) {
      const updated = rerollFlat(page, half ?? (wholeSheet && a5Worksheets ? 'left' : undefined))
      return wholeSheet && a5Worksheets ? rerollFlat(updated, 'right') : updated
    }
    if (profile === 'grammaire-graduee') {
      const base = seed + index * 7919 + targetBlock * 10007
      try {
        const selection = generateGrammarSelection(block, base + (block.contentSeed ?? 0))
        const selected = typeof target === 'string' ? new Set([target]) : target ? new Set(target) : undefined
        const grammarSnapshot = rerollGrammarSelection(selection, block, base + nextSeed, selected)
        if (grammarSnapshot === selection) return page
        let pageBreaks = block.grammarPageBreakAfterQuestionIds
        if (pageBreaks?.length) {
          if (selected) pageBreaks = keepRegeneratedGrammarCuts(selection, grammarSnapshot, pageBreaks)
          else {
            const valid = grammarCutIds(grammarSnapshot)
            pageBreaks = pageBreaks.filter(id => valid.has(id))
          }
        }
        return setPageBlock(page, targetBlock, {
          contentSeed: nextSeed, grammarSnapshot, libreItems: undefined, libreInstruction: undefined,
          grammarPageBreakAfterQuestionIds: pageBreaks,
        })
      } catch (error) {
        if (!(error instanceof GrammarCurriculumError)) throw error
        return page
      }
    }
    if (!target && half && (isIndependentListProfile(profile) || profile === 'association-audio')) {
      return setPageBlock(page, targetBlock, {
        ...patchBlockSeedForHalf(block, half, nextSeed),
        ...(half === 'right' ? { a5RightLibre: undefined } : { libreItems: undefined, libreInstruction: undefined }),
      })
    }
    if (profile === 'phrase' && (!a5Worksheets || block.phraseItems?.length || block.libreItems?.length)) {
      return rerollFlat(page)
    }
    if (hasFlatRegeneration(profile)) {
      if (wholeSheet && a5Worksheets &&
          hasFlatRegeneration(liveEditorProfile(page.domain, block.exerciseType, 'a5-double-landscape', block.grammarPresentation))) {
        return rerollFlat(rerollFlat(page, 'left'), 'right')
      }
      const customizedArithmetic = block.libreItems?.some(({ libreId }) => libreId)
      if (half === 'right' && !libreMode && !block.a5RightLibre) {
        const contentSeed = variedSeed()
        return contentSeed === undefined ? page : setPageBlock(page, targetBlock, patchBlockSeedForHalf(block, half, contentSeed))
      }
      const protectedLeft = half !== 'right' && block.libreItems?.some(({ libreLocked }) => libreLocked)
      if (libreMode && (!math || target) || (customizedArithmetic || protectedLeft) && half !== 'right' || half === 'right' && block.a5RightLibre) {
        return rerollFlat(page, half)
      }
      if (half === 'left' && block.a5RightLibre) {
        const contentSeed = variedSeed()
        if (contentSeed === undefined) return page
        return setPageBlock(page, targetBlock, {
          ...patchBlockSeedForHalf(block, half, contentSeed), libreItems: undefined, libreInstruction: undefined,
        })
      }
    }
    if (target) return page
    const contentSeed = variedSeed()
    if (contentSeed === undefined) return page
    if (half === 'right') return setPageBlock(page, targetBlock, patchBlockSeedForHalf(block, half, contentSeed))
    const release = clearLibreContentFreeze()
    const seedPatch = half
      ? patchBlockSeedForHalf(block, half, contentSeed)
      : { contentSeed, contentSeedTwin: undefined }
    let patch: Partial<ExerciseBlock> = {
      ...release,
      ...seedPatch,
      ...(half === 'left' ? { a5RightLibre: block.a5RightLibre } : {}),
      // Repérage : reprend un tirage banque (les marques figées bloqueraient le refresh).
      coordLibre: false,
    }
    if (wholeSheet || isTpfFamilyDomain(page.domain)) {
      patch.tcfQuestionCount = block.tcfQuestionCount
      patch.tcfQuestionPoints = block.tcfQuestionPoints
      patch.tcfPointsDetail = block.tcfPointsDetail
      patch.grammarCoStatementSelection = block.grammarCoStatementSelection
      if (wholeSheet && block.tcfAudioPickMode === 'libre') {
        patch.tcfAudioPickMode = 'libre'
        patch.tcfBankId = block.tcfBankId
        patch.tcfAudioSlots = block.tcfAudioSlots
      }
    }
    if (page.domain === 'grammaire' && isGrammarCoType(block.exerciseType)) {
      patch.grammarCoStatementSelection = block.grammarCoStatementSelection
      if (block.grammarCoFormat === 'true-false') patch.tcfExercise = block.tcfExercise
    }
    if (!half && page.domain === 'tpf' && tpfPlacementTask(block.exerciseType) && !block.tcfExercise) {
      const alternatives = tpfPlacementExercises(block.exerciseType).filter((entry) => entry.id !== block.tcfBankId)
      if (alternatives.length > 0) patch.tcfBankId = pick(createRng(drawSeed), alternatives).id
    }
    const isLastCscCfrPo =
      !half && (!wholeSheet || block.tcfAudioPickMode !== 'libre') &&
      (page.domain === 'tcf-csc' || page.domain === 'tcf-cfr') &&
      block.exerciseType === 'tcf-po' &&
      !current.some(
        (other, otherIndex) =>
          otherIndex > index && other.domain === page.domain && other.exerciseType === 'tcf-po',
      )
    if (isLastCscCfrPo) {
      const avoid = current.flatMap((other, otherIndex) =>
        otherIndex === index || !other.tcfBankId ? [] : [other.tcfBankId],
      )
      if (block.tcfBankId) avoid.push(block.tcfBankId)
      const next = nextLastPoExercise(
        tcfNiveauForConfig(page.domain, block.difficulty),
        drawSeed,
        avoid,
      )
      if (next) {
        patch = {
          ...patch,
          tcfBankId: next.id,
          tcfScenario: next.scenario,
          tcfExercise: undefined,
        }
      }
    }
    // Contenu figé (calli / jeux / phrase libre) : ne retirer que la moitié touchée.
    const shouldReshuffleContent = !half || half === 'left'
    if (shouldReshuffleContent && isCalligraphieType(block.exerciseType)) {
      patch = {
        ...patch,
        calliText: reshuffleCalliContent(drawSeed, {
          exerciseType: block.exerciseType,
          topic: block.topic,
          difficulty: block.difficulty,
          calliText: block.calliText,
          calliFont: block.calliFont,
          calliSize: block.calliSize,
          vocabSubgroup: block.vocabSubgroup,
          countHint: Math.max(parseCalliLines(block.calliText).length, 1),
        }),
      }
    } else if (shouldReshuffleContent && block.verbGroup === 'libre' && isPhraseLibreEditable(block.exerciseType)) {
      patch = {
        ...patch,
        phraseItems: undefined,
        phraseInstruction: undefined,
      }
    } else if (shouldReshuffleContent && isJeuxType(block.exerciseType)) {
      const reshuffled = reshuffleGameContent(block.exerciseType, drawSeed, {
        gameSource: block.gameSource,
        gameTopic: block.gameTopic,
        gameSelectedIds: block.gameSelectedIds,
        gameEntries: block.gameEntries,
      })
      patch = {
        ...patch,
        gameEntries: reshuffled.gameEntries,
        gameText: reshuffled.gameText,
        gameSelectedIds: reshuffled.gameSelectedIds,
      }
    }
    const retained = retainLogistiqueQuestions(pageAsConfig(page, block),
      seed + nextSeed + index * 7919 + targetBlock * 10007, evalMode)
    return setPageBlock(page, targetBlock, { ...patch, ...retained })
  }

  return {
    validateManual,
    refreshSheet,
    regenerateBlock,
    canRegenerateBlock,
    regenerationNotice,
    logistiqueDrawUnavailable: logistiqueDrawWarning?.page === pageIndex && logistiqueDrawWarning.block === safeBlockIndex &&
      logistiqueDrawWarning.type === activeBlock.exerciseType,
  }
}
