import { BLOCK_SEED_STEP } from './rng'
import { countingTypes } from './counting'
import { CHOCOLATE_PORTION_MAX, normalizeLegacyDessertBlock, pictureMathTypes } from './arithmetic-pictures'
import { CONNECT_NUMBERS, NUMBER_DRAWING_COUNT } from './number-reading'
import { LARGE_COLLECTIONS, numberWorkshopAnswer, squareCollection } from './numeracy-workshop'
import { decimalColumnDefaults, isDecimalColumnDivision } from './column-arith'
import { FORMES_VOCABULARY, LEGACY_SHAPE_FAMILY_THEORY, mathGlossaryBank } from './glossary-banks'
import { POINT_CLOUD_WORKSHOP } from './geometry-workshop'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { normalizeLogistiquePqBlock } from '@/logistique-pq/catalog'
import type { ExerciseBlock, MathItem, PageConfig } from './types'

export function blockFromPage(page: PageConfig): ExerciseBlock {
  return {
    countingFrenchCase: page.countingFrenchCase,
    countingChoiceCount: page.countingChoiceCount,
    countingCollectionTemplate: page.countingCollectionTemplate,
    countingCollectionQuantities: page.countingCollectionQuantities,
    numberDrawingMode: page.numberDrawingMode,
    numberDrawingTemplateId: page.numberDrawingTemplateId,
    libreId: page.libreId,
    a5RightLibre: page.a5RightLibre,
    logistiqueBankRevision: page.logistiqueBankRevision,
    logistiqueTheoryView: page.logistiqueTheoryView,
    logistiqueSelection: page.logistiqueSelection,
    logistiqueEvaluation: page.logistiqueEvaluation,
    logistiqueGapMode: page.logistiqueGapMode,
    logistiquePresentation: page.logistiquePresentation,
    logistiqueWordingMode: page.logistiqueWordingMode,
    logistiquePqInterviewSubject: page.logistiquePqInterviewSubject,
    topic: page.topic,
    exerciseType: page.exerciseType,
    etreTheoryLayout: page.etreTheoryLayout,
    studyTableWidths: page.studyTableWidths,
    mathTheoryStepNumbering: page.mathTheoryStepNumbering,
    difficulty: page.difficulty,
    count: page.count,
    columns: page.columns,
    questionGapPx: page.questionGapPx,
    columnGapPx: page.columnGapPx,
    santeMatchEdits: page.santeMatchEdits,
    santeDefinitionFormat: page.santeDefinitionFormat,
    santeDiagramFormat: page.santeDiagramFormat,
    santePainFormat: page.santePainFormat,
    santePainComprehensionFormat: page.santePainComprehensionFormat,
    santePeLines: page.santePeLines,
    santeBodyGameLevel: page.santeBodyGameLevel,
    santeBodyTextId: page.santeBodyTextId,
    schoolSupportId: page.schoolSupportId,
    santeBodyGameFormat: page.santeBodyGameFormat,
    santeListeningFormat: page.santeListeningFormat,
    santeListeningTrack: page.santeListeningTrack,
    santeListeningPhrases: page.santeListeningPhrases,
    santeDiseaseIds: page.santeDiseaseIds,
    exerciseNo: page.exerciseNo,
    sheetTitle: page.sheetTitle,
    answerLineHeightPx: page.answerLineHeightPx,
    pointsPerQuestion: page.pointsPerQuestion,
    correctionInstruction: page.correctionInstruction,
    track: page.track,
    verbGroup: page.verbGroup,
    phrasePolarity: page.phrasePolarity,
    phraseSentenceType: page.phraseSentenceType,
    phraseVoice: page.phraseVoice,
    phraseCategories: page.phraseCategories,
    phraseImageLabels: page.phraseImageLabels,
    phraseImageShownCategories: page.phraseImageShownCategories,
    contentSeed: page.contentSeed,
    contentSeedTwin: page.contentSeedTwin,
    phraseItems: page.phraseItems,
    phraseInstruction: page.phraseInstruction,
    problemDraftGrids: page.problemDraftGrids,
    problemHelp: page.problemHelp,
    problemTextLevel: page.problemTextLevel,
    problemSelection: page.problemSelection,
    numeracyVariant: page.numeracyVariant,
    decimalLineKnownCount: page.decimalLineKnownCount,
    divisionWithRemainder: page.divisionWithRemainder,
    beamNumberCount: page.beamNumberCount,
    comparisonNumberCount: page.comparisonNumberCount,
    comparisonPlainNumbers: page.comparisonPlainNumbers,
    comparisonGridRows: page.comparisonGridRows,
    comparisonGridColumns: page.comparisonGridColumns,
    doughBalanceCount: page.doughBalanceCount,
    sequenceIncrement: page.sequenceIncrement,
    sequenceStepDisplay: page.sequenceStepDisplay,
    reperageVariant: page.reperageVariant,
    geometryWorkshopVariant: page.geometryWorkshopVariant,
    geometryWorkshopFigureCount: page.geometryWorkshopFigureCount,
    geometryWorkshopCorrectCount: page.geometryWorkshopCorrectCount,
    geometryWorkshopDecoyCount: page.geometryWorkshopDecoyCount,
    shapeAnswerFormat: page.shapeAnswerFormat,
    vocabularyShape: page.vocabularyShape,
    figureCompletionVariant: page.figureCompletionVariant,
    friseMode: page.friseMode,
    targetShape: page.targetShape,
    diceOutcome: page.diceOutcome,
    chainLoopCount: page.chainLoopCount,
    bubbleCount: page.bubbleCount,
    bubbleTarget: page.bubbleTarget,
    fishingRodCount: page.fishingRodCount,
    fishingDecoyCount: page.fishingDecoyCount,
    butterflyFlowerCount: page.butterflyFlowerCount,
    butterflyDecoyCount: page.butterflyDecoyCount,
    blackjackTarget: page.blackjackTarget,
    blackjackCards: page.blackjackCards,
    squirrelColumns: page.squirrelColumns,
    squirrelRows: page.squirrelRows,
    additionMentalVariant: page.additionMentalVariant,
    beeColumns: page.beeColumns,
    beeRows: page.beeRows,
    subtractionPathColumns: page.subtractionPathColumns,
    subtractionPathRows: page.subtractionPathRows,
    keyCount: page.keyCount,
    doorCount: page.doorCount,
    doorDecoyCount: page.doorDecoyCount,
    closestDecoyCount: page.closestDecoyCount,
    closestGroupCount: page.closestGroupCount,
    feederBagCount: page.feederBagCount,
    feederDecoyCount: page.feederDecoyCount,
    additionColumnVariant: page.additionColumnVariant,
    additionColumnDigits: page.additionColumnDigits,
    additionTableVariant: page.additionTableVariant,
    pyramidShape: page.pyramidShape,
    pyramidColumns: page.pyramidColumns,
    pyramidLevels: page.pyramidLevels,
    pyramidVariant: page.pyramidVariant,
    lineTermCount: page.lineTermCount,
    repeatedAdditionCardCount: page.repeatedAdditionCardCount,
    lineRoundPair: page.lineRoundPair,
    problemChoiceFormat: page.problemChoiceFormat,
    frisePalette: page.frisePalette,
    sionMapBackground: page.sionMapBackground,
    realMapId: page.realMapId,
    realMapColumns: page.realMapColumns,
    realMapRows: page.realMapRows,
    realMapNotation: page.realMapNotation,
    realMapQuestionCount: page.realMapQuestionCount,
    parkPerimeterScene: page.parkPerimeterScene,
    townMapScene: page.townMapScene,
    townMapPresentation: page.townMapPresentation,
    formulaireLetterGrid: page.formulaireLetterGrid,
    inlineBlankPx: page.inlineBlankPx,
    oralAnswerModes: page.oralAnswerModes,
    grammarCoLevel: page.grammarCoLevel,
    grammarCoAudioId: page.grammarCoAudioId,
    grammarCoFormat: page.grammarCoFormat,
    grammarCoStatementSelection: page.grammarCoStatementSelection,
    societeCoStatements: page.societeCoStatements,
    societeSupportId: page.societeSupportId,
    grammarVocabRecall: page.grammarVocabRecall,
    completionPresentation: page.completionPresentation,
    grammarLevel: page.grammarLevel,
    grammarActivityId: page.grammarActivityId,
    grammarPresentation: page.grammarPresentation,
    grammarBankRevision: page.grammarBankRevision,
    grammarSupportId: page.grammarSupportId,
    grammarSnapshot: page.grammarSnapshot,
    grammarPreview: page.grammarPreview,
    grammarDocumentCount: page.grammarDocumentCount,
    grammarPageBreakAfterQuestionIds: page.grammarPageBreakAfterQuestionIds,
    tcfFormModes: page.tcfFormModes,
    tcfPageBreakAfter: page.tcfPageBreakAfter,
    tcfQuestionPageBreakBefore: page.tcfQuestionPageBreakBefore,
    continueOnNextPage: page.continueOnNextPage,
    coordLibre: page.coordLibre,
    coordQuestionsLibre: page.coordQuestionsLibre,
    coordCols: page.coordCols,
    coordRows: page.coordRows,
    coordAxis: page.coordAxis,
    coordBoardLayout: page.coordBoardLayout,
    coordSymmetryAxis: page.coordSymmetryAxis,
    coordMarks: page.coordMarks,
    coordRange: page.coordRange,
    coordCellMm: page.coordCellMm,
    coordUnitSquares: page.coordUnitSquares,
    coordOriginCol: page.coordOriginCol,
    coordOriginRow: page.coordOriginRow,
    numberLibre: page.numberLibre,
    plainInstructionColors: page.plainInstructionColors,
    numberMin: page.numberMin,
    numberMax: page.numberMax,
    numberSecondMin: page.numberSecondMin,
    numberSecondMax: page.numberSecondMax,
    numberResultMax: page.numberResultMax,
    numberDecimals: page.numberDecimals,
    numberDecimalPlacesMin: page.numberDecimalPlacesMin,
    numberDecimalPlaces: page.numberDecimalPlaces,
    numberSecondDecimalPlacesMin: page.numberSecondDecimalPlacesMin,
    numberSecondDecimalPlaces: page.numberSecondDecimalPlaces,
    quadLibre: page.quadLibre,
    quadShapes: page.quadShapes,
    vocabRows: page.vocabRows,
    vocabCols: page.vocabCols,
    vocabSelected: page.vocabSelected,
    vocabSubgroup: page.vocabSubgroup,
    vocabCustomEntries: page.vocabCustomEntries,
    vocabLineCh: page.vocabLineCh,
    gameEntries: page.gameEntries,
    gameText: page.gameText,
    gameSource: page.gameSource,
    gameTopic: page.gameTopic,
    gameSelectedIds: page.gameSelectedIds,
    gameBackColor: page.gameBackColor,
    gameSeriesName: page.gameSeriesName,
    gameBorderId: page.gameBorderId,
    gameBorderRectoId: page.gameBorderRectoId,
    gameBorderVersoId: page.gameBorderVersoId,
    gameFontSize: page.gameFontSize,
    gameAlpha: page.gameAlpha,
    soutienMotsLibre: page.soutienMotsLibre,
    soutienMotsEntries: page.soutienMotsEntries,
    soutienCompleterLibre: page.soutienCompleterLibre,
    soutienCompleterEntries: page.soutienCompleterEntries,
    calliText: page.calliText,
    calliFont: page.calliFont,
    calliSize: page.calliSize,
    tcfExercise: page.tcfExercise,
    grammarScenarioExercises: page.grammarScenarioExercises,
    tcfBankId: page.tcfBankId,
    tcfCeFormat: page.tcfCeFormat,
    tcfCeTextFont: page.tcfCeTextFont,
    tcfReglementCount: page.tcfReglementCount,
    tcfReglementReversed: page.tcfReglementReversed,
    tcfReglementTexts: page.tcfReglementTexts,
    tcfReglementImages: page.tcfReglementImages,
    tcfScenario: page.tcfScenario,
    tcfAudioSlots: page.tcfAudioSlots,
    tcfQuestionCount: page.tcfQuestionCount,
    tcfQuestionPoints: page.tcfQuestionPoints,
    tcfAudioPickMode: page.tcfAudioPickMode,
    tcfPointsDetail: page.tcfPointsDetail,
    libreItems: page.libreItems,
    libreInstruction: page.libreInstruction,
    logiqueIds: page.logiqueIds,
    countShapeScale: page.countShapeScale,
    countIconTotal: page.countIconTotal,
    geoFigureHelp: page.geoFigureHelp,
    deniseRate: page.deniseRate,
  }
}

