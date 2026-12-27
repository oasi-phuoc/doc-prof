import { vocabularyDraws, vocabularySheets } from '@/fle/entrainement/blocs'
import { distributeGrammar } from '@/fle/grammaire/questions'
import { numberFleActivities } from '@/fle/folio'
import { greetingTopic } from '@/fle/salutations'
import { ALL_PROPERTIES_THEORY, MIXED_PROPERTIES, shapeStudies } from './shape-properties'
import { illustratedPart, oneIllustratedPage } from './illustrated-theory'
import { solidViewVariants } from './solid-view-models'
import { withMathObjectQuantities } from './object-quantities'
import { NUMBER_CROSSWORDS, numberCrosswordInstruction } from './number-crosswords'
import { ALICIA_DOMAIN } from '@/alicia/access'
import { ALICIA_VOCA_TYPE, aliciaVocaItems } from '@/alicia/voca'
import { normalizeDigitPositionItem } from './digit-positions'
import { buildSplitProducts, buildUnitStrip, COMPARE_ANGLES, isMeasurementWorkshop, MEASURE_UNIT_STRIP, measurementWorkshopItems, restoreAngleComparison,
  BALANCE_QUESTIONS_PER_SHEET, BALANCE_WEIGHTS, buildHiddenSides, HIDDEN_PERIMETERS, restoreBalanceWeights, SPLIT_PRODUCTS, splitProductSize, UNIT_STRIPS_PER_SHEET, unitStripValues } from './measurement-workshop'
import { geometryPractice, measureWithTwoUnits, quadrantCoordinateItem, quadrantRecognitionItem, QUADRANT_INSTRUCTION,
  QUADRANT_RECOGNITION_INSTRUCTION, restoreQuadrantBoard, PROTRACTOR_QUESTIONS_PER_SHEET, TWO_UNITS_PER_SHEET, twoUnitWorkshopData } from './geometry-curriculum-practice'
import { buildMeasuredSegments, MEASURE_SEGMENTS, MEASURED_SEGMENT_DRAWING_HEIGHT, measuredSegmentLengths, measuredSegmentWidth,
  MEASURED_SEGMENT_ANSWER_PADDING, SEGMENT_FIGURES_PER_SHEET } from './measured-segments'
import { buildDrawnSegments, restoreDrawnSegments, traceDrawingWidth, TRACE_SEGMENTS, TRACE_FIGURES_PER_SHEET } from './trace-segments'
import { buildPointsOnLines, POINT_FIGURES_PER_SHEET, POINTS_ON_LINES, restorePointsOnLines } from './points-on-lines'
import { buildFloorboardPuzzle, FLOORBOARD_PUZZLE } from './floorboard-puzzle'
import { PETANQUE } from './petanque'
import { BEACH } from './beach'
import { BROKEN_LINES, buildBrokenLines } from './broken-lines'
import { removePrintScaleInstruction } from './instructions'
import { buildContours, CONTOURS_PER_SHEET, contourValues, FIGURE_CONTOURS } from './geometry-contours'
import { FIGURE_PROPERTIES, figurePropertyLines, SCHOOL_NAMING_COUNT, SCHOOL_NAMING_INK } from './figures-school'
import { defaultShapeAnswerFormat, isShapeAnswerExercise, OBJECT_SHAPES, SHAPE_ANSWER_FORMATS,
  isLegacyShapeAnswerInstruction, shapeAnswerInstruction, visualShapesItems, withShapeAnswerFormat, type ShapeAnswerFormat } from './visual-shapes'
