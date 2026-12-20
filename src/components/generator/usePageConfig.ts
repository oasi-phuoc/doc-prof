import { editDossier } from '@/fle/dossier/worksheet'
import type { ApplyMathValues } from './FreeNumberControls'
import { drawFractionChoiceTrack, FRACTION_CHOICE_TRACK, fractionChoiceItem } from '@/math/worksheet-practice'
import { compatibleWorksheetValues, worksheetValueError } from '@/math/worksheet-values'
import { drawPowerSquares, POWER_SQUARES } from '@/math/power-practice'
import { COUNT_COLLECTIONS } from '@/math/counting-collections'
import { isQuadrantBoard } from '@/math/reperage-practice'
import { isSingleMeasurementScene } from '@/math/measurement-pictures'
import { expandSavedSymmetryCards, SYMMETRY_WORKSHOP } from '@/math/geometry-workshop'
import { grammarPageBreakQuestionId } from '@/grammaire/curriculum/pagination'
import { generateGrammarSelection, grammarCutIds, grammarEligibleCount, grammarRequestKey, grammarSelectionCount, withGrammarQuestions } from '@/grammaire/curriculum/generate'
import { GrammarCurriculumError } from '@/grammaire/curriculum/types'
import { useEffect, type Dispatch, type SetStateAction } from 'react'
import {
  clearLibreContentFreeze,
  cycleOralMode,
  isOralComprehensionExercise,
  isProblemExercise,
  resizeDraftGrids,
  resizeOralAnswerModes,
} from '@/components/generator/page-helpers'
import { isAlphaWordGridProfile, isFigureMeasureProfile, isIndependentListProfile, liveEditorProfile, writesNativePayload } from '@/components/generator/libre/profiles'
import { illustratedVocabCandidates } from './libre/illustrated-vocab'
import { hasLockedItems, identifyItems, trimUnlockedItems } from '@/components/generator/libre/flat-items'
import { gridCells, withGridCells } from '@/components/generator/libre/word-list'
import { listenRows, replaceListenRows, resizeListenRows } from '@/components/generator/libre/listen-rows'
import { syllableRows, replaceSyllableRows } from '@/components/generator/libre/syllable-rows'
import {
  countSoundRows,
  determinantRows,
  phraseScrambleRows,
  replaceCountSoundRows,
  replaceDeterminantRows,
  replacePhraseScrambleRows,
} from '@/components/generator/libre/soutien-phrase-rows'
import type { SpacingPreferences } from '@/components/generator/libre/preferences'
import { blockItemsForConfig } from '@/components/generator/sheet-items'
import { scoredPointWeights } from '@/tpm/test'
import { defaultCoordQuestionReply } from '@/components/generator/WorksheetSheet'
import { comparisonTypes, isPortraitComparison } from '@/math/comparison'
import { isPhraseLibreEditable } from '@/francais/PhraseLibreEditor'
import {
  resizeCoordQuestionsLibre,
} from '@/math/CoordQuestionsLibreEditor'
import {
  isReperageCadrans,
  isReperageComposer,
  isReperageConstruire,
  isReperageDroites,
  isReperageFormes,
  resolveAxesGrid,
  resizeReperageMarks,
} from '@/math/coord-reperage'
import {
  isTransformationExercise,
  resizeTransformationPoints,
  transformationAxis,
  transformationPoints,
} from '@/math/coord-transformations'
import { buildPage } from '@/math/generate'
import { groupedProblemQuestionLimit } from '@/math/grouped-problems'
import { mathGlossaryBank } from '@/math/glossary-banks'
import { BLOCK_SEED_STEP, createRng, PAGE_SEED_STEP } from '@/math/rng'
import { phraseSettingsKind, type ApplyPhraseSettings } from './phrase-settings'
import { parseAlphaType } from '@/alphabetisation/kinds'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { soutienBankById } from '@/francais/soutien/banks'
import { SOUTIEN_LISTEN_MAX, SOUTIEN_SYLLABLE_PAIR_MAX } from '@/francais/soutien/gen-kind-helpers'
import { syllableMatchOrder, withSyllablePairs } from '@/francais/soutien/syllable-match'
import { addAudioOrderSeries, audioOrderKind } from '@/francais/soutien/audio-order'
import { isDraftPadExercise } from '@/math/catalog'
import {
  blockFromPage,
  pageBlocks,
  pageAsConfig,
  replacePageBlocks,
  setPageBlock,
} from '@/math/page-model'
import { isTpmDomain } from '@/tpm/test'
import { isTcmCfrDomain } from '@/tcm-cfr/test'
import { santeAnatomyListeningTopic, santePracticeForType } from '@/sante/catalog'
import { resizeSanteListeningExercise } from '@/sante/pratique'
import { santeReadingBank } from '@/sante/reading'
import { keepTcfQuestionSettings } from '@/tcf/assessment'
import { unusedTcfBankQuestions } from '@/tcf/ce-questions'
import { identifyTcfQuestions } from '@/tcf/libre-questions'
import type { TcfTypeReponse } from '@/tcf/types'
import type {
  ExerciseBlock,
  Domain,
  MathItem,
  PageConfig,
  WorksheetPage,
} from '@/math/types'

export type UsePageConfigParams = {
  selectConfigPage: (index: number) => void
  pageIndex: number
  safeBlockIndex: number
  safeSheetIndex: number
  pages: PageConfig[]
  setPages: Dispatch<SetStateAction<PageConfig[]>>
  activeBlock: ExerciseBlock
  activeSheet: WorksheetPage | undefined
  worksheets: WorksheetPage[]
  seed: number
  inlineArithmetic: boolean
  doubleA5: boolean
  editorProfile: ReturnType<typeof liveEditorProfile>
  fixedMathAssessment?: boolean
  fixedFrenchAssessment?: boolean
  preserveTcfFormModes?: boolean
  resizeMathAssessment?: boolean
  spacingForType: (type: string, domain?: Domain) => SpacingPreferences
}

