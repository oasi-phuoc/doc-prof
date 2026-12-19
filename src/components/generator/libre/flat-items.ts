import { CONNECT_NUMBERS, numberDrawingItems } from '@/math/number-reading'
import { numberRangeFrom } from '@/math/difficulty'
import { drawFractionChoiceTrack, FRACTION_CHOICE_TRACK, fractionChoiceItem, LEGACY_EQUAL_RESULTS_INSTRUCTION } from '@/math/worksheet-practice'
import { hasFlatRegeneration, isTestColumnType, liveEditorProfile } from './profiles'
import { illustratedVocabCandidates } from './illustrated-vocab'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { isGuidedColumnType } from '@/math/guided-practice'
import { isSharedExpression, updateSchoolAlgebra } from '@/math/libre-algebra'
import { isCfrProblemExercise } from '@/tcm-cfr/problems'
import { hasTcfLockedQuestions } from '@/tcf/libre-questions'
import { buildPage } from '@/math/generate'
import { MIXED_PROPERTIES, redrawMixedProperties } from '@/math/shape-properties'
import { drawPowerSquares, POWER_SQUARES } from '@/math/power-practice'
import { FRACTION_PRIORITIES, redrawFractionPriority } from '@/math/fraction-priorities'
import { hasNumericWorksheetBank, worksheetItemNumbers } from '@/math/worksheet-renewal'
import { countingTypes, nextFrenchCountingCase } from '@/math/counting'
import { ALL_OPERATIONS_PROBLEMS, isGroupedProblem, singleProblemOperation } from '@/math/grouped-problems'
import { isGeometryStoryProblem } from '@/math/geometry-story-problems'
import { BLOCK_SEED_STEP, createRng, PAGE_SEED_STEP } from '@/math/rng'
import { POINTS_ON_LINES } from '@/math/points-on-lines'
import { buildFloorboardPuzzle, FLOORBOARD_PUZZLE } from '@/math/floorboard-puzzle'
import { BROKEN_LINES, buildBrokenLines } from '@/math/broken-lines'
import { doughQuestionAnswer, resizeDoughQuestion } from '@/math/measurement-pictures'
import { BALANCE_WEIGHTS } from '@/math/measurement-workshop'
import { BEACH, drawBeach } from '@/math/beach'
import { drawPetanque, PETANQUE } from '@/math/petanque'
import { createTrailItem } from '@/math/reperage-games'
import { isQuadrantBoard } from '@/math/reperage-practice'
import { isSingleMeasurementScene } from '@/math/measurement-pictures'
import { pageAsConfig, pageBlocks, setPageBlock } from '@/math/page-model'
import type { ExerciseBlock, MathItem, PageConfig } from '@/math/types'
import type { SheetBlockItems } from '../sheet-items'

export function worksheetActivityIds(pages: readonly PageConfig[]): Set<string> {
  return new Set(pages.flatMap((page) => pageBlocks(page).flatMap((block) =>
    [block.libreId, block.a5RightLibre?.id].filter((id): id is string => Boolean(id)))))
}

export function arithmeticActivityId(
  block: ExerciseBlock, seed: number, pageIndex: number, blockIndex: number,
  reserved: ReadonlySet<string>, half?: 'left' | 'right',
) {
  if (half === 'right' && block.a5RightLibre) return block.a5RightLibre.id
  if (half !== 'right' && block.libreId) return block.libreId
  const base = block.libreId ?? `addition-${(seed >>> 0).toString(36)}-${pageIndex}-${blockIndex}`
  const proposed = half === 'right' ? `${base.slice(0, 108)}-droite` : base
  let id = proposed
  let suffix = 1
  while (reserved.has(id)) id = `${proposed}-${++suffix}`
  return id
}

export function identifyItems(items: MathItem[], activityId: string): MathItem[] {
  const occupied = new Set(items.flatMap((item) => item.libreId ? [item.libreId] : []))
  return items.map((item, index) => {
    if (item.libreId) return item
    let id = `${activityId.slice(0, 88)}-question-${index + 1}`
    while (occupied.has(id)) id += '-b'
    occupied.add(id)
    return { ...item, libreId: id }
  })
}