function restoreNumberDrawing(block: ExerciseBlock): ExerciseBlock {
  return {
    ...block, topic: 'nombres', exerciseType: CONNECT_NUMBERS, columns: 1,
    count: Math.min(block.count, NUMBER_DRAWING_COUNT),
    libreItems: undefined, libreInstruction: undefined, a5RightLibre: undefined,
  }
}

function singleSquareCollection(items: MathItem[] | undefined): MathItem[] | undefined {
  const item = items?.find(({ numberWorkshop }) => numberWorkshop?.kind === 'collection' && numberWorkshop.subject === 'carres')
    ?? items?.find(({ numberWorkshop }) => numberWorkshop?.kind === 'collection')
  const data = item?.numberWorkshop
  if (!item || data?.kind !== 'collection') return
  const numberWorkshop = squareCollection(data.number, data.rows, data.columns)
  return [{ ...item, numberWorkshop, answer: numberWorkshopAnswer(numberWorkshop) }]
}

export function pageBlocks(page: PageConfig): ExerciseBlock[] {
  const blocks = [blockFromPage(page), ...(page.extraBlocks ?? [])]
  if (page.domain === LOGISTIQUE_PQ_DOMAIN) return blocks.map(normalizeLogistiquePqBlock)
  if (page.domain === 'géométrie') return blocks.map(block => {
    if (block.exerciseType === LEGACY_SHAPE_FAMILY_THEORY) return {
      ...block, exerciseType: FORMES_VOCABULARY, count: mathGlossaryBank(FORMES_VOCABULARY)!.length, columns: 1,
      libreItems: undefined, libreInstruction: undefined, a5RightLibre: undefined,
    }
    if (block.exerciseType === POINT_CLOUD_WORKSHOP && block.geometryWorkshopVariant === 'rectangles') {
      return { ...block, geometryWorkshopVariant: undefined, libreInstruction: undefined, a5RightLibre: undefined }
    }
    return block
  })
  if (page.domain !== 'algèbre') return blocks
  return blocks.map(block => {
    if (block.exerciseType === countingTypes.dots) return restoreNumberDrawing(block)
    if (block.exerciseType === LARGE_COLLECTIONS) {
      const { a5RightLibre, libreItems } = block
      const rightItems = singleSquareCollection(a5RightLibre?.items)
      return { ...block, topic: 'nombres', count: 1, columns: 1,
        libreItems: singleSquareCollection(libreItems),
        a5RightLibre: a5RightLibre && rightItems ? { ...a5RightLibre, items: rightItems, count: 1 } : undefined }
    }
    if (block.exerciseType === pictureMathTypes.chocolateDivision &&
      ((block.numberSecondMin ?? 0) > CHOCOLATE_PORTION_MAX || (block.numberSecondMax ?? 0) > CHOCOLATE_PORTION_MAX)) {
      return { ...block, numberMin: undefined, numberMax: undefined, numberSecondMin: undefined,
        numberSecondMax: undefined, numberResultMax: undefined, numberLibre: undefined }
    }
    if (block.topic === 'denombrement') return { ...block, topic: 'nombres' }
    if (block.topic !== 'compter') return normalizeLegacyDessertBlock(block)
    const isNumberLine = block.exerciseType === countingTypes.bubbles || block.exerciseType === countingTypes.interval || block.exerciseType === countingTypes.arrow
    return { ...block, topic: isNumberLine ? 'suites-nombres' : 'nombres' }
  })
}