import { FRACTION_STRIPS, fractionStripInstruction } from './fraction-exercises'
import { isPercentagePractice, PERCENTAGE_NOTION, percentageNotionInstruction, percentagePracticeInstruction } from './percentage-practice'
import { isOperationPropertyPractice, operationPropertyInstruction } from './operation-properties'
import { isPowerPractice, powerPracticeInstruction, PRIORITIES_EXERCISE } from './power-practice'
import { FRACTION_PRIORITIES } from './fraction-priorities'
import { CLASSIFY_ANGLES } from './geometry-practice'
import { FRACTION_CHOICE_MAX, FRACTION_CHOICE_TRACK, FRACTION_NUMBER_LINE, FRACTION_PARTITION, fractionTrackPractice, CROSSED_NUMBERS, DECIMAL_EQUAL_RESULTS, LEGACY_EQUAL_RESULTS_INSTRUCTION, DECIMAL_PLACE_PAGE_CAPACITY, DECIMAL_PLACE_VALUE, DECIMAL_SURFACE_CALCULATION_CAPACITY, decimalSurfaceInstruction, isDecimalSurfaceCalculation, ESTIMATE_PRODUCTS_ON_TRACK, isCrossedNumbers, isIntegerTrackPractice, isMathCardPractice, isWorksheetPractice, withDecimalPlaceAnswerFormats, worksheetPracticeItems } from './worksheet-practice'
import { isArithmeticMosaic, PRODUCT_MOSAIC } from './product-mosaic'
import { chartPracticeInstruction, isChartPractice } from './reading-chart-practice'
import { isReadingChartExercise, readingChartItems } from './reading-charts'
import { falcProblemItems, isFalcProblem, isOperationWordProblem } from './falc-problems'
import { butterflyDecoyCount, butterflyFlowerCount, butterflyFlowerProducts, closestResultGroups, closestResultItems, isClosestResultPractice, isMentalTable, isOrganisedCalculation, mentalPracticeItems, mentalTypes, ORGANISED_CALCULATION_EXTRA_GAP, PREVIOUS_ORGANISED_PRODUCTS_INSTRUCTION, previousSquirrelInstruction, squirrelInstruction } from './mental-practice'
import { supportsComparisonAnswerFormat, comparisonItems, comparisonTypes, COMPARISON_PORTRAIT_LIMIT, COMPARISON_TOPIC, isPortraitComparison, portraitComparisonInstruction, LEGACY_REPLACEMENT_DIGITS_INSTRUCTION, REPLACEMENT_DIGITS_INSTRUCTION } from './comparison'
import { isSingleMeasurementScene, measurementPictures, measurementSceneItem, measurementTypes } from './measurement-pictures'
import { MEASUREMENT_TOPIC } from './measurement-pictures'
import { CHOOSE_MEASUREMENT_UNIT } from './measurement-practice'
import { isMultiplicationPicturePractice, MULTIPLICATION_PICTURE_QUESTION_LIMIT, picturePracticeCapacity } from './picture-exercise-catalog'
import { LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { subtractionTheoryForType, updateSavedSubtractionTheory } from './subtraction-theory'
import { SHEEP_PEN_SUBTRACTION } from './subtraction-objects'
import { generateLogistiquePq, interviewPages } from '@/logistique-pq/generate'
import { logistiquePqInterviewDocuments, logistiquePqInterviewSubject, logistiquePqWorkDetails } from '@/logistique-pq/catalog'
import { LOGISTIQUE_PQ_WORK_TITLE } from '@/logistique-pq/work-situations'
import { ADDITION_THEORY, additionTheoryCourse, mathTheoryLessons, mathTheoryTopic, mathTheoryUnitForType, savedMathTheoryPart } from './theory-lessons'
import { isMathProblemHelpType, problemImages } from './problem-help'
import { problemTextLevelFor } from './problem-statement'
import { geometryStoryItems, isGeometryStoryProblem, reviseSavedGeometryStory } from './geometry-story-problems'
import { COMPLEX_PROBLEMS, complexProblemItems } from './complex-problems'
import { groupedProblemItems, isGroupedProblem, problemFamilyMinimumCount } from './grouped-problems'
import { reviseSavedProblemWording } from './problem-number-source'
import { isShortProblemType } from './short-problems'
import { comparisonOperations, isConfigurableArithmeticLine } from './line-arithmetic'
import { DAMIER_TRAIL_INSTRUCTION, GRID_TRAILS, SNACK_TABLE, snackItem, trailItems, trailLimits } from './reperage-games'
import { reperageExercises } from './reperage-practice'
import { positionSceneInstruction, positionSceneItem } from './position-scenes'
import { CIRCULAR_GRID, GRID_COORDINATE_INSTRUCTION, OBLIQUE_GRID, circularGridItem, gridMarksAnswer, obliqueGridItem } from './spatial-reasoning'
import { BASE_TEN_EXCHANGES, COLOR_BEAMS_MAX_DISCS, colorBeamsVariant, COMPARISON_WORKSHOP_EXERCISES, comparisonWorkshopVariant, DECIMAL_SURFACES, isComparisonWorkshop, isNumberLineWorkshop, NUMBER_DECOMPOSITION, isNumberWorkshop, LARGE_COLLECTIONS, NUMBER_LINE, NUMBER_RIDDLES, NUMBER_SEQUENCE, NUMBER_TAGS, numeracyItems, numberWorkshopAnswer, THROWING_GAME } from './numeracy-workshop'
import { angleCardLayout, CIRCLE_SHAPE_WORKSHOP, COPY_FIGURES_WORKSHOP, DESCRIPTION_WORKSHOP, expandSavedSymmetryCards, geometryWorkshopItems, isGeometryWorkshop, RIGHT_ANGLE_WORKSHOP,
  isSimpleColoringMosaic, isSquareCloud, MOSAIC_WORKSHOP, POINT_CLOUD_WORKSHOP, restoreShapeSearch, shapeSearchCounts, SUPERPOSITION_WORKSHOP, SYMMETRY_QUESTIONS_PER_SHEET, SYMMETRY_WORKSHOP } from './geometry-workshop'
import { TOWN_MAP, isTownMapReliefQuestion, townMapItem, townMapPresentationFor } from './town-map'
import { ASSEMBLE_SOLID_PLAN, CAMERA_VIEWS, CHOOSE_SOLID, COMPLETE_SOLID_PLAN, DRAW_SOLID_VIEWS, LABEL_SOLID_VIEWS, expandSolidPlanGrid, SIDE_VIEW, TOP_VIEW, upgradeLegacySolid } from './spatial-reasoning'
import { PERIMETER_CIRCLE, PERIMETER_CIRCLE_RADIUS, PERIMETER_MISSING } from './mesures'
import { COMPLETE_FIGURES, COMPLETE_GRID_SQUARES, isFigureConstructionType, SHAPE_REASONS, TARGET_SHAPES } from './figure-construction'
import { CONNECT_NUMBERS } from './number-reading'
import { countingItems, countingTypes, NUMBER_WRITING_INSTRUCTIONS, numberWritingVariant, resizeCountingPairs,
  resizeCountingChoices } from './counting'
import { COUNT_COLLECTIONS, countingCollectionPageSize, groupCountingCollectionSupports } from './counting-collections'
import { divisionPictureInstruction, divisionPictureResult, illustratedDivisionItems, ILLUSTRATED_DIVISION } from './illustrated-division'
import { isMentalArithmetic, mentalArithmeticVariant, mentalArithmeticSettings, normalizeMentalStrategy,
  beeMazeInstruction, blackjackInstruction, chocolateDivisionInstruction, chocolateDivisionResult, completePirateScrolls, feederDecoyCount, feederInstruction, fillsPictureActivityPage, isFeederDefaultInstruction, isPicturePyramid, normalizeChocolateDivision, pictureMathTypes, pyramidRows, resizeKeyDoorPuzzle, resizeSubtractionPaths } from './arithmetic-pictures'
import { keyDoorCounts, keyDoorInstruction } from './key-doors'
import { BAG_SUBTRACT, bubbleTarget, CALCULATION_CHAIN, DICE_TOTALS, FISHING_ADDITION, FISHING_DIVISION, FISHING_MULTIPLICATION, fishingInstruction, isBagArithmetic, isFishingPractice, isIllustratedArithmetic, MISSING_SIGNS, normalizeBagArithmetic, normalizeBubbles, normalizeFishingPractice, resizeCalculationChain, subtractionTargetInstruction, SUM_BUBBLES } from './illustrated-arithmetic'
import { isProblemStudyType, READ_PROBLEM, readProblemPrompt, UNDERSTAND_PROBLEM } from './problem-study'
import { COLUMN_GRID_GAP } from './activity-spacing'
import { CFR_PLAN_TYPE } from './swiss-routes'
import { MEASUREMENT_RULER, REAL_MAP_TYPE, RULER_QUESTIONS_PER_SHEET } from './guided-practice'
import { mapPracticeItem } from './real-map-practice'
import { realMapPlan } from './real-map-catalog'
import { splitLogistiquePages, type LogistiquePageLayout } from '@/logistique/pagination'
import { isLogistiqueDomain, isLogistiqueReferenceType, logistiqueTypeForDomain } from '@/logistique/catalog'
import { generateLogistique, logistiqueDocumentTitle } from '@/logistique/generate'
import { isLogistiqueStoryQuestion } from '@/logistique/evaluation'
import { completeLogistiqueGlossaryItem } from '@/logistique/glossary'
import { validLogistiquePages } from '@/logistique/recipe'
import { paginateCommunicationQuestions } from '@/tcf/audio-question-pages'
import { splitCscColumnPages } from '@/tcm-csc/pagination'
import { ceArtFor } from '@/tcf/ce-art'
import { withTcfInformationTotals } from '@/tcf/information-totals'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
/**
 * Orchestrateur de fiches : buildPage / buildWorksheets.
 * Tirage maths purs → `./generate-items` ; colonnes → `./column-arith`.
 */
import { limitBankResults, tryGenerateAlgebraBatch } from './algebra'
import { tryGenerateRootPractice } from './root-practice'
import { tryGeneratePriorityPractice } from './priority-practice'
import { tryGenerateAlgebraWorksheet } from './algebra-worksheet'
import { PROPORTION_TABLE, proportionTableInstruction, tryGenerateProportionWorksheet } from './proportion-worksheet'
import { FORMULA_ISOLATION, normalizeFormulaIsolation, tryGenerateEquationWorksheet } from './equation-worksheet'
import { exerciseTypeById, topicById } from './catalog'
import { normalizeSavedRelativeItem, READ_TEMPERATURE, TEMPERATURE_VARIATION } from './relative-practice'
import { noWorksheetValues, numberRangeFrom } from './difficulty'
import { worksheetValueError, worksheetValueRange } from './worksheet-values'
import { REPEATED_ADDITION } from './number-representations'
import { generateConstruire } from './coord-construire'
import { generateDroites } from './coord-droites'
import { DEFAULT_COORD_BOARD_LAYOUT, isReperageFormes, tryGenerateReperage } from './coord-reperage'
import { generateTransformations, isTransformationExercise } from './coord-transformations'
import { tryGenerateSoutienBatch } from '@/francais/soutien/generate'
import { paginateSoutienAudioA5 } from '@/francais/soutien/audio-pagination'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { hasSoutienOrderFilters } from '@/francais/soutien/order-options'
import { parseAlphaType } from '@/alphabetisation/kinds'
import { alphaFicheTitle, findAlphaByBankId } from '@/alphabetisation/themes'
import { soutienFicheTitle } from '@/francais/soutien/series'
import { findSoutienByBankId } from '@/francais/soutien/themes'
import { FORMES_VOCABULARY, isMathTopicGlossary, mathGlossaryBank } from './glossary-banks'
import { excludedShapeVocabularyIds } from './geometry-glossary-content'
import { alphaPhraseOrderItem, tryGenerateAlphabetisationBatch } from '@/alphabetisation/generate'
import { tryGenerateLectureBatch } from '@/francais/lecture'
import { tryGeneratePhraseBatch } from '@/francais/phrase'
import { phraseImageWordFields } from '@/francais/phrase-image-words'
import {splitPhraseImagePages} from '@/francais/phrase-image-pages'
import { tryGenerateCalligraphieBatch } from '@/calligraphie/generate'
import { tryGenerateJeuxBatch } from '@/jeux/generate'
import { pageAsConfig, pageBlocks } from './page-model'
import { isTpmDomain, TPM_MAX_SCORE } from '@/tpm/test'
import { generateTpmInformations, isTpmFamilyConsignesType, withCustomMathAssessmentTotals } from '@/tpm/informations'
import { resolveTcfExercise, tryGenerateTcfBlock } from '@/tcf/generate'
import { isTcfAudioDomain, isTcfConsignesType, isTpfFamilyDomain, tcfSlotByTypeId, tcfTypeByTypeId } from '@/tcf/catalog'
import { splitMultiDocumentAnnonce } from '@/tcf/split-documents'
import { cfrMatchingFor, cfrNumberedDocuments, cfrReadingPair } from '@/tcf/cfr-ce-documents'
import { refreshCscCeSupport } from '@/tcf/ce-falc'
import { TCF_REGLEMENT_TYPE } from '@/tcf/ce-reglement'
import { collectCorrigeAudioSrcs } from '@/tcf/download-audios'
import { grammarScenarioFor, paginateGrammarScenario } from '@/grammaire/exercises/parcours'
import { fleLevelForDomain, fleSourceDomain, isFleDomain } from '@/fle/domains'
import { generateFle } from '@/fle/generate'
import { fleAudioCuts } from '@/fle/pagination'
import { tryGenerateGrammaireBlock } from '@/grammaire/generate'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { splitGradedGrammarPages } from '@/grammaire/curriculum/pagination'
import { tryGenerateAcmBlock } from '@/acm/generate'
import { paginateAcmWorksheet } from '@/acm/pagination'
import { tryGenerateLogiqueBlock } from '@/logique/generate'
import { FRISE_TYPE, frisePaletteFor } from '@/logique/frise'
import { tryGenerateSanteBlock } from '@/sante/generate'
import { paginateSanteWorksheet } from '@/sante/pagination'
import { describePainChoice } from '@/sante/pratique'
import { isSanteTheoryType, normalizeLegacySanteBlock, SANTE_PAIN_FORM_TYPE, SANTE_PAIN_COMPREHENSION_TYPE, SANTE_PAIN_LISTENING_TYPE, SANTE_PAIN_SITUATION_LISTENING_TYPE, santePainChoiceFormat } from '@/sante/catalog'
import { tryGenerateSocieteBlock } from '@/societe/generate'
import { isSocieteTheoryType } from '@/societe/types'
import { schoolPageBreaks, tryGenerateVieScolaireBlock } from '@/vie-scolaire/generate'
import { normalizeSchoolPage, retainedSchoolSupport } from '@/vie-scolaire/legacy'
import { isVieScolaireTheoryType } from '@/vie-scolaire/types'
import { isTcmCfrConsignesType, TCM_CFR_MAX_SCORE } from '@/tcm-cfr/test'
import { tryGenerateTcmCscBlock } from '@/tcm-csc/generate'
import { isTcmCscConsignesType, TCM_CSC_MAX_SCORE } from '@/tcm-csc/test'
import { cscConnectAnswer } from '@/tcm-csc/items'
import { tryGenerateVocabulaireBlock } from '@/vocabulaire/generate'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { studyColumnWidths } from '@/francais/study-lesson'
import { mathStudyWords } from './study-words'
import { mathStudySummaryOnThirdPage } from './study-pagination'
import { arithmeticVariantExerciseType, COLUMN_DIVIDEND_GRID_DIGITS, COLUMN_DIVISION_GRID_DIGITS, columnGridColumns, hasAdjustableColumnGrid, isColumnDivision, isDecimalColumnDivision, isSchoolColumn, normalizeDivisionLayouts, schoolColumnVariants,
  resizeColumnGrids, restoreDecimalColumnDivision, sanitizeItemNumberNoise } from './column-arith'
import { isOperationTable, additionTableVariant, operationTableVariants } from './op-table'
import { BLOCK_SEED_STEP, PAGE_SEED_STEP, createRng, shuffle } from './rng'
import { isIsometryExercise, isometryItems, REFLECTION_GRID_EXERCISE, REFLECTION_QUESTIONS_PER_SHEET } from './isometry'
import type {
  AlgebraGiven,
  ExerciseBlock,
  MathItem,
  PageConfig,
  WorksheetBlock,
  WorksheetPage,
} from './types'
import { generateItems } from './generate-items'
import { compositeTemplateItem } from './perimetre-compose'
import { conversionPracticeItem } from './conversion-practice'
import { COMMON_NUMBER_LISTS } from './common-number-lists'
import { headingForSlice } from './page-break-heading'
import { boundsSteps, decimalBoundsExerciseType, normalizeIntervalItems } from './number-intervals'
import { appendMathExercisePages, usesMathAutoPagination, type AlgebraPageMetrics } from './worksheet-math-pagination'
import { worksheetBlockColumns } from './worksheet-columns'
import { reuseWorksheetPage, sameActivityInput, sameWorksheetData, type BuiltActivity, type BuiltConfigPage,
  type ActivityDraw, type ResolvedDocuments, type WorksheetBuildCache } from './worksheet-build-cache'

type ActivityPageCache = {
  previous?: BuiltConfigPage
  activities: BuiltActivity[]
  documents: (ResolvedDocuments | undefined)[]
  findDraw: (input: PageConfig, seed: number) => ActivityDraw | undefined
}

type ActivityPart = { block: ExerciseBlock; sourceIndex: number; documentIndex?: number }

/** Each reading document keeps the source exercise and its draw independent of preceding documents. */
function pageActivityParts(page: PageConfig, seed: number, cache?: ActivityPageCache): ActivityPart[] {
  const source = pageBlocks(page)
  const blocks = source.length>1 && isFleDomain(page.domain) ? vocabularyDraws(source) : source
  return blocks.flatMap((block, sourceIndex): ActivityPart[] => {
    const original = { block, sourceIndex }
    if (page.domain === 'santé') return [{ ...original, block: normalizeLegacySanteBlock(block) }]
    const type = tcfSlotByTypeId[block.exerciseType] ?? tcfTypeByTypeId[block.exerciseType]
    if (!isTcfAudioDomain(page.domain) || type?.competence !== 'CE') return [original]
    const input = pageAsConfig(page, block)
    const activitySeed = seed + sourceIndex * BLOCK_SEED_STEP + (block.contentSeed ?? 0)
    const previous = cache?.previous?.documents[sourceIndex]
    let parts: ResolvedDocuments['parts']
    if (previous?.seed === activitySeed && sameActivityInput(previous.input, input, true)) {
      parts = previous.parts
    } else {
      const exercise = resolveTcfExercise(input, createRng(activitySeed))
      const keepTogether = exercise?.competence === 'CE' && (
        (page.domain === 'tcf-csc' || page.domain === 'tcf-cfr') && block.tcfCeFormat === 'image' && ceArtFor(exercise, page.domain === 'tcf-cfr') ||
        page.domain === 'tcf-cfr' && cfrNumberedDocuments(exercise.support.texte)
      )
      parts = exercise && !keepTogether ? splitMultiDocumentAnnonce(exercise) : null
    }
    if (cache) cache.documents[sourceIndex] = { input, seed: activitySeed, parts }
    return parts ? parts.map((part, documentIndex) => ({
      block: { ...block, tcfExercise: part, tcfBankId: part.id, tcfFormModes: undefined }, sourceIndex, documentIndex,
    })) : [original]
  })
}

const algebraAnswerBelowTypes = new Set([
  PRIORITIES_EXERCISE,
  'expressions-substituer', 'expressions-evaluer-2var', 'expressions-evaluer-3var', 'expressions-produits', 'expressions-reduire',
  'expressions-distribuer', 'expressions-double-distribuer', 'expressions-factoriser', 'expressions-factoriser-litteral',
  'expressions-identites',
])

function buildSingleBlock(config: PageConfig, seed: number, worksheetSeed = seed): ActivityDraw {
  const sourceDomain = fleSourceDomain(config.domain, config.exerciseType)
  if (isFleDomain(sourceDomain)) return generateFle(config, seed)
  const fleLevel = isFleDomain(config.domain) ? fleLevelForDomain(config.domain) : undefined
  const savedSchoolSupport = sourceDomain === 'vie-scolaire' ? retainedSchoolSupport(config) : undefined
  if (sourceDomain !== config.domain) config = { ...config, domain: sourceDomain,
    topic: exerciseTypeById[config.exerciseType]?.topic ?? config.topic }
  if (isLogistiqueDomain(config.domain)) return generateLogistique(config, seed)
  if (config.domain === LOGISTIQUE_PQ_DOMAIN) return generateLogistiquePq(config, seed)
  const rng = createRng(seed)
  const topic = topicById[config.topic]
  const type = exerciseTypeById[config.exerciseType]
  const math = usesMathAutoPagination(config.domain)
  const difficulty = math && config.exerciseType !== MIXED_PROPERTIES && !solidViewVariants(config.exerciseType) ? 'facile' : config.difficulty ?? 'moyen'
  const values = math ? worksheetValueRange(config, false) : undefined
  const range = values ?? numberRangeFrom(config)
  const fallbackTitle = type?.label ?? topic?.label ?? 'Exercices'
  if (isGeometryStoryProblem(config.exerciseType)) return {
    title: fallbackTitle, instruction: type?.instruction ?? '',
    items: geometryStoryItems(config.exerciseType, config.count, rng, config.geometryWorkshopVariant, config.problemSelection, values),
  }
  if (config.exerciseType === COMPLEX_PROBLEMS) return {
    title: fallbackTitle, instruction: type?.instruction ?? '',
    items: complexProblemItems(config.count, difficulty, rng, config.problemSelection),
  }
  if (isGroupedProblem(config.exerciseType)) {
    if (values && worksheetValueError(config)) return { title: fallbackTitle, instruction: '', items: [noWorksheetValues()] }
    const bounds = values && (config.numberMin != null || config.numberMax != null)
      ? { min: config.numberMin, max: config.numberMax } : undefined
    const count = Math.max(config.count, problemFamilyMinimumCount(config.exerciseType, config.problemSelection))
    const places = values ? values.decimals ? values.places : 0 : undefined
    const items = groupedProblemItems(config.exerciseType, count, rng, difficulty, config.problemSelection, places, bounds)
    return {
      title: fallbackTitle, instruction: type?.instruction ?? '',
      items: items.length ? items : [noWorksheetValues()],
    }
  }
  if (config.exerciseType === countingTypes.write) {
    const variant = numberWritingVariant(config.numeracyVariant)
    return { title: fallbackTitle, instruction: NUMBER_WRITING_INSTRUCTIONS[variant],
      items: values && config.numberLibre && worksheetValueError(config) ? [noWorksheetValues()]
        : countingItems(config.exerciseType, Math.min(config.count, type?.maxCount ?? config.count), rng,
          undefined, range, variant, config.countingChoiceCount) ?? [] }
  }
  const rangeConfig = isDecimalColumnDivision(config.exerciseType) && values
    ? { ...config, numberSecondMin: values.secondMin, numberSecondMax: values.secondMax }
    : config
  if (values && config.numberLibre && worksheetValueError(rangeConfig)) return {
    title: fallbackTitle, instruction: '', items: [noWorksheetValues()],
  }
  if (config.exerciseType === ILLUSTRATED_DIVISION) return {
    title: fallbackTitle,
    instruction: divisionPictureInstruction(config.numeracyVariant, config.divisionWithRemainder),
    items: illustratedDivisionItems(config.count, rng, config.numeracyVariant, config.divisionWithRemainder, range),
  }
  if (config.domain === ALICIA_DOMAIN && config.exerciseType === ALICIA_VOCA_TYPE.id)
    return { title: fallbackTitle, instruction: '', items: aliciaVocaItems(rng) }
  if (isPortraitComparison(config.exerciseType)) return {
    title: fallbackTitle,
    instruction: portraitComparisonInstruction(config.exerciseType, config.numeracyVariant),
    items: comparisonItems(config.exerciseType, config.count, rng, config.numeracyVariant, undefined, undefined, difficulty, values) ?? [],
  }
  if (config.exerciseType === comparisonTypes.bricks || config.exerciseType === comparisonTypes.bags) return {
    title: fallbackTitle,
    instruction: type?.instruction ?? '',
    items: comparisonItems(config.exerciseType, config.count, rng, config.numeracyVariant,
      config.comparisonGridRows, config.comparisonGridColumns, difficulty, values) ?? [],
  }
  if (config.exerciseType === measurementTypes.dough) return {
    title: fallbackTitle,
    instruction: type?.instruction ?? '',
    items: measurementPictures(config.exerciseType, config.count, rng, config.numeracyVariant, config.doughBalanceCount) ?? [],
  }
  const theoryTopic = mathTheoryTopic(config.exerciseType)
  const subtractionTheory = config.domain === 'algèbre' ? subtractionTheoryForType(config.exerciseType) : undefined
  if (subtractionTheory) return {
    title: subtractionTheory.lesson.title,
    instruction: '',
    items: [{ layout: 'theory', mathTheory: { ...subtractionTheory.lesson, ...illustratedPart(config.exerciseType, 0), topic: 'soustraction' }, answer: '', noPoints: true }],
  }
  if (theoryTopic && (config.domain === 'algèbre' || config.domain === 'géométrie' || isTpmDomain(config.domain))) {
    const unit = mathTheoryUnitForType(config.exerciseType)
    const legacyTpmAddition = isTpmDomain(config.domain) && config.exerciseType === ADDITION_THEORY.introduction.id
    const additionCourse = legacyTpmAddition ? undefined : additionTheoryCourse(config.exerciseType)
    const { continuation = [], ...lesson } = additionCourse ?? mathTheoryLessons[theoryTopic] ?? unit!.parts[0]!
    const courseParts = [lesson, ...continuation]
    const parts = unit?.parts ?? (isTpmDomain(config.domain) ? courseParts : courseParts.map(savedMathTheoryPart))
    const title = unit?.label ?? lesson.title
    if (config.exerciseType === ALL_PROPERTIES_THEORY && !config.shapeTheoryDetailed) {
      return {
        title, instruction: '',
        items: Array.from({ length: Math.ceil(shapeStudies.length / 2) }, (_, index) => ({
          layout: 'theory' as const, answer: '', noPoints: true,
          mathTheory: {
            title, topic: theoryTopic, goal: '', words: [], steps: [], example: '', visualAlt: title,
            shapeSummary: shapeStudies.slice(2 * index, 2 * index + 2).map(study => study.id),
          },
        })),
      }
    }
    return {
      title,
      instruction: '',
      items: parts.map((part, index) => ({
        layout: 'theory',
        mathTheory: { ...part, topic: theoryTopic, ...(!isTpmDomain(config.domain) && illustratedPart(config.exerciseType, index, part.illustration)) },
        answer: '',
        noPoints: true,
      })),
    }
  }
  if (config.exerciseType === 'tpm-consignes') {
    return {
      title: 'Informations',
      instruction: type?.instruction ?? 'Lisez les consignes avant de commencer le test.',
      items: generateTpmInformations('tpm', TPM_MAX_SCORE),
    }
  }
  if (isTcmCscConsignesType(config.exerciseType)) {
    return {
      title: 'Informations',
      instruction: type?.instruction ?? 'Lisez les consignes avant de commencer le test.',
      items: generateTpmInformations('tcm-csc', TCM_CSC_MAX_SCORE),
    }
  }
  const tcf = tryGenerateTcfBlock(config, rng)
  if (tcf) {
    return { title: fallbackTitle, instruction: tcf.instruction, items: tcf.items }
  }
  const grammaire = tryGenerateGrammaireBlock(config, seed)
  if (grammaire) {
    return {
      title: fallbackTitle,
      instruction: grammaire.instruction,
      items: grammaire.items,
      bankQuestionCap: grammaire.bankQuestionCap,
    }
  }
  const vocabulaire = tryGenerateVocabulaireBlock(config)
  if (vocabulaire) {
    return {
      title: fallbackTitle,
      instruction: vocabulaire.instruction,
      items: vocabulaire.items,
    }
  }
  const societe = tryGenerateSocieteBlock(config, rng)
  if (societe) {
    return {
      title: fallbackTitle,
      instruction: societe.instruction,
      items: societe.items,
    }
  }
  const school = tryGenerateVieScolaireBlock(config, rng, fleLevel, savedSchoolSupport)
  if (school) return { title: fallbackTitle, ...school }
  const sante = tryGenerateSanteBlock(config, rng, fleLevel)
  if (sante) return { title: fallbackTitle, ...sante }
  const acm = tryGenerateAcmBlock(config)
  if (acm) {
    return {
      title: acm.title,
      instruction: acm.instruction,
      items: acm.items,
    }
  }
  const logique = tryGenerateLogiqueBlock(config, seed)
  if (logique) {
    return {
      title: fallbackTitle,
      instruction: logique.instruction,
      items: logique.items,
    }
  }
  const tcmCsc = tryGenerateTcmCscBlock(config, seed, worksheetSeed)
  if (tcmCsc) {
    return {
      title: fallbackTitle,
      instruction: tcmCsc.instruction,
      items: tcmCsc.items,
    }
  }
  if (isTcmCfrConsignesType(config.exerciseType)) {
    return {
      title: 'Informations',
      instruction: type?.instruction ?? 'Lisez les consignes avant de commencer le test.',
      items: generateTpmInformations('tcm-cfr', TCM_CFR_MAX_SCORE),
    }
  }
  if (config.exerciseType === 'reperage-droites') {
    const droites = generateDroites(config, rng)
    return { title: fallbackTitle, instruction: droites.instruction, items: droites.items }
  }
  if (config.exerciseType === 'reperage-construire') {
    const construire = generateConstruire(config, rng)
    return { title: fallbackTitle, instruction: construire.instruction, items: construire.items }
  }
  if (isTransformationExercise(config.exerciseType)) {
    const tr = generateTransformations(config, rng)
    return { title: fallbackTitle, instruction: tr.instruction, items: tr.items }
  }
  const glossaryBank = mathGlossaryBank(config.exerciseType)
  if (glossaryBank) {
    const byTopic = isMathTopicGlossary(config.exerciseType)
    const completeGeometryGlossary = byTopic && config.domain === 'géométrie'
    const count = completeGeometryGlossary
      ? glossaryBank.length
      : Math.max(1, Math.min(config.count || (byTopic ? glossaryBank.length : 8), glossaryBank.length))
    const picked = (byTopic ? glossaryBank : shuffle(rng, [...glossaryBank])).slice(0, count)
    return {
      title: fallbackTitle,
      instruction: type?.instruction ?? '',
      items: picked.map((entry) => ({
        layout: 'glossary' as const,
        prompt: entry.term,
        glossary: {
          sourceId: entry.id,
          term: entry.term,
          definition: entry.definition,
          figure: entry.figure,
        },
        noPoints: true,
        answer: entry.definition,
      })),
    }
  }
  if (config.exerciseType === reperageExercises.positions) {
    const format = config.shapeAnswerFormat ?? 'image'
    return { title: fallbackTitle, instruction: positionSceneInstruction(format), items: [positionSceneItem(undefined, rng, format, config.count, config.positionSceneSelection)] }
  }
  if (config.exerciseType === CIRCULAR_GRID) return { title: fallbackTitle,
    instruction: GRID_COORDINATE_INSTRUCTION, items: [circularGridItem(config, rng)] }
  if (config.exerciseType === OBLIQUE_GRID) return { title: fallbackTitle,
    instruction: GRID_COORDINATE_INSTRUCTION, items: [obliqueGridItem(config, rng)] }
  if (config.exerciseType === geometryPractice.coordinates) return { title: fallbackTitle,
    instruction: QUADRANT_INSTRUCTION, items: [quadrantCoordinateItem(config, rng)] }
  if (config.exerciseType === reperageExercises.quadrants) return { title: fallbackTitle,
    instruction: QUADRANT_RECOGNITION_INSTRUCTION, items: [quadrantRecognitionItem(config, rng)] }
  const reperage = tryGenerateReperage(isReperageFormes(config.exerciseType)
    ? { ...config, coordBoardLayout: config.coordBoardLayout ?? DEFAULT_COORD_BOARD_LAYOUT } : config, rng)
  if (reperage) {
    return { title: fallbackTitle, instruction: reperage.instruction, items: reperage.items }
  }
  const soutien = tryGenerateSoutienBatch(config.exerciseType, config.count, rng, difficulty, {
    orderFilters: {
      verbGroup: config.verbGroup,
      phrasePolarity: config.phrasePolarity,
      phraseSentenceType: config.phraseSentenceType,
      phraseVoice: config.phraseVoice,
      phraseCategories: config.phraseCategories,
    },
    soutienMotsLibre: config.soutienMotsLibre,
    soutienMotsEntries: config.soutienMotsEntries,
    columns: config.columns,
    soutienCompleterLibre: config.soutienCompleterLibre,
    soutienCompleterEntries: config.soutienCompleterEntries,
    excludeWords: config.soutienExcludeWords,
    type1Words: config.soutienType1Words,
    type5Words: config.soutienType5Words,
    type5Articles: config.soutienType5Articles,
    level: config.soutienLevel,
  })
  if (soutien) {
    return {
      title: fallbackTitle,
      instruction: soutien.instruction ?? type?.instruction ?? 'Complétez.',
      items: soutien.items,
      bankQuestionCap: soutien.bankQuestionCap,
    }
  }
  const alphabetisation = tryGenerateAlphabetisationBatch(
    config.exerciseType,
    config.count,
    rng,
    difficulty,
    {
      soutienMotsLibre: config.soutienMotsLibre,
      soutienMotsEntries: config.soutienMotsEntries,
      columns: config.columns,
      soutienCompleterLibre: config.soutienCompleterLibre,
      soutienCompleterEntries: config.soutienCompleterEntries,
      excludeWords: config.soutienExcludeWords,
      type1Words: config.soutienType1Words,
      type5Words: config.soutienType5Words,
      type5Articles: config.soutienType5Articles,
      level: config.soutienLevel,
    },
  )
  if (alphabetisation) {
    return {
      title: fallbackTitle,
      instruction: alphabetisation.instruction ?? type?.instruction ?? 'Complétez.',
      items: alphabetisation.items,
      bankQuestionCap: alphabetisation.bankQuestionCap,
    }
  }
  const lecture = tryGenerateLectureBatch(config.exerciseType, config.count, rng, difficulty)
  if (lecture) {
    return {
      title: fallbackTitle,
      instruction: lecture.instruction ?? type?.instruction ?? 'Complétez.',
      items: lecture.items,
    }
  }
  const phrase = tryGeneratePhraseBatch(
    config.exerciseType,
    config.count,
    rng,
    difficulty,
    config.verbGroup ?? 'er',
    config.phrasePolarity,
    config.phraseCategories,
    config.phraseImageLabels,
    config.phraseSentenceType,
    config.phraseVoice,
    config.phraseImageShownCategories,
  )
  if (phrase) {
    const libre =
      Array.isArray(config.phraseItems) &&
      config.phraseItems.length > 0
    return {
      title: fallbackTitle,
      instruction: libre
        ? (config.phraseInstruction ?? phrase.instruction ?? type?.instruction ?? 'Complétez.')
        : (phrase.instruction ?? type?.instruction ?? 'Complétez.'),
      items: libre ? config.phraseItems!.map(item => item.layout === 'phrase-images' ? { ...item, ...phraseImageWordFields(config.phraseImageLabels, config.phraseImageShownCategories) } : item) : phrase.items,
      bankQuestionCap: libre ? undefined : phrase.bankQuestionCap,
    }
  }
  const drawRoots = () => tryGenerateRootPractice(config.exerciseType, config.count, rng, config.numeracyVariant)
  const roots = drawRoots()
  if (roots) return { title: fallbackTitle, ...roots,
    items: limitBankResults(roots.items, values?.resultMax, () => drawRoots()!.items) }
  const priorities = tryGeneratePriorityPractice(config.exerciseType, config.count, rng, config.numeracyVariant, range)
  if (priorities) return { title: fallbackTitle, ...priorities }
  const proportions = tryGenerateProportionWorksheet(config.exerciseType, config.count, rng, config.numeracyVariant, config.numberLibre)
  if (proportions) return { title: fallbackTitle, items: proportions,
    instruction: config.exerciseType === PROPORTION_TABLE ? proportionTableInstruction(config.numeracyVariant) : type?.instruction ?? '' }
  const drawEquations = () => tryGenerateEquationWorksheet(config.exerciseType, config.count, rng, config.numeracyVariant, config.numberLibre ? range : undefined)
  const equations = drawEquations()
  if (equations) return { title: fallbackTitle, instruction: type?.instruction ?? '',
    items: limitBankResults(equations, values?.resultMax, () => drawEquations()!) }
  const drawAlgebra = () => tryGenerateAlgebraWorksheet(config.exerciseType, config.count, rng, config.numeracyVariant)
  const algebraWorksheet = drawAlgebra()
  if (algebraWorksheet) return { title: fallbackTitle, instruction: algebraWorksheet.instruction ?? type?.instruction ?? 'Calculez.',
    items: limitBankResults(algebraWorksheet.items, values?.resultMax, () => drawAlgebra()!.items) }
  const algebra = tryGenerateAlgebraBatch(config.exerciseType, config.count, rng, difficulty, range, config.numeracyVariant)
  if (algebra) {
    return {
      title: fallbackTitle,
      instruction: algebra.instruction ?? type?.instruction ?? 'Calculez.',
      items: algebra.items,
      givens: algebra.givens,
    }
  }
  const jeux = tryGenerateJeuxBatch(config.exerciseType, rng, {
    gameEntries: config.gameEntries,
    gameBackColor: config.gameBackColor,
    gameTopic: config.gameTopic,
    gameSeriesName: config.gameSeriesName,
    gameBorderId: config.gameBorderId,
    gameBorderRectoId:
      config.gameBorderRectoId !== undefined
        ? config.gameBorderRectoId
        : config.gameBorderId,
    gameBorderVersoId:
      config.gameBorderVersoId !== undefined
        ? config.gameBorderVersoId
        : config.gameBorderId,
    gameFontSize: config.gameFontSize,
    gameAlpha: config.gameAlpha,
  })
  if (jeux) {
    return {
      title: fallbackTitle,
      instruction: jeux.instruction,
      items: jeux.items,
    }
  }
  const calligraphie = tryGenerateCalligraphieBatch(
    config.exerciseType,
    config.calliText,
    config.calliFont,
    config.calliSize,
  )
  if (calligraphie) {
    return {
      title: fallbackTitle,
      instruction: calligraphie.instruction,
      items: calligraphie.items,
    }
  }
  const cfrOrder = config.exerciseType === 'tcm-cfr-ex03' && config.orderAscending != null
    ? `Écrivez les nombres ${config.orderAscending ? 'du plus petit au plus grand' : 'du plus grand au plus petit'}.`
    : null
  if (config.exerciseType === GRID_TRAILS || config.exerciseType === SNACK_TABLE) return {
    title: fallbackTitle,
    instruction: config.exerciseType === GRID_TRAILS && config.reperageVariant === 'damier' ? DAMIER_TRAIL_INSTRUCTION : '',
    items: config.exerciseType === GRID_TRAILS ? trailItems(config.count, rng, config.reperageVariant)
      : [snackItem(rng, config.reperageVariant)],
  }
  const numbers = numeracyItems(config.exerciseType, config.count, rng, config.numeracyVariant, config.sequenceIncrement,
    config.beamNumberCount, config.comparisonNumberCount, config.comparisonPlainNumbers, difficulty, values, config.decimalLineKnownCount)
  if (numbers) return { title: fallbackTitle, ...numbers }
  const isometry = isometryItems(config.exerciseType, config.count, rng, config.geometryWorkshopVariant, config.coordSymmetryAxis)
  if (isometry) return { title: fallbackTitle, ...isometry }
  const searchCounts = config.exerciseType === CIRCLE_SHAPE_WORKSHOP
    ? shapeSearchCounts(config.geometryWorkshopFigureCount, config.geometryWorkshopCorrectCount, config.geometryWorkshopDecoyCount) : undefined
  const workshop = geometryWorkshopItems(config.exerciseType, config.count, rng, config.geometryWorkshopVariant,
    config.geometryWorkshopFigureCount, searchCounts)
  if (workshop) return { title: fallbackTitle, ...workshop }
  const measurementWorkshop = measurementWorkshopItems(config.exerciseType, config.count, rng, difficulty,
    config.worksheetPaper === 'a5', config.geometryWorkshopFigureCount, range)
  if (measurementWorkshop) return { title: fallbackTitle, instruction: type?.instruction ?? '', items: measurementWorkshop }
  if (isShapeAnswerExercise(config.exerciseType)) return { title: fallbackTitle,
    instruction: shapeAnswerInstruction(config.exerciseType, config.shapeAnswerFormat),
    items: visualShapesItems(config.exerciseType, config.count, rng, config.shapeAnswerFormat, config.vocabularyShape),
  }
  // Le tirage des structures ne dépend pas de la graine de régénération du bloc.
  const fractionTemplateRng = config.exerciseType === FRACTION_PRIORITIES
    ? createRng(seed - (config.contentSeed ?? 0)) : undefined
  const practice = worksheetPracticeItems(config.exerciseType, config.count, rng, difficulty, range, config.numeracyVariant, fractionTemplateRng)
  if (practice) return {
    title: fallbackTitle,
    instruction: config.exerciseType === NUMBER_CROSSWORDS ? numberCrosswordInstruction(practice[0]?.worksheetPractice?.numberCrossword?.color)
      : config.exerciseType === FRACTION_STRIPS ? fractionStripInstruction(config.numeracyVariant)
      : config.exerciseType === DECIMAL_SURFACES ? decimalSurfaceInstruction(config.numeracyVariant)
        : isPercentagePractice(config.exerciseType) ? percentagePracticeInstruction(config.exerciseType, config.numeracyVariant)
          : isPowerPractice(config.exerciseType) ? powerPracticeInstruction(config.exerciseType, config.numeracyVariant)
            : isOperationPropertyPractice(config.exerciseType) ? operationPropertyInstruction(config.exerciseType, config.numeracyVariant)
              : type?.instruction ?? '',
    items: practice,
  }
  const charts = readingChartItems(config.exerciseType, config.count, rng, config.numeracyVariant)
  if (charts) return { title: fallbackTitle, items: charts, instruction: isChartPractice(config.exerciseType)
    ? chartPracticeInstruction(config.exerciseType, config.numeracyVariant) : type?.instruction ?? '' }
  const falc = falcProblemItems(config.exerciseType, config.count, difficulty, rng)
  if (falc) return { title: fallbackTitle, instruction: type?.instruction ?? '', items: falc }
  const mental = mentalPracticeItems(config, difficulty, rng, range)
  if (mental) return { title: fallbackTitle, instruction: type?.instruction ?? '', items: mental }
  if (config.numberLibre && config.topic === 'relatifs' && worksheetValueError(config)) {
    return { title: fallbackTitle, instruction: type?.instruction ?? '', items: [noWorksheetValues()] }
  }
  const generationType = decimalBoundsExerciseType(arithmeticVariantExerciseType(config.exerciseType, config.numeracyVariant), config.numeracyVariant)
  const generated = generateItems(
    generationType,
    Math.min(config.count, type?.maxCount ?? config.count),
    rng,
    difficulty,
    range,
    config.quadLibre ? config.quadShapes : undefined,
    worksheetSeed,
    config.orderAscending,
    { geometryWorkshopVariant: config.geometryWorkshopVariant, coordRange: config.coordRange, coordUnitSquares: config.coordUnitSquares, countingFrenchCase: config.countingFrenchCase,
      countingCollectionTemplate: config.countingCollectionTemplate,
      countingCollectionQuantities: config.countingCollectionQuantities,
      numberDrawingMode: config.numberDrawingMode,
      numberDrawingTemplateId: config.numberDrawingTemplateId,
      beeColumns: config.beeColumns, beeRows: config.beeRows,
      subtractionPathColumns: config.subtractionPathColumns, subtractionPathRows: config.subtractionPathRows,
      keyCount: config.keyCount, doorCount: config.doorCount, doorDecoyCount: config.doorDecoyCount,
      feederBagCount: config.feederBagCount, feederDecoyCount: config.feederDecoyCount,
      blackjackTarget: config.blackjackTarget, blackjackCards: config.blackjackCards,
      additionMentalVariant: config.additionMentalVariant,
      numeracyVariant: config.numeracyVariant,
      solidPlanPiles: config.solidPlanPiles,
      parkPerimeterScene: config.parkPerimeterScene,
      townMapScene: config.townMapScene,
      townMapQuestionCount: config.townMapQuestionCount,
      townMapQuestionTypes: config.townMapQuestionTypes,
      divisionWithRemainder: config.divisionWithRemainder,
      repeatedAdditionCardCount: config.repeatedAdditionCardCount,
      additionColumnVariant: config.additionColumnVariant,
      additionTableVariant: config.additionTableVariant,
      pyramidLevels: config.pyramidLevels, pyramidVariant: config.pyramidVariant,
      propertyShapes: config.propertyShapes, targetShape: config.targetShape, figureCompletionVariant: config.figureCompletionVariant, diceOutcome: config.diceOutcome, chainLoopCount: config.chainLoopCount, bubbleCount: config.bubbleCount, bubbleTarget: config.bubbleTarget, fishingRodCount: config.fishingRodCount, lineTermCount: config.lineTermCount, lineRoundPair: config.lineRoundPair,
      realMap: { planId: config.realMapId, columns: config.realMapColumns, rows: config.realMapRows,
        notation: config.realMapNotation, questionCount: config.realMapQuestionCount, questionSelection: config.realMapQuestionSelection } },
  )
  const plainDecomposition = config.exerciseType === NUMBER_DECOMPOSITION && config.numeracyVariant === 'ligne'
  const instructionType = config.exerciseType === SIDE_VIEW && config.numeracyVariant === 'dessus' ? TOP_VIEW
    : config.exerciseType === COMPLETE_SOLID_PLAN && config.numeracyVariant === 'dessiner' ? ASSEMBLE_SOLID_PLAN
      : config.exerciseType === PERIMETER_CIRCLE && config.numeracyVariant === 'rayon' ? PERIMETER_CIRCLE_RADIUS
      : config.exerciseType
  const compareOperations = comparisonOperations(config.exerciseType)
  const comparisonFormat = supportsComparisonAnswerFormat(config.exerciseType)
  const compareLine = comparisonFormat && config.numeracyVariant !== 'pastilles'
  const arithmeticInstruction = config.exerciseType === PERCENTAGE_NOTION
    ? percentageNotionInstruction(config.numeracyVariant)
    : config.exerciseType === COMMON_NUMBER_LISTS
    ? config.numeracyVariant === 'diviseurs'
      ? 'Écrivez les diviseurs de chaque nombre dans l’ordre croissant, puis indiquez le PGDC.'
      : 'Écrivez les premiers multiples positifs de chaque nombre dans l’ordre croissant, puis indiquez le PPMC.'
    : config.exerciseType === pictureMathTypes.chocolateDivision
    ? chocolateDivisionInstruction(config.divisionWithRemainder)
    : isOperationTable(config.exerciseType)
    ? operationTableVariants(config.exerciseType)[additionTableVariant(config.additionTableVariant)].instruction
    : generationType !== config.exerciseType ? exerciseTypeById[generationType]?.instruction
    : isSchoolColumn(config.exerciseType)
      ? schoolColumnVariants(config.exerciseType)[config.additionColumnVariant === 'a-poser' ? 'a-poser' : 'poses'].instruction
    : compareOperations
      ? compareLine ? type?.instruction
        : `Comparez les ${config.exerciseType === 'addition-comparer' ? 'sommes' : 'différences'}. Entourez le bon symbole.`
      : undefined
  const perimeterMarks = config.exerciseType === PERIMETER_MISSING &&
    (config.numeracyVariant === 'polygone' || config.numeracyVariant === 'mixte')
  const defaultInstruction = exerciseTypeById[instructionType]?.instruction
  return {
    title: fallbackTitle,
    instruction: perimeterMarks ? `${defaultInstruction}\nLes côtés qui portent les mêmes marques ont la même longueur.`
      : arithmeticInstruction ?? (config.exerciseType === SUM_BUBBLES
      ? `Colorie toutes les bulles qui font ${bubbleTarget(config.bubbleTarget)}.`
      : isMentalArithmetic(config.exerciseType)
        ? mentalArithmeticSettings(config.exerciseType, config.additionMentalVariant).instruction
      : config.exerciseType === pictureMathTypes.pyramid && config.pyramidVariant === 'trous'
        ? 'Additionne les deux nombres du dessous pour trouver celui du dessus. Si un nombre du dessous manque, soustrais l’autre nombre. Complète les cases vides.'
      : config.exerciseType === pictureMathTypes.productPyramid && config.pyramidVariant === 'trous'
        ? 'Multipliez les deux nombres du dessous pour trouver celui du dessus. Si un nombre du dessous manque, divisez le nombre du dessus par le nombre connu. Complétez les cases vides.'
      : comparisonFormat
      ? compareLine ? 'Comparez et écrivez <, = ou >.' : 'Entourez le bon symbole.'
      : config.exerciseType === DICE_TOTALS && config.diceOutcome === 'loses'
        ? 'Tina joue avec Ali. Elle perd toujours. Complète les dés.'
        : config.exerciseType === SHAPE_REASONS
          ? `Cherche les propriétés d’un ${TARGET_SHAPES[config.targetShape ?? 'square']}. Pour chaque figure, écris une propriété qui manque.`
          : plainDecomposition ? 'Décompose chaque nombre.\nExemple : 2 345 = 2 000 + 300 + 40 + 5.'
          : cfrOrder ?? defaultInstruction ?? 'Calculez, complète ou simplifiez chaque expression.'),
    items: compareLine
      ? generated.map((item) => ({ ...item, cscTask: { kind: 'compare-line' as const } }))
      : plainDecomposition ? generated.map(item => ({ ...item, cscTask: { kind: 'place-plain' as const } }))
      : generated,
  }
}

/** Valeurs des lettres depuis les items libre TPM ex. 33 (évaluer). */
function givensFromEvaluerLibre(items: MathItem[]): AlgebraGiven[] | undefined {
  const it = items.find(
    (item) => item.labels?.includes('evaluer') && item.unknowns && item.unknowns.length > 0,
  )
  if (!it?.unknowns || !it.problemVars) return undefined
  const givens = it.unknowns
    .map((letter) => {
      const value = it.problemVars![letter]
      return value == null ? null : { letter, value }
    })
    .filter((g): g is AlgebraGiven => g != null)
  return givens.length > 0 ? givens : undefined
}

/** Page « Informations » d’un test (TPM / CFR / CSC / TPF / TCF) : ni numéro d’exercice ni points. */
function isInfoPageType(typeId: string): boolean {
  return (
    typeId === 'tpm-consignes' ||
    isTcmCfrConsignesType(typeId) ||
    isTcmCscConsignesType(typeId) ||
    isTcfConsignesType(typeId)
  )
}

function isUnnumberedExercise(typeId: string): boolean {
  return [COMPLETE_GRID_SQUARES, MOSAIC_WORKSHOP, POINT_CLOUD_WORKSHOP, COPY_FIGURES_WORKSHOP,
    PETANQUE, BEACH, measurementTypes.weights, countingTypes.french, countingTypes.matching].includes(typeId) ||
    isInfoPageType(typeId)
}

export function buildPage(
  input: PageConfig,
  seed: number,
  startExercise = 1,
  worksheetSeed = seed,
  logistiqueEvaluation = true,
  soutienSources = collectSoutienWords([input], seed),
  activityCache?: ActivityPageCache,
): WorksheetPage {
  const page = input.domain === 'vie-scolaire' ? normalizeSchoolPage(input) : input
  const activityParts = pageActivityParts(page, seed, activityCache)
  let exerciseCursor = startExercise
  const built: WorksheetBlock[] = activityParts.map(({ block, sourceIndex, documentIndex }, index) => {
    const sourceDomain = fleSourceDomain(page.domain, block.exerciseType)
    const source = soutienSources.get(soutienSourceKey(page, block.exerciseType))
    const soutienSourceWords = source && {
      ...(source.type1 && { soutienType1Words: [...source.type1] }),
      ...(source.type5 && { soutienType5Words: Object.keys(source.type5), soutienType5Articles: source.type5 }),
      soutienExcludeWords: [...(source.type1 ?? []), ...Object.keys(source.type5 ?? {})],
    }
    const single = { ...pageAsConfig(page, block), ...soutienSourceWords }
    if (!logistiqueEvaluation && isLogistiqueDomain(page.domain) && page.domain !== LOGISTIQUE_EVALUATION_DOMAIN) {
      single.logistiqueSelection = undefined
      single.logistiqueEvaluation = undefined
    }
    const activitySeed = seed + (sourceIndex + (documentIndex ?? 0)) * BLOCK_SEED_STEP + (block.contentSeed ?? 0)
    const start = exerciseCursor
    const previous = activityCache?.previous?.activities[index]
    const partFields = documentIndex === undefined && sourceIndex === index ? {}
      : { sourceBlockIndex: sourceIndex, sourceDocumentIndex: documentIndex }
    if (activityCache && previous && previous.seed === activitySeed && previous.worksheetSeed === worksheetSeed &&
        previous.start === start && previous.result.sourceBlockIndex === partFields.sourceBlockIndex &&
        previous.result.sourceDocumentIndex === documentIndex &&
        sameWorksheetData(previous.block, block) && sameActivityInput(previous.input, single)) {
      exerciseCursor = previous.end
      activityCache.activities.push(previous)
      return previous.result
    }
    const result = activityCache?.findDraw(single, activitySeed) ?? buildSingleBlock(single, activitySeed, worksheetSeed)
    const logistics = logistiqueTypeForDomain(block.exerciseType, page.domain)
    const logisticsQuestions = Boolean(logistics) && !isLogistiqueReferenceType(block.exerciseType)
    const isMathTheory = Boolean(mathTheoryTopic(block.exerciseType))
    const isTopicGlossary = isMathTopicGlossary(block.exerciseType)
    const isTheory = Boolean(result.items[0]?.flePage) || isMathTheory || isLogistiqueReferenceType(block.exerciseType) || isGrammarTheoryType(block.exerciseType) || isGrammaireTheoryType(block.exerciseType) || isSocieteTheoryType(block.exerciseType) || isVieScolaireTheoryType(block.exerciseType) || isSanteTheoryType(block.exerciseType)
    const isJeux = block.exerciseType.startsWith('jeux-')
    const isTpmConsignes = isInfoPageType(block.exerciseType)
    const cfrSupport = result.items[0]?.tcf
    const structuredCfrReading = page.domain === 'tcf-cfr' && cfrSupport?.kind === 'support' &&
      cfrSupport.exercise.competence === 'CE' && (cfrMatchingFor(cfrSupport.exercise) || cfrReadingPair(cfrSupport.exercise))
    // Une feuille « suite » ne doit pas figer seulement sa tranche : sinon le mode
    // libre efface la page des premières questions.
    const libreIsPartialSlice =
      result.items.some(item => item.tcf || item.grammarCoTrueFalse || item.metroMapHidden) &&
      Boolean(block.tcfPageBreakAfter?.some((on, i) => on && i < result.items.length - 1) || block.tcfQuestionPageBreakBefore?.some(index => index > 1)) &&
      Array.isArray(block.libreItems) &&
      block.libreItems.length > 0 &&
      block.libreItems.length < result.items.length
    const comparisonFormat = supportsComparisonAnswerFormat(block.exerciseType)
    const comparisonUsesLine = block.numeracyVariant !== 'pastilles'
    const savedInstruction = isTheory ? block.libreInstruction : removePrintScaleInstruction(block.libreInstruction)
    const oldSuperpositionInstruction = block.exerciseType === SUPERPOSITION_WORKSHOP &&
      /^(?:Entoure les figures rouges que tu dois retourner|Entoure les figures rouges que tu peux superposer)|Alignez aussi les repères 1 et 2\./u.test(savedInstruction ?? '')
    const legacyEqualResults = block.exerciseType === DECIMAL_EQUAL_RESULTS && block.libreItems?.length &&
      block.libreItems.every(item => !item.worksheetPractice?.equalResults)
    const outdatedInstruction =
      oldSuperpositionInstruction ||
      block.exerciseType === 'perimetres-composees' && savedInstruction?.includes('Pour les contours à pas, les petits traits séparent les pas.') ||
      block.exerciseType === 'conversions-volume-capacite' &&
        savedInstruction === 'Utilisez les équivalences entre volumes et capacités pour convertir chaque quantité.' ||
      block.exerciseType === MEASURE_SEGMENTS &&
        /^(?:Utilisez? une règle\.|Utilisez une règle et mesurez chaque segment en (?:cm|mm)\.)?$/u.test(savedInstruction ?? '') ||
      block.exerciseType === TRACE_SEGMENTS &&
        /^Commencez? chaque segment au point donné\.$/u.test(savedInstruction ?? '') ||
      block.exerciseType === POINTS_ON_LINES && savedInstruction === 'Place les points à la bonne distance.' ||
      block.exerciseType === FLOORBOARD_PUZZLE && /^Mesurez? les longueurs avec une règle\.$/u.test(savedInstruction ?? '') ||
      block.exerciseType === PETANQUE && /^Le petit point rouge est le cochonnet\./u.test(savedInstruction ?? '') ||
      block.exerciseType === BEACH && /^Mesurez? chaque distance entre les deux points noirs\.\s+Écri(?:s|vez) les lettres dans l[’']ordre/u.test(savedInstruction ?? '') ||
      block.exerciseType === BROKEN_LINES && /^Comparez? les longueurs des trajets\.$/u.test(savedInstruction ?? '') ||
      block.exerciseType === BALANCE_WEIGHTS && ['Observez la balance.', 'Observez la balance. Lisez les masses des poids en grammes.'].includes(savedInstruction ?? '') ||
      block.exerciseType === measurementTypes.weights &&
        /^Lis(?:ez)? les indices\. Classez? les formes de la plus lourde à la plus légère\. Écri(?:s|vez) le rang sous chaque forme\.$/u.test(savedInstruction ?? '') ||
      block.exerciseType === MEASURE_UNIT_STRIP &&
        /^(?:Reportez? la longueur de la bande colorée\.)?$/u.test(savedInstruction?.trim() ?? '') ||
      block.exerciseType === geometryPractice.units &&
        savedInstruction === 'Comparez les deux bandes. Comptez les unités de chaque taille.' ||
      block.exerciseType === MEASUREMENT_RULER &&
        savedInstruction === 'Lisez la règle dessinée. Calculez la longueur de chaque segment.' ||
      block.exerciseType === reperageExercises.missingArrow &&
        savedInstruction === 'Suivez les flèches du départ à l’arrivée. Corrigez la flèche soulignée. Entourez la flèche manquante.' ||
      block.exerciseType === OBLIQUE_GRID &&
        savedInstruction === 'Suivez la colonne qui part de la lettre. Cherchez la ligne qui porte le numéro.' ||
      block.exerciseType === CIRCULAR_GRID && (
        savedInstruction === 'Lisez la lettre de la branche et le numéro du cercle.' ||
        savedInstruction === 'Suivez la ligne de la lettre. Arrêtez-vous au cercle qui porte le numéro.'
      ) ||
      block.exerciseType === REAL_MAP_TYPE && savedInstruction === 'Regardez le plan, puis répondez aux questions.' ||
      block.exerciseType === geometryPractice.coordinates && savedInstruction === 'Partez de 0. Lisez l’axe horizontal, puis l’axe vertical.' ||
      block.exerciseType === reperageExercises.quadrants && savedInstruction === 'Situez chaque point. Entourez la réponse qui convient.' ||
      block.exerciseType === GRID_TRAILS && block.reperageVariant === 'damier' && savedInstruction === '' ||
      block.exerciseType === reperageExercises.positions && (
        savedInstruction === 'Observez les objets. Entourez le nom de l’objet demandé.' ||
        savedInstruction === positionSceneInstruction('image') || savedInstruction === positionSceneInstruction('phrase') ||
        savedInstruction === 'Observez chaque image. Répondez par une phrase.' ||
        savedInstruction === 'Observez chaque image. Pour chaque question, cochez une réponse.'
      ) ||
      isShapeAnswerExercise(block.exerciseType) && (
        (Object.keys(SHAPE_ANSWER_FORMATS) as ShapeAnswerFormat[]).some(format =>
          savedInstruction === shapeAnswerInstruction(block.exerciseType, format)) ||
        isLegacyShapeAnswerInstruction(block.exerciseType, savedInstruction) ||
        block.exerciseType === OBJECT_SHAPES &&
        savedInstruction === 'Observez la partie indiquée sur chaque objet. Cochez la figure qui correspond à son contour.'
      ) ||
      block.exerciseType === DECIMAL_EQUAL_RESULTS && !legacyEqualResults && savedInstruction === LEGACY_EQUAL_RESULTS_INSTRUCTION ||
      block.exerciseType === 'multiples-reconnaitre' && savedInstruction === 'Entourez « Oui » ou « Non ».' ||
      block.exerciseType === pictureMathTypes.productPyramid && /^Écri(?:s|vez) dans chaque alvéole le produit des deux nombres juste en dessous\.$/.test(savedInstruction ?? '') ||
      block.exerciseType === CROSSED_NUMBERS && ['Le produit de chaque ligne se lit à droite. Le produit de chaque colonne se lit en bas.',
        'Utilisez une fois chacun des nombres proposés.'].includes(savedInstruction ?? '') ||
      block.exerciseType === ESTIMATE_PRODUCTS_ON_TRACK &&
        /^Place(?:z)? chaque lettre près de la valeur du produit\. Vérifie(?:z)? ensuite par le calcul\.$/u.test(savedInstruction ?? '') ||
      block.exerciseType === mentalTypes.closestProducts && savedInstruction === PREVIOUS_ORGANISED_PRODUCTS_INSTRUCTION ||
      block.exerciseType === PRODUCT_MOSAIC && ['Calcule dans chaque case. Respecte la limite donnée pour colorier.',
        'Calcule chaque produit. Colorie la case selon la légende.'].includes(savedInstruction ?? '') ||
      result.items.some(item => item.worksheetPractice?.priority) &&
        savedInstruction === 'Dans chaque case où des flèches arrivent, écris la somme des nombres indiqués par ces flèches.' ||
      block.exerciseType === FISHING_MULTIPLICATION &&
        savedInstruction === 'Relie chaque calcul à son résultat. Si le résultat manque, laisse le calcul sans trait.' ||
      block.exerciseType === ILLUSTRATED_DIVISION && block.numeracyVariant === 'glaces' &&
        /^Lisez le nombre de boules de glace sur le pot\.\s+Comptez les boules dans la coupe\.\s+Calculez combien de coupes identiques vous pouvez servir\.(?:\s+Indiquez combien de boules restent\.)?$/u.test(savedInstruction ?? '') ||
      block.exerciseType === pictureMathTypes.chocolateDivision &&
        /^Lisez combien de carrés de chocolat l’adolescente veut manger\.\s+Comptez les carrés d’une plaque\.\s+Calculez combien de plaques entières elle peut prendre\.(?:\s+Indiquez combien de carrés elle doit prendre en plus\.)?$/u.test(savedInstruction ?? '') ||
      block.exerciseType === mentalTypes.butterfly && (
        savedInstruction === 'Calcule chaque multiplication. Colorie la fleur qui porte son résultat avec la même couleur. Tu peux aussi écrire la lettre sur la fleur.' ||
        /^Coloriez chaque fleur avec la couleur du papillon qui porte le même résultat\.\s+Laissez les autres fleurs blanches\.$/u.test(savedInstruction ?? '')
      ) ||
      savedInstruction === 'Coloriez la pastille correcte.' && block.exerciseType.endsWith('-comparer') ||
      savedInstruction === 'Entourez le bon symbole.' && comparisonFormat && comparisonUsesLine ||
      savedInstruction === 'Le nombre indique combien de noix contient chaque sac. Lis la phrase. Entoure tous les sacs qui conviennent.' &&
        block.exerciseType === comparisonTypes.bags ||
      savedInstruction === 'Lis les nombres proposés. Pour chaque carte, écris les nombres dans les cases qui conviennent. Écris les autres dans la dernière case. Quel joueur place le plus de nombres ?' &&
        block.exerciseType === comparisonTypes.lotto ||
      block.exerciseType === BAG_SUBTRACT && (
        savedInstruction === 'Compte les objets au départ. Enlève les objets entourés. Compte les objets qui restent. Écris la soustraction.' ||
        savedInstruction === 'Lisez le nombre dans le sac. Comptez les objets dans le cadre. Soustrayez-les du total. Écrivez le résultat.'
      ) ||
      block.exerciseType === CALCULATION_CHAIN && (
        savedInstruction === 'Suis les flèches. Fais le calcul. Écris chaque résultat dans la case suivante.' ||
        savedInstruction === 'Suivez les flèches. Effectuez chaque calcul. Écrivez le résultat dans la boucle suivante.'
      ) ||
      block.exerciseType === MOSAIC_WORKSHOP &&
        block.libreItems?.some(item => item.geometryWorkshop && !isSimpleColoringMosaic(item.geometryWorkshop)) &&
        /^Colorie(?:z)? les carrés en [^\n]+\nColorie(?:z)? les autres rectangles en [^\n]+\nColorie(?:z)? les triangles en [^\n]+$/u.test(savedInstruction ?? '') ||
      block.exerciseType === POINT_CLOUD_WORKSHOP && /^Relie (?:des points pour trouver tous les carrés|quatre points pour dessiner un rectangle)/u.test(savedInstruction ?? '') ||
      block.exerciseType === pictureMathTypes.paths &&
        savedInstruction === 'Calcule les soustractions. Lis le nombre sous chaque animal. Colorie son chemin jusqu’à son petit. Utilise une couleur différente pour chaque animal.'
    const libre =
      block.exerciseType !== CFR_PLAN_TYPE && !structuredCfrReading && block.exerciseType !== TCF_REGLEMENT_TYPE && !libreIsPartialSlice &&
      Array.isArray(block.libreItems) && (logisticsQuestions || block.libreItems.length > 0)
        ? {
            items: block.libreItems,
            instruction: outdatedInstruction ? result.instruction : savedInstruction ??
              (legacyEqualResults ? LEGACY_EQUAL_RESULTS_INSTRUCTION : result.instruction),
          }
        : null
    const hasStandaloneQuestions = logisticsQuestions && result.items.length === 0 &&
      libre?.items.some((item) => item.logistiqueLocalModule ||
        single.logistiqueEvaluation?.story && isLogistiqueStoryQuestion(item.logistiqueSource?.revision)) &&
      validLogistiquePages([single])
    const colorBeams = colorBeamsVariant(block.exerciseType, block.numeracyVariant)
    const comparisonVariant = comparisonWorkshopVariant(block.exerciseType, block.numeracyVariant)
    const combineDigits = comparisonVariant === 'combine'
    const frogColoring = comparisonVariant === 'grenouilles'
    const commonComparisonInstruction = colorBeams || ['entre', 'classer', 'ranger', 'extremes'].includes(comparisonVariant ?? '')
    const selectedItems = isLogistiqueDomain(page.domain) && result.items.length === 0 && !hasStandaloneQuestions
      ? result.items : block.exerciseType === COUNT_COLLECTIONS && libre?.items
        ? groupCountingCollectionSupports(libre.items).map((item, index) => {
          const saved = item.countingCase
          const fresh = result.items[index]?.countingCase
          if (!saved || saved.recipes || !fresh?.recipes || saved.id !== fresh.id || saved.panels.length !== fresh.panels.length) return item
          return { ...item, countingCase: { ...saved, recipes: fresh.recipes, linkedPanel: fresh.linkedPanel } }
        }) : colorBeams && libre?.items
          ? result.items.map((item, index) => {
            const frozen = libre.items[index]
            const oldDisc = frozen?.numberWorkshop
            const newDisc = item.numberWorkshop
            if (oldDisc?.kind !== 'group' || !oldDisc.circle || newDisc?.kind !== 'group') return item
            const numberWorkshop = oldDisc.beamPalette ? { ...oldDisc, beamPalette: newDisc.beamPalette } : {
              ...oldDisc, options: oldDisc.options.map(option => ({
                ...option, color: option.pair == null ? option.color : newDisc.beamPalette?.[option.pair],
              })),
            }
            return { ...frozen, hideItemNumber: true, numberWorkshop }
          }) : normalizeIntervalItems(block.exerciseType, libre?.items ?? result.items)
    const needsPyramidExample = isPicturePyramid(block.exerciseType) &&
      !selectedItems.some(item => item.pictureMath?.kind === 'pyramid' && item.pictureMath.example)
    const integerTrack = isIntegerTrackPractice(block.exerciseType)
    const multiplicationPictures = isMultiplicationPicturePractice(block.exerciseType)
    const columnGrid = hasAdjustableColumnGrid(block.exerciseType)
    const colorIntervals = isNumberLineWorkshop(block.exerciseType) && block.numeracyVariant === 'intervalles'
    const rawItems = isSingleMeasurementScene(block.exerciseType) && result.items[0]
      ? [measurementSceneItem(selectedItems[0], result.items[0], block.count)]
      : block.exerciseType === SYMMETRY_WORKSHOP && libre ? expandSavedSymmetryCards(selectedItems)
      : columnGrid ? resizeColumnGrids(selectedItems, columnGridColumns(block.additionColumnDigits, block.exerciseType))
      : isColumnDivision(block.exerciseType) ? normalizeDivisionLayouts(selectedItems, COLUMN_DIVISION_GRID_DIGITS, COLUMN_DIVIDEND_GRID_DIGITS)
      : isDecimalColumnDivision(block.exerciseType) ? normalizeDivisionLayouts(libre ? selectedItems.map((item, index) =>
        restoreDecimalColumnDivision(item) ?? {
          ...(result.items[index] ?? result.items[0] ?? noWorksheetValues()),
          libreId: item.libreId, libreLocked: item.libreLocked, points: item.points,
        }) : selectedItems, 1, COLUMN_DIVIDEND_GRID_DIGITS)
      : block.exerciseType === mentalTypes.butterfly ? selectedItems.slice(0, 1).map(item => {
        const practice = item.mentalPractice
        if (practice?.kind === 'butterflies') {
          const flowers = butterflyFlowerProducts(practice.flowers)
          const correct = flowers.filter(({ total }) => practice.targets.includes(total)).length
          if (correct === butterflyFlowerCount(block.butterflyFlowerCount) &&
              flowers.length - correct === butterflyDecoyCount(block.butterflyDecoyCount)) {
            return { ...item, mentalPractice: { ...practice, flowers } }
          }
        }
        return result.items[0] ? { ...result.items[0], libreId: item.libreId, libreLocked: item.libreLocked, points: item.points } : item
      })
      : isFishingPractice(block.exerciseType) ? selectedItems.slice(0, 1).map(item =>
        block.exerciseType === FISHING_MULTIPLICATION && item.illustratedArithmetic?.kind !== 'fishing' && result.items[0]
          ? { ...result.items[0], libreId: item.libreId, libreLocked: item.libreLocked, points: item.points } : item)
      : block.exerciseType === FLOORBOARD_PUZZLE ? selectedItems.slice(0, 1).map(item => {
        const generated = result.items[0]?.measurementWorkshop
        if (!generated || item.measurementWorkshop?.width === generated.width && item.measurementWorkshop.height === generated.height &&
            item.measurementWorkshop.floorboardPuzzle) return item
        const saved = item.measurementWorkshop?.floorboardPuzzle
        const measurementWorkshop = saved ? buildFloorboardPuzzle({ ...saved, compact: page.worksheetPaper === 'a5' }) : generated
        return { ...item, measurementWorkshop, answer: measurementWorkshop.questions[0]!.solution }
      })
      : multiplicationPictures ? selectedItems.slice(0, MULTIPLICATION_PICTURE_QUESTION_LIMIT)
      : isClosestResultPractice(block.exerciseType) ? closestResultItems(selectedItems, result.items, block.count, block.closestDecoyCount)
      : integerTrack || isArithmeticMosaic(block.exerciseType) ? selectedItems.map((item, i) => {
        const generated = result.items[i % result.items.length]
        const track = item.worksheetPractice?.track
        const mosaic = item.worksheetPractice?.mosaic
        const current = integerTrack ? track && item.worksheetPractice?.compactTrack &&
          [track.start, track.end, track.step, ...track.points.map(({ at }) => at), ...track.labels.map(({ at }) => at)].every(Number.isInteger)
          : mosaic && 'middle' in mosaic && mosaic.middle !== undefined
        return !current && generated
          ? { ...generated, libreId: item.libreId, libreLocked: item.libreLocked, points: item.points }
          : item
      })
      : needsPyramidExample ? [...result.items.slice(0, 1), ...selectedItems] : selectedItems
    const sheepOnly = rawItems.length > 0 && rawItems.every(item => item.countingCase?.id === 'moutons')
    const documentOnly = result.document && rawItems.length === 0
    const numbered = !documentOnly && !rawItems.some((item) => item.soundMemo) && !isTheory && !isTopicGlossary && !isJeux && !sheepOnly && !isUnnumberedExercise(block.exerciseType) && block.exerciseNo !== 0
    const exerciseIndex = numbered ? block.exerciseNo ?? exerciseCursor : 0
    if (numbered) exerciseCursor = Math.max(exerciseCursor, exerciseIndex + activityNumberSpan(block.exerciseType, rawItems))
    const glossaryBank = mathGlossaryBank(block.exerciseType)
    const alphaKind = page.domain === 'alphabetisation' ? parseAlphaType(block.exerciseType)?.kind : undefined
    const blockGenerationSeed = activitySeed
    const displayedItems = block.exerciseType === FORMES_VOCABULARY && libre
      ? rawItems.filter(({ glossary }) => {
        const sourceId = glossary?.sourceId ?? glossary?.figure.split('/').at(-1)
        return sourceId == null || !excludedShapeVocabularyIds.has(sourceId)
      })
      : rawItems
    const firstWorkshop = displayedItems[0]?.measurementWorkshop
    const sharedUnitLengths = block.exerciseType === geometryPractice.units && firstWorkshop
      ? twoUnitWorkshopData(firstWorkshop)?.lengths : undefined
    const coordinateChoiceBoard = block.exerciseType === geometryPractice.coordinates || block.exerciseType === reperageExercises.quadrants
    const items = (coordinateChoiceBoard ? result.items.map((generated, index) => restoreQuadrantBoard(generated, displayedItems[index]))
      : [SNACK_TABLE, reperageExercises.positions].includes(block.exerciseType)
      ? displayedItems.slice(0, 1) : displayedItems).map<MathItem>((originalItem, index) => {
      if (block.exerciseType === 'perimetres-composees' && originalItem.compositeScene) {
        const scene = originalItem.compositeScene
        if ((!originalItem.hideItemNumber || !scene.labels.length) && originalItem.compositeTemplate !== undefined) {
          const replacement = compositeTemplateItem(originalItem.compositeTemplate, createRng(blockGenerationSeed + index), block.difficulty)
          if (replacement && !scene.labels.length) return { ...originalItem, ...replacement }
          // Reprendre uniquement les positions des cotes, en conservant les valeurs de la fiche enregistrée.
          const model = replacement?.compositeScene
          if (model?.outline === scene.outline && model.labels.length === scene.labels.length && model.labels.some(l => l.dimension)) {
            const labels = model.labels.map((label, i) => ({ ...label, text: scene.labels[i]!.text }))
            originalItem = { ...originalItem, compositeScene: { ...scene, labels, helpers: model.helpers } }
          }
        }
        originalItem = { ...originalItem, hideItemNumber: true }
      }
      if (originalItem.conversionPractice?.kind === 'bridge' && originalItem.layout === 'text') {
        return { ...originalItem, ...conversionPracticeItem(originalItem.conversionPractice) }
      }
      if (block.exerciseType === reperageExercises.missingArrow && originalItem.reperageVisual?.kind === 'arrows') {
        if (originalItem.reperageVisual.steps.length !== 8) return result.items[index] ?? originalItem
        return { ...originalItem, hideItemNumber: true }
      }
      if (block.exerciseType === GRID_TRAILS && originalItem.trail) {
        const { variant, cells, width, height, steps } = originalItem.trail
        const end = cells.at(-1)
        if (variant === 'pirate' && (!end || end[0] <= 0 || end[0] >= width || end[1] <= 0 || end[1] >= height || steps.length < trailLimits.arrows[0])) {
          return { ...originalItem, ...result.items[index], hideItemNumber: true }
        }
        return { ...originalItem, hideItemNumber: true }
      }
      if (block.exerciseType === SNACK_TABLE) return { ...originalItem, hideItemNumber: true }
      if (block.exerciseType === OBLIQUE_GRID || block.exerciseType === CIRCULAR_GRID) {
        const current = originalItem.spatialReasoning
        const fresh = result.items[index]?.spatialReasoning
        if (current?.kind === 'grid' && fresh?.kind === 'grid') {
          if ((block.coordReadCount !== undefined || block.coordPlaceCount !== undefined) &&
            (current.read.length < fresh.read.length || current.place.length < fresh.place.length)) {
            return { ...originalItem, ...result.items[index]! }
          }
          const read = current.read.slice(0, fresh.read.length)
          const place = current.place.slice(0, fresh.place.length)
          const marks = [...read, ...place]
          if (marks.some(mark => mark.x >= fresh.columns || mark.y >= fresh.rows)) {
            return { ...originalItem, ...result.items[index]! }
          }
          return { ...originalItem, spatialReasoning: { ...fresh, read, place }, answer: gridMarksAnswer(marks) }
        }
      }
      if (block.exerciseType === MEASUREMENT_RULER && originalItem.rulerSegment && !originalItem.rulerSegment.unit) {
        const unit = originalItem.prompt?.includes('en mm.') || originalItem.answer.endsWith(' mm.') ? 'mm' : 'cm'
        const oldPrompt = /^(?:Lisez les graduations sous les deux points\.\s+Calculez|Écrivez) la longueur (?:du segment )?en (?:cm|mm)\.$/u
        originalItem = { ...originalItem, rulerSegment: { ...originalItem.rulerSegment, unit },
          prompt: oldPrompt.test(originalItem.prompt ?? '') ? undefined : originalItem.prompt }
      }
      if (block.exerciseType === reperageExercises.positions) {
        const visual = originalItem.reperageVisual
        if (libre && visual?.kind === 'position-scene' && !block.positionSceneSelection?.scene) {
          const selection = { ...block.positionSceneSelection, questionIds: block.positionSceneSelection?.questionIds ?? visual.questionIds }
          return { ...originalItem, ...positionSceneItem(visual.id, createRng(blockGenerationSeed),
            block.shapeAnswerFormat ?? 'image', block.count, selection), prompt: undefined, options: undefined }
        }
        return { ...originalItem, ...result.items[0], prompt: undefined, options: undefined }
      }
      const shapePractice = originalItem.worksheetPractice?.visualShapes
      if (isShapeAnswerExercise(block.exerciseType) && shapePractice && shapePractice.kind !== 'assembly') {
        const visualShapes = withShapeAnswerFormat(shapePractice, block.shapeAnswerFormat ?? defaultShapeAnswerFormat(block.exerciseType))
        originalItem = { ...originalItem, worksheetPractice: { ...originalItem.worksheetPractice, visualShapes } }
      }
      if (block.exerciseType === FIGURE_CONTOURS && originalItem.measurementWorkshop &&
          !originalItem.measurementWorkshop.questions[0]?.choiceTable) {
        const measurementWorkshop = buildContours(contourValues(originalItem.measurementWorkshop))
        originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
      }
      const workshop = originalItem.measurementWorkshop
      if (block.exerciseType === HIDDEN_PERIMETERS && workshop?.marks[3]?.kind === 'polygon' && workshop.values?.length === 4) {
        const [square, length, width, green] = workshop.values as [number, number, number, number]
        originalItem = { ...originalItem, measurementWorkshop: buildHiddenSides(square, length, width, green) }
      }
      if (workshop && block.exerciseType === COMPARE_ANGLES && !workshop.angleComparison) {
        const measurementWorkshop = restoreAngleComparison(workshop)
        originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
      }
      if (workshop && block.exerciseType === geometryPractice.protractor && !workshop.protractor) {
        originalItem = { ...originalItem, measurementWorkshop: { ...workshop, protractor: true } }
      }
      if (block.exerciseType === FIGURE_PROPERTIES && originalItem.propertyLines?.[0]?.label === 'Nom') {
        const propertyLines = figurePropertyLines(originalItem)
        if (propertyLines.length) originalItem = { ...originalItem, propertyLines,
          answer: propertyLines.map(({ label, answer }) => `${label} : ${answer}`).join(' · ') }
      }
      const oldAngleCards = originalItem.geometryWorkshop
      if (block.exerciseType === RIGHT_ANGLE_WORKSHOP && oldAngleCards && !oldAngleCards.angleCards) {
        originalItem = { ...originalItem, hideItemNumber: true, geometryWorkshop: { ...oldAngleCards, ...angleCardLayout(oldAngleCards.panels) } }
      }
      if (workshop && block.exerciseType === BALANCE_WEIGHTS) {
        const measurementWorkshop = restoreBalanceWeights(workshop, result.items[index]?.measurementWorkshop?.balanceMasses)
        if (measurementWorkshop !== workshop) originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions[0]!.solution }
      }
      if (workshop && block.exerciseType === BROKEN_LINES) {
        const newWorkshop = result.items[index]?.measurementWorkshop ?? result.items[0]?.measurementWorkshop
        const compact = page.worksheetPaper === 'a5'
        const data = workshop.brokenLines
        const measurementWorkshop = data && (data.compact !== compact || !data.colors) ? buildBrokenLines({ ...data, compact })
          : !data ? newWorkshop : undefined
        if (measurementWorkshop) originalItem = { ...originalItem, measurementWorkshop,
          answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
      }
      if (workshop && block.exerciseType === TRACE_SEGMENTS) {
        const width = traceDrawingWidth(page.worksheetPaper === 'a5')
        const restored = restoreDrawnSegments(workshop, result.items[index]?.measurementWorkshop?.drawnSegments)
        const measurementWorkshop = restored.drawnSegments && (restored.width !== width || width === traceDrawingWidth(false) && restored.height !== 50)
          ? buildDrawnSegments(restored.drawnSegments, width) : restored
        if (measurementWorkshop !== workshop) originalItem = { ...originalItem, measurementWorkshop,
          answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
      }
      if (workshop && block.exerciseType === POINTS_ON_LINES) {
        const settings = result.items[index]?.measurementWorkshop?.pointDistances ?? result.items[0]?.measurementWorkshop?.pointDistances
        const measurementWorkshop = restorePointsOnLines(workshop, settings)
        if (measurementWorkshop !== workshop) originalItem = { ...originalItem, measurementWorkshop,
          answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
      }
      const measuredWidth = measuredSegmentWidth(page.worksheetPaper === 'a5')
      if (workshop && block.exerciseType === MEASURE_SEGMENTS &&
          (!workshop.measuredSegments || workshop.width !== measuredWidth || workshop.height !== MEASURED_SEGMENT_DRAWING_HEIGHT)) {
        const lengths = measuredSegmentLengths(workshop)
        if (lengths) {
          const first = result.items[0]?.measurementWorkshop?.measuredSegments
          const alternative = index % 2 !== 0
          const options = workshop.measuredSegments ?? result.items[index]?.measurementWorkshop?.measuredSegments ?? {
            seed: blockGenerationSeed + index * 7919,
            unit: (first?.unit === 'cm') !== alternative ? 'cm' as const : 'mm' as const,
            descending: Boolean(first?.descending) !== alternative,
          }
          const measurementWorkshop = buildMeasuredSegments(lengths, { ...options, width: measuredWidth })
          originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
        }
      }
      if (workshop && block.exerciseType === MEASURE_UNIT_STRIP && workshop.unitStrip?.variant !== index) {
        const sizes = unitStripValues(workshop)
        if (sizes) {
          const measurementWorkshop = buildUnitStrip(...sizes, index)
          originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
        }
      }
      if (workshop && sharedUnitLengths && block.exerciseType === geometryPractice.units) {
        const data = twoUnitWorkshopData(workshop)
        if (data && (!workshop.twoUnits || data.index !== index ||
            data.lengths[0] !== sharedUnitLengths[0] || data.lengths[1] !== sharedUnitLengths[1])) {
          const measurementWorkshop = measureWithTwoUnits(sharedUnitLengths, data.multiple, index)
          originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
        }
      }
      if (block.exerciseType === 'figures-nommer') {
        const savedAppearance = originalItem.figureAppearance
        const generatedAppearance = result.items[index]?.figureAppearance
        if (generatedAppearance && (!savedAppearance || savedAppearance.color === SCHOOL_NAMING_INK)) {
          originalItem = { ...originalItem, figureAppearance: { ...generatedAppearance, ...savedAppearance, color: generatedAppearance.color } }
        }
      }
      if (originalItem.cscTask?.kind === 'connect-points') {
        originalItem = { ...originalItem, answer: cscConnectAnswer(originalItem.cscTask.points) }
      }
      if (libre && isGroupedProblem(block.exerciseType)) originalItem = reviseSavedProblemWording(originalItem)
      if (libre && isGeometryStoryProblem(block.exerciseType)) originalItem = reviseSavedGeometryStory(originalItem)
      if (libre && block.exerciseType.startsWith('relatifs-')) originalItem = normalizeSavedRelativeItem(originalItem, block.exerciseType)
      if (block.exerciseType === SPLIT_PRODUCTS && originalItem.measurementWorkshop && !originalItem.measurementWorkshop.splitProducts) {
        const size = splitProductSize(originalItem.measurementWorkshop)
        if (size) {
          const measurementWorkshop = buildSplitProducts(...size)
          originalItem = { ...originalItem, measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
        }
      }
      if (block.exerciseType === countingTypes.matching) originalItem = resizeCountingPairs(originalItem, result.items[index])
      if (block.exerciseType === countingTypes.write) originalItem = resizeCountingChoices(originalItem, result.items[index])
      const riddle = block.exerciseType === NUMBER_RIDDLES && originalItem.numberWorkshop?.kind === 'group'
      const sourceItem = isBagArithmetic(block.exerciseType) ? normalizeBagArithmetic(originalItem)
        : block.exerciseType === CALCULATION_CHAIN && block.chainLoopCount != null
          ? resizeCalculationChain(originalItem, block.chainLoopCount, createRng(blockGenerationSeed + index * 7919), index)
        : block.exerciseType === pictureMathTypes.paths
          ? resizeSubtractionPaths(originalItem, createRng(blockGenerationSeed + index * 7919), block)
        : block.exerciseType === pictureMathTypes.keys
          ? resizeKeyDoorPuzzle(originalItem, createRng(blockGenerationSeed + index * 7919), block)
        : block.exerciseType === pictureMathTypes.pirates
          ? completePirateScrolls(originalItem, createRng(blockGenerationSeed + index * 7919))
        : isFishingPractice(block.exerciseType) ? normalizeFishingPractice(originalItem, block.fishingDecoyCount, block.fishingRodCount, result.items[index]?.illustratedArithmetic)
        : block.exerciseType === SUM_BUBBLES ? normalizeBubbles(originalItem, block.bubbleCount, result.items[index]?.illustratedArithmetic)
        : riddle && originalItem.numberWorkshop?.kind === 'group' && !originalItem.numberWorkshop.riddle
          ? { ...originalItem, numberWorkshop: { ...originalItem.numberWorkshop, riddle: true as const } } : originalItem
      const item = block.countingCollectionQuantities && (page.domain === 'algèbre' || page.domain === 'géométrie')
        ? withMathObjectQuantities(sourceItem, index, block.countingCollectionQuantities, block.exerciseType) : sourceItem
      // Les formulations relues gardent les décimales des données et la correspondance entre les versions.
      const sanitized = item.logistiqueWording || block.exerciseType === 'decimaux-comparer' && item.layout === 'compare'
        ? item
        : sanitizeItemNumberNoise(item as Record<string, unknown>) as MathItem
      if (block.exerciseType === FORMULA_ISOLATION) return normalizeFormulaIsolation(sanitized)
      if (block.exerciseType === REFLECTION_GRID_EXERCISE && sanitized.isometry && block.coordSymmetryAxis) {
        return { ...sanitized, isometry: { ...sanitized.isometry, reflectionAxis: block.coordSymmetryAxis } }
      }
      if (sanitized.layout === 'algebra' && (algebraAnswerBelowTypes.has(block.exerciseType) || exerciseTypeById[block.exerciseType]?.topic === 'equations')) {
        return { ...sanitized, algebraAnswerBelow: true as const }
      }
      if (block.exerciseType === CHOOSE_MEASUREMENT_UNIT) return { ...sanitized, selectVariant: 'measurement-unit' as const }
      if (block.exerciseType === TOWN_MAP && sanitized.townMap) {
        const current = sanitized.townMap
        const fresh = result.items[0]?.townMap
        const questions = fresh?.questions.map((question, index) => {
          const saved = current.questions[index]
          return saved && !isTownMapReliefQuestion(saved) && saved.kind === question.kind ? saved : question
        }) ?? current.questions.filter(question => !isTownMapReliefQuestion(question))
        return { ...sanitized, ...townMapItem(questions, fresh?.sceneId ?? current.sceneId,
          townMapPresentationFor(block.townMapPresentation ?? current.presentation)) }
      }
      const currentWorkshop = sanitized.geometryWorkshop
      const freshWorkshop = result.items[index]?.geometryWorkshop
      if (libre && currentWorkshop && freshWorkshop) {
        const answer = result.items[index]!.answer
        if (block.exerciseType === CIRCLE_SHAPE_WORKSHOP) {
          return { ...sanitized, geometryWorkshop: restoreShapeSearch(currentWorkshop, freshWorkshop), answer }
        }
        if (block.exerciseType === MOSAIC_WORKSHOP && !isSimpleColoringMosaic(currentWorkshop)) {
          return { ...sanitized, geometryWorkshop: freshWorkshop, answer }
        }
        if (block.exerciseType === POINT_CLOUD_WORKSHOP) {
          const panels = freshWorkshop.panels.map((panel, i) => {
            const saved = currentWorkshop.panels[i]
            return currentWorkshop.variant !== 'rectangles' && saved?.points && saved.solution && isSquareCloud(saved.points, saved.solution)
              ? { ...saved, background: panel.background, solutionLabel: panel.solutionLabel } : panel
          })
          return { ...sanitized, geometryWorkshop: { ...freshWorkshop, panels }, answer }
        }
      }
      if (block.exerciseType === SHAPE_REASONS && !sanitized.shapeReasonTarget) {
        return { ...sanitized, shapeReasonTarget: block.targetShape ?? 'square' }
      }
      if (libre && block.exerciseType === DECIMAL_PLACE_VALUE && sanitized.worksheetPractice) {
        return { ...sanitized, hideItemNumber: false, worksheetPractice: withDecimalPlaceAnswerFormats(sanitized.worksheetPractice) }
      }
      if (libre && block.exerciseType === FRACTION_NUMBER_LINE && sanitized.worksheetPractice?.track) {
        const worksheetPractice = fractionTrackPractice(sanitized.worksheetPractice.track, index)
        return { ...sanitized, hideItemNumber: false, worksheetPractice, answer: worksheetPractice.rows?.map(row => row.answer).join(' · ') ?? '' }
      }
      if (block.exerciseType === READ_PROBLEM && sanitized.problemStudy?.kind === 'recognise') {
        return { ...sanitized, prompt: readProblemPrompt(sanitized.prompt), problemStudy: { kind: 'recognise' } }
      }
      if (libre && sanitized.pictureMath?.kind === 'divide' && sanitized.pictureMath.form === 'glaces') {
        return { ...sanitized, answer: divisionPictureResult(sanitized.pictureMath).answer }
      }
      if (libre && sanitized.pictureMath?.kind === 'chocolate-division') {
        const pictureMath = normalizeChocolateDivision(sanitized.pictureMath)
        return { ...sanitized, pictureMath, answer: chocolateDivisionResult(pictureMath).answer }
      }
      if (isCrossedNumbers(block.exerciseType) && sanitized.worksheetPractice?.arithmeticGrid) {
        return { ...sanitized, hideItemNumber: true }
      }
      if (libre && sanitized.mathTheory) {
        const mathTheory = updateSavedSubtractionTheory(block.exerciseType, sanitized.mathTheory)
        if (mathTheory !== sanitized.mathTheory) return { ...sanitized, mathTheory }
      }
      if (sanitized.pictureMath?.kind === 'multiply' && (multiplicationPictures || block.exerciseType === pictureMathTypes.patio)) {
        return { ...sanitized, hideItemNumber: true }
      }
      if (block.exerciseType === REPEATED_ADDITION && sanitized.layout === 'inline') {
        return { ...sanitized, repeatedAdditionCards: true }
      }
      if (isPicturePyramid(block.exerciseType) && sanitized.pictureMath?.kind === 'pyramid') {
        const pictureMath = { ...sanitized.pictureMath, shape: block.pyramidShape }
        if (!pictureMath.example) return { ...sanitized, pictureMath, hideItemNumber: true }
        if (pictureMath.rows.length > 3) {
          const rows = pyramidRows(pictureMath.rows[0]!.slice(0, 3), pictureMath.multiply)
          return { ...sanitized, pictureMath: { ...pictureMath, rows, given: [0, 1, 2] },
            answer: rows.flat().join(', '), hideItemNumber: true, noPoints: true }
        }
        return { ...sanitized, pictureMath, hideItemNumber: true, noPoints: true }
      }
      if (isMentalArithmetic(block.exerciseType) && sanitized.pictureMath?.kind === 'decompose') return normalizeMentalStrategy(sanitized, block.exerciseType)
      if (block.exerciseType === 'nombres-position') return normalizeDigitPositionItem(sanitized)
      if (isOperationTable(block.exerciseType) && sanitized.layout === 'op-table') return { ...sanitized, hideItemNumber: true }
      if (sanitized.numberWorkshop?.kind === 'sequence') return { ...sanitized,
        numberWorkshop: { ...sanitized.numberWorkshop, stepDisplay: block.sequenceStepDisplay ?? 'texte' } }
      if (block.exerciseType === comparisonTypes.lotto || block.exerciseType === measurementTypes.dough ||
        block.exerciseType === measurementTypes.weights) return { ...sanitized, hideItemNumber: true }
      if (sanitized.comparison?.kind === 'bags' && sanitized.prompt?.startsWith('Entoure les nombres ')) {
        return { ...sanitized, prompt: sanitized.prompt.replace('Entoure les nombres ', 'Colorie les sacs qui portent des nombres ') }
      }
      if (isPortraitComparison(block.exerciseType) && (sanitized.comparison?.kind === 'girls' || sanitized.comparison?.kind === 'boys')) {
        return { ...sanitized, comparison: { ...sanitized.comparison, portrait: index % COMPARISON_PORTRAIT_LIMIT } }
      }
      if ((comparisonVariant === 'entre' || comparisonVariant === 'classer') &&
          sanitized.numberWorkshop?.kind === 'group' && result.items[index]?.numberWorkshop) {
        const replacement = result.items[index]!
        return { ...sanitized, numberWorkshop: replacement.numberWorkshop, answer: replacement.answer }
      }
      const frozenComparison = sanitized.numberWorkshop
      if (libre && frozenComparison) {
        const currentComparison = (result.items[index] ?? result.items[0])?.numberWorkshop
        if (currentComparison?.kind === 'sort' || currentComparison?.kind === 'extreme') {
          const numbers = frozenComparison.kind === 'sort' || frozenComparison.kind === 'extreme'
            ? frozenComparison.numbers : frozenComparison.kind === 'group' ? frozenComparison.options.map(option => Number(option.text)) : []
          const numberWorkshop = numbers.length === currentComparison.numbers.length && numbers.every(Number.isSafeInteger) &&
            new Set(numbers).size === numbers.length ? { ...currentComparison, numbers } : currentComparison
          return { ...sanitized, numberWorkshop, answer: numberWorkshopAnswer(numberWorkshop) }
        }
      }
      if (combineDigits && sanitized.numberWorkshop?.kind === 'group' && !sanitized.numberWorkshop.consecutiveNumbers) {
        const savedSequence = sanitized.numberWorkshop.rows?.[0]?.answer
        if (savedSequence && /^\d{3} < \d{3} < \d{3}$/.test(savedSequence)) return {
          ...sanitized, numberWorkshop: { ...sanitized.numberWorkshop, consecutiveNumbers: savedSequence.split(' < ') },
        }
      }
      if (block.exerciseType === 'multiples-reconnaitre' && sanitized.layout === 'select' &&
          (sanitized.answer === 'Oui' || sanitized.answer === 'Non')) {
        return { ...sanitized, prompt: sanitized.prompt?.replace(' est-il ', ' est ').replace(/\s*\?$/u, '.'),
          options: ['Vrai', 'Faux'], answer: sanitized.answer === 'Oui' ? 'Vrai' : 'Faux' }
      }
      if (comparisonFormat && sanitized.layout === 'compare') return { ...sanitized,
        cscTask: comparisonUsesLine ? { kind: 'compare-line' as const } : undefined }
      const { countingCase } = sanitized
      const drawingQuestions = countingCase?.id === 'dessins' ? countingCase.questions : undefined
      if (countingCase && drawingQuestions && drawingQuestions.length > 1) {
        const question = drawingQuestions[index % drawingQuestions.length]!
        return { ...sanitized, answer: String(question.answer), countingCase: { ...countingCase, questions: [question] } }
      }
      if (block.exerciseType === SANTE_PAIN_FORM_TYPE && sanitized.santePractice?.kind === 'gaps') {
        return { ...sanitized, santePractice: { ...sanitized.santePractice, answerFormat: block.santePainFormat ?? 'texte' } }
      }
      if ((block.exerciseType === SANTE_PAIN_COMPREHENSION_TYPE || block.exerciseType === SANTE_PAIN_LISTENING_TYPE ||
          block.exerciseType === SANTE_PAIN_SITUATION_LISTENING_TYPE) &&
          sanitized.santePractice?.kind === 'choice') {
        const task = sanitized.santePractice
        const listening = block.exerciseType === SANTE_PAIN_LISTENING_TYPE
        const choices = sanitized.libreId ? task.choices : task.choices.map(choice => describePainChoice(choice, listening))
        return { ...sanitized,
          answer: listening ? choices.find(choice => choice.correct)?.value ?? sanitized.answer : sanitized.answer,
          santePractice: { ...task, prompt: sanitized.libreId || block.exerciseType === SANTE_PAIN_SITUATION_LISTENING_TYPE ? task.prompt : '', stacked: true, display: santePainChoiceFormat(block), choices },
        }
      }
      if (sanitized.tcf?.kind === 'ecriture' &&
        (sourceDomain === 'santé' ||
          (sourceDomain === 'vie-scolaire' || sourceDomain === 'société') && block.santePeLines !== undefined)) {
        const nbLignes = Math.min(24, Math.max(1, Math.round(block.santePeLines ?? 12)))
        return { ...sanitized, tcf: { ...sanitized.tcf, nbLignes } }
      }
      if (sanitized.tcf?.kind === 'informations' && sanitized.tcf.descriptions) {
        const original = result.items[0]?.tcf
        if (original?.kind === 'informations') return { ...sanitized, tcf: { ...original, descriptions: sanitized.tcf.descriptions } }
      }
      if (sanitized.grammarWordVocab) {
        const recall = block.grammarVocabRecall === true
        return { ...sanitized, hideItemNumber: !recall, grammarWordVocab: { ...sanitized.grammarWordVocab, recall } }
      }
      const clean = sanitized.logistiqueNarrative && single.logistiqueEvaluation?.mode !== 'histoire'
        ? { ...sanitized, logistiqueNarrative: undefined } : sanitized
      if (clean.mathTheory) {
        const lesson = clean.mathTheory
        const studyWordWidths = block.studyTableWidths
          ? studyColumnWidths(block.studyTableWidths[lesson.title], mathStudyWords(lesson)) : undefined
        return { ...clean, mathTheory: { ...lesson, stepNumbering: block.mathTheoryStepNumbering,
          studyWordWidths: studyWordWidths ?? lesson.studyWordWidths } }
      }
      if (clean.theoryBlock?.kind === 'table' && clean.prompt && clean.grammarStudy?.strict && block.studyTableWidths) {
        const columnWidths = studyColumnWidths(block.studyTableWidths[clean.prompt], clean.theoryBlock)
        if (columnWidths) return { ...clean, theoryBlock: { ...clean.theoryBlock, columnWidths } }
      }
      if (clean.layout === 'letter-grid') {
        if (alphaKind === 'lire-grille' || alphaKind === 'lire-cursive') {
          return { ...clean, letterGridPurpose: 'reading' as const, noPoints: true,
            letterGridFont: clean.letterGridFont ?? (alphaKind === 'lire-cursive' ? 'cursive' : 'script') }
        }
        if (alphaKind === 'entourer') return { ...clean, letterGridPurpose: 'circle' as const }
      }
      if (alphaKind === 'lire-phrases' && clean.layout === 'text') {
        const sentence = clean.prompt ?? clean.answer
        return { ...clean, prompt: sentence, answer: sentence, readingText: true as const, noPoints: true }
      }
      if (alphaKind === 'ordre-phrases' && clean.layout === 'order') {
        const words = clean.sequence ?? clean.placeParts ?? clean.answer.split(/\s+/).filter(Boolean)
        return { ...clean, ...alphaPhraseOrderItem(clean.answer, words) }
      }
      if (clean.sionMap && block.exerciseType === REAL_MAP_TYPE) {
        const { planId, columns, rows, notation, background, target, questionCount } = clean.sionMap
        const legacyGenevaGrid = planId === 'geneve-reperes' && columns === 6 && rows === 6
        return { ...clean, ...mapPracticeItem({
          planId: block.realMapId ?? planId, columns: block.realMapColumns ?? (legacyGenevaGrid ? undefined : columns),
          rows: block.realMapRows ?? (legacyGenevaGrid ? undefined : rows), notation: block.realMapNotation ?? notation,
          background: block.sionMapBackground ?? background, target, questionSeed: clean.sionMap.questionSeed,
          questionCount: block.realMapQuestionCount ?? questionCount, questionSelection: block.realMapQuestionSelection,
        }) }
      }
      const upgradedSolid = upgradeLegacySolid(clean, block.exerciseType)
      if (upgradedSolid) return upgradedSolid
      if (block.exerciseType === COMPLETE_SOLID_PLAN &&
          (clean.spatialReasoning?.kind === 'complete-plan' || clean.spatialReasoning?.kind === 'assemble-plan')) {
        const board = expandSolidPlanGrid(clean.spatialReasoning)
        if (board) return { ...clean, spatialReasoning: { ...clean.spatialReasoning, board } }
      }
      if (logistics?.kind === 'glossaire' && !clean.logistiqueGlossaryEntry) return completeLogistiqueGlossaryItem(clean, logistics.module)
      if (glossaryBank && clean.glossary) {
        const entry = clean.glossary
        const sourceId = entry.sourceId ?? glossaryBank.find(({ term }) => term === entry.term)?.id
        if (block.exerciseType === FORMES_VOCABULARY) {
          const term = glossaryBank.find(({ id }) => id === (sourceId ?? entry.figure.split('/').at(-1)))?.term ?? entry.term
          return { ...clean, prompt: term, glossary: { ...entry, sourceId, term }, noPoints: true }
        }
        return { ...clean, glossary: { ...entry, sourceId }, noPoints: true }
      }
      if (clean.tcf?.kind === 'support' && clean.tcf.exercise.competence === 'CE') {
        if (page.domain === 'tcf-cfr') return { ...clean, tcf: {
          ...clean.tcf, ceCfr: true, ceFormat: block.tcfCeFormat ?? 'texte', ceTextFont: block.tcfCeTextFont,
        } }
        if (page.domain === 'tcf-csc' || page.domain === 'tcf-b1' || sourceDomain === 'santé' || sourceDomain === 'société' || sourceDomain === 'vie-scolaire') return { ...clean, tcf: {
          ...clean.tcf, ceFormat: block.tcfCeFormat ?? (sourceDomain === 'société' ? 'image' : 'texte'), ceTextFont: block.tcfCeTextFont,
          exercise: page.domain === 'tcf-csc' ? refreshCscCeSupport(clean.tcf.exercise) : clean.tcf.exercise,
        } }
        if (block.tcfCeTextFont) return { ...clean, tcf: { ...clean.tcf, ceTextFont: block.tcfCeTextFont } }
      }
      return clean
    })
    const libreGivens = rawItems.find((item) => item.schoolGivens)?.schoolGivens ?? givensFromEvaluerLibre(rawItems)
    const corrigeAudios = collectCorrigeAudioSrcs(items, result.document?.audioSrc)
    // En CE TPF, garder le document et les trois premières questions sur la même feuille.
    const placementReadingBreaks = tpfPlacementTask(block.exerciseType)?.competence === 'CE' && items.length > 4
      ? items.map((_, index) => index === 3)
      : undefined
    const schoolBreaks = sourceDomain === 'vie-scolaire'
      ? schoolPageBreaks(block.exerciseType, items.length, block.columns, page.worksheetPaper === 'a5')
      : undefined
    const tcfPageBreakAfter =
      block.tcfPageBreakAfter ??
      placementReadingBreaks ??
      schoolBreaks ??
      (isTheory ? items.map((item) => Boolean(item.theoryPageBreakAfter)) : undefined)
    const rendered: WorksheetBlock = {
      ...partFields,
      exerciseIndex,
      title: isTpmConsignes
        ? 'Informations'
        : isMathTheory || isSanteTheoryType(block.exerciseType)
          ? result.title
          : isTheory
            ? ((libre?.instruction ?? result.instruction)?.replace(/^Théorie — /, '') || `Théorie`)
            : block.sheetTitle?.trim() || (frogColoring ? COMPARISON_WORKSHOP_EXERCISES.grenouilles : numbered ? `Exercice ${exerciseIndex}` : result.title),
      instruction: block.exerciseType === CFR_PLAN_TYPE
        ? savedInstruction && !savedInstruction.includes('uniquement les coordonnées') ? savedInstruction : result.instruction
        : page.domain === LOGISTIQUE_PQ_DOMAIN && block.libreInstruction != null
        ? block.libreInstruction
        : oldSuperpositionInstruction && block.geometryWorkshopVariant === 'retourner' &&
        items.some(item => !item.geometryWorkshop?.superposition) ? 'Cochez les figures que vous devez retourner pour les superposer au modèle.'
        : isShapeAnswerExercise(block.exerciseType) ? libre?.instruction ?? result.instruction
        : items[0]?.mentalPractice?.kind === 'squirrel' &&
        (!savedInstruction || savedInstruction === previousSquirrelInstruction || savedInstruction === squirrelInstruction())
        ? squirrelInstruction(items[0].mentalPractice.trail)
        : block.exerciseType === pictureMathTypes.bee && items[0]?.pictureMath?.kind === 'bee'
        ? savedInstruction ?? beeMazeInstruction(items[0].pictureMath.beeTargetMax)
        : block.exerciseType === pictureMathTypes.birds
          ? savedInstruction && !isFeederDefaultInstruction(savedInstruction)
            ? savedInstruction : feederInstruction(feederDecoyCount(block.feederDecoyCount))
        : isFishingPractice(block.exerciseType) && items[0]?.illustratedArithmetic?.kind === 'fishing'
          ? (() => {
            const { operation, decoyCount } = items[0].illustratedArithmetic
            return libre?.instruction && ![fishingInstruction(undefined, operation), fishingInstruction(0, operation)].includes(libre.instruction)
              ? libre.instruction : fishingInstruction(decoyCount, operation)
          })()
        : items[0]?.illustratedArithmetic?.kind === 'subtraction-targets'
          ? subtractionTargetInstruction(items[0].illustratedArithmetic.target, libre?.instruction)
        : block.exerciseType === pictureMathTypes.keys
          ? savedInstruction && ![keyDoorInstruction(0), keyDoorInstruction(1),
              'Calcule le résultat sur chaque clé. Relie la clé à la porte qui porte ce nombre. Certaines clés n’ouvrent aucune porte.'].includes(savedInstruction)
            ? savedInstruction : keyDoorInstruction(keyDoorCounts(block).decoys)
        : items[0]?.pictureMath?.kind === 'thirty'
          ? blackjackInstruction(items[0].pictureMath.target, items[0].pictureMath.subtract)
        : block.exerciseType === comparisonTypes.digits && savedInstruction === LEGACY_REPLACEMENT_DIGITS_INSTRUCTION
          ? REPLACEMENT_DIGITS_INSTRUCTION
        : commonComparisonInstruction ? result.instruction : frogColoring || combineDigits || block.exerciseType === NUMBER_RIDDLES || block.exerciseType === 'nombres-groupements'
        ? libre?.instruction.trim() || result.instruction : libre?.instruction ?? (
          comparisonFormat && !comparisonUsesLine && !result.instruction.includes('Entourez') ? 'Entourez le bon symbole.' : result.instruction),
      plainInstructionColors: block.plainInstructionColors,
      answerLineHeightPx: block.answerLineHeightPx,
      answerLineWidthPx: block.answerLineWidthPx,
      answerLineAutoWidth: block.answerLineAutoWidth,
      questionPaddingPx: block.questionPaddingPx,
      columnPaddingPx: block.columnPaddingPx,
      compactColumns: page.worksheetPaper === 'a5' || undefined,
      activityLayout: block.activityLayout,
      perimeterOutlineColor: block.perimeterOutlineColor,
      solidViewDoublePerspective: block.solidViewDoublePerspective,
      // Filet anti bruit binaire (7,2700000000000005) sur toutes les fiches.
      items,
      sourceQuestionCount: items.length,
      columns: coordinateChoiceBoard || block.exerciseType === reperageExercises.missingArrow || block.exerciseType === CHOOSE_MEASUREMENT_UNIT || isSingleMeasurementScene(block.exerciseType) || isShapeAnswerExercise(block.exerciseType) ? 1
        : block.exerciseType === DECIMAL_SURFACES || isMathCardPractice(block.exerciseType) ? block.columns
        : isCrossedNumbers(block.exerciseType) || items.some(item => item.worksheetPractice?.priority) ? 2
        : isTopicGlossary || combineDigits || page.domain === 'gattegno' || block.exerciseType === COUNT_COLLECTIONS ||
        items.some(item => item.spatialReasoning || item.worksheetPractice || item.measurementWorkshop || item.mentalPractice || item.readingChart)
        ? 1 : isPicturePyramid(block.exerciseType)
          ? block.pyramidColumns ?? (items.every(item => item.pictureMath?.kind === 'pyramid' && item.pictureMath.rows.length === 3) ? 3 : 1)
          : block.columns,
      questionGapPx: columnGrid ? COLUMN_GRID_GAP + (block.questionGapPx ?? 0)
        : colorIntervals ? (block.questionGapPx ?? 10) + 15
        : block.questionGapPx ?? (multiplicationPictures || block.exerciseType === ILLUSTRATED_DIVISION ||
          block.exerciseType === pictureMathTypes.chocolateDivision ? 25 : undefined),
      columnGapPx: columnGrid ? COLUMN_GRID_GAP + (block.columnGapPx ?? 0) : block.columnGapPx,
      exerciseType: block.exerciseType,
      intervalStep: boundsSteps[decimalBoundsExerciseType(block.exerciseType, block.numeracyVariant)],
      soutienSourceWords,
      // L’ancienne fiche comptait le plan comme une seule réponse à cinq points.
      pointsPerQuestion: block.exerciseType === CFR_PLAN_TYPE && block.count === 1 && block.pointsPerQuestion === 5
        ? 1 : block.pointsPerQuestion,
      correctionInstruction: block.correctionInstruction,
      correctionPosition: block.correctionPosition,
      givens: libreGivens ?? result.givens,
      document: result.document,
      problemDraftGrids: block.problemDraftGrids,
      problemHelp: isMathProblemHelpType(block.exerciseType) ? problemImages(block) : undefined,
      problemTextLevel: page.domain === 'algèbre' || isGroupedProblem(block.exerciseType) || isGeometryStoryProblem(block.exerciseType)
        ? problemTextLevelFor(page.domain, block.exerciseType, block.problemTextLevel) : undefined,
      additionMentalVariant: isMentalArithmetic(block.exerciseType) ? mentalArithmeticVariant(block.additionMentalVariant) : undefined,
      problemChoiceFormat: block.exerciseType === UNDERSTAND_PROBLEM ? block.problemChoiceFormat : undefined,
      frisePalette: block.exerciseType === FRISE_TYPE ? block.frisePalette ?? frisePaletteFor(activitySeed) : undefined,
      formulaireLetterGrid: block.formulaireLetterGrid,
      geoFigureHelp: block.geoFigureHelp,
      deniseRate: block.deniseRate,
      inlineBlankPx: block.inlineBlankPx,
      oralAnswerModes: block.oralAnswerModes,
      tcfFormModes: block.tcfFormModes,
      tcfPageBreakAfter,
      tcfQuestionPageBreakBefore: block.tcfQuestionPageBreakBefore ?? result.tcfQuestionPageBreakBefore,
      bankQuestionCap: result.bankQuestionCap,
      grammarPageBreakAfterQuestionIds: block.grammarPageBreakAfterQuestionIds,
      corrigeAudios: corrigeAudios.length ? corrigeAudios : undefined,
    }
    // Calculer les coupures avant que chaque banque ne pagine ses cadres audio.
    if ((page.domain === 'fle-a1' || page.domain === 'fle-a2') && items.some(item => item.tcf?.kind === 'audio_cadre')) {
      rendered.tcfQuestionPageBreakBefore = [...fleAudioCuts(rendered)]
    }
    activityCache?.activities.push({ block, input: single, seed: activitySeed, worksheetSeed, start, end: exerciseCursor, draw: result, result: rendered })
    return rendered
  })
  const first = built[0]
  const topic = topicById[page.topic]
  const type = exerciseTypeById[page.exerciseType]
  const isTheoryPage =
    mathTheoryTopic(page.exerciseType) || isGrammarTheoryType(page.exerciseType) || isGrammaireTheoryType(page.exerciseType)
  const isTpmConsignesPage = isInfoPageType(page.exerciseType)
  const memo = first?.items[0]?.soundMemo
  const letter = memo && (page.domain === 'alphabetisation'
    ? findAlphaByBankId(parseAlphaType(page.exerciseType)?.bankId ?? '')
    : findSoutienByBankId(parseSoutienType(page.exerciseType)?.bankId ?? ''))
  const memoTitle = letter && (page.domain === 'alphabetisation' ? alphaFicheTitle : soutienFicheTitle)(letter.letter)
  return {
    ...page,
    title: memoTitle ?? first?.items[0]?.acm?.title ?? (page.domain === LOGISTIQUE_PQ_DOMAIN ? 'Entretien professionnel · Stockage'
      : isLogistiqueDomain(page.domain) ? logistiqueDocumentTitle([page], false, logistiqueEvaluation) : isTpmConsignesPage
      ? 'Informations'
      : isTheoryPage
        ? (first?.title ?? type?.label ?? 'Théorie')
        : built.length > 1
          ? (topic?.label ?? 'Exercices')
          : (type?.label ?? topic?.label ?? 'Exercices')),
    instruction: first?.instruction ?? type?.instruction ?? 'Complétez.',
    items: built.flatMap((block) => block.items),
    blocks: built,
    givens: first?.givens,
  }
}

function soutienSourceKey(page: PageConfig, exerciseType: string): string {
  const activity = parseSoutienType(exerciseType) ?? parseAlphaType(exerciseType)
  return `${page.domain}:${activity?.bankId ?? ''}`
}

/** Uniquement les mots affichés dans les exercices sources de la même leçon. */
function collectSoutienWords(pages: PageConfig[], seed: number,
  cache?: {
    previous: WorksheetBuildCache['wordSources']
    next: WorksheetBuildCache['wordSources']
    shared?: WorksheetBuildCache['wordSources']
  }) {
  const sources = new Map<string, { type1?: Set<string>; type5?: Record<string, string> }>()
  pages.forEach((page, pageIndex) => {
    if (page.domain !== 'soutien-fr' && page.domain !== 'alphabetisation') return
    const pageSeed = seed + pageIndex * PAGE_SEED_STEP
    pageBlocks(page).forEach((block, blockIndex) => {
      const kind =
        parseSoutienType(block.exerciseType)?.kind ??
        parseAlphaType(block.exerciseType)?.kind
      if (kind !== 'mots' && kind !== 'completer') return
      const key = soutienSourceKey(page, block.exerciseType)
      const source = sources.get(key) ?? {}
      sources.set(key, source)
      const single = pageAsConfig(page, block)
      const activitySeed = pageSeed + blockIndex * BLOCK_SEED_STEP + (block.contentSeed ?? 0)
      const cacheKey = `${pageIndex}:${blockIndex}`
      const previous = cache?.previous.get(cacheKey)
      const shared = cache?.shared?.get(cacheKey)
      const reused = [previous, shared].find(entry =>
        entry?.seed === activitySeed && entry.worksheetSeed === seed && sameActivityInput(entry.config, single))
      const items = block.libreItems?.length ? block.libreItems
        : reused?.items ?? buildSingleBlock(single, activitySeed, seed).items
      if (!block.libreItems?.length) cache?.next.set(cacheKey, { config: single, seed: activitySeed, worksheetSeed: seed, items })
      if (kind === 'mots') {
        source.type1 ??= new Set()
        for (const entry of items.flatMap(({ vocabEntries }) => vocabEntries ?? [])) {
          const word = entry.label?.trim().toLowerCase()
          if (word) source.type1.add(word)
        }
        return
      }
      source.type5 ??= Object.create(null) as Record<string, string>
      for (const row of items.flatMap(({ syllableCompletes }) => syllableCompletes ?? [])) {
        const word = row.word?.trim().toLowerCase()
        if (word) source.type5[word] ??= row.article
      }
    })
  })
  return sources
}

function theoryPageSlices(items: MathItem[], breaks?: boolean[], continueOnNextPage = true): MathItem[][] {
  const segments: MathItem[][] = [[]]
  items.forEach((item, index) => {
    if (item.theoryBlock?.kind === 'page') {
      if (continueOnNextPage) segments.push([])
      return
    }
    segments[segments.length - 1]!.push(item)
    const canBreak = !item.grammarStudy?.blackFrames || item.grammarStudy.sectionEnd
    if (index < items.length - 1 && canBreak && (breaks?.[index] ?? item.theoryPageBreakAfter)) segments.push([])
  })
  return segments.filter(slice => slice.length > 0)
}

export function worksheetActivityCanContinue(type: string): boolean {
  return isGeometryStoryProblem(type) || isWorksheetPractice(type) || isMeasurementWorkshop(type) || isReadingChartExercise(type) || isFalcProblem(type) || Object.values<string>(mentalTypes).includes(type) || Boolean(picturePracticeCapacity(type, false)) ||
    isMathTopicGlossary(type) || isProblemStudyType(type) || isNumberWorkshop(type) || isIllustratedArithmetic(type) || isConfigurableArithmeticLine(type) ||
    isGeometryWorkshop(type) || isIsometryExercise(type) || isFigureConstructionType(type) || type === MEASUREMENT_RULER ||
    [FRISE_TYPE, CONNECT_NUMBERS, COUNT_COLLECTIONS, GRID_TRAILS, SNACK_TABLE, reperageExercises.positions, reperageExercises.missingArrow, geometryPractice.coordinates, reperageExercises.quadrants, SIDE_VIEW, TOP_VIEW, CAMERA_VIEWS, CHOOSE_SOLID, DRAW_SOLID_VIEWS, LABEL_SOLID_VIEWS,
      'nombres-groupements', 'figures-nommer', MIXED_PROPERTIES].includes(type)
}

function activityNumberSpan(type: string, items: readonly MathItem[]) {
  if (grammarScenarioFor(type)) return Math.max(1, new Set(items.flatMap(item =>
    item.grammarScenarioStage == null ? [] : [item.grammarScenarioStage])).size)
  return 1
}

function worksheetActivityCapacity(block: WorksheetBlock, a5: boolean, largeText: boolean, soutienOrder: boolean): number {
  const type = block.exerciseType
  // La variante aléatoire peut mélanger les énoncés courts et les situations à trois questions.
  if (isGeometryStoryProblem(type)) return 1
  if (type === REFLECTION_GRID_EXERCISE) return REFLECTION_QUESTIONS_PER_SHEET
  if (isIsometryExercise(type)) return 1
  if (type === DRAW_SOLID_VIEWS || type === LABEL_SOLID_VIEWS || type === CHOOSE_SOLID || type === CAMERA_VIEWS) return 2
  if (isReadingChartExercise(block.exerciseType) && block.items.some(item => item.readingChart)) return 1
  if (type === READ_TEMPERATURE) return 6
  if (type === TEMPERATURE_VARIATION) return 3
  if (type === CLASSIFY_ANGLES || type === FIGURE_PROPERTIES) return 8
  if (type === geometryPractice.protractor) return PROTRACTOR_QUESTIONS_PER_SHEET
  if (type === RIGHT_ANGLE_WORKSHOP) return 1
  if (type === SYMMETRY_WORKSHOP) return SYMMETRY_QUESTIONS_PER_SHEET
  if (type === FORMES_VOCABULARY) return Math.max(1, block.items.length)
  if (type === reperageExercises.positions) return 1
  if (type === reperageExercises.missingArrow) return a5 ? 3 : 4
  if (type === geometryPractice.coordinates || type === reperageExercises.quadrants) return 1
  if (type === FIGURE_CONTOURS) return a5 ? 1 : CONTOURS_PER_SHEET
  if (type === MEASURE_SEGMENTS) return a5 ? 1 : SEGMENT_FIGURES_PER_SHEET
  if (type === TRACE_SEGMENTS) return a5 ? 1 : TRACE_FIGURES_PER_SHEET
  if (type === POINTS_ON_LINES) return a5 ? 1 : POINT_FIGURES_PER_SHEET
  if (type === BALANCE_WEIGHTS) return BALANCE_QUESTIONS_PER_SHEET
  if (type === geometryPractice.units) return a5 ? 2 : TWO_UNITS_PER_SHEET
  if (type === MEASURE_UNIT_STRIP) return a5 ? 1 : UNIT_STRIPS_PER_SHEET
  if (type === MEASUREMENT_RULER) return a5 ? RULER_QUESTIONS_PER_SHEET / 2 : RULER_QUESTIONS_PER_SHEET
  if (type === SUPERPOSITION_WORKSHOP) {
    const columns = worksheetBlockColumns(block)
    return a5 && columns === 1 ? 1 : columns * 2
  }
  if (block.items.some(item => item.worksheetPractice?.priority)) return 4
  if (type === DECIMAL_PLACE_VALUE) return a5 ? 1 : DECIMAL_PLACE_PAGE_CAPACITY
  if (isDecimalSurfaceCalculation(type)) return DECIMAL_SURFACE_CALCULATION_CAPACITY
  if (isWorksheetPractice(type) || isMeasurementWorkshop(type)) return 1
  if (isOperationWordProblem(type)) return a5 ? 6 : 10
  if (isFalcProblem(type)) return a5 ? 1 : 2
  const gap = Math.max(0, (block.questionGapPx ?? 4) - 4)
  if (type === mentalTypes.sums) return Math.max(2, Math.floor((a5 ? 5 : largeText ? 7 : 10) * 60 / (60 + gap)))
  if (type === mentalTypes.differences) return Math.max(3, Math.floor((a5 ? 9 : largeText ? 12 : 16) * 31 / (31 + gap)))
  if (type === mentalTypes.pastries || type === mentalTypes.chocolates) return a5 ? 1 : 2
  if (Object.values<string>(mentalTypes).includes(type)) return 1
  if (isMathTopicGlossary(type)) return a5 ? (largeText ? 3 : 4) : (largeText ? 6 : 8)
  const pictureCapacity = picturePracticeCapacity(type, a5)
  if (pictureCapacity != null) return pictureCapacity
  if (soutienOrder) return a5 ? (largeText ? 1 : 2) : (largeText ? 2 : 3)
  if (isComparisonWorkshop(type)) return block.items[0]?.numberWorkshop?.kind === 'group' && block.items[0].numberWorkshop.circle
    ? (a5 ? 2 : COLOR_BEAMS_MAX_DISCS) : a5 ? 1 : 2
  switch (type) {
    case READ_PROBLEM: return a5 ? 4 : largeText ? 6 : 8
    case UNDERSTAND_PROBLEM: return a5 ? 3 : largeText ? 5 : 6
    case FRISE_TYPE: return block.items[0]?.gridFrieze ? 1 : a5 ? 4 : 7
    case SIDE_VIEW:
    case TOP_VIEW: return 4
    case NUMBER_SEQUENCE: return a5 ? 5 : 12
    case NUMBER_LINE:
    case CALCULATION_CHAIN: return a5 ? 2 : 4
    case BASE_TEN_EXCHANGES: return a5 ? 1 : 2
    case THROWING_GAME: return a5 ? 1 : 2
    case NUMBER_RIDDLES: return a5 ? 1 : 4
    case NUMBER_TAGS: return a5 ? 1 : 3
    case 'nombres-groupements': return a5 || largeText || block.items.some(item => item.baseTen &&
      item.baseTen.hundreds + item.baseTen.tens + item.baseTen.ones > 39) ? 1 : 2
    case COMPLETE_FIGURES: return a5 ? 2 : 3
    case MIXED_PROPERTIES: return a5 || largeText ? 2 : 3
    case SHAPE_REASONS: return a5 ? 2 : 6
    case DICE_TOTALS: return a5 ? 4 : 10
    case 'figures-nommer': return a5 ? 4 : SCHOOL_NAMING_COUNT
    case MISSING_SIGNS: return a5 ? 5 : 12
    case CONNECT_NUMBERS: return a5 ? 1 : 2
    case COUNT_COLLECTIONS: {
      const template = block.items[0]?.countingCase?.id
      return block.items.every(item => item.countingCase?.id === template) ? countingCollectionPageSize(template, a5) : 1
    }
    case COMPLETE_GRID_SQUARES:
    case FISHING_ADDITION:
    case FISHING_DIVISION:
    case FISHING_MULTIPLICATION:
    case SUM_BUBBLES:
    case LARGE_COLLECTIONS:
    case GRID_TRAILS:
    case SNACK_TABLE: return 1
  }
  if (isBagArithmetic(type)) return a5 ? 4 : 6
  if (isConfigurableArithmeticLine(type)) return a5 ? (block.items.some(item => item.lineOperands) ? 4 : 8) : 10
  if (isNumberWorkshop(type)) return a5 ? 3 : 6
  if (isIllustratedArithmetic(type)) return a5 ? 6 : 12
  if (isShortProblemType(type)) return a5 ? 1 : 2
  return block.problemHelp && type === 'problemes-donnees-utiles' ? 2 : 1
}

export function* worksheetBuildSteps(pages: PageConfig[], seed: number, defaultPoints = 1,
  logisticsLayout?: LogistiquePageLayout & {
    mathMaxItemsByConfig?: Readonly<Record<number, number>>
    algebraMetricsByConfig?: Readonly<Record<number, AlgebraPageMetrics>>
  },
  cache?: WorksheetBuildCache,
  sharedCache?: WorksheetBuildCache,
): Generator<number, WorksheetPage[]> {
  pages = distributeGrammar(pages)
  let exerciseNo = 1
  const out: WorksheetPage[] = []
  const wordSources: WorksheetBuildCache['wordSources'] = new Map()
  const soutienSources = collectSoutienWords(pages, seed, cache && {
    previous: cache.wordSources, next: wordSources, shared: sharedCache?.wordSources,
  })
  const oldPages = cache?.pages
  const nextPages: BuiltConfigPage[] = []
  let drawsBySeed: Map<number, BuiltActivity[]> | undefined
  const findDraw = (input: PageConfig, activitySeed: number) => {
    if (!drawsBySeed) {
      drawsBySeed = new Map()
      for (const cachedPages of [oldPages, sharedCache?.pages]) {
        for (const page of cachedPages ?? []) for (const activity of page.activities) {
          if (activity.worksheetSeed !== seed) continue
          const group = drawsBySeed.get(activity.seed) ?? []
          group.push(activity)
          drawsBySeed.set(activity.seed, group)
        }
      }
    }
    return drawsBySeed.get(activitySeed)?.find(activity => sameActivityInput(activity.input, input, true))?.draw
  }
  const appendPage = (page: PageConfig, index: number, activityCache?: ActivityPageCache) => {
    const worksheet = buildPage(page, seed + index * PAGE_SEED_STEP, exerciseNo, seed, logisticsLayout?.evaluation, soutienSources, activityCache)
    const scoredBlocks = worksheet.blocks.filter(block => block.exerciseIndex > 0)
    if (scoredBlocks.length) {
      exerciseNo = Math.max(...scoredBlocks.map(block => block.exerciseIndex + activityNumberSpan(block.exerciseType, block.items)))
    }

    if (page.domain === 'santé') {
      const a5 = logisticsLayout?.a5 ?? page.worksheetPaper === 'a5'
      out.push(...paginateSanteWorksheet(worksheet, a5).map((sheet) => ({ ...sheet, configIndex: index })))
      return
    }

    const soutienOrders = new Set<WorksheetBlock>()
    if (page.domain === 'soutien-fr') {
      pageBlocks(page).forEach((block, index) => {
        const worksheetBlock = worksheet.blocks[index]
        if (worksheetBlock?.items.length && parseSoutienType(block.exerciseType)?.kind === 'ordre' &&
            hasSoutienOrderFilters(block)) soutienOrders.add(worksheetBlock)
      })
    }
    const flowsWithMath = (block: WorksheetBlock) => isShapeAnswerExercise(block.exerciseType) || block.exerciseType === FRACTION_PRIORITIES ||
      isMathCardPractice(block.exerciseType) || page.domain === 'algèbre' &&
      ![CONNECT_NUMBERS, COUNT_COLLECTIONS, LARGE_COLLECTIONS, THROWING_GAME, NUMBER_RIDDLES].includes(block.exerciseType) &&
      !(block.items[0]?.numberWorkshop?.kind === 'group' && (block.items[0].numberWorkshop.circle || block.items[0].numberWorkshop.frogs)) &&
      !isMathTopicGlossary(block.exerciseType) &&
      !isMentalTable(block.exerciseType) && (!isWorksheetPractice(block.exerciseType) || isIntegerTrackPractice(block.exerciseType) ||
        isCrossedNumbers(block.exerciseType) || block.exerciseType === FRACTION_PARTITION || block.exerciseType === FRACTION_NUMBER_LINE || block.exerciseType === FRACTION_STRIPS || block.exerciseType === DECIMAL_SURFACES || block.exerciseType === 'decimaux-placer-droite' ||
        block.exerciseType === DECIMAL_EQUAL_RESULTS && block.items.every(item => item.worksheetPractice?.equalResults))
    const hasFullPageContent = (block: WorksheetBlock) =>
      fleSourceDomain(page.domain, block.exerciseType) !== page.domain ||
      Boolean(block.items[0]?.flePage) ||
      (isReadingChartExercise(block.exerciseType) && block.items.some(item => item.readingChart)) ||
      block.exerciseType === READ_TEMPERATURE || block.exerciseType === TEMPERATURE_VARIATION ||
      block.exerciseType === CLASSIFY_ANGLES || block.exerciseType === FIGURE_PROPERTIES || block.exerciseType === TOWN_MAP || block.exerciseType === reperageExercises.positions || (!flowsWithMath(block) && worksheetActivityCanContinue(block.exerciseType)) || soutienOrders.has(block) ||
      ((block.exerciseType === REAL_MAP_TYPE || block.exerciseType === CFR_PLAN_TYPE) && block.items[0]?.sionMap) || block.exerciseType === SUM_BUBBLES || isFishingPractice(block.exerciseType) || block.exerciseType === mentalTypes.squirrel ||
      block.exerciseType === pictureMathTypes.bee || fillsPictureActivityPage(block.exerciseType) ||
      (block.problemHelp && !isGroupedProblem(block.exerciseType)) || isShortProblemType(block.exerciseType) || block.exerciseType === 'figures-plan-piles' || Boolean(grammarScenarioFor(block.exerciseType)) ||
      block.items.some((item) => item.mathTheory || item.grammarTheoryFalc || item.spatialReasoning || item.soundMemo) ||
      (worksheet.blocks.length > 1 && isGrammaireTheoryType(block.exerciseType))
    const mathPagination = usesMathAutoPagination(page.domain)
    const mathMaxItems = mathPagination ? logisticsLayout?.mathMaxItemsByConfig?.[index] : undefined
    if (mathPagination || worksheet.blocks.some(hasFullPageContent)) {
      let continuation = false
      const append = (blocks: WorksheetBlock[], measureMathRows = false) => {
        if (blocks.length === 0) return
        const sheet = {
          ...worksheet,
          blocks,
          items: blocks.flatMap((block) => block.items),
          configIndex: index,
          isContinuation: continuation,
          measureMathRows,
        }
        // Les séances de vocabulaire sont déjà paginées, y compris les feuilles à deux exercices.
        if (blocks.every(block=>block.items[0]?.flePage?.dossier?.options.training?.sequence)) {
          out.push(sheet)
          continuation = true
          return
        }
        if (isFleDomain(page.domain) || (page.domain === 'soutien-fr' && blocks.some(b => fleSourceDomain(page.domain, b.exerciseType) === 'grammaire'))) {
          out.push(...(splitGradedGrammarPages(sheet) ?? [sheet]).flatMap(paginateCommunicationQuestions))
          continuation = true
          return
        }
        const canSplitQuestions = ['grammaire', 'société', 'vie-scolaire'].includes(page.domain) || isTpfFamilyDomain(page.domain)
        out.push(...(canSplitQuestions && !blocks.some(hasFullPageContent) ? paginateCommunicationQuestions(sheet) : [sheet]))
        continuation = true
      }
      const a5 = logisticsLayout?.a5 ?? page.worksheetPaper === 'a5'
      const appendOrdinary = (blocks: WorksheetBlock[]) => {
        if (mathPagination) appendMathExercisePages(blocks, {
          a5, algebra: page.domain === 'algèbre', hideChrome: Boolean(logisticsLayout?.hideChrome),
          fontScale: logisticsLayout?.fontScale ?? 1, maxItems: mathMaxItems,
          metrics: logisticsLayout?.algebraMetricsByConfig?.[index], margins: page.worksheetMargins, blockGap: page.exerciseGapPx,
        }, () => index > 0 || continuation, slices => append(slices, page.domain === 'algèbre'))
        else append(blocks)
      }
      let preceding: WorksheetBlock[] = []
      const configIndex = index
      worksheet.blocks.forEach((block, index) => {
        const sourceBlockIndex = block.sourceBlockIndex ?? index
        if (!hasFullPageContent(block)) {
          preceding.push({ ...block, sourceBlockIndex })
          return
        }
        appendOrdinary(preceding)
        preceding = []
        if (block.exerciseType === CFR_PLAN_TYPE && block.items[0]?.sionMap) {
          append([{ ...block, sourceBlockIndex, realMapPart: 'map', items: block.items.slice(0, 1) }])
          append([{ ...block, sourceBlockIndex, realMapPart: 'questions', items: block.items.slice(1), itemOffset: 1 }])
          return
        }
        // Une fiche FLE peut alterner des leçons et des activités de plusieurs banques.
        // Chaque banque pagine son propre bloc, sans perdre son index dans l'éditeur.
        const sourceDomain = fleSourceDomain(page.domain, block.exerciseType)
        if (sourceDomain !== page.domain && sourceDomain !== 'grammaire') {
          const sheet = {
            ...worksheet, domain: sourceDomain, exerciseType: block.exerciseType,
            topic: exerciseTypeById[block.exerciseType]!.topic, title: block.title, instruction: block.instruction,
            blocks: [{ ...block, sourceBlockIndex }], items: block.items, columns: block.columns,
          }
          const parts = sourceDomain === 'santé'
            ? paginateSanteWorksheet(sheet, logisticsLayout?.a5 ?? page.worksheetPaper === 'a5')
            : paginateCommunicationQuestions(sheet)
          out.push(...parts.map(part => ({
            ...part, domain: page.domain, configIndex, isContinuation: continuation || part.isContinuation,
          })))
          continuation = true
          return
        }
        if (block.items[0]?.flePage) {
          for (const sheet of vocabularySheets(worksheet.blocks,index)) append(sheet)
          return
        }
        if (block.exerciseType === REAL_MAP_TYPE && block.items[0]?.sionMap) {
          const { family } = realMapPlan(block.items[0].sionMap.planId)
          const separatePages = pageBlocks(page)[sourceBlockIndex]?.realMapSeparatePages
          if (separatePages ?? (family === 'europe' || family === 'world')) {
            append([{ ...block, sourceBlockIndex, realMapPart: 'map', realMapRotated: separatePages === true }])
            append([{ ...block, sourceBlockIndex, realMapPart: 'questions' }])
          } else append([{ ...block, sourceBlockIndex, realMapPart: 'combined' }])
          return
        }
        const scenario = grammarScenarioFor(block.exerciseType)
        if (scenario) {
          const stages = paginateGrammarScenario(block, scenario, pageBlocks(page)[sourceBlockIndex]?.grammarScenarioExercises)
          for (const stage of stages.length ? stages : [block]) append([{ ...stage, sourceBlockIndex }])
          return
        }
        if (isGrammaireTheoryType(block.exerciseType) || block.items.some(item => item.grammarTheoryFalc)) {
          let itemOffset = 0
          for (const items of theoryPageSlices(block.items, block.tcfPageBreakAfter, page.continueOnNextPage)) {
            append([{
              ...block,
              sourceBlockIndex,
              itemOffset,
              items,
            }])
            itemOffset += items.length
          }
          return
        }
        if (sourceDomain === 'grammaire' && page.domain !== 'grammaire') {
          // Une série partage la page. Seules les coupures de questions la divisent.
          append([{ ...block, sourceBlockIndex }])
          return
        }
        const largeText = (logisticsLayout?.fontScale ?? 1) > 1.25
        if (isClosestResultPractice(block.exerciseType)) {
          const groups = [...closestResultGroups(block.items).values()]
          if (!groups.length) {
            append([{ ...block, sourceBlockIndex }])
            return
          }
          const groupSize = groups[0]?.length ?? 0
          const first = block.items[0]?.mentalPractice
          const resultCount = groupSize + (first?.kind === 'closest' ? first.distractors?.length ?? 1 : 0)
          const rows = Math.ceil(groupSize / (a5 ? 4 : 5)) + Math.ceil(resultCount / (a5 ? 8 : 10))
          const extraGap = isOrganisedCalculation(block.exerciseType) ? ORGANISED_CALCULATION_EXTRA_GAP : 0
          const height = (rows * 40 + 24 + (block.questionGapPx ?? 0)) * Math.max(1, logisticsLayout?.fontScale ?? 1) + extraGap
          let itemOffset = 0
          for (let start = 0; start < groups.length;) {
            const header = !logisticsLayout?.hideChrome && index === 0 && !continuation
            const available = a5 ? header ? 360 : 540 : header ? 730 : 920
            const groupsPerPage = Math.max(1, Math.floor((available - (start === 0 ? 105 : 25)) / height))
            const items = groups.slice(start, start + groupsPerPage).flat()
            append([{ ...block, ...headingForSlice(block, itemOffset, block.items), items, itemOffset, sourceBlockIndex }])
            itemOffset += items.length
            start += groupsPerPage
          }
          return
        }
        const [additionOpening, additionPractice] = block.items
        if (page.domain === 'algèbre' && a5 && block.items.length === 2 &&
          !additionOpening?.mathTheory?.illustratedKey && additionOpening?.mathTheory?.additionSheet?.page === 1 && additionPractice?.mathTheory?.additionSheet?.page === 2) {
          const slice = { ...block, sourceBlockIndex }
          append([{ ...slice, mathStudyPage: 1, itemOffset: 0, items: [additionOpening] }])
          append([{ ...slice, mathStudyPage: 2, itemOffset: 0, title: '', instruction: '' }])
          append([{ ...slice, mathStudyPage: 3, itemOffset: 1, title: '', instruction: '', items: [additionPractice] }])
          return
        }
        if (block.exerciseType === DESCRIPTION_WORKSHOP && a5) {
          const item = block.items[0]
          const workshop = item?.geometryWorkshop
          if (item && workshop) {
            append([{ ...block, sourceBlockIndex, instruction: 'Observe les dix figures et leurs lettres.',
              geometryWorkshopPart: 'figures', items: [{ ...item, noPoints: true }] }])
            append([{ ...block, sourceBlockIndex, title: '', geometryWorkshopPart: 'clues' }])
            return
          }
        }
        const capacity = block.exerciseType === FRACTION_CHOICE_TRACK ? FRACTION_CHOICE_MAX
          : block.exerciseType === SHEEP_PEN_SUBTRACTION ? 2 : Math.min(mathMaxItems ?? Infinity,
          worksheetActivityCapacity(block, a5, largeText, soutienOrders.has(block)))
        for (let offset = 0; offset < block.items.length; offset += capacity) {
          const end = offset + capacity
          const expanded = Boolean(logisticsLayout?.hideChrome) || !a5 && (index > 0 || continuation)
          const pageItems = block.items.slice(offset, end)
          const tracing = block.exerciseType === TRACE_SEGMENTS
          const crossings = pageItems.filter(item => item.measurementWorkshop?.pointDistances?.crossing).length
          // Leave room for the two 25px margins of the straight-line question on the same sheet.
          const crossingHeight = a5 ? 82 : pageItems.length === 1 ? (expanded ? 146 : 123)
            : crossings === 2 ? (expanded ? 78 : 53) : expanded ? 128 : 70
          const drawingHeight = a5 ? (offset === 0 ? (tracing ? 69 : 72) : 82)
            : pageItems.length === 1 ? (expanded ? 150 : 112)
              : expanded ? 78 : tracing ? 53 : 56
          const fontAllowanceMm = largeText ? 8 : 0
          const items = pageItems.map(item => {
            const workshop = item.measurementWorkshop
            if (!workshop) return item
            const { brokenLines, drawnSegments, floorboardPuzzle, measuredSegments, pointDistances, values } = workshop
            let measurementWorkshop = workshop
            if (measuredSegments && values) {
              const answerPaddingMm = Math.ceil(MEASURED_SEGMENT_ANSWER_PADDING * 25.4 / 96)
              measurementWorkshop = buildMeasuredSegments(values, { ...measuredSegments, width: measuredSegmentWidth(a5) },
                drawingHeight - fontAllowanceMm - answerPaddingMm)
            } else if (drawnSegments) {
              measurementWorkshop = buildDrawnSegments(drawnSegments, traceDrawingWidth(a5), drawingHeight - fontAllowanceMm)
            } else if (pointDistances) {
              measurementWorkshop = buildPointsOnLines({ ...pointDistances, compact: a5 }, crossingHeight - fontAllowanceMm)
            } else if (floorboardPuzzle) {
              const height = a5 ? 111 : expanded ? 229 : 168
              measurementWorkshop = buildFloorboardPuzzle({ ...floorboardPuzzle, compact: a5 }, height - fontAllowanceMm)
            } else if (brokenLines && (Boolean(brokenLines.expanded) !== expanded || brokenLines.compact !== a5)) {
              measurementWorkshop = buildBrokenLines({ ...brokenLines, compact: a5, expanded })
            }
            return measurementWorkshop !== workshop ? { ...item, measurementWorkshop,
              answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') } : item
          })
          const slice = {
            ...block,
            ...headingForSlice(block, offset, block.items),
            ...([MEASURE_UNIT_STRIP, geometryPractice.units, MEASURE_SEGMENTS, TRACE_SEGMENTS, POINTS_ON_LINES, BROKEN_LINES, BALANCE_WEIGHTS, GRID_TRAILS].includes(block.exerciseType) && { instruction: block.instruction }),
            sourceBlockIndex,
            itemOffset: offset,
            document: offset === 0 ? block.document : undefined,
            items,
            problemDraftGrids: block.problemDraftGrids?.slice(offset, end),
          }
          const lesson = slice.items[0]?.mathTheory
          if (lesson?.illustratedKey) {
            append([{ ...slice, mathStudyPage: 1 }])
            if (!oneIllustratedPage(lesson)) {
              append([{ ...slice, title: '', instruction: '', mathStudyPage: 2 }])
            }
          } else if ((page.domain === 'algèbre' || page.domain === 'géométrie') &&
              lesson && !lesson.singleStudyPage && !lesson.placeValueWithZero && (lesson.subtraction || lesson.guide || lesson.studyExplanationTables?.length || lesson.chart || lesson.jumps ||
                lesson.topic === MEASUREMENT_TOPIC || lesson.topic === COMPARISON_TOPIC || lesson.illustration === 'reperage-positions-theorie')) {
            append([{ ...slice, mathStudyPage: 1 }])
            append([{ ...slice, title: '', instruction: '', mathStudyPage: 2 }])
            if (mathStudySummaryOnThirdPage(lesson, a5)) {
              append([{ ...slice, title: '', instruction: '', mathStudyPage: 3 }])
            }
          } else {
            append([slice])
          }
        }
      })
      appendOrdinary(preceding)
      return
    }

    const isCom =
      page.exerciseType.includes('-com-orale') || page.exerciseType.includes('-com-ecrite')
    const isTheory =
      isGrammarTheoryType(page.exerciseType) || isGrammaireTheoryType(page.exerciseType)
    const isJeuxDuplex =
      page.exerciseType === 'jeux-vocabulaire' ||
      page.exerciseType === 'jeux-devinettes' ||
      page.exerciseType === 'jeux-memory' ||
      page.exerciseType === 'jeux-intrus' ||
      page.exerciseType === 'jeux-dominos'
    // Jeux recto-verso : une feuille A4 par grille (recto puis verso).
    // Pas « suite » : ce sont deux faces d’une même fiche, pas un débordement.
    if (isJeuxDuplex && worksheet.items.length >= 2) {
      const block = worksheet.blocks[0]
      worksheet.items.forEach((item, part) => {
        const side = part === 0 ? 'Recto' : 'Verso'
        out.push({
          ...worksheet,
          title: `${worksheet.title} — ${side}`,
          instruction: '',
          items: [item],
          blocks: block
            ? [
                {
                  ...block,
                  title: side,
                  instruction: '',
                  items: [item],
                },
              ]
            : worksheet.blocks,
          configIndex: index,
          isContinuation: false,
        })
      })
      return
    }
    // Loto : paires (page grilles + verso thème), puis lot animateur.
    if (page.exerciseType === 'jeux-loto' && worksheet.items.length > 0) {
      const block = worksheet.blocks[0]
      const pushSheet = (item: (typeof worksheet.items)[number], side: string) => {
        out.push({
          ...worksheet,
          title: side ? `${worksheet.title} — ${side}` : worksheet.title,
          instruction: '',
          items: [item],
          blocks: block
            ? [{ ...block, title: side || block.title, instruction: '', items: [item] }]
            : worksheet.blocks,
          configIndex: index,
          isContinuation: false,
        })
      }
      let i = 0
      while (i < worksheet.items.length) {
        const cur = worksheet.items[i]!
        const next = worksheet.items[i + 1]
        const kind = cur.gameBoard?.kind
        if (kind === 'loto-page' && next?.gameBoard?.kind === 'loto-back') {
          pushSheet(cur, 'Recto')
          pushSheet(next, 'Verso')
          i += 2
          continue
        }
        pushSheet(cur, kind === 'loto-call' ? 'Lot animateur' : '')
        i += 1
      }
      return
    }
    const soutienAudioPages = paginateSoutienAudioA5(worksheet, logisticsLayout?.fontScale)
    if (soutienAudioPages) {
      out.push(...soutienAudioPages.map((sheet) => ({ ...sheet, configIndex: index })))
      return
    }
    const phraseImagePages=splitPhraseImagePages(worksheet,{firstPageHasHeader:out.length===0})
    if(phraseImagePages){out.push(...phraseImagePages.map(sheet=>({...sheet,configIndex:index})));return}
    const cscPages = splitCscColumnPages(worksheet)
    if (cscPages) {
      out.push(...cscPages.map(sheet=>({...sheet,configIndex:index})))
      return
    }
    if (page.domain === LOGISTIQUE_PQ_DOMAIN) {
      const configs = pageBlocks(page)
      worksheet.blocks.forEach((block, sourceBlockIndex) => {
        const workDetails = logistiquePqWorkDetails.get(block.exerciseType)
        const interviewDocuments = logistiquePqInterviewDocuments.get(block.exerciseType)
        const documents = workDetails && block.document ? [block.document, ...workDetails] : interviewDocuments
        const station = topicById[configs[sourceBlockIndex]?.topic ?? page.topic]?.label
        documents?.forEach((document, part) => {
          out.push({
            ...worksheet,
            title: workDetails ? LOGISTIQUE_PQ_WORK_TITLE : 'Entretien professionnel · Stockage',
            columns: 1,
            blocks: [{
              ...block, sourceBlockIndex, columns: 1, document, items: [],
              title: interviewDocuments ? station ?? 'Entretien professionnel' : block.title,
              instruction: workDetails && part === 0 ? block.instruction : '',
            }],
            items: [],
            configIndex: index,
            isContinuation: sourceBlockIndex > 0 || part > 0,
          })
        })
        if (workDetails) return
        const config = configs[sourceBlockIndex]
        const pages = interviewPages(block.items)
        if (!pages.length && block.document) pages.push({ items: [], offset: 0 })
        for (const { items, offset } of pages) {
          const step = items[0]?.logistiquePqStep
          const heading = config?.sheetTitle?.trim() || 'Questions'
          const questionTitle = interviewDocuments
            ? `${heading} · ${step?.task ?? logistiquePqInterviewSubject(block.exerciseType, config?.logistiquePqInterviewSubject).label}`
            : block.title
          const continued = offset > 0 && block.items[offset - 1]?.logistiquePqStep?.taskId === step?.taskId
          out.push({
            ...worksheet,
            columns: 1,
            blocks: [{
              ...block,
              title: continued ? `${questionTitle} (suite)` : questionTitle,
              document: offset === 0 ? block.document : undefined,
              sourceBlockIndex,
              itemOffset: offset,
              columns: 1,
              questionGapPx: block.questionGapPx ?? 9,
              items,
            }],
            items,
            configIndex: index,
            isContinuation: sourceBlockIndex > 0 || offset > 0 || Boolean(interviewDocuments),
          })
        }
      })
      return
    }
    if (isLogistiqueDomain(page.domain)) {
      const sheets = splitLogistiquePages(worksheet, { ...logisticsLayout, firstPageHasHeader: out.length === 0 })
      out.push(...sheets.map((sheet) => ({ ...sheet, configIndex: index })))
      return
    }
    if (page.domain === 'acm') {
      const singleRow = page.worksheetPaper === 'a5' || (logisticsLayout?.fontScale ?? 1) > 1.25
      out.push(...paginateAcmWorksheet(worksheet, singleRow).map((sheet) => ({ ...sheet, configIndex: index })))
      return
    }

    if (isFleDomain(page.domain) || isTpfFamilyDomain(page.domain) || ['grammaire', 'société', 'vie-scolaire'].includes(page.domain)) {
      const sheets = (splitGradedGrammarPages(worksheet) ?? [worksheet]).flatMap(paginateCommunicationQuestions)
      if (sheets.length > 1 || sheets[0] !== worksheet) {
        out.push(...sheets.map((sheet) => ({ ...sheet, configIndex: index })))
        return
      }
    }

    // Théorie : une feuille, sauf aux blocs `{ kind: 'page' }` (pas de plafond de 6).
    if (isTheory) {
      const sourceBlock = worksheet.blocks[0]
      const items = sourceBlock?.items ?? worksheet.items
      const breaks = sourceBlock?.tcfPageBreakAfter ?? page.tcfPageBreakAfter
      const sheets = theoryPageSlices(items, breaks, page.continueOnNextPage)
      if (!sourceBlock || sheets.length <= 1) {
        const kept = sheets[0] ?? items.filter((item) => item.theoryBlock?.kind !== 'page')
        out.push({
          ...worksheet,
          items: kept,
          blocks: sourceBlock ? [{ ...sourceBlock, items: kept }] : worksheet.blocks,
          configIndex: index,
          isContinuation: false,
        })
        return
      }
      const keptItems = sheets.flat()
      let itemStart = 0
      sheets.forEach((sliceItems, part) => {
        const offset = itemStart
        itemStart += sliceItems.length
        out.push({
          ...worksheet,
          items: sliceItems,
          blocks: [
            {
              ...sourceBlock,
              ...headingForSlice(sourceBlock, offset, keptItems),
              document: part === 0 ? sourceBlock.document : undefined,
              items: sliceItems,
              itemOffset: offset,
            },
          ],
          configIndex: index,
          isContinuation: part > 0,
        })
      })
      return
    }

    const pageCap = 4
    const totalItems = worksheet.items.length
    if (!page.continueOnNextPage || !isCom || totalItems <= pageCap) {
      out.push({ ...worksheet, configIndex: index, isContinuation: false })
      return
    }

    let offset = 0
    let part = 0
    while (offset < totalItems) {
      const sliceEnd = offset + pageCap
      const headBlocks = worksheet.blocks
        .map((block) => ({
          ...block,
          ...headingForSlice(block, offset, block.items),
          document: part === 0 ? block.document : undefined,
          items: block.items.slice(offset, sliceEnd),
          itemOffset: offset,
          oralAnswerModes: block.oralAnswerModes?.slice(offset, sliceEnd),
          problemDraftGrids: block.problemDraftGrids?.slice(offset, sliceEnd),
        }))
        .filter((block) => block.items.length > 0)

      out.push({
        ...worksheet,
        items: headBlocks.flatMap((block) => block.items),
        blocks: headBlocks,
        configIndex: index,
        isContinuation: part > 0,
      })
      offset = sliceEnd
      part++
    }
  }

  for (const [index, page] of pages.entries()) {
    if (!cache) appendPage(page, index)
    else {
      const previous = oldPages?.[index]
      const key = { page, seed, start: exerciseNo, first: out.length === 0,
        a5: logisticsLayout?.a5, hideChrome: logisticsLayout?.hideChrome,
        fontScale: logisticsLayout?.fontScale, evaluation: logisticsLayout?.evaluation,
        limit: logisticsLayout?.mathMaxItemsByConfig?.[index], metrics: logisticsLayout?.algebraMetricsByConfig?.[index],
        words: page.domain === 'soutien-fr' || page.domain === 'alphabetisation'
          ? pageBlocks(page).map(block => {
            const source = soutienSources.get(soutienSourceKey(page, block.exerciseType))
            return source && { type1: [...(source.type1 ?? [])], type5: source.type5 }
          }) : undefined,
      }
      const shared = sharedCache?.pages[index]
      const reusable = previous && sameWorksheetData(previous.key, key) ? previous
        : shared && sameWorksheetData(shared.key, key) ? shared : undefined
      if (reusable) {
        out.push(...reusable.sheets)
        exerciseNo = reusable.end
        nextPages.push(reusable)
      } else {
        const first = out.length
        const activities: BuiltActivity[] = []
        const documents: ActivityPageCache['documents'] = []
        appendPage(page, index, { previous, activities, documents, findDraw })
        const sheets = out.slice(first).map((sheet, part) => reuseWorksheetPage(sheet, previous?.sheets[part]))
        for (const [part, sheet] of sheets.entries()) out[first + part] = sheet
        nextPages.push({ key, activities, documents, sheets, end: exerciseNo })
      }
    }
    yield index + 1
  }
  const withTotals = pages[0]?.customMathAssessment && isTpmFamilyConsignesType(pages[0].exerciseType)
    ? withCustomMathAssessmentTotals(out, defaultPoints)
    : withTcfInformationTotals(out, defaultPoints, pages[0]?.customFrenchAssessment ? pages : undefined)
  const result = withTotals.some(s=>s.items[0]?.flePage || (s.domain==='fle-a1' && s.topic===greetingTopic))
    ? numberFleActivities(withTotals) : withTotals
  if (!cache) return result
  // Assessment totals can replace their information page even when the score is unchanged.
  const sheets = result.map((sheet, index) =>
    sheet === out[index] ? sheet : reuseWorksheetPage(sheet, cache.sheets?.[index]))
  cache.pages = nextPages
  cache.wordSources = wordSources
  if (cache.sheets?.length === sheets.length && sheets.every((sheet, index) => sheet === cache.sheets?.[index])) {
    return cache.sheets
  }
  cache.sheets = sheets
  return sheets
}

export function buildWorksheets(...args: Parameters<typeof worksheetBuildSteps>): WorksheetPage[] {
  const steps = worksheetBuildSteps(...args)
  let step = steps.next()
  while (!step.done) step = steps.next()
  return step.value
}