export function hasLockedItems(block: ExerciseBlock): boolean {
  return Boolean(block.libreItems?.some(({ libreLocked }) => libreLocked) ||
    block.phraseItems?.some(({ libreLocked }) => libreLocked) ||
    block.a5RightLibre?.items.some(({ libreLocked }) => libreLocked) ||
    block.grammarSnapshot?.libreLockedQuestionIds?.length) || hasTcfLockedQuestions(block.tcfExercise) ||
    Object.values(block.grammarScenarioExercises ?? {}).some(hasTcfLockedQuestions)
}

export function trimUnlockedItems(items: MathItem[], count: number): MathItem[] {
  let toRemove = Math.max(0, items.length - count)
  return items.reduceRight<MathItem[]>((kept, item) => {
    if (!item.libreLocked && toRemove > 0) toRemove -= 1
    else kept.push(item)
    return kept
  }, []).reverse()
}

export function rerollFlatActivity(
  page: PageConfig,
  pageIndex: number,
  blockIndex: number,
  seed: number,
  newSeed: number,
  reserved: ReadonlySet<string>,
  target?: string | readonly string[],
  half?: 'left' | 'right',
  rendered?: SheetBlockItems | null,
): PageConfig {
  const block = pageBlocks(page)[blockIndex]
  if (!block) return page
  const profile = liveEditorProfile(page.domain, block.exerciseType, half ? 'a5-double-landscape' : 'a4-portrait')
  const phrase = profile === 'phrase'
  if (!phrase && !hasFlatRegeneration(profile)) return page
  const right = half === 'right'
  const rightLibre = right ? block.a5RightLibre : undefined
  const activityId = arithmeticActivityId(block, seed, pageIndex, blockIndex, reserved, half)
  const currentItems = right ? rightLibre?.items : block.libreItems ?? (phrase ? block.phraseItems : undefined)
  const instruction = right ? rightLibre?.instruction : block.libreInstruction ?? (phrase ? block.phraseInstruction : undefined)
  const pageSeed = seed + pageIndex * PAGE_SEED_STEP + blockIndex * BLOCK_SEED_STEP
  const localSeed = right ? block.contentSeedTwin ?? block.contentSeed ?? 0 : block.contentSeed ?? 0
  const context = half ? { ...page, worksheetPaper: 'a5' as const } : page
  let fallback: SheetBlockItems | undefined
  const previous = () => rendered ?? (fallback ??= buildPage(pageAsConfig(context, {
    ...block, count: rightLibre?.count ?? block.count, contentSeed: localSeed,
    libreItems: currentItems, libreInstruction: instruction,
  }), pageSeed, 1, seed).blocks[0]!)
  const singleBoard = isSingleMeasurementScene(block.exerciseType) || isQuadrantBoard(block.exerciseType)
  const items = identifyItems(singleBoard || [POINTS_ON_LINES, FLOORBOARD_PUZZLE, BROKEN_LINES].includes(block.exerciseType)
    ? previous().items : currentItems ?? previous().items, activityId)
  const targeted = typeof target === 'string' ? new Set([target]) : target ? new Set(target) : null
  const example = (item: MathItem) => item.pictureMath?.kind === 'pyramid' && item.pictureMath.example
  const eligible = (item: MathItem) => !item.libreLocked && !example(item) && (targeted
    ? Boolean(item.libreId && targeted.has(item.libreId))
    : !item.logistiqueRetained)
  if (!items.some(eligible)) return page

  if (block.exerciseType === CONNECT_NUMBERS) {
    const rng = createRng(pageSeed + newSeed)
    const range = numberRangeFrom(block)
    const next = items.map(item => {
      const drawing = item.numberDrawing
      if (!eligible(item) || !drawing) return item
      for (let attempt = 0; attempt < 12; attempt++) {
        const [fresh] = numberDrawingItems(1, rng, drawing.numbers ? 'gaps' : 'consecutive', drawing.id, range)
        const candidate = fresh?.numberDrawing
        if (candidate?.id === drawing.id && (candidate.first !== drawing.first ||
            candidate.numbers?.some((number, i) => number !== drawing.numbers?.[i]))) return { ...item, ...fresh }
      }
      return item
    })
    const previousInstruction = instruction ?? previous().instruction
    return setPageBlock(page, blockIndex, right
      ? { a5RightLibre: { id: activityId, items: next, instruction: previousInstruction, count: next.length } }
      : { libreId: activityId, libreItems: next, libreInstruction: previousInstruction })
  }

  if (block.exerciseType === MIXED_PROPERTIES) {
    const next = redrawMixedProperties(items, block.propertyShapes, block.difficulty, createRng(pageSeed + newSeed), eligible)
    const previousInstruction = instruction ?? previous().instruction
    return setPageBlock(page, blockIndex, right
      ? { a5RightLibre: { id: activityId, items: next, instruction: previousInstruction, count: next.length } }
      : { libreId: activityId, libreItems: next, libreInstruction: previousInstruction })
  }

  if (block.exerciseType === POWER_SQUARES && block.numeracyVariant !== 'racine') {
    const kept = items.filter(item => !eligible(item))
    const fresh = drawPowerSquares(items.length - kept.length, createRng(pageSeed + newSeed), kept, items.filter(eligible))
    let position = 0
    const next = items.map(item => eligible(item) ? { ...item, ...fresh[position++] } : item)
    const previousInstruction = instruction ?? previous().instruction
    return setPageBlock(page, blockIndex, right
      ? { a5RightLibre: { id: activityId, items: next, instruction: previousInstruction, count: next.length } }
      : { libreId: activityId, libreItems: next, libreInstruction: previousInstruction })
  }

  if (block.exerciseType === FRACTION_PRIORITIES) {
    const rng = createRng(pageSeed + newSeed)
    const next = items.map(item => eligible(item) ? redrawFractionPriority(item, rng) : item)
    if (next.every((item, index) => item === items[index])) return page
    const previousInstruction = instruction ?? previous().instruction
    return setPageBlock(page, blockIndex, right
      ? { a5RightLibre: { id: activityId, items: next, instruction: previousInstruction, count: next.length } }
      : { libreId: activityId, libreItems: next, libreInstruction: previousInstruction })
  }

  if (block.exerciseType === FRACTION_CHOICE_TRACK && items.every(item => item.worksheetPractice?.fractionChoice)) {
    const tracks = items.map(item => item.worksheetPractice!.track!)
    const rng = createRng(pageSeed + newSeed)
    const next = items.map((item, index) => {
      if (!eligible(item)) return item
      const line = drawFractionChoiceTrack(tracks, index, rng)
      if (!line) return item
      tracks[index] = line
      return fractionChoiceItem(line, item)
    })
    const previousInstruction = instruction ?? previous().instruction
    return setPageBlock(page, blockIndex, right
      ? { a5RightLibre: { id: activityId, items: next, instruction: previousInstruction, count: next.length } }
      : { libreId: activityId, libreItems: next, libreInstruction: previousInstruction })
  }

  const groupedProblem = isCfrProblemExercise(block.exerciseType)
  const countingPuzzle = items[0]?.counting
  const wholePuzzle = groupedProblem || block.exerciseType === countingTypes.matching || block.exerciseType === countingTypes.french || singleBoard
  const template = pageAsConfig(context, {
    ...block, ...rendered?.soutienSourceWords,
    count: wholePuzzle ? rightLibre?.count ?? block.count : Math.max(items.length * 2, 6),
    countingFrenchCase: countingPuzzle?.kind === 'french'
      ? nextFrenchCountingCase(createRng(pageSeed + newSeed), countingPuzzle.caseIndex) : block.countingFrenchCase,
    libreItems: undefined, libreInstruction: undefined,
    ...(phrase && { phraseItems: undefined, phraseInstruction: undefined }),
  })
  const vocab = profile === 'vocabulaire-illustre'
  const previousScene = items[0]?.measurement
  const freshScene = block.exerciseType === BEACH && previousScene?.kind === 'beach' && 'swimmers' in previousScene
    ? drawBeach(previousScene.swimmerCount, createRng(pageSeed + newSeed), previousScene.group, previousScene.beach)
    : block.exerciseType === PETANQUE && previousScene?.kind === 'petanque' && 'targetOffset' in previousScene
      ? drawPetanque(previousScene.ballCount, createRng(pageSeed + newSeed), previousScene) : undefined
  const raw = vocab || freshScene ? undefined : buildPage(template, pageSeed + newSeed, 1, seed)
  const schoolVocab = isSchoolKind(block.exerciseType, 'lexique')
  let generated = freshScene ? [freshScene] : vocab
    ? illustratedVocabCandidates(block.exerciseType, pageSeed + newSeed, Boolean(block.grammarVocabRecall), page.domain) : raw?.items ?? []
  if (isSharedExpression(block.exerciseType)) {
    const givens = previous().givens ?? []
    const nextGivens = raw?.blocks[0]?.givens ?? []
    if (givens.length !== nextGivens.length) return page
    if (givens.length) {
      const letters = new Map(nextGivens.map(({ letter }, index) => [letter, givens[index]!.letter]))
      generated = generated.flatMap((item) => {
        const prompt = (item.prompt ?? '').replace(/[a-z]/g, (letter) => letters.get(letter) ?? letter)
        const next = updateSchoolAlgebra(item, block.exerciseType, prompt, givens)
        return typeof next === 'string' ? [] : [next]
      })
    }
  }
  if (groupedProblem) {
    if (targeted || items.some(({ libreLocked }) => libreLocked) || !generated.length) return page
    return setPageBlock(page, blockIndex, {
      libreId: activityId, libreItems: identifyItems(generated, activityId), libreInstruction: instruction ?? previous().instruction,
    })
  }
  const signature = ({
    layout, op, a, b, missing, convert, prompt, left, right, sequence, responseAnswer, tokens,
    logique, figure, dims, grammarWordVocab, fracShape, opTable, countIcons, segments, coordScene,
    isometry, symmetryFigure, gridRotation, cscTask, audioSrc, audioParts, metroMap, metroQuestions, compositeScene,
    baseTen, numberLine, functionPairs, cfrGuided, graphPractice, menuPrices, shapePractice, exerciseImage,
    spatialReasoning, spatial, sionMap, townMap, parkPerimeter, rulerSegment, lengthPractice, measureScale, lengthUnits, areaFigures, rectangleMeasures,
    translationPractice, numberWorkshop, measurementWorkshop, readingChart, illustratedArithmetic, measurement, santePractice, pictureMath, mentalPractice, aliciaVoca, vocabEntries, labels, result, counting, worksheetPractice,
    geometryWorkshop, figureConstruction, figureAppearance, propertyLines, reperageVisual, trail, snackTable, glossary, functionExercise, algebraEvaluationTable,
  }: MathItem) => JSON.stringify([layout, op, a, b, missing, convert, prompt, left, right, sequence, responseAnswer,
    layout === 'phrase-color' ? tokens?.map(({ text }) => text) : undefined,
    logique?.id, figure, dims, grammarWordVocab?.id, fracShape, opTable, countIcons,
    segments?.map(({ mm, unit }) => [mm, unit]), coordScene, isometry, symmetryFigure, gridRotation, cscTask,
    audioSrc, audioParts, metroMap?.id, metroQuestions, compositeScene, baseTen, numberLine,
    functionPairs, cfrGuided, graphPractice, menuPrices, shapePractice, exerciseImage, spatialReasoning, spatial,
    sionMap, townMap && [townMap.sceneId, townMap.questions, townMap.reliefOrder], parkPerimeter, rulerSegment, lengthPractice, measureScale, lengthUnits, areaFigures, rectangleMeasures, translationPractice,
    numberWorkshop, measurementWorkshop, readingChart, illustratedArithmetic, measurement, santePractice, pictureMath, mentalPractice, aliciaVoca, vocabEntries, labels, result, counting, worksheetPractice,
    geometryWorkshop, figureConstruction, figureAppearance, propertyLines, reperageVisual, trail, snackTable, glossary, functionExercise, algebraEvaluationTable])
  const signatures = new Set(items.map(signature))
  const math = page.domain === 'algèbre' || page.domain === 'géométrie'
  const reservedQuestions = new Set(items.filter(item => !eligible(item)).map(signature))
  const sources = new Set(items.flatMap((item) => item.logistiqueSource ? [item.logistiqueSource.id] : []))
  const alreadyPresent = (item: MathItem) => signatures.has(signature(item)) ||
    Boolean(item.logistiqueSource && sources.has(item.logistiqueSource.id))
  const fixedSeries = ['tpm-suite', 'tpm-grandes-suites', 'tpm-suites-6'].includes(block.exerciseType)
  const fixedColumns = isTestColumnType(block.exerciseType)
  const guided = isGuidedColumnType(block.exerciseType)
  const mixedOperations = ['tpm-operations', 'tpm-quatre-ops'].includes(block.exerciseType)
  const mixedProblems = block.exerciseType === ALL_OPERATIONS_PROBLEMS && !block.problemSelection
  const problemTemplates = isGroupedProblem(block.exerciseType) || isGeometryStoryProblem(block.exerciseType)
    ? new Set(items.map(({ problemTemplateId }) => problemTemplateId)) : undefined
  const mixedConversions = block.exerciseType === 'tpm-conversions-mixte'
  const mixedProportions = block.exerciseType === 'tpm-proportion-kg'
  const variesNumbers = page.domain === 'algèbre' && hasNumericWorksheetBank(block.exerciseType) && !block.numberLibre
  const matchingExercise = (item: MathItem, candidate: MathItem) => {
    if (example(candidate)) return false
    if (variesNumbers) {
      const numbers = worksheetItemNumbers(item)
      if (numbers.length && JSON.stringify(numbers) === JSON.stringify(worksheetItemNumbers(candidate))) return false
    }
    if (block.exerciseType === BALANCE_WEIGHTS && item.measurementWorkshop?.balanceMasses) {
      return (candidate.measurementWorkshop?.balanceMasses?.missing === 3) === (item.measurementWorkshop.balanceMasses.missing === 3)
    }
    if (block.exerciseType === POINTS_ON_LINES) {
      return candidate.measurementWorkshop?.pointDistances?.crossing === item.measurementWorkshop?.pointDistances?.crossing
    }
    if (candidate.problemTemplateId !== item.problemTemplateId && problemTemplates?.has(candidate.problemTemplateId)) return false
    const clues = item.worksheetPractice?.priority?.printed
    if (clues) return candidate.worksheetPractice?.priority?.printed.join(',') !== clues.join(',')
    const mosaic = item.worksheetPractice?.mosaic
    if (mosaic && 'name' in mosaic) {
      const nextMosaic = candidate.worksheetPractice?.mosaic
      return nextMosaic && 'name' in nextMosaic && nextMosaic.name !== mosaic.name
    }
    if (guided) return candidate.additionCarryPractice === item.additionCarryPractice &&
      candidate.subtractionExchange?.guided === item.subtractionExchange?.guided
    if (fixedColumns) return candidate.layout === item.layout && candidate.op === item.op &&
      Number.isInteger(candidate.a) === Number.isInteger(item.a)
    if (mixedOperations) return candidate.op === item.op &&
      (block.exerciseType !== 'tpm-operations' || candidate.missing === item.missing)
    if (mixedProblems) {
      const operation = singleProblemOperation(item)
      return operation === undefined || operation === singleProblemOperation(candidate)
    }
    if (mixedProportions) return candidate.labels?.[0] === item.labels?.[0]
    if (mixedConversions) return candidate.convert?.family === item.convert?.family ||
      !['poids', 'litre', 'temps'].includes(item.convert?.family ?? '') &&
      !['poids', 'litre', 'temps'].includes(candidate.convert?.family ?? '')
    return true
  }
  const next = items.map((item, index): MathItem => {
    if (!eligible(item)) return item
    const previousTrail = item.trail
    let replacement = previousTrail ? createTrailItem(previousTrail.variant, createRng(pageSeed + newSeed + index * PAGE_SEED_STEP), {
      width: previousTrail.width, height: previousTrail.height, length: previousTrail.steps.length,
    }) : fixedSeries ? generated[index]
      : generated.find((candidate) => !alreadyPresent(candidate) && matchingExercise(item, candidate))
    // Une petite banque peut être entièrement présente sur la fiche. Dans ce cas,
    // réutiliser une valeur à une autre position, sans doubler une question conservée.
    if (math && !replacement && !problemTemplates && !freshScene && !isSharedExpression(block.exerciseType)) {
      const different = (candidate: MathItem) => signature(candidate) !== signature(item) &&
        !reservedQuestions.has(signature(candidate)) && matchingExercise(item, candidate)
      replacement = generated.find(different)
      for (let attempt = 1; !replacement && attempt <= 4; attempt++) {
        const extra = buildPage(template, pageSeed + newSeed + attempt * PAGE_SEED_STEP, 1, seed).items
        replacement = extra.find(different)
      }
    } else if (replacement && alreadyPresent(replacement)) return item
    if (!replacement) {
      reservedQuestions.add(signature(item))
      return item
    }
    reservedQuestions.add(signature(replacement))
    signatures.add(signature(replacement))
    if (replacement.logistiqueSource) sources.add(replacement.logistiqueSource.id)
    problemTemplates?.add(replacement.problemTemplateId)
    const practice = replacement.worksheetPractice
    const count = item.worksheetPractice?.equalResults?.count
    const floorboard = replacement.measurementWorkshop?.floorboardPuzzle
    const currentFloorboard = item.measurementWorkshop?.floorboardPuzzle
    const brokenLines = replacement.measurementWorkshop?.brokenLines
    const currentLines = item.measurementWorkshop?.brokenLines
    const dough = replacement.measurement?.kind === 'dough' ? replacement.measurement.question : undefined
    const currentDough = item.measurement?.kind === 'dough' ? item.measurement.question : undefined
    const resizedDough = dough && currentDough ? resizeDoughQuestion(dough, currentDough.comparisons.length) : undefined
    const measurementWorkshop = brokenLines && currentLines ? buildBrokenLines({ ...brokenLines, counts: currentLines.counts }, currentLines.colors)
      : floorboard && currentFloorboard ? buildFloorboardPuzzle({ ...floorboard,
        correctCount: currentFloorboard.correctCount, distractorCount: currentFloorboard.distractorCount }) : undefined
    return {
      ...replacement,
      ...(measurementWorkshop && { measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }),
      ...(resizedDough && { measurement: { kind: 'dough', question: resizedDough }, answer: doughQuestionAnswer(resizedDough) }),
      ...(practice?.equalResults && count !== undefined && {
        worksheetPractice: { ...practice, equalResults: { ...practice.equalResults, count } },
      }),
      points: item.points,
      noPoints: item.noPoints,
      libreId: schoolVocab ? item.libreId : `tirage-${(pageSeed >>> 0).toString(36)}-${(newSeed >>> 0).toString(36)}-${index}`,
    }
  })
  if (next.every((item, index) => item === items[index])) return page
  const previousInstruction = instruction ?? previous().instruction
  const nextInstruction = previousInstruction === LEGACY_EQUAL_RESULTS_INSTRUCTION &&
    next.some(item => item.worksheetPractice?.equalResults)
    ? raw?.instruction ?? previousInstruction : previousInstruction
  if (phrase) return setPageBlock(page, blockIndex, {
    libreId: activityId, phraseItems: next, phraseInstruction: nextInstruction,
    libreItems: undefined, libreInstruction: undefined,
  })
  if (right) return setPageBlock(page, blockIndex, {
    a5RightLibre: { id: activityId, items: next, instruction: nextInstruction, count: rightLibre?.count },
  })
  return setPageBlock(page, blockIndex, {
    libreId: activityId,
    libreItems: next,
    libreInstruction: nextInstruction,
  })
}