export function pageAsConfig(page: PageConfig, block: ExerciseBlock): PageConfig {
  return { ...page, ...block,
    // Question overrides are attached to the exercise, including when it has no overrides yet.
    libreId: block.libreId, libreItems: block.libreItems, libreInstruction: block.libreInstruction, a5RightLibre: block.a5RightLibre,
    contentSeed: block.contentSeed, contentSeedTwin: block.contentSeedTwin,
    phraseItems: block.phraseItems, phraseInstruction: block.phraseInstruction,
    problemDraftGrids: block.problemDraftGrids, oralAnswerModes: block.oralAnswerModes,
    tcfExercise: block.tcfExercise, tcfFormModes: block.tcfFormModes,
    tcfPageBreakAfter: block.tcfPageBreakAfter, tcfQuestionPageBreakBefore: block.tcfQuestionPageBreakBefore,
    correctionInstruction: block.correctionInstruction, countingFrenchCase: block.countingFrenchCase, countingCollectionTemplate: block.countingCollectionTemplate, logistiqueBankRevision: block.logistiqueBankRevision, logistiqueTheoryView: block.logistiqueTheoryView, logistiqueSelection: block.logistiqueSelection, logistiqueEvaluation: block.logistiqueEvaluation, logistiqueGapMode: block.logistiqueGapMode, logistiquePresentation: block.logistiquePresentation, logistiqueWordingMode: block.logistiqueWordingMode, phraseCategories: block.phraseCategories, phraseImageLabels:block.phraseImageLabels, phraseImageShownCategories:block.phraseImageShownCategories, phraseSentenceType:block.phraseSentenceType, phraseVoice:block.phraseVoice, grammarCoLevel: block.grammarCoLevel, grammarCoAudioId: block.grammarCoAudioId,
    grammarCoFormat: block.grammarCoFormat, grammarCoStatementSelection: block.grammarCoStatementSelection,
    logistiquePqInterviewSubject: block.logistiquePqInterviewSubject,
    societeCoStatements: block.societeCoStatements,
    societeSupportId: block.societeSupportId,
    grammarVocabRecall: block.grammarVocabRecall, completionPresentation: block.completionPresentation,
    grammarLevel:block.grammarLevel,grammarActivityId:block.grammarActivityId,grammarPresentation:block.grammarPresentation,
    grammarBankRevision:block.grammarBankRevision,grammarSnapshot:block.grammarSnapshot,grammarPreview:block.grammarPreview,
    grammarSupportId: block.grammarSupportId,
    grammarDocumentCount:block.grammarDocumentCount,grammarPageBreakAfterQuestionIds:block.grammarPageBreakAfterQuestionIds,
    grammarScenarioExercises: block.grammarScenarioExercises,
    countingCollectionQuantities: block.countingCollectionQuantities,
    countingChoiceCount: block.countingChoiceCount,
    decimalLineKnownCount: block.decimalLineKnownCount,
    divisionWithRemainder: block.divisionWithRemainder,
    numberDrawingMode: block.numberDrawingMode,
    numberDrawingTemplateId: block.numberDrawingTemplateId,
    etreTheoryLayout: block.etreTheoryLayout,
    studyTableWidths: block.studyTableWidths,
    ...((decimalColumnDefaults(block.exerciseType) || isDecimalColumnDivision(block.exerciseType)) && {
      numberLibre: block.numberLibre, numberDecimals: block.numberDecimals,
      numberMin: block.numberMin, numberMax: block.numberMax, numberResultMax: block.numberResultMax,
      numberSecondMin: block.numberSecondMin, numberSecondMax: block.numberSecondMax,
      numberDecimalPlacesMin: block.numberDecimalPlacesMin, numberDecimalPlaces: block.numberDecimalPlaces,
      numberSecondDecimalPlacesMin: block.numberSecondDecimalPlacesMin, numberSecondDecimalPlaces: block.numberSecondDecimalPlaces,
      additionColumnDigits: block.additionColumnDigits,
    }),
    realMapId: block.realMapId, realMapColumns: block.realMapColumns, realMapRows: block.realMapRows,
    realMapNotation: block.realMapNotation, realMapQuestionCount: block.realMapQuestionCount,
    parkPerimeterScene: block.parkPerimeterScene,
    townMapScene: block.townMapScene,
    townMapPresentation: block.townMapPresentation,
    santePainFormat: block.santePainFormat,
    santePainComprehensionFormat: block.santePainComprehensionFormat,
    santePeLines: block.santePeLines,
    schoolSupportId: block.schoolSupportId,
    mathTheoryStepNumbering: block.mathTheoryStepNumbering, extraBlocks:undefined }
}