export function usePageConfig({
  selectConfigPage,
  pageIndex,
  safeBlockIndex,
  safeSheetIndex,
  pages,
  setPages,
  activeBlock,
  activeSheet,
  worksheets,
  seed,
  inlineArithmetic,
  doubleA5,
  editorProfile,
  fixedMathAssessment = false,
  fixedFrenchAssessment = false,
  preserveTcfFormModes = false,
  resizeMathAssessment = false,
  spacingForType,
}: UsePageConfigParams) {
  const applyPhraseSettings: ApplyPhraseSettings = (filters, all) => {
    let applied = 0
    let skipped = 0
    const updated = pages.map((page, index) => {
      if (!all && index !== pageIndex) return page
      const blocks = pageBlocks(page)
      const nextBlocks = blocks.map((block, position) => {
        if (!all && position !== safeBlockIndex) return block
        const kind = phraseSettingsKind(page.domain, block)
        if (!kind) return block
        const { phrasePolarity, phraseCategories } = filters
        const settings = kind === 'grammaire' ? { phrasePolarity, phraseCategories } : filters
        const next = { ...block, ...settings }
        if (kind === 'grammaire') {
          const count = Math.min(block.count, grammarEligibleCount(next))
          if (hasLockedItems(block) || count < 1) {
            skipped++
            return block
          }
          applied++
          return { ...next, count, grammarSnapshot: undefined, grammarPageBreakAfterQuestionIds: undefined,
            libreItems: undefined, libreInstruction: undefined }
        }
        const clean = { ...next, phraseItems: undefined, phraseInstruction: undefined,
          libreItems: undefined, libreInstruction: undefined, a5RightLibre: undefined }
        const baseSeed = seed + index * PAGE_SEED_STEP + position * BLOCK_SEED_STEP
        const soutienSource = kind === 'soutien' ? blockItemsForConfig(worksheets, index, position)?.soutienSourceWords : undefined
        const right = block.a5RightLibre
        const leftItems = block.libreItems ?? block.phraseItems
        const draw = (count: number, contentSeed: number | undefined) => buildPage(pageAsConfig(page, {
          ...clean, ...soutienSource, count, contentSeed,
        }), baseSeed, 1, seed).items
        const leftDraw = draw(block.count, block.contentSeed)
        const rightDraw = right && draw(right.count ?? block.count, block.contentSeedTwin ?? block.contentSeed)
        if (!leftDraw.length || (leftItems && leftItems.some((item, i) => !item.libreLocked && !leftDraw[i])) ||
            (right && rightDraw && right.items.some((item, i) => !item.libreLocked && !rightDraw[i]))) {
          skipped++
          return block
        }
        const redraw = (items: MathItem[], generated: MathItem[]) => items.map((item, i) => item.libreLocked ? item : {
          ...generated[i]!, libreId: item.libreId, points: item.points, showPhraseComplements: item.showPhraseComplements,
        })
        applied++
        return {
          ...clean,
          ...(block.libreItems && { libreItems: redraw(block.libreItems, leftDraw), libreInstruction: block.libreInstruction }),
          ...(block.phraseItems && !block.libreItems && {
            phraseItems: redraw(block.phraseItems, leftDraw), phraseInstruction: block.phraseInstruction,
          }),
          ...(right && rightDraw && { a5RightLibre: { ...right, items: redraw(right.items, rightDraw) } }),
        }
      })
      return nextBlocks.some((block, position) => block !== blocks[position]) ? replacePageBlocks(page, nextBlocks) : page
    })
    if (applied) setPages(updated)
    const summary = applied === 1 ? 'Réglages appliqués à un exercice.'
      : applied ? `Réglages appliqués à ${applied} exercices.` : 'Aucun exercice n’a pu appliquer ces réglages.'
    const unavailable = skipped === 1 ? ' Un exercice a été ignoré.'
      : skipped ? ` ${skipped} exercices ont été ignorés.` : ''
    return { applied, message: summary + unavailable }
  }

  const applyMathValues: ApplyMathValues = (fields, scope) => {
    const defaults = {
      numberMin: undefined, numberMax: undefined, numberSecondMin: undefined, numberSecondMax: undefined,
      numberResultMax: undefined, numberDecimals: undefined, numberDecimalPlacesMin: undefined,
      numberDecimalPlaces: undefined, numberSecondDecimalPlacesMin: undefined, numberSecondDecimalPlaces: undefined,
    }
    let applied = 0
    let skipped = 0
    let firstError: string | undefined
    const updated = pages.map((page, index) => {
      if ((scope !== 'document' && index !== pageIndex) || page.domain !== pages[pageIndex]?.domain) return page
      let changed = false
      const blocks = pageBlocks(page).map((block, blockIndex) => {
        if ((scope === 'exercise' && blockIndex !== safeBlockIndex) || !compatibleWorksheetValues(activeBlock, block)) return block
        const next: ExerciseBlock = { ...block, ...(fields ?? defaults), numberLibre: fields ? true : undefined,
          ...(block.exerciseType === COUNT_COLLECTIONS && { countingCollectionQuantities: undefined }) }
        const problem = fields && worksheetValueError(next)
        if (problem) {
          skipped++
          firstError ??= problem
          return block
        }
        const draw = (count: number, contentSeed: number | undefined) => buildPage(pageAsConfig(page, {
          ...next, count, contentSeed, libreItems: undefined,
        }), seed + index * 7919 + blockIndex * BLOCK_SEED_STEP, 1, seed).items
        const left = draw(next.count, next.contentSeed)
        const right = next.a5RightLibre
        const rightItems = right && draw(right.count ?? next.count, next.contentSeedTwin ?? next.contentSeed)
        const feasible = (items: MathItem[]) => items.length > 0 && items.every(item => !item.noPoints || item.answer)
        if (!feasible(left) || rightItems && !feasible(rightItems)) {
          skipped++
          firstError ??= (feasible(left) ? rightItems : left)?.find(item => item.noPoints && !item.answer)?.prompt ??
            'Aucun calcul ne correspond aux valeurs choisies pour cette activité.'
          return block
        }
        if (next.libreItems?.some((item, i) => !item.libreLocked && !left[i]) ||
          right && rightItems && right.items.some((item, i) => !item.libreLocked && !rightItems[i])) {
          skipped++
          firstError ??= 'La plage ne produit pas assez de questions pour cette activité.'
          return block
        }
        const redraw = (items: MathItem[], generated: MathItem[]) => items.map((item, i) => {
          const replacement = generated[i]
          if (item.libreLocked || !replacement) return item
          return { ...replacement, libreId: item.libreId, points: item.points }
        })
        changed = true
        applied++
        return { ...next,
          ...(next.libreItems && { libreItems: redraw(next.libreItems, left) }),
          ...(right && rightItems && { a5RightLibre: { ...right, items: redraw(right.items, rightItems) } }),
        }
      })
      return changed ? replacePageBlocks(page, blocks) : page
    })
    if (applied) setPages(updated)
    return { applied, message: applied
      ? `Valeurs appliquées à ${applied} ${applied === 1 ? 'activité' : 'activités'}.${skipped ? ` Activités incompatibles ignorées (${skipped}).` : ''}`
      : firstError ?? 'Aucune activité compatible sur cette fiche.' }
  }

  const updatePage = (change: Partial<PageConfig>) => {
    if (fixedFrenchAssessment && ['pointsPerQuestion', 'tcfQuestionPoints', 'tcfQuestionCount', 'tcfBankId',
      'tcfAudioSlots', 'exerciseType', 'tcfFormModes'].some((key) => Object.hasOwn(change, key))) return
    if (fixedMathAssessment && (Object.hasOwn(change, 'pointsPerQuestion') ||
        change.count != null && change.count !== activeBlock.count)) return
    if (fixedMathAssessment && change.libreItems) {
      const existing = blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items
      if (existing) {
        const originalWeights = scoredPointWeights(existing)
        const newWeights = scoredPointWeights(change.libreItems)
        if (existing.length !== change.libreItems.length || originalWeights.length !== newWeights.length ||
            originalWeights.some((weight, index) => weight !== newWeights[index])) {
          window.alert('Pour modifier le nombre de questions ou le barème, créez une copie personnalisée.')
          return
        }
      }
    }
    if (!safeBlockIndex && change.fleDossier?.step && activeBlock.fleDossier?.group != null &&
        activeBlock.fleDossier.group === change.fleDossier.group) {
      const updated = editDossier(pages, pageIndex, change.fleDossier)
      setPages(updated.pages)
      if (pageIndex !== updated.index) selectConfigPage(updated.index)
      return
    }
    let patch = writesNativePayload(editorProfile, change)
      ? { ...change, libreItems: undefined, libreInstruction: undefined }
      : change
    const next = { ...activeBlock, ...patch }
    const rangeChanged = next.numberLibre &&
      (['numberLibre', 'numberMin', 'numberMax', 'numberSecondMin', 'numberSecondMax',
        'numberResultMax', 'numberDecimals', 'numberDecimalPlacesMin', 'numberDecimalPlaces',
        'numberSecondDecimalPlacesMin', 'numberSecondDecimalPlaces'] as const)
        .some(key => Object.hasOwn(patch, key)) && !worksheetValueError(next)
    const feederSizeChanged = patch.feederBagCount !== undefined || patch.feederDecoyCount !== undefined
    if ((rangeChanged || feederSizeChanged) && activeSheet &&
        (activeSheet.domain === 'algèbre' || activeSheet.domain === 'géométrie') &&
        (activeBlock.libreItems?.length || activeBlock.a5RightLibre?.items.length)) {
      const baseSeed = seed + pageIndex * 7919 + safeBlockIndex * 10007
      const draw = (previous: MathItem[], count: number, localSeed: number) => {
        if (previous.every(item => item.libreLocked)) return previous
        const generated = buildPage(pageAsConfig(activeSheet, { ...next, count, libreItems: undefined }), baseSeed + localSeed, 1, seed).items
        if (generated.some(item => item.noPoints && !item.answer)) return previous
        return previous.map((item, i) => item.libreLocked || !generated[i] ? item
          : { ...generated[i]!, libreId: item.libreId, points: item.points })
      }
      const localSeed = activeBlock.contentSeed ?? 0
      const right = activeBlock.a5RightLibre
      patch = { ...patch,
        ...(activeBlock.libreItems && { libreItems: draw(activeBlock.libreItems, activeBlock.count, localSeed) }),
        ...(right && { a5RightLibre: { ...right, items: draw(right.items, right.count ?? activeBlock.count, activeBlock.contentSeedTwin ?? localSeed) } }),
      }
    }
    if (patch.exerciseType && patch.exerciseType !== activeBlock.exerciseType && activeBlock.societeCoStatements) {
      patch = { ...patch, societeCoStatements: undefined }
    }
    // Le changement de domaine a déjà vérifié les verrous de toute la page.
    const replacesPage = patch.domain != null && patch.exerciseType != null
    const releasesTcf = Object.hasOwn(patch, 'tcfExercise') && patch.tcfExercise === undefined
    if (!replacesPage && hasLockedItems(activeBlock) && (patch.exerciseType !== undefined || releasesTcf)) {
      if (!window.confirm('Remplacer cette activité et ses questions verrouillées ?')) return
    }
    const count = patch.count
    const listening = count !== undefined && !patch.exerciseType && !Object.hasOwn(patch, 'tcfExercise')
      ? santeAnatomyListeningTopic(activeBlock) : undefined
    const currentListening = activeBlock.tcfExercise
    if (count !== undefined && listening && currentListening?.competence === 'CO' && currentListening.type_exercice === 'complet' &&
        currentListening.id === `sante-${listening}-pistes-anatomie`) {
      const previous = { ...currentListening, questions: identifyTcfQuestions(currentListening).questions }
      const resized = resizeSanteListeningExercise(previous, listening, count, createRng(seed + count))
      if (!resized) {
        window.alert('Cette quantité dépasse les pistes disponibles ou la limite des questions verrouillées.')
        return
      }
      const exercise = identifyTcfQuestions(resized)
      patch = { ...patch, ...keepTcfQuestionSettings(previous, exercise, activeBlock), tcfExercise: exercise, libreItems: undefined }
    }
    const readingBank = count !== undefined && !patch.exerciseType && !Object.hasOwn(patch, 'tcfExercise')
      ? santeReadingBank(activeBlock.exerciseType) : undefined
    const currentReading = activeBlock.tcfExercise
    if (count !== undefined && readingBank && currentReading?.competence === 'CE') {
      const source = readingBank.find(({ id }) => id === currentReading.id)
      const previous = identifyTcfQuestions(currentReading, source)
      const removable = previous.questions.filter(({ libreLocked }) => !libreLocked)
      const removeCount = Math.max(0, previous.questions.length - count)
      if (removeCount > removable.length) {
        window.alert('Déverrouillez des questions pour réduire cette quantité.')
        return
      }
      const missing = unusedTcfBankQuestions(previous, source)
      if (count > previous.questions.length + missing.length) return
      if (removeCount && !window.confirm('Retirer les dernières questions déverrouillées de ce texte ?')) return
      const removed = new Set(removeCount ? removable.slice(-removeCount) : [])
      const questions = previous.questions.filter((question) => !removed.has(question))
      questions.push(...missing.slice(0, count - questions.length))
      const next = identifyTcfQuestions({ ...previous, questions }, source)
      patch = { ...patch, ...keepTcfQuestionSettings(previous, next, activeBlock), tcfExercise: next, libreItems: undefined }
    }
    if (count !== undefined && !patch.exerciseType && !Object.hasOwn(patch, 'coordMarks') &&
        activeBlock.coordLibre && (isReperageFormes(activeBlock.exerciseType) || isReperageCadrans(activeBlock.exerciseType))) {
      const scene = blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items[0]?.coordScene
      if (scene) {
        const marks = resizeReperageMarks(scene, count, isReperageComposer(activeBlock.exerciseType))
        if (!marks) {
          window.alert('Le repère ne contient pas assez de places disponibles.')
          return
        }
        if (marks.length < scene.marks.length && !window.confirm('Retirer les derniers éléments du repère ?')) return
        patch = { ...patch, coordMarks: marks, ...(editorProfile === 'points-de-reperage'
          ? { libreItems: undefined, libreInstruction: undefined } : {}) }
      }
    }
    if (count !== undefined && !patch.exerciseType && !Object.hasOwn(patch, 'coordMarks') &&
        activeBlock.coordLibre && isTransformationExercise(activeBlock.exerciseType)) {
      const item = blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items[0]
      if (item?.coordScene && activeSheet) {
        const points = transformationPoints(item.coordScene)
        const axis = transformationAxis(activeBlock.exerciseType, item)
        const grid = resolveAxesGrid(pageAsConfig(activeSheet, activeBlock))
        const next = resizeTransformationPoints(points, count, axis, grid)
        if (!next) {
          window.alert('Cette quantité ne permet pas de garder une figure valide et son image dans le repère.')
          return
        }
        if (next.length < points.length && !window.confirm('Retirer les derniers sommets de la figure ?')) return
        patch = { ...patch, coordMarks: next, coordSymmetryAxis: axis, libreItems: undefined, libreInstruction: undefined }
      }
    }
    const rightGrid = doubleA5 ? activeBlock.a5RightLibre : undefined
    if (editorProfile === 'association-audio' && activeSheet && count !== undefined &&
      !patch.exerciseType && !patch.libreItems && (activeBlock.libreItems?.length || rightGrid?.items.length)) {
      const parsed = activeSheet.domain === 'alphabetisation' ? parseAlphaType(activeBlock.exerciseType) : parseSoutienType(activeBlock.exerciseType)
      const bank = parsed && soutienBankById(parsed.bankId)
      if (bank && parsed && audioOrderKind(parsed.kind)) {
        const kind = parsed.kind
        const pool = { type1Words: activeBlock.soutienType1Words, excludeWords: activeBlock.soutienExcludeWords }
        const base = seed + pageIndex * 7919 + safeBlockIndex * 10007
        const original = activeBlock.libreItems
        const previousCount = Math.max(original?.length ?? 0, rightGrid?.items.length ?? 0)
        if (count < previousCount && !window.confirm('Retirer les dernières séries d’associations ?')) return
        const primarySeed = activeBlock.contentSeed ?? 0
        const left = original && addAudioOrderSeries(original, count, bank, kind, createRng(base + primarySeed), pool)
        const right = rightGrid && addAudioOrderSeries(rightGrid.items, count, bank, kind,
          createRng(base + (activeBlock.contentSeedTwin ?? primarySeed)), pool)
        if (left === null || right === null) {
          window.alert('La banque ne fournit pas assez d’associations distinctes pour atteindre cette quantité.')
          return
        }
        patch = { ...patch, ...(left ? { libreItems: activeBlock.libreId ? identifyItems(left, activeBlock.libreId) : left } : {}),
          ...(right && rightGrid ? { a5RightLibre: { ...rightGrid, items: identifyItems(right, rightGrid.id) } } : {}) }
      }
    }
    if (isIndependentListProfile(editorProfile) && !isAlphaWordGridProfile(editorProfile) &&
      parseAlphaType(activeBlock.exerciseType)?.kind !== 'lire-phrases' &&
      activeSheet && (activeBlock.libreItems?.length || rightGrid?.items.length) && !patch.libreItems && !patch.exerciseType &&
      (count !== undefined || patch.columns !== undefined)) {
      const nextBlock = { ...activeBlock, ...patch, libreItems: undefined }
      const pageSeed = seed + pageIndex * 7919 + safeBlockIndex * 10007
      const source = activeSheet.blocks.find((block, index) => (block.sourceBlockIndex ?? index) === safeBlockIndex)
      const config = { ...pageAsConfig(activeSheet, nextBlock), ...source?.soutienSourceWords }
      function resizeGrid(previous: MathItem[], localSeed: number) {
        if (editorProfile === 'syllabes-a-relier' && previous[0]?.layout === 'vocab-match') {
          const existing = previous[0]
          const pairs = existing.vocabPairs ?? []
          const target = count ?? pairs.length
          const draw = target > pairs.length ? { ...config, count: SOUTIEN_SYLLABLE_PAIR_MAX } : config
          const next = buildPage(draw, pageSeed + localSeed, 1, seed).items[0]
          if (!next) return { items: previous, removed: false, unavailable: true }
          const kept = pairs.slice(0, target)
          const keys = new Set(kept.map(({ left, right }) => `${left}\0${right}`.toLocaleLowerCase('fr')))
          for (const pair of next.vocabPairs ?? []) {
            if (kept.length >= target) break
            const key = `${pair.left}\0${pair.right}`.toLocaleLowerCase('fr')
            if (keys.has(key)) continue
            keys.add(key)
            kept.push(pair)
          }
          const columns = next.letterGridCols ?? 1
          const order = pairs.length === kept.length && columns === existing.letterGridCols
            ? syllableMatchOrder(existing) : undefined
          return {
            items: [withSyllablePairs(existing, kept, columns, order)],
            removed: target < pairs.length, unavailable: kept.length < target,
          }
        }
        if (editorProfile === 'ecoute-de-mots' && previous[0]?.layout === 'listen-check') {
          const existing = previous[0]
          const rows = listenRows(existing)
          const target = count ?? rows.length
          const draw = target > rows.length ? { ...config, count: SOUTIEN_LISTEN_MAX } : config
          const next = buildPage(draw, pageSeed + localSeed, 1, seed).items[0]
          if (!next) return { items: previous, removed: false, unavailable: true }
          const kept = resizeListenRows(rows, listenRows(next), target)
          return {
            items: [replaceListenRows({ ...existing, letterGridCols: next.letterGridCols }, kept)],
            removed: target < rows.length, unavailable: kept.length < target,
          }
        }
        const generated = buildPage(config, pageSeed + localSeed, 1, seed).items
        const readRows = editorProfile === 'syllabes-audio' ? syllableRows
          : editorProfile === 'sons-a-compter' ? countSoundRows
          : editorProfile === 'determinants' ? determinantRows
          : editorProfile === 'lettres-dans-phrase' ? phraseScrambleRows : gridCells
        const removed = previous.some((item, index) => readRows(item).length > (generated[index] ? readRows(generated[index]!).length : 0))
        const items = generated.map((item, index) => {
          const old = previous[index]
          if (!old || item.layout !== old.layout) return item
          const retained = old
          function keepRows<Row>(read: (value: MathItem) => Row[], replace: (value: MathItem, rows: Row[]) => MathItem) {
            const existing = read(retained)
            return replace({ ...retained, letterGridCols: item.letterGridCols }, read(item).map((row, position) => existing[position] ?? row))
          }
          if (editorProfile === 'syllabes-audio') return keepRows(syllableRows, replaceSyllableRows)
          if (editorProfile === 'sons-a-compter') return keepRows(countSoundRows, replaceCountSoundRows)
          if (editorProfile === 'determinants') {
            const available = determinantRows(item)
            const rows = determinantRows(retained).slice(0, available.length)
            const key = (row: (typeof rows)[number]) => row.word && row.number ? `${row.word}:${row.number}` : row.sentence
            const used = new Set(rows.map(key))
            for (const row of available) {
              if (rows.length >= available.length) break
              const identity = key(row)
              if (used.has(identity)) continue
              used.add(identity)
              rows.push(row)
            }
            return replaceDeterminantRows(retained, rows)
          }
          if (editorProfile === 'lettres-dans-phrase') return keepRows(phraseScrambleRows, replacePhraseScrambleRows)
          return keepRows(gridCells, withGridCells)
        })
        return { items, removed }
      }
      const localSeed = nextBlock.contentSeed ?? 0
      const left = activeBlock.libreItems?.length ? resizeGrid(activeBlock.libreItems, localSeed) : undefined
      const right = rightGrid ? resizeGrid(rightGrid.items, nextBlock.contentSeedTwin ?? localSeed) : undefined
      if (left?.unavailable || right?.unavailable) {
        window.alert(editorProfile === 'syllabes-a-relier'
          ? 'La banque ne fournit pas assez de paires distinctes pour atteindre cette quantité.'
          : 'La banque ne fournit pas assez de mots distincts pour atteindre cette quantité.')
        return
      }
      if ((left?.removed || right?.removed) && !window.confirm('Réduire la grille et retirer les dernières cases ?')) return
      patch = { ...patch,
        ...(left ? { libreItems: left.items } : {}),
        ...(rightGrid && right ? { a5RightLibre: { ...rightGrid, items: right.items } } : {}),
      }
    }
    const grammar = activeBlock.grammarSnapshot
    if (editorProfile === 'grammaire-graduee' && grammar?.editedInLibre &&
      Object.keys(patch).length === 1 && (count !== undefined || patch.grammarDocumentCount !== undefined)) {
      const nextBlock = { ...activeBlock, ...patch, grammarSnapshot: undefined }
      const target = grammarSelectionCount(nextBlock)
      const locked = new Set(grammar.libreLockedQuestionIds)
      if (target < locked.size) {
        window.alert(`Il reste ${locked.size} unités verrouillées. Choisissez une quantité compatible ou retirez un verrou.`)
        return
      }
      if (target < grammar.questions.length && !window.confirm('Retirer les dernières unités de grammaire ?')) return
      const removeCount = grammar.questions.length - target
      const removed = new Set(removeCount > 0
        ? grammar.questions.filter(({ id }) => !locked.has(id)).slice(-removeCount).map(({ id }) => id)
        : [])
      const questions = grammar.questions.filter(({ id }) => !removed.has(id))
      if (questions.length < target) {
        try {
          const generated = generateGrammarSelection(nextBlock, grammar.seed)
          const existing = new Set(questions.map(({ id }) => id))
          questions.push(...generated.questions.filter(({ id }) => !existing.has(id)).slice(0, target - questions.length))
        } catch (error) {
          if (!(error instanceof GrammarCurriculumError)) throw error
          window.alert(error.message)
          return
        }
      }
      if (questions.length !== target) {
        window.alert('Cette banque ne fournit pas assez de nouvelles questions pour conserver la sélection actuelle.')
        return
      }
      const snapshot = withGrammarQuestions({ ...grammar, requestKey: grammarRequestKey(nextBlock) }, questions)
      const cutIds = grammarCutIds(snapshot)
      patch = { ...patch, grammarSnapshot: snapshot,
        grammarPageBreakAfterQuestionIds: activeBlock.grammarPageBreakAfterQuestionIds?.filter((id) => cutIds.has(id)) }
    }
    const glossaryBank = mathGlossaryBank(activeBlock.exerciseType)
    const santePractice = santePracticeForType(activeBlock.exerciseType)
    const santeQuestionItems = santePractice && activeBlock.libreItems?.every((item) => item.santePractice && !item.hideItemNumber)
    if (santePractice && !santeQuestionItems && activeBlock.libreItems?.length &&
      count != null && count !== activeBlock.count && !patch.exerciseType && !Object.hasOwn(patch, 'libreItems')) {
      // Les tableaux et les associations sont générés à partir du nouveau nombre de lignes.
      patch = { ...patch, libreItems: undefined }
    }
    const resizePictureComparison = isPortraitComparison(activeBlock.exerciseType) || activeBlock.exerciseType === comparisonTypes.parcels
    const problemLimit = groupedProblemQuestionLimit(activeBlock.exerciseType, activeBlock.problemSelection)
    const powerSquares = activeBlock.exerciseType === POWER_SQUARES && activeBlock.numeracyVariant !== 'racine'
    const fractionChoice = activeBlock.exerciseType === FRACTION_CHOICE_TRACK
    const replacesPqQuestions = patch.logistiquePqInterviewSubject !== undefined &&
      patch.logistiquePqInterviewSubject !== activeBlock.logistiquePqInterviewSubject
    const singleBoard = isSingleMeasurementScene(activeBlock.exerciseType) || isQuadrantBoard(activeBlock.exerciseType)
    const symmetryCards = activeBlock.exerciseType === SYMMETRY_WORKSHOP && !patch.exerciseType
    if (singleBoard && count !== undefined && activeBlock.a5RightLibre && !patch.exerciseType) {
      patch = { ...patch, a5RightLibre: { ...activeBlock.a5RightLibre, count } }
    }
    const resizesAppliedItems = !singleBoard && !replacesPqQuestions && (symmetryCards || powerSquares || fractionChoice || santeQuestionItems || glossaryBank || resizePictureComparison || problemLimit !== undefined ||
      inlineArithmetic || editorProfile === 'question-simple' || isFigureMeasureProfile(editorProfile) ||
      isAlphaWordGridProfile(editorProfile) || editorProfile === 'logique-visuelle' || editorProfile === 'mots-dans-l-ordre' ||
      editorProfile === 'questions-alphabetisation' || editorProfile === 'syntaxe-gattegno' || editorProfile === 'vocabulaire-illustre' ||
      resizeMathAssessment && activeBlock.libreItems?.length === activeBlock.count)
    if (resizesAppliedItems && count != null && patch.libreItems === undefined) {
      const saved = [activeBlock.libreItems ?? [], (doubleA5 ? activeBlock.a5RightLibre?.items : undefined) ?? []]
      const lists = symmetryCards ? saved.map(expandSavedSymmetryCards) : saved
      const locked = Math.max(...lists.map((items) => items.filter(({ libreLocked }) => libreLocked).length))
      if (count < locked) {
        window.alert(`Il reste ${locked} questions verrouillées. Choisissez au moins ${locked} questions ou déverrouillez-en.`)
        return
      }
      if (!santeQuestionItems && lists.some((items) => count < items.length) &&
        !window.confirm(glossaryBank ? 'Retirer les dernières notions de ce glossaire ?' :
          'Retirer les dernières questions déverrouillées de cette activité ?')) return
    }

    setPages((current) =>
      current.map((page, index) => {
        if (index !== pageIndex) return page
        if (replacesPage) {
          return { ...page, ...patch, extraBlocks: undefined }
        }
        if (patch.exerciseGapPx !== undefined && Object.keys(patch).length === 1) {
          return { ...page, exerciseGapPx: patch.exerciseGapPx, extraBlocks: page.extraBlocks?.map((block) => ({ ...block, exerciseGapPx: undefined })) }
        }
        const clearFormModes = patch.tcfExercise != null && !preserveTcfFormModes && !Object.hasOwn(patch, 'tcfFormModes')
        const mergedBlock = setPageBlock(page, safeBlockIndex, clearFormModes ? { ...patch, tcfFormModes: undefined } : patch)
        const merged = clearFormModes ? { ...mergedBlock, tcfFormModes: undefined } : mergedBlock
        const nextBlock = pageBlocks(merged)[safeBlockIndex] ?? blockFromPage(merged)
        let fixed = nextBlock
        if (
          patch.exerciseType != null &&
          patch.exerciseType.startsWith('equations-') &&
          !activeBlock.exerciseType.startsWith('equations-') &&
          patch.count == null
        ) {
          fixed = { ...fixed, count: Math.min(fixed.count, 2) }
        }
        if (patch.count != null || patch.exerciseType != null) {
          const count = patch.count ?? fixed.count
          fixed = {
            ...fixed,
            // Changement de type → lever le contenu figé (sinon refresh / type restent bloqués après le mode libre).
            ...(patch.exerciseType != null ? {
              ...clearLibreContentFreeze(), libreId: undefined, questionGapPx: undefined, columnGapPx: undefined, inlineBlankPx: undefined,
              ...(patch.exerciseType !== activeBlock.exerciseType && {
                activityLayout: undefined, questionPaddingPx: undefined, columnPaddingPx: undefined, answerLineHeightPx: undefined, answerLineWidthPx: undefined, answerLineAutoWidth: undefined,
              }),
              coordSymmetryAxis: undefined,
              ...spacingForType(patch.exerciseType, patch.domain),
            } : {}),
            phraseItems: patch.phraseItems!==undefined ? patch.phraseItems : undefined,
            phraseInstruction:
              patch.phraseInstruction!==undefined ? patch.phraseInstruction : patch.phraseItems!==undefined ? fixed.phraseInstruction : undefined,
            problemDraftGrids: isProblemExercise(fixed.exerciseType)
              ? resizeDraftGrids(fixed.problemDraftGrids, count, true)
              : undefined,
            oralAnswerModes: isOralComprehensionExercise(fixed.exerciseType)
              ? resizeOralAnswerModes(fixed.oralAnswerModes, count)
              : undefined,
          }
        }
        if (isReperageCadrans(fixed.exerciseType) && fixed.coordMarks) {
          if (isReperageComposer(fixed.exerciseType)) {
            const given = fixed.coordMarks.filter((mark) => mark.given)
            const others = fixed.coordMarks.filter((mark) => !mark.given).slice(0, Math.max(0, fixed.count))
            fixed = { ...fixed, coordMarks: [...given, ...others] }
          } else {
            fixed = { ...fixed, coordMarks: fixed.coordMarks.slice(0, Math.max(0, fixed.count)) }
          }
        }
        if (
          fixed.coordLibre &&
          (isReperageDroites(fixed.exerciseType) || isReperageConstruire(fixed.exerciseType)) &&
          (patch.count != null || patch.coordLibre != null)
        ) {
          fixed = {
            ...fixed,
            coordQuestionsLibre: resizeCoordQuestionsLibre(
              fixed.coordQuestionsLibre,
              fixed.count,
              defaultCoordQuestionReply(fixed.exerciseType),
            ),
          }
        }
        if (resizesAppliedItems && count != null) {
          const baseSeed = seed + pageIndex * 7919 + safeBlockIndex * 10007
          const config = pageAsConfig(page, { ...fixed, libreItems: undefined })
          function resize(items: MathItem[], localSeed: number, id?: string) {
            const kept = trimUnlockedItems(symmetryCards ? expandSavedSymmetryCards(items) : items, fixed.count)
            if (powerSquares && kept.length < fixed.count) {
              kept.push(...drawPowerSquares(fixed.count - kept.length, createRng(baseSeed + localSeed), kept))
            } else if (fractionChoice) {
              const lines = kept.flatMap(({ worksheetPractice }) => worksheetPractice?.fractionChoice && worksheetPractice.track
                ? [worksheetPractice.track] : [])
              if (lines.length !== kept.length) return buildPage(config, baseSeed + localSeed, 1, seed).items
              const rng = createRng(baseSeed + localSeed)
              while (kept.length < fixed.count) {
                const track = drawFractionChoiceTrack(lines, lines.length, rng)
                if (!track) break
                lines.push(track)
                kept.push(fractionChoiceItem(track))
              }
            } else if (kept.length < fixed.count) {
              if (glossaryBank) {
                const sourceIds = new Set(kept.map(({ glossary }) => glossary?.sourceId ??
                  glossaryBank.find(({ term }) => term === glossary?.term)?.id))
                const generated = buildPage({ ...config, count: glossaryBank.length }, baseSeed + localSeed, 1, seed).items
                kept.push(...generated.filter(({ glossary }) => !sourceIds.has(glossary?.sourceId)).slice(0, fixed.count - kept.length))
              } else if (editorProfile === 'vocabulaire-illustre') {
                const sourceIds = new Set(kept.map(({ grammarWordVocab }) => grammarWordVocab?.id))
                const cards = illustratedVocabCandidates(fixed.exerciseType, baseSeed + localSeed, Boolean(fixed.grammarVocabRecall), config.domain)
                kept.push(...cards.filter(({ grammarWordVocab }) => !sourceIds.has(grammarWordVocab?.id)).slice(0, fixed.count - kept.length))
              } else if (problemLimit !== undefined) {
                const sourceIds = new Set(kept.map(({ problemTemplateId }) => problemTemplateId))
                const generated = buildPage({ ...config, count: problemLimit }, baseSeed + localSeed, 1, seed).items
                kept.push(...generated.filter(({ problemTemplateId }) => !sourceIds.has(problemTemplateId)).slice(0, fixed.count - kept.length))
              } else {
                const generated = buildPage(config, baseSeed + localSeed, 1, seed).items
                if (santeQuestionItems) {
                  const retained = new Set(kept.map(({ santePractice }) => JSON.stringify(santePractice)))
                  kept.push(...generated.filter(({ santePractice }) => !retained.has(JSON.stringify(santePractice)))
                    .slice(0, fixed.count - kept.length))
                } else {
                  kept.push(...generated.slice(kept.length, fixed.count))
                }
              }
            }
            return id ? identifyItems(kept, id) : kept
          }
          if (patch.libreItems === undefined && fixed.libreItems?.length) {
            fixed = { ...fixed, libreItems: resize(fixed.libreItems, fixed.contentSeed ?? 0, fixed.libreId) }
          }
          const right = fixed.a5RightLibre
          if (doubleA5 && right?.items.length) {
            fixed = { ...fixed, a5RightLibre: { ...right,
              ...((symmetryCards || problemLimit !== undefined) && { count: fixed.count }),
              items: resize(right.items, fixed.contentSeedTwin ?? fixed.contentSeed ?? 0, right.id),
            } }
          }
        }
        return setPageBlock(merged, safeBlockIndex, fixed)
      }),
    )
  }

  // Mode libre Gattegno : synchronise le brouillon éditable après un nouveau tirage.
  useEffect(() => {
    if (activeBlock.verbGroup !== 'libre') return
    if (!isPhraseLibreEditable(activeBlock.exerciseType)) return
    if (activeBlock.phraseItems && activeBlock.phraseItems.length > 0) return
    const block = activeSheet?.blocks[safeBlockIndex]
    if (!block) return
    const items = block.items
    const instruction = block.instruction
    setPages((current) =>
      current.map((page, index) =>
        index === pageIndex
          ? setPageBlock(page, safeBlockIndex, {
              phraseItems: items,
              phraseInstruction: instruction,
            })
          : page,
      ),
    )
  }, [
    activeBlock.verbGroup,
    activeBlock.exerciseType,
    activeBlock.phraseItems,
    activeBlock.count,
    seed,
    activeSheet,
    safeBlockIndex,
    pageIndex,
  ])

  // Mode libre droites / construire : initialise les questions depuis le tirage courant.
  useEffect(() => {
    if (!activeBlock.coordLibre) return
    if (!isReperageDroites(activeBlock.exerciseType) && !isReperageConstruire(activeBlock.exerciseType)) {
      return
    }
    if (activeBlock.coordQuestionsLibre && activeBlock.coordQuestionsLibre.length > 0) return
    const block = activeSheet?.blocks[safeBlockIndex]
    const fromSheet = block?.items[0]?.coordQuestions
    if (!fromSheet?.length) return
    setPages((current) =>
      current.map((page, index) =>
        index === pageIndex
          ? setPageBlock(page, safeBlockIndex, {
              coordQuestionsLibre: resizeCoordQuestionsLibre(
                fromSheet,
                activeBlock.count,
                defaultCoordQuestionReply(activeBlock.exerciseType),
              ),
            })
          : page,
      ),
    )
  }, [
    activeBlock.coordLibre,
    activeBlock.exerciseType,
    activeBlock.coordQuestionsLibre,
    activeBlock.count,
    seed,
    activeSheet,
    safeBlockIndex,
    pageIndex,
  ])

  const toggleDraftGrid = (itemIndex: number, targetBlock = safeBlockIndex) => {
    setPages((current) =>
      current.map((page, index) => {
        if (index !== pageIndex) return page
        const block = pageBlocks(page)[targetBlock] ?? blockFromPage(page)
        const grids = resizeDraftGrids(block.problemDraftGrids, block.count, true)
        grids[itemIndex] = !(grids[itemIndex] ?? true)
        return setPageBlock(page, targetBlock, { problemDraftGrids: grids })
      }),
    )
  }

  const cycleOralAnswerMode = (itemIndex: number, targetBlock = safeBlockIndex, sheet = worksheets[safeSheetIndex]) => {
    setPages((current) =>
      current.map((page, index) => {
        if (index !== pageIndex) return page
        const block = pageBlocks(page)[targetBlock] ?? blockFromPage(page)
        const modes = resizeOralAnswerModes(block.oralAnswerModes, block.count)
        const sheetBlock = sheet?.blocks.find((entry, i) => (entry.sourceBlockIndex ?? i) === targetBlock)
        const item = sheetBlock?.items[itemIndex]
        const imagesAvailable = Boolean(item?.imagesAvailable)
        const offset = sheetBlock?.itemOffset ?? (sheet?.isContinuation ? 4 : 0)
        const modeIndex = itemIndex + offset
        modes[modeIndex] = cycleOralMode(modes[modeIndex] ?? 'qcm', imagesAvailable)
        return setPageBlock(page, targetBlock, { oralAnswerModes: modes })
      }),
    )
  }

  const selectTcfForm = (itemIndex: number, form: TcfTypeReponse, targetBlock = safeBlockIndex, renderedSheet?: WorksheetPage) => {
    const sheet = renderedSheet ?? worksheets[safeSheetIndex]
    setPages((current) =>
      current.map((page, index) => {
        if (index !== (sheet?.configIndex ?? pageIndex)) return page
        const block = pageBlocks(page)[targetBlock] ?? blockFromPage(page)
        const sheetBlock = sheet?.blocks.find((entry, i) => (entry.sourceBlockIndex ?? i) === targetBlock)
        const offset = sheetBlock?.itemOffset ?? 0
        const modeIndex = itemIndex + offset
        const len = Math.max(block.tcfFormModes?.length ?? 0, modeIndex + 1, sheetBlock?.items.length ?? 0)
        const modes: Array<TcfTypeReponse | undefined> = Array.from({ length: len }, (_, i) => block.tcfFormModes?.[i])
        modes[modeIndex] = form
        return setPageBlock(page, targetBlock, { tcfFormModes: modes })
      }),
    )
  }

  /** Applique la même forme (QCM / texte) à toutes les questions de l’exercice. */
  const selectTcfFormForExercise = (form: TcfTypeReponse, targetBlock = safeBlockIndex, renderedSheet?: WorksheetPage) => {
    setPages((current) =>
      current.map((page, index) => {
        if (index !== pageIndex) return page
        const block = pageBlocks(page)[targetBlock] ?? blockFromPage(page)
        const sheet = renderedSheet ?? worksheets[safeSheetIndex]
        const sheetBlock = sheet?.blocks.find((entry, i) => (entry.sourceBlockIndex ?? i) === targetBlock)
        const offset = sheetBlock?.itemOffset ?? 0
        const items = sheetBlock?.items ?? []
        const len = Math.max(block.tcfFormModes?.length ?? 0, items.length + offset, 1)
        const modes: Array<TcfTypeReponse | undefined> = Array.from(
          { length: len },
          (_, i) => block.tcfFormModes?.[i],
        )
        items.forEach((item, itemIndex) => {
          if (item.layout === 'tcf' && (item.tcf?.kind === 'qcm' || item.tcf?.kind === 'lignes')) {
            modes[itemIndex + offset] = form
          }
        })
        return setPageBlock(page, targetBlock, { tcfFormModes: modes })
      }),
    )
  }

  const toggleFormulaireLetterGrid = (targetBlock = safeBlockIndex) => {
    setPages((current) =>
      current.map((page, index) => {
        if (index !== pageIndex) return page
        const block = pageBlocks(page)[targetBlock] ?? blockFromPage(page)
        return setPageBlock(page, targetBlock, {
          formulaireLetterGrid: !block.formulaireLetterGrid,
        })
      }),
    )
  }

  const toggleTcfPageBreak = (itemIndex: number, targetBlock = safeBlockIndex, sheetAt = safeSheetIndex, questionModeIndex?: number, renderedSheet?: WorksheetPage) => {
    const sheet = renderedSheet ?? worksheets[sheetAt]
    const configIndex = sheet?.configIndex ?? pageIndex
    setPages((current) =>
      current.map((page, index) => {
        if (index !== configIndex) return page
        const block = pageBlocks(page)[targetBlock]
        if (!block) return page
        const sheetBlock = sheet?.blocks.find((entry, i) => (entry.sourceBlockIndex ?? i) === targetBlock)
        if (questionModeIndex != null && questionModeIndex > 1) {
          const breaks = block.tcfQuestionPageBreakBefore ?? sheetBlock?.tcfQuestionPageBreakBefore ?? []
          return setPageBlock(page, targetBlock, { tcfQuestionPageBreakBefore: breaks.includes(questionModeIndex)
            ? breaks.filter(value => value !== questionModeIndex) : [...breaks, questionModeIndex].sort((a, b) => a - b) })
        }
        const grammarItem=sheetBlock?.items[itemIndex],questionId=grammarItem?grammarPageBreakQuestionId(grammarItem):undefined
        if (questionId) {
          const ids=block.grammarPageBreakAfterQuestionIds??[]
          return setPageBlock(page,targetBlock,{grammarPageBreakAfterQuestionIds:ids.includes(questionId)?ids.filter(id=>id!==questionId):[...ids,questionId]})
        }
        const offset = sheetBlock?.itemOffset ?? 0
        // Saut avant la question = coupure après l’item précédent.
        const modeIndex = sheetBlock?.logistiqueTheorySlices?.[itemIndex - 1]?.sourceIndex ?? itemIndex + offset - 1
        if (modeIndex < 0) return page
        const totalItems = Math.max(
          block.tcfPageBreakAfter?.length ?? 0, sheetBlock?.logistiqueSourceItemCount ?? 0,
          sheetBlock?.tcfPageBreakAfter?.length ?? 0,
          modeIndex + 1,
          sheetBlock?.items.length ?? 0,
        )
        const breaks = Array.from(
          { length: totalItems },
          (_, i) => block.tcfPageBreakAfter?.[i] ?? sheetBlock?.tcfPageBreakAfter?.[i] ?? false,
        )
        breaks[modeIndex] = !breaks[modeIndex]
        return setPageBlock(page, targetBlock, { tcfPageBreakAfter: breaks })
      }),
    )
  }

  const setAllDraftGrids = (value: boolean) => {
    updatePage({
      problemDraftGrids: Array.from({ length: activeBlock.count }, () => value),
    })
  }

  /** TPM : afficher ou masquer toutes les grilles de calcul de toutes les pages. */
  const setAllTpmDraftGrids = (value: boolean) => {
    setPages((current) =>
      current.map((page) => {
        if (!isTpmDomain(page.domain) && !isTcmCfrDomain(page.domain)) return page
        let next = page
        pageBlocks(page).forEach((block, bi) => {
          if (!isDraftPadExercise(block.exerciseType)) return
          next = setPageBlock(next, bi, {
            problemDraftGrids: Array.from({ length: block.count }, () => value),
          })
        })
        return next
      }),
    )
  }

  return {
    applyPhraseSettings,
    applyMathValues,
    updatePage,
    toggleDraftGrid,
    cycleOralAnswerMode,
    selectTcfForm,
    selectTcfFormForExercise,
    toggleFormulaireLetterGrid,
    toggleTcfPageBreak,
    setAllDraftGrids,
    setAllTpmDraftGrids,
  }
}