export function setPageBlock(page: PageConfig, blockIndex: number, patch: Partial<ExerciseBlock>): PageConfig {
  if (blockIndex <= 0) {
    const current = page.domain === 'algèbre' && page.exerciseType === countingTypes.dots
      ? { ...page, ...restoreNumberDrawing(blockFromPage(page)) } : page
    return { ...current, ...patch }
  }
  const extra = [...(page.extraBlocks ?? [])]
  const index = blockIndex - 1
  const current = extra[index]
  if (!current) return page
  const block = page.domain === 'algèbre' && current.exerciseType === countingTypes.dots ? restoreNumberDrawing(current) : current
  extra[index] = { ...block, ...patch }
  return { ...page, extraBlocks: extra }
}

export function replacePageBlock(page: PageConfig, blockIndex: number, block: ExerciseBlock): PageConfig {
  if (blockIndex <= 0) {
    return { ...page, ...block }
  }
  const extra = [...(page.extraBlocks ?? [])]
  extra[blockIndex - 1] = block
  return { ...page, extraBlocks: extra }
}

export function addPageBlock(page: PageConfig, block: ExerciseBlock): PageConfig {
  return { ...page, extraBlocks: [...(page.extraBlocks ?? []), block] }
}

function preserveBlockDraw(block: ExerciseBlock, movedBy: number): ExerciseBlock {
  const offset = movedBy * BLOCK_SEED_STEP
  return {
    ...block,
    contentSeed: (block.contentSeed ?? 0) - offset,
    contentSeedTwin: block.contentSeedTwin == null ? undefined : block.contentSeedTwin - offset,
  }
}

/** Ajoute des blocs avant une activité sans changer le tirage des activités décalées. */
export function insertPageBlocks(page: PageConfig, blockIndex: number, inserted: ExerciseBlock[]): PageConfig {
  if (!inserted.length) return page
  const blocks = pageBlocks(page)
  const following = blocks.slice(blockIndex).map((block) => preserveBlockDraw(block, inserted.length))
  return replacePageBlocks(page, [...blocks.slice(0, blockIndex), ...inserted, ...following])
}

/** Fige les numéros affichés (1, 2, 3…) pour qu’un retrait ne décale pas les autres. */
export function stampExerciseNumbers(page: PageConfig, numbers: number[]): PageConfig {
  const blocks = pageBlocks(page).map((block, index) => {
    const exerciseNo = numbers[index] ?? block.exerciseNo
    return exerciseNo != null ? { ...block, exerciseNo } : block
  })
  const [first, ...extra] = blocks
  if (!first) return page
  return { ...page, ...first, domain: page.domain, extraBlocks: extra.length ? extra : undefined }
}

export function removePageBlock(
  page: PageConfig,
  blockIndex: number,
  /** Numéros affichés, pour que les exercices restants gardent le leur. */
  numbers?: number[],
): PageConfig {
  const blocks = numbers ? pageBlocks(stampExerciseNumbers(page, numbers)) : pageBlocks(page)
  if (blocks.length <= 1 || blockIndex < 0 || blockIndex >= blocks.length) return page
  const insertedTheory = page.domain === 'grammaire' && blocks[blockIndex]?.exerciseNo === 0
  return replacePageBlocks(page, [
    ...blocks.slice(0, blockIndex),
    ...blocks.slice(blockIndex + 1).map((block) => insertedTheory ? preserveBlockDraw(block, -1) : block),
  ])
}

export function replacePageBlocks(page: PageConfig, blocks: ExerciseBlock[]): PageConfig {
  const [first, ...extra] = blocks
  if (!first) return page
  const next: PageConfig = {
    ...page,
    ...first,
    domain: page.domain,
    extraBlocks: extra.length ? extra : undefined,
  }
  // Le premier bloc de la page porte ses propres réglages et données libres.
  const owned = blockFromPage(page)
  for (const key of Object.keys(owned) as (keyof ExerciseBlock)[]) {
    if (first[key] === undefined) delete next[key]
  }
  return next
}

export function exerciseStartIndex(pages: PageConfig[], pageIndex: number): number {
  return pages.slice(0, pageIndex).reduce((sum, page) =>
    sum + pageBlocks(page).filter((block) => block.exerciseNo !== 0).length, 1)
}
