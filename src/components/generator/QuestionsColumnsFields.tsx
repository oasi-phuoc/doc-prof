import { hasThreeRootColumns } from '@/math/root-practice'
import { hasThreePowerColumns } from '@/math/power-templates'
import { PositionSceneSettings } from './PositionSceneSettings'
import { positionSceneDetails } from '@/math/position-scenes'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { CHOOSE_MEASUREMENT_UNIT } from '@/math/measurement-practice'
import { CIRCULAR_GRID, COMPLETE_SOLID_PLAN, OBLIQUE_GRID, gridTaskCounts, MAX_GRID_TASK_SHAPES, MAX_SOLID_PLAN_PILES, SIDE_VIEW, solidPlanPileCount } from '@/math/spatial-reasoning'
import { isReperageFormes } from '@/math/coord-reperage'
import { geometryPractice } from '@/math/geometry-curriculum-practice'
import { reperageExercises } from '@/math/reperage-practice'
import { countingTypes, matchingPairCount } from '@/math/counting'
import { SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES } from '@/math/subtraction-objects'
import { isMultiplicationPicturePractice } from '@/math/picture-exercise-catalog'
import { ILLUSTRATED_DIVISION } from '@/math/illustrated-division'
import { isGroupedProblem, problemFamilyMinimumCount } from '@/math/grouped-problems'
import { BEE_COLUMNS, BEE_ROWS, beeMazeSize, BLACKJACK_MAX_TARGET, blackjackTarget, feederBagCount, feederDecoyCount, FEEDER_BAG_COUNTS, FEEDER_DECOY_COUNTS, isBlackjackType, isPicturePyramid, pictureMathTypes, PYRAMID_LEVELS, pyramidLevelCount, SUBTRACTION_PATH_COLUMNS, SUBTRACTION_PATH_ROWS, subtractionPathSize } from '@/math/arithmetic-pictures'
import { bubbleCount, bubbleTarget, CALCULATION_CHAIN, chainLoopCount, DEFAULT_TARGET_COUNT, FISHING_DIVISION, FISHING_MULTIPLICATION, fishingDecoyCount, fishingRodCount, isFishingPractice, MAX_BUBBLE_COUNT, MAX_BUBBLE_TARGET, MAX_CHAIN_LOOPS, MAX_FISHING_DECOYS, MAX_FISHING_COUNT, MIN_CHAIN_LOOPS, MIN_FISHING_COUNT, PICTURE_ADDITIONS, SUBTRACTION_TARGETS, SUM_BUBBLES } from '@/math/illustrated-arithmetic'
import { keyDoorCounts, MAX_DECOY_DOORS, MAX_KEYS, MIN_KEYS } from '@/math/key-doors'
import { butterflyDecoyCount, butterflyFlowerCount, closestDecoyCount, closestGroupCount, closestQuestionCount, isArithmeticTrail, isClosestResultPractice, MAX_BUTTERFLY_DECOYS, MAX_BUTTERFLY_FLOWERS, MAX_CLOSEST_DECOYS, MAX_CLOSEST_GROUPS, mentalTypes, MIN_BUTTERFLY_FLOWERS, MIN_CLOSEST_QUESTIONS, squirrelDimensions, SQUIRREL_MIN_SIDE } from '@/math/mental-practice'
import { isMathCardPractice, FRACTION_CHOICE_TRACK, isWorksheetPractice } from '@/math/worksheet-practice'
import { isMeasurementWorkshop } from '@/math/measurement-workshop'
import { chartExerciseTypes } from '@/math/reading-charts'
import { BRICK_ROW_COUNTS, comparisonSelectionSize, comparisonTypes, SELECTION_COLUMN_COUNTS, SELECTION_ROW_COUNTS } from '@/math/comparison'
import { PETANQUE, PETANQUE_MIN_BALLS, petanqueBallCount } from '@/math/petanque'
import { BEACH, BEACH_MIN_SWIMMERS, beachSwimmerCount } from '@/math/beach'
import { COLOR_BEAMS_MAX_NUMBERS, COLOR_BEAMS_MIN_NUMBERS, colorBeamsNumberCount, colorBeamsVariant, COMPARISON_NUMBER_COUNTS, comparisonNumberCount, comparisonWorkshopVariant, NUMBER_RIDDLES, THROWING_GAME } from '@/math/numeracy-workshop'
import { APPLE_TREE_MIN, COUNT_COLLECTIONS, countingCollectionAppleTreeCount, countingCollectionBowlCount, countingCollectionQuestionLimit, isCountingCollectionSupportTemplate } from '@/math/counting-collections'
import { CONNECT_NUMBERS } from '@/math/number-reading'
import { mathTheoryTopic } from '@/math/theory-lessons'
import { isMathTopicGlossary, mathGlossaryBank } from '@/math/glossary-banks'
import { isGuidedColumnType, isSingleColumnPractice, REAL_MAP_TYPE } from '@/math/guided-practice'
import { worksheetBlockColumns, worksheetColumnChoices } from '@/math/worksheet-columns'
import { SYMMETRY_WORKSHOP } from '@/math/geometry-workshop'
import { isFundamentalPractice, SHAPE_PRACTICE } from '@/math/fundamental-practice'
import { mapBackgroundLabels, REAL_MAP_GRID_LIMITS, realMapFamilies, realMapGrid, realMapPlan, selectableRealMapPlans } from '@/math/real-map-catalog'
import { mapQuestionCount, mapQuestionLimit } from '@/math/real-map-practice'
import { PARK_PERIMETER } from '@/math/park-perimeter'
import { parkScenesForVariant } from '@/math/park-perimeter-scenes'
import { TOWN_MAP } from '@/math/town-map'
import { TownMapFields } from './TownMapFields'
import { isLogistiqueReferenceType, logistiquePresentationFor, logistiquePresentationLabels,
  logistiqueTheoryOptionLabels, logistiqueTheoryOptions, logistiqueType } from '@/logistique/catalog'
import { logistiqueHasFalc, logistiqueHasSummary, logistiqueHasTheoryOption, logistiqueHasWording, logistiqueModuleCapacities } from '@/logistique/generate'
import { applyLogistiqueWording, logistiqueWordingMode } from '@/logistique/wording'
import { SelectBox } from './SelectBox'
import { FieldHelp } from './FieldHelp'
import { supportsActivityQuestionCount } from './activity-settings'
import { isSocieteType } from '@/societe/types'
import { isSanteType } from '@/sante/types'
import { SANTE_BODY_LISTEN_TYPE, SANTE_PAIN_FORM_TYPE, santePracticeForType } from '@/sante/catalog'
import { isSanteOrderType } from '@/sante/phrases'
import { santeReadingBank } from '@/sante/reading'
import { isAcmType } from '@/acm/types'
import {
  blockPointsTotal,
  formatPointsLabel,
  isTpmConsignesType,
} from '@/tpm/test'
import { isAudioOnlyGrammarCo } from '@/grammaire/exercises/co-bank'
import { isTcmCfrConsignesType } from '@/tcm-cfr/test'
import { isTcmCscConsignesType } from '@/tcm-csc/test'
import { mathCorrectionInstruction } from '@/tpm/correction'
import { TextField } from '@/tcf/fields'
import { logiqueBankOptions } from '@/logique/generate'
import {
  isTcfConsignesType,
  tcfNiveauFromDifficulty,
} from '@/tcf/catalog'
import {
  tcfCoAudioSlotCount,
  tcfCoCanDifferentiatePoints,
  tcfCoComposeQuestionCount,
  tcfCoPointsRowLabel,
} from '@/tcf/co-audio-slots'
import {
  tcfCeCanDifferentiatePoints,
  tcfCeQuestionCountHint,
  tcfIsPeTaggedSlot,
} from '@/tcf/tagged-picker'
import { clearLibreContentFreeze, isOralComprehensionExercise } from '@/components/generator/page-helpers'
import { useEffect, useId, useState } from 'react'
import type { ExerciseBlock, LogistiqueFormatSelection, WorksheetPage } from '@/math/types'
import { SOUTIEN_LEVEL_FILTERS } from '@/francais/soutien/phrases-data'

/** Total de formes CSC : la saisie reste libre, la valeur n’est retenue qu’entre 12 et 80. */
const SOUTIEN_COUNT_HELP: Readonly<Partial<Record<string, string>>> = {
  lettres: 'Chaque ligne contient huit lettres. Le tableau comporte au plus quinze lignes.',
  syllabes: 'Chaque ligne contient cinq syllabes en écriture script ou Playwrite.',
  completer: 'Les mots à compléter sont disposés sur deux colonnes.',
  'syllabe-son': 'Les cartes utilisent des mots d’au moins deux syllabes. L’audio peut être téléchargé.',
  determinants: 'La banque fournit des mots de type 5 au singulier et au pluriel.',
  compter: 'La banque commune propose des phrases où le son revient au moins trois fois.',
  lire: 'La banque commune propose des phrases où le son revient au moins trois fois.',
  'associer-audio': 'Chaque série comporte quatre codes QR et quatre mots.',
  'associer-image': 'Chaque série comporte quatre codes QR et quatre images de type 1.',
}

const beamNumberCounts = Array.from(
  { length: COLOR_BEAMS_MAX_NUMBERS - COLOR_BEAMS_MIN_NUMBERS + 1 },
  (_, index) => COLOR_BEAMS_MIN_NUMBERS + index,
)

export function ColumnsToggle({ label, value, choices, onChange }: {
  label: string; value: number; choices: readonly number[]; onChange: (value: number) => void
}) {
  return <div className="mode-toggle-block activity-columns-field">
    <b>{label}</b>
    <div className="mode-toggle column-count-toggle" role="group" aria-label={label}>
      {choices.map(count => <button type="button" key={count} className={count === value ? 'active' : ''}
        aria-pressed={count === value} onClick={() => onChange(count)}>{count}</button>)}
    </div>
  </div>
}

function CountIconTotalField({
  value,
  onChange,
}: {
  value: number | undefined
  onChange: (total: number | undefined) => void
}) {
  const [draft, setDraft] = useState(value == null ? '' : String(value))
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    if (!focused) setDraft(value == null ? '' : String(value))
  }, [focused, value])
  return (
    <NumberEntry
      className="pill-input"
      inputMode="numeric"
      min={12}
      max={80}
      step={1}
      aria-label="Nombre total de formes dans le cadre"
      value={draft}
      placeholder="Au hasard"
      onFocus={() => setFocused(true)}
      onChange={(event) => {
        const raw = event.target.value
        setDraft(raw)
        if (raw.trim() === '') {
          onChange(undefined)
          return
        }
        const total = Number(raw)
        if (Number.isInteger(total) && total >= 12 && total <= 80) onChange(total)
      }}
      onBlur={(event) => {
        setFocused(false)
        const raw = event.currentTarget.value.trim()
        if (raw === '') {
          onChange(undefined)
          setDraft('')
          return
        }
        const total = Math.max(12, Math.min(80, Math.round(Number(raw) || 12)))
        onChange(total)
        setDraft(String(total))
      }}
    />
  )
}

/** Champ points : vide → `undefined` (effectif 1) ; sinon demi-points ≥ 0.5. */
function parsePointsInput(raw: string): number | undefined {
  const text = raw.trim().replace(',', '.')
  if (text === '') return undefined
  const n = Number(text)
  if (!Number.isFinite(n)) return undefined
  return Math.max(0.5, Math.min(20, Math.round(n * 2) / 2))
}

export type QuestionsColumnsFieldsProps = {
  libreMode: boolean
  activeBlock: ExerciseBlock
  compactColumns: boolean
  updatePage: (patch: Partial<ExerciseBlock>) => void
  isTransform: boolean
  isReperage: boolean
  isSoutienLignes: boolean
  isSoutienMotsCount: boolean
  isSoutienRelier: boolean
  isSoutienCompleter: boolean
  isSoutienCols123: boolean
  isSoutienCols345: boolean
  isAlphaMotsCols: boolean
  isAlphaSyllabeTableCols: boolean
  isAlphaPrononcerCols: boolean
  hideColumnsOption: boolean
  isAlphabetisation: boolean
  soutienKind: string | undefined
  questionsInputOverflow: boolean
  bankOverflow: boolean
  bankQuestionCap: number | undefined
  questionsOverflow: boolean
  changeQuestionCount: (count: number) => void
  questionCountAtLimit: boolean
  maxQuestions: number
  isPhraseDomain: boolean
  isPhraseChart: boolean
  isVocabLearn: boolean
  isVocabPool: boolean
  isGramTheory: boolean
  isGrammaireDomain: boolean
  isGrammaireExercise: boolean
  isLogique: boolean
  isJeuxDomain: boolean
  isCalliDomain: boolean
  isSoutienFr: boolean
  isTcf: boolean
  isTpmInfoPage: boolean
  isSoutienMots: boolean
  isSoutienMotsMeles: boolean
  isTpmLike: boolean
  mathAssessment?: 'standard' | 'custom' | null
  frenchAssessment?: boolean
  evalMode: boolean
  activeSheet: WorksheetPage | undefined
  safeBlockIndex: number
  firstExerciseNo: number
  sheetTotalPoints: number
}

export function QuestionsColumnsFields(props: QuestionsColumnsFieldsProps) {
  const {
    libreMode,
    activeBlock,
    compactColumns,
    updatePage,
    isTransform,
    isReperage,
    isSoutienLignes,
    isSoutienMotsCount,
    isSoutienRelier,
    isSoutienCompleter,
    isSoutienCols123,
    isSoutienCols345,
    isAlphaMotsCols,
    isAlphaSyllabeTableCols,
    isAlphaPrononcerCols,
    hideColumnsOption,
    isAlphabetisation,
    soutienKind,
    questionsInputOverflow,
    bankOverflow,
    bankQuestionCap,
    questionsOverflow,
    changeQuestionCount,
    questionCountAtLimit,
    maxQuestions: configuredMaxQuestions,
    isPhraseChart,
    isVocabLearn,
    isVocabPool,
    isGramTheory,
    isGrammaireDomain,
    isGrammaireExercise,
    isLogique,
    isJeuxDomain,
    isCalliDomain,
    isSoutienFr,
    isTcf,
    isTpmInfoPage,
    isSoutienMots,
    isSoutienMotsMeles,
    isTpmLike,
    mathAssessment,
    frenchAssessment,
    evalMode,
    activeSheet,
    safeBlockIndex,
    firstExerciseNo,
    sheetTotalPoints,
  } = props
  const quantityId = useId()
  const [formatNotice, setFormatNotice] = useState('')
  const santeReading = Boolean(santeReadingBank(activeBlock.exerciseType))
  if (soutienKind === 'memo-son' || isAcmType(activeBlock.exerciseType) ||
    isSanteType(activeBlock.exerciseType) && !santeReading && !isSanteOrderType(activeBlock.exerciseType) && activeBlock.exerciseType !== SANTE_BODY_LISTEN_TYPE &&
      !santePracticeForType(activeBlock.exerciseType)) return null
  const grammarAudioOnly = isAudioOnlyGrammarCo(activeBlock.exerciseType,activeBlock.grammarCoLevel,activeBlock.grammarCoAudioId)
  const countsGroups = activeBlock.exerciseType === COUNT_COLLECTIONS && activeBlock.countingCollectionTemplate === 'groupes-de-dix'
  const countsAppleTrees = activeBlock.exerciseType === COUNT_COLLECTIONS && activeBlock.countingCollectionTemplate === 'pommier-le-plus-charge'
  const countsBowls = activeBlock.exerciseType === COUNT_COLLECTIONS && activeBlock.countingCollectionTemplate === 'bols-de-confettis'
  const countsPairs = activeBlock.exerciseType === countingTypes.matching
  const countsPetanque = activeBlock.exerciseType === PETANQUE
  const countsBeach = activeBlock.exerciseType === BEACH
  const isClosest = isClosestResultPractice(activeBlock.exerciseType)
  const isPositionScene = activeBlock.exerciseType === reperageExercises.positions
  const isSymmetry = activeBlock.exerciseType === SYMMETRY_WORKSHOP
  const savedSymmetryCount = isSymmetry && activeBlock.libreItems?.reduce((total, item) =>
    total + (item.geometryWorkshop?.panels.length ?? 1), 0)
  const displayedBlock = activeSheet?.blocks.find((block, index) => (block.sourceBlockIndex ?? index) === safeBlockIndex)
  const positionVisual = displayedBlock?.items[0]?.reperageVisual
  const positionScene = positionVisual?.kind === 'position-scene' ? positionVisual : undefined
  const positionQuantity = isPositionScene ? 'Questions sur l’image'
    : isReperageFormes(activeBlock.exerciseType) ? 'Formes'
      : activeBlock.exerciseType === geometryPractice.coordinates || activeBlock.exerciseType === reperageExercises.quadrants ? 'Points' : undefined
  const maxQuestions = isPositionScene ? Math.min(12, positionScene ? positionSceneDetails(positionScene.id).questions.length : 12)
    : configuredMaxQuestions
  const questionMin = countsPetanque ? PETANQUE_MIN_BALLS : countsBeach ? BEACH_MIN_SWIMMERS : isClosest ? MIN_CLOSEST_QUESTIONS : countsAppleTrees ? APPLE_TREE_MIN : isTransform ? 3
    : activeBlock.exerciseType === 'tcm-csc-ex14' || countsGroups || countsBowls || countsPairs ? 2
      : problemFamilyMinimumCount(activeBlock.exerciseType, activeBlock.problemSelection)
  const countsSupports = activeBlock.exerciseType === COUNT_COLLECTIONS && isCountingCollectionSupportTemplate(activeBlock.countingCollectionTemplate)
  const limitsCollectionQuestions = activeBlock.exerciseType === COUNT_COLLECTIONS &&
    countingCollectionQuestionLimit(activeBlock.countingCollectionTemplate) !== undefined
  const countsRugs = countsSupports && activeBlock.countingCollectionTemplate === 'paires-de-chaussures'
  const countsDiscs = colorBeamsVariant(activeBlock.exerciseType, activeBlock.numeracyVariant)
  const comparisonVariant = comparisonWorkshopVariant(activeBlock.exerciseType, activeBlock.numeracyVariant)
  const adjustsNumbers = comparisonVariant === 'ranger' || comparisonVariant === 'extremes'
  const hasBrickWall = activeBlock.exerciseType === comparisonTypes.bricks
  const hasSelectionGrid = hasBrickWall || activeBlock.exerciseType === comparisonTypes.bags
  const selectionSize = comparisonSelectionSize(activeBlock.comparisonGridRows, activeBlock.comparisonGridColumns, hasBrickWall)
  const limitsPlacementQuestions = comparisonVariant === 'place'
  const cscQuestionHint = activeBlock.exerciseType === 'tcm-csc-ex03' ? 'Nombres à entourer, 1 point chacun.'
    : activeBlock.exerciseType === 'tcm-csc-ex14' ? 'Segments à mesurer. Le tableau ajoute une colonne par segment.'
    : activeBlock.exerciseType === 'tcm-csc-ex15' ? 'Paires de points, 5 au plus.'
    : activeBlock.exerciseType === 'tcm-csc-ex17' ? 'Formes à nommer, 1 point chacune.'
    : activeBlock.exerciseType === 'tcm-csc-ex19' ? 'Formes dont on écrit les coordonnées.'
    : activeBlock.exerciseType === 'tcm-csc-ex20' ? 'Formes à placer, 1 point chacune.'
    : null
  const quantityHelp = activeBlock.exerciseType.startsWith('logistique-pq-')
    ? `Choisissez ${maxQuestions} pour afficher toutes les questions de ce sujet.`
    : cscQuestionHint ?? (isSoutienRelier ? 'Les mots proviennent du type 1 de la banque.'
    : soutienKind && (!isSoutienCompleter || !activeBlock.soutienCompleterLibre) ? SOUTIEN_COUNT_HELP[soutienKind] : undefined)
  const hideTcmCscColumns = activeBlock.exerciseType.startsWith('tcm-csc-') && !['tcm-csc-ex07', 'tcm-csc-ex10', 'tcm-csc-ex11'].includes(activeBlock.exerciseType)
  const grammarSituations=activeBlock.grammarPresentation==='scenario-set'
  const isTrail = isArithmeticTrail(activeBlock.exerciseType)
  const isSquirrel = activeBlock.exerciseType === mentalTypes.squirrel
  const squirrelSize = squirrelDimensions(activeBlock.difficulty ?? 'moyen', activeBlock.numberMax,
    activeBlock.squirrelColumns, activeBlock.squirrelRows)
  const sizesFeeders = activeBlock.exerciseType === pictureMathTypes.birds
  const countsTargets = activeBlock.exerciseType === SUBTRACTION_TARGETS
  const countsBubbles = activeBlock.exerciseType === SUM_BUBBLES || countsTargets
  const countsChainLoops = activeBlock.exerciseType === CALCULATION_CHAIN
  const countsFishingDecoys = isFishingPractice(activeBlock.exerciseType)
  const usesNets = activeBlock.exerciseType === FISHING_MULTIPLICATION
  const usesHunt = activeBlock.exerciseType === FISHING_DIVISION
  const countsFlowers = activeBlock.exerciseType === mentalTypes.butterfly
  const sizesBeeMaze = activeBlock.exerciseType === pictureMathTypes.bee
  const sizesSubtractionPath = activeBlock.exerciseType === pictureMathTypes.paths
  const countsKeysAndDoors = activeBlock.exerciseType === pictureMathTypes.keys
  const keyCounts = keyDoorCounts(activeBlock)
  const sizesPyramid = isPicturePyramid(activeBlock.exerciseType)
  const beeSize = beeMazeSize(activeBlock.beeColumns, activeBlock.beeRows)
  const pathSize = subtractionPathSize(activeBlock.subtractionPathColumns, activeBlock.subtractionPathRows)
  const hasFixedMathColumns = activeBlock.exerciseType === CHOOSE_MEASUREMENT_UNIT ||
    countsBubbles || countsChainLoops || countsKeysAndDoors || sizesBeeMaze || sizesSubtractionPath || sizesPyramid ||
    countsFishingDecoys || [PICTURE_ADDITIONS, SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES, pictureMathTypes.multiplicationImages,
      pictureMathTypes.dessertTrays, pictureMathTypes.chocolate, pictureMathTypes.chocolateDivision,
      ILLUSTRATED_DIVISION, 'multiplication-addition-iteree'].includes(activeBlock.exerciseType) ||
    hasSelectionGrid || countsDiscs || comparisonVariant === 'combine' || comparisonVariant === 'ranger' ||
    (isWorksheetPractice(activeBlock.exerciseType) && !hasThreePowerColumns(activeBlock.exerciseType) && !hasThreeRootColumns(activeBlock.exerciseType)) || isMeasurementWorkshop(activeBlock.exerciseType) ||
    Object.values<string>(mentalTypes).includes(activeBlock.exerciseType) ||
    chartExerciseTypes.some(({ id }) => id === activeBlock.exerciseType)
  const isMathGlossary = Boolean(mathGlossaryBank(activeBlock.exerciseType))
  const isAlphaPhraseOrder = soutienKind === 'ordre-phrases'
  const isAlphaWordGrid = soutienKind === 'lire-grille' || soutienKind === 'lire-cursive' || soutienKind === 'entourer'
  const sheetBlock = activeSheet?.blocks.find((block, index) => (block.sourceBlockIndex ?? index) === safeBlockIndex)
  const sheetItems = sheetBlock?.items ?? []
  const gridTasks = activeBlock.exerciseType === OBLIQUE_GRID || activeBlock.exerciseType === CIRCULAR_GRID
  const grid = sheetItems[0]?.spatialReasoning
  const gridCounts = grid?.kind === 'grid' ? { read: grid.read.length, place: grid.place.length }
    : gridTaskCounts(activeBlock, MAX_GRID_TASK_SHAPES * 2)
  function updateGridCounts(read: number, place: number) {
    const counts = gridTaskCounts({ coordReadCount: read, coordPlaceCount: place }, MAX_GRID_TASK_SHAPES * 2)
    const minRows = grid?.kind === 'grid' ? Math.ceil((counts.read + counts.place) / grid.columns) : 0
    updatePage({
      coordReadCount: counts.read, coordPlaceCount: counts.place,
      ...(grid?.kind === 'grid' && minRows > grid.rows ? { coordRows: minRows } : {}),
    })
  }
  const canChooseGrammarStatements = activeSheet?.domain === 'grammaire' && sheetItems.some((item) => item.grammarCoTrueFalse)
  const tcfQuestions = sheetItems.filter(({ tcf }) => tcf?.kind === 'qcm' || tcf?.kind === 'lignes')
  const painFormColumns = activeBlock.exerciseType === SANTE_PAIN_FORM_TYPE
  const mathCardColumns = isMathCardPractice(activeBlock.exerciseType) && !hasThreePowerColumns(activeBlock.exerciseType) && !hasThreeRootColumns(activeBlock.exerciseType)
  const candidateColumns = painFormColumns || mathCardColumns || isGuidedColumnType(activeBlock.exerciseType) || activeBlock.exerciseType === SHAPE_PRACTICE
    ? [1, 2] : [1, 2, 3]
  const printable = sheetBlock && { ...sheetBlock, compactColumns }
  const columnOptions = painFormColumns ? [1, 2] : printable && activeSheet ? worksheetColumnChoices(printable, activeSheet.domain, candidateColumns) : []
  const tcfColumnOptions = printable && activeSheet && tcfQuestions.length > 1
    ? worksheetColumnChoices({ ...printable, items: tcfQuestions }, activeSheet.domain, [1, 2]) : []
  const selectedColumns = painFormColumns ? (activeBlock.columns === 2 ? 2 : 1)
    : printable ? worksheetBlockColumns(printable) : activeBlock.columns
  const logistics = logistiqueType(activeBlock.exerciseType)
  const isLogistiqueTheory = logistics?.kind === 'theorie'
  const theoryView = activeBlock.logistiqueTheoryView ?? 'complet'
  const hasSummary = isLogistiqueTheory && logistiqueHasSummary(activeBlock.exerciseType, activeBlock.logistiqueBankRevision)
  const theoryOptions = isLogistiqueTheory ? logistiqueTheoryOptions.filter((option) =>
    logistiqueHasTheoryOption(activeBlock.exerciseType, option, activeBlock.logistiqueBankRevision)) : []
  const hasFalc = isLogistiqueTheory && logistiqueHasFalc(activeBlock.exerciseType, activeBlock.logistiqueBankRevision)
  const theoryViews = ['complet', 'resume', ...(hasFalc ? ['falc'] as const : []), ...theoryOptions] as const
  const presentation = logistiquePresentationFor(activeBlock)
  const supportsPresentation = (logistics?.kind === 'verification' || logistics?.kind === 'maths' || logistics?.kind === 'situation') &&
    !(evalMode && activeBlock.logistiqueEvaluation?.mode === 'histoire')
  const selectedModules = supportsPresentation
    ? (evalMode ? activeBlock.logistiqueSelection?.modules : undefined) ?? [logistics.module] : []
  const showWording = supportsPresentation && logistics.diploma === 'CFC' && (
    logistiqueHasWording(logistics, selectedModules, activeBlock.logistiqueBankRevision, presentation) ||
    [...activeBlock.libreItems ?? [], ...activeBlock.a5RightLibre?.items ?? []].some((item) =>
      item.logistiqueWording || item.logistiqueTable?.questions?.some((question) => question.wording)))
  const quantities = evalMode ? activeBlock.logistiqueSelection?.quantities : undefined
  const capacitiesFor = (format?: LogistiqueFormatSelection) => logistics
    ? logistiqueModuleCapacities(logistics, selectedModules, activeBlock.logistiqueBankRevision, format)
    : new Map<string, number>()
  const missingQuotas = (capacities: ReadonlyMap<string, number>) => quantities
    ? selectedModules.filter((code) => (capacities.get(code) ?? 0) < (quantities[code] ?? 0))
    : []
  const availableFormats = supportsPresentation ? ([
    ...(logistics.kind === 'verification' ? [
      'qcm', 'qcm-multiple', 'vrai-faux', 'associer-textes',
      'lignes-simples', 'lignes-numerotees', 'sans-liste', 'avec-liste', 'identifier-photo', 'decrire-photo',
      'associer-photos-termes', 'associer-photos-definitions', 'classer-photos', 'qcm-photos',
    ] as const : []),
    'tableau-donnees', 'tableau-dates',
    ...(logistics.kind !== 'maths' ? [
      'tableau-comparaison', 'tableau-classement', 'tableau-ordre', 'lire-document', 'corriger-erreurs',
      'frise-chronologique', 'justifier-decision', 'processus-a-completer', 'lire-graphique',
    ] as const : []),
    ...(logistics.kind === 'situation' ? ['completer-graphique', 'cas-mixte', 'plan-3d'] as const : []),
  ] as const).flatMap((id) => {
    const capacities = capacitiesFor(id)
    const capacity = [...capacities.values()].reduce((total, stock) => total + stock, 0)
    return capacity > 0 ? [{ id, label: logistiquePresentationLabels[id], capacity, meetsQuotas: !missingQuotas(capacities).length }] : []
  }) : []
  const regularCapacities = supportsPresentation && !logistics.defaultPresentation ? capacitiesFor() : undefined
  const showRegularFormat = regularCapacities && [...regularCapacities.values()].some((count) => count > 0) && !missingQuotas(regularCapacities).length
  const showAllFormats = availableFormats.length > 0 && (!quantities || !missingQuotas(capacitiesFor('tous')).length)
  const explicitFormats = availableFormats.map(({ id }) => id)
  const showMultipleFormats = explicitFormats.length > 1 && (!quantities || !missingQuotas(capacitiesFor(explicitFormats)).length)
  const singleFormats = availableFormats.filter(({ meetsQuotas }) => meetsQuotas)
  const selectedFormats = Array.isArray(presentation)
    ? presentation.filter((id) => availableFormats.some((format) => format.id === id))
    : []

  function changeLogistiqueFormats(next?: LogistiqueFormatSelection) {
    if (!logistics || next === presentation) return
    if (activeBlock.libreItems?.some(({ libreLocked }) => libreLocked)) {
      setFormatNotice('Déverrouillez les questions protégées avant de modifier les formats.')
      return
    }
    const capacities = capacitiesFor(next)
    const missing = missingQuotas(capacities)
    if (missing.length) {
      setFormatNotice(`Le stock est insuffisant pour le quota des modules ${missing.join(', ')}. Ajustez les quantités ou les formats.`)
      return
    }
    if (activeBlock.libreItems?.length &&
        !window.confirm('Changer de présentation remplacera le contenu libre de cette activité. Continuer ?')) return
    const capacity = [...capacities.values()].reduce((sum, size) => sum + size, 0)
    const reduceCount = capacity > 0 && !quantities && activeBlock.count > capacity
    setFormatNotice(reduceCount ? `Cette sélection permet de tirer ${capacity} question${capacity === 1 ? '' : 's'}.` : '')
    const sameGaps = (presentation === 'sans-liste' || presentation === 'avec-liste') &&
      (next === 'sans-liste' || next === 'avec-liste')
    updatePage({
      logistiqueGapMode: undefined,
      logistiquePresentation: next,
      libreItems: undefined,
      libreInstruction: undefined,
      ...(reduceCount ? { count: capacity } : {}),
      ...(sameGaps ? {} : { tcfPageBreakAfter: undefined }),
    })
  }
  const mapPlan = activeBlock.exerciseType === REAL_MAP_TYPE ? realMapPlan(activeBlock.realMapId) : undefined
  const mapSeries = realMapFamilies.find(({ id }) => id === mapPlan?.family)
  const mapSeparatePages = activeBlock.realMapSeparatePages ?? (mapPlan?.family === 'europe' || mapPlan?.family === 'world')
  const parkPlans = activeBlock.exerciseType === PARK_PERIMETER ? parkScenesForVariant(activeBlock.numeracyVariant) : undefined
  const selectedParkPlan = parkPlans?.find(({ id }) => id === activeBlock.parkPerimeterScene)
  return (
    <>
              <div className="activity-settings-pair activity-quantity-fields">
              {isClosest && <label className="select-shell">
                <span>Questions</span>
                <NumberEntry className="pill-input" min={1} max={MAX_CLOSEST_GROUPS}
                  value={closestGroupCount(activeBlock.closestGroupCount, activeBlock.exerciseType)}
                  onChange={event => updatePage({ closestGroupCount: closestGroupCount(event.currentTarget.valueAsNumber, activeBlock.exerciseType) })} />
              </label>}
              {gridTasks && <>
                <label className="select-shell"><span>Formes à trouver</span>
                  <NumberEntry className="pill-input" min={1} max={MAX_GRID_TASK_SHAPES} value={gridCounts.read}
                    onChange={event => updateGridCounts(event.currentTarget.valueAsNumber, gridCounts.place)} />
                </label>
                <label className="select-shell"><span>Formes à dessiner</span>
                  <NumberEntry className="pill-input" min={1} max={MAX_GRID_TASK_SHAPES} value={gridCounts.place}
                    onChange={event => updateGridCounts(gridCounts.read, event.currentTarget.valueAsNumber)} />
                </label>
              </>}
              {activeBlock.exerciseType === COMPLETE_SOLID_PLAN && <label className="select-shell">
                <span>Nombre de piles</span>
                <NumberEntry className="pill-input" min={1} max={MAX_SOLID_PLAN_PILES} step={1}
                  value={solidPlanPileCount(activeBlock.solidPlanPiles)}
                  onChange={event => updatePage({ ...clearLibreContentFreeze(), solidPlanPiles: solidPlanPileCount(event.currentTarget.valueAsNumber) })} />
              </label>}
              {gridTasks || countsBubbles || countsFishingDecoys || countsFlowers || isSquirrel || mathAssessment === 'standard' || !supportsActivityQuestionCount(activeBlock.exerciseType, questionMin, maxQuestions) ||
              (activeBlock.exerciseType === SANTE_BODY_LISTEN_TYPE ? activeBlock.santeListeningTrack === 'phrases'
                : santePracticeForType(activeBlock.exerciseType)?.kind === 'ecouter') && Boolean(activeBlock.santeListeningPhrases?.length) ||
              activeBlock.grammarPresentation==='document-set' || activeBlock.grammarSupportId || grammarAudioOnly || isPhraseChart ||
              (canChooseGrammarStatements && (libreMode || activeBlock.grammarCoStatementSelection)) ||
              isVocabLearn ||
              isGramTheory ||
              mathTheoryTopic(activeBlock.exerciseType) ||
              isMathTopicGlossary(activeBlock.exerciseType) ||
              isSocieteType(activeBlock.exerciseType) ||
              isLogistiqueReferenceType(activeBlock.exerciseType) ||
              (evalMode && activeBlock.logistiqueSelection &&
                (!activeBlock.logistiqueSelection.modules.length || activeBlock.logistiqueSelection.quantities)) ||
              isJeuxDomain ||
              isCalliDomain ||
              isSoutienMots ||
              isTcf ||
              isTpmInfoPage ||
              isSoutienMotsMeles ? null : (
              <div className="select-shell" data-control-help>
                <div className="help-field-heading">
                  <label htmlFor={quantityId}>
                    {positionQuantity ?? (countsPetanque ? 'Boules' : countsBeach ? 'Personnes' : activeBlock.exerciseType === FRACTION_CHOICE_TRACK ? 'Droites' : isClosest ? 'Calculs' : countsPairs ? 'Paires' : countsBowls ? 'Bols' : countsDiscs ? 'Disques' : countsAppleTrees ? 'Pommiers' : countsSupports ? (countsRugs ? 'Tapis' : 'Tables') : countsGroups ? 'Groupes' : grammarSituations?'SITUATIONS':isTransform
                      ? 'Sommets'
                      : isReperage
                        ? 'Questions'
                        : isSoutienLignes
                          ? 'Lignes'
                          : isSoutienMotsCount
                            ? 'Mots'
                            : isTrail ? 'Grilles' : isMathGlossary ? 'Notions' : isAlphaPhraseOrder ? 'Phrases' : isAlphaWordGrid ? 'Grilles' : 'QUESTIONS')}
                  </label>
                  {quantityHelp && <FieldHelp label="la quantité" id={`${quantityId}-help`}>{quantityHelp}</FieldHelp>}
                </div>
                <NumberEntry
                  id={quantityId}
                  aria-describedby={quantityHelp ? `${quantityId}-help` : undefined}
                  className={`pill-input${questionsInputOverflow ? ' is-overflow' : ''}`}
                  aria-label={
                    positionQuantity ? `Nombre de ${positionQuantity.toLowerCase()}`
                      : countsPetanque ? 'Nombre de boules' : countsBeach ? 'Nombre de personnes' : activeBlock.exerciseType === FRACTION_CHOICE_TRACK ? 'Nombre de droites' : isClosest ? 'Nombre de calculs' : countsPairs ? 'Nombre de paires' : countsBowls ? 'Nombre de bols' : countsDiscs ? 'Nombre de disques' : countsAppleTrees ? 'Nombre de pommiers' : countsSupports ? (countsRugs ? 'Nombre de tapis' : 'Nombre de tables') : countsGroups ? 'Nombre de groupes' : isTransform ? 'Nombre de sommets' : grammarSituations?'Nombre de situations':isSoutienLignes
                      ? 'Nombre de lignes'
                      : isSoutienMotsCount
                        ? 'Nombre de mots'
                        : isTrail ? 'Nombre de grilles' : isMathGlossary ? 'Nombre de notions' : isAlphaPhraseOrder ? 'Nombre de phrases'
                          : isAlphaWordGrid ? 'Nombre de grilles' : 'Nombre de questions'
                  }
                  aria-invalid={questionsInputOverflow}
                  title={
                    bankOverflow
                      ? activeBlock.grammarLevel ? `Ces paramètres permettent ${bankQuestionCap} ${grammarSituations?'situations':'questions'}.` : `La banque de cet enregistrement ne contient que ${bankQuestionCap} questions.`
                      : questionsOverflow
                        ? 'Le contenu dépasse la place disponible. Réduisez le nombre ou ajoutez une page.'
                        : undefined
                  }
                  min={questionMin}
                  max={maxQuestions}
                  step={1}
                  value={savedSymmetryCount || (countsPetanque ? petanqueBallCount(activeBlock.count) : countsBeach ? beachSwimmerCount(activeBlock.count) : isClosest ? closestQuestionCount(activeBlock.count)
                    : countsPairs ? matchingPairCount(activeBlock.count) : santeReading ? Math.min(activeBlock.tcfExercise?.questions.length ?? activeBlock.count, maxQuestions)
                    : countsBowls ? countingCollectionBowlCount(activeBlock.count)
                    : countsAppleTrees ? countingCollectionAppleTreeCount(activeBlock.count, activeBlock.countingCollectionQuantities)
                      : countsDiscs || countsGroups || countsSupports || limitsCollectionQuestions || limitsPlacementQuestions ||
                        isMultiplicationPicturePractice(activeBlock.exerciseType) || isGroupedProblem(activeBlock.exerciseType) ||
                        [THROWING_GAME, NUMBER_RIDDLES].includes(activeBlock.exerciseType)
                        ? Math.min(maxQuestions, Math.max(questionMin, activeBlock.count)) : Math.max(questionMin, activeBlock.count))}
                  onChange={(event) => {
                    const next = Math.max(
                      questionMin,
                      Math.min(maxQuestions, Math.trunc(Number(event.target.value)) || questionMin),
                    )
                    if (isClosest || isPositionScene) updatePage({ count: next })
                    else changeQuestionCount(next)
                  }}
                />
                {bankOverflow ? (
                  <p className="questions-overflow-hint" role="status">
                    La banque ne contient que {bankQuestionCap} question
                    {(bankQuestionCap ?? 0) > 1 ? 's' : ''} {activeBlock.grammarLevel?'avec ces paramètres. Modifiez les filtres ou le nombre demandé.':'pour cet enregistrement. Réduisez le nombre ou générez une nouvelle fiche.'}
                  </p>
                ) : questionCountAtLimit ? (
                  <p className="questions-overflow-hint" role="status">
                    La question supplémentaire ne tient pas sur cette feuille.
                  </p>
                ) : questionsOverflow && (!activeBlock.continueOnNextPage || activeSheet?.domain === 'algèbre') ? (
                  <p className="questions-overflow-hint" role="status">
                    {activeSheet?.domain === 'algèbre'
                      ? 'Un bloc dépasse la place disponible. Réduisez sa taille ou utilisez un format de page plus grand.'
                      : 'Les questions suivantes dépassent de la fiche. Réduisez le nombre, activez le saut de page, ou ajoutez une page.'}
                  </p>
                ) : null}
              </div>
              )}
              {isPositionScene && <PositionSceneSettings block={activeBlock} visual={positionScene} update={updatePage} />}
              {isSoutienRelier && sheetItems.some(item => (item.vocabPairs?.length ?? 0) > 1) ? (
                <div className="mode-toggle-block activity-columns-field" data-control-help>
                  <b>Colonnes <FieldHelp label="les colonnes">Chaque colonne mélange ses propres mots.</FieldHelp></b>
                  <div className="mode-toggle is-2" role="group" aria-label="Nombre de colonnes">
                    {[1, 2].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={(activeBlock.columns ?? 1) === value ? 'active' : ''}
                        onClick={() => updatePage({ columns: value })}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isAlphaMotsCols ? (
                <div className="mode-toggle-block activity-columns-field" data-control-help>
                  <b>Colonnes {!activeBlock.soutienMotsLibre && <FieldHelp label="les colonnes">
                    Trois colonnes donnent neuf mots. Quatre colonnes donnent douze mots.
                  </FieldHelp>}</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Nombre de colonnes">
                    {[3, 4].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={(activeBlock.columns ?? 3) === value ? 'active' : ''}
                        onClick={() =>
                          updatePage({
                            columns: value,
                            ...(activeBlock.soutienMotsLibre ? {} : { count: value === 3 ? 9 : 12 }),
                          })
                        }
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isAlphaSyllabeTableCols ? (
                <div className="mode-toggle-block activity-columns-field">
                  <b>Colonnes</b>
                  <div className="mode-toggle is-3" role="group" aria-label="Nombre de colonnes">
                    {[4, 5, 6].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={(activeBlock.columns ?? 5) === value ? 'active' : ''}
                        onClick={() => updatePage({ columns: value })}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isAlphaPrononcerCols ? (
                <div className="mode-toggle-block activity-columns-field">
                  <b>Colonnes</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Nombre de colonnes">
                    {[1, 2].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={(activeBlock.columns ?? 2) === value ? 'active' : ''}
                        onClick={() => updatePage({ columns: value })}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isSoutienCols123 &&
              !isAlphaMotsCols &&
              !isAlphaSyllabeTableCols &&
              !isAlphaPrononcerCols &&
              !hideColumnsOption ? (
                <div className="mode-toggle-block activity-columns-field">
                  <b>Colonnes</b>
                  <div
                    className={`mode-toggle${soutienKind === 'ecouter' ? ' is-2' : ' is-3'}`}
                    role="group"
                    aria-label="Nombre de colonnes"
                  >
                    {(soutienKind === 'ecouter' ? [2, 3] : [1, 2, 3]).map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={
                          (activeBlock.columns ??
                            (soutienKind === 'completer'
                              ? 2
                              : soutienKind === 'ecouter'
                                ? 2
                                : 3)) === value
                            ? 'active'
                            : ''
                        }
                        onClick={() => updatePage({ columns: value })}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isSoutienCols345 ? (
                <div className="mode-toggle-block activity-columns-field">
                  <b>Colonnes</b>
                  <div className="mode-toggle is-3" role="group" aria-label="Nombre de colonnes">
                    {[3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={(activeBlock.columns ?? 4) === value ? 'active' : ''}
                        onClick={() => updatePage({ columns: value })}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isGrammaireExercise && !isGramTheory && !hideColumnsOption && tcfColumnOptions.length > 1 ? (
                <div className="mode-toggle-block activity-columns-field">
                  <b>Colonnes</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Nombre de colonnes">
                    {tcfColumnOptions.map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={(activeBlock.columns ?? 1) === value ? 'active' : ''}
                        onClick={() => updatePage({ columns: value })}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {columnOptions.length < 2 || isLogistiqueTheory || activeBlock.exerciseType.startsWith('logistique-pq-') ||
              isPhraseChart ||
              isVocabLearn ||
              isVocabPool ||
              isGramTheory ||
              mathTheoryTopic(activeBlock.exerciseType) ||
              hasFixedMathColumns ||
              isSingleColumnPractice(activeBlock.exerciseType) ||
              (isFundamentalPractice(activeBlock.exerciseType) && activeBlock.exerciseType !== SHAPE_PRACTICE) ||
              isGrammaireDomain ||
              isLogique ||
              isJeuxDomain ||
              isCalliDomain ||
              isSoutienFr ||
              isAlphabetisation ||
              isTcf ||
              isTpmInfoPage ||
              hideColumnsOption ||
              hideTcmCscColumns ||
              isSoutienCols123 ||
              isSoutienCols345 ||
              isAlphaMotsCols ||
              isAlphaSyllabeTableCols ||
              isAlphaPrononcerCols ? null : (
              <div className="mode-toggle-block activity-columns-field">
                <b>Colonnes</b>
                <div className={`mode-toggle is-${columnOptions.length}`} role="group" aria-label="Nombre de colonnes">
                  {columnOptions.map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={selectedColumns === value ? 'active' : ''}
                      aria-pressed={selectedColumns === value}
                      onClick={() => updatePage({ columns: value })}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
              )}
              </div>
              {activeBlock.exerciseType === SIDE_VIEW && <SelectBox label="Perspectives"
                value={activeBlock.solidViewDoublePerspective ? 'deux' : 'une'}
                onChange={value => updatePage({ solidViewDoublePerspective: value === 'deux' })}>
                <option value="une">Une perspective</option>
                <option value="deux">Deux perspectives</option>
              </SelectBox>}
              {activeBlock.exerciseType === CONNECT_NUMBERS && (
                <>
                <SelectBox label="Suite de nombres" value={activeBlock.numberDrawingMode ?? 'consecutive'}
                  onChange={(value) => updatePage({
                    numberDrawingMode: value === 'gaps' ? 'gaps' : 'consecutive',
                    libreItems: undefined,
                    libreInstruction: undefined,
                    a5RightLibre: undefined,
                  })}>
                  <option value="consecutive">Nombres qui se suivent</option>
                  <option value="gaps">Nombres avec des sauts</option>
                </SelectBox>
                </>
              )}
              {parkPlans && <SelectBox label="Plan" value={selectedParkPlan?.id ?? ''}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), parkPerimeterScene: value || undefined })}>
                <option value="">Aléatoire</option>
                {parkPlans.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </SelectBox>}
              {activeBlock.exerciseType === TOWN_MAP && <TownMapFields block={activeBlock} updatePage={updatePage} />}
              {mapPlan && (
                <>
                  <SelectBox label="Série de plans" value={mapSeries?.id ?? 'legacy'} onChange={(family) => {
                    const first = selectableRealMapPlans.find(plan => plan.family === family)
                    if (first) updatePage({ realMapId: first.id, realMapQuestionSelection: undefined, realMapTwin: undefined,
                      libreItems: undefined, libreInstruction: undefined })
                  }}>
                    {!mapSeries && <option value="legacy">Plan enregistré</option>}
                    {realMapFamilies.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                  </SelectBox>
                  <SelectBox label="Lieu du plan" value={mapPlan.id}
                    onChange={(value) => updatePage({ realMapId: realMapPlan(value).id, realMapQuestionSelection: undefined, realMapTwin: undefined,
                      libreItems: undefined, libreInstruction: undefined })}>
                    {!selectableRealMapPlans.some(plan => plan.id === mapPlan.id) && <option value={mapPlan.id}>{mapPlan.label}</option>}
                    {selectableRealMapPlans.filter(plan => plan.family === mapPlan.family).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                  </SelectBox>
                  <SelectBox label="Mise en page du plan" value={mapSeparatePages ? 'separate' : 'combined'}
                    onChange={value => updatePage({ realMapSeparatePages: value === 'separate' })}>
                    <option value="combined">Plan et questions sur la même page</option>
                    <option value="separate">Saut de page après le plan</option>
                  </SelectBox>
                  <div className="activity-settings-pair">
                    <SelectBox label="Fond du plan" value={activeBlock.sionMapBackground === 'colored' ? 'colored' : 'simplified'}
                      onChange={(value) => updatePage({ sionMapBackground: value === 'colored' ? 'colored' : 'simplified' })}>
                      {Object.entries(mapBackgroundLabels(mapPlan.family))
                        .map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </SelectBox>
                    <SelectBox label="Type de repérage" value={activeBlock.realMapNotation ?? 'cases'}
                      onChange={(value) => updatePage({ realMapNotation: value === 'coordinates' ? 'coordinates' : 'cases', realMapQuestionSelection: undefined })}>
                      <option value="cases">Lettres et chiffres</option>
                      <option value="coordinates">Chiffres uniquement</option>
                    </SelectBox>
                  </div>
                  <div className="activity-settings-pair">
                    <SelectBox label="Colonnes du plan" value={String(realMapGrid(activeBlock.realMapColumns, undefined, mapPlan.grid).columns)}
                      onChange={value => updatePage({ realMapColumns: Number(value) })}>
                      {Array.from({ length: REAL_MAP_GRID_LIMITS.maxColumns - REAL_MAP_GRID_LIMITS.minColumns + 1 }, (_, index) => index + REAL_MAP_GRID_LIMITS.minColumns)
                        .map(count => <option key={count} value={count}>{count}</option>)}
                    </SelectBox>
                    <SelectBox label="Lignes du plan" value={String(realMapGrid(undefined, activeBlock.realMapRows, mapPlan.grid).rows)}
                      onChange={value => updatePage({ realMapRows: Number(value) })}>
                      {Array.from({ length: REAL_MAP_GRID_LIMITS.maxRows - REAL_MAP_GRID_LIMITS.minRows + 1 }, (_, index) => index + REAL_MAP_GRID_LIMITS.minRows)
                        .map(count => <option key={count} value={count}>{count}</option>)}
                    </SelectBox>
                  </div>
                  <label className="select-shell">
                    <span>Questions du plan</span>
                    <NumberEntry className="pill-input" min={4} max={mapQuestionLimit(activeBlock.realMapNotation)}
                      value={mapQuestionCount(activeBlock.realMapNotation, activeBlock.realMapQuestionCount)}
                      onChange={event => updatePage({ realMapQuestionCount: mapQuestionCount(activeBlock.realMapNotation, event.currentTarget.valueAsNumber) })} />
                  </label>
                </>
              )}
              {showAllFormats || showMultipleFormats || singleFormats.length > 0 || (showRegularFormat && presentation) ? <>
                <SelectBox label="Présentation des questions"
                  value={Array.isArray(presentation) ? (showMultipleFormats ? 'plusieurs' : selectedFormats[0]) : presentation ?? 'questions'}
                  onChange={(value) => {
                    if (value === 'plusieurs') {
                      const first = explicitFormats.find((id) => id === presentation)
                      const starting = first ? [first, ...explicitFormats.filter((id) => id !== first)] : explicitFormats
                      const pair = starting.slice(0, 2)
                      changeLogistiqueFormats(quantities && missingQuotas(capacitiesFor(pair)).length ? starting : pair)
                    } else changeLogistiqueFormats(value === 'tous' ? 'tous' : singleFormats.find(({ id }) => id === value)?.id)
                  }}>
                  {showRegularFormat && <option value="questions">Questions habituelles</option>}
                  {showAllFormats && <option value="tous">Tous les formats compatibles</option>}
                  {showMultipleFormats && <option value="plusieurs">Plusieurs formats</option>}
                  {singleFormats.map(({ id, label }) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </SelectBox>
                {showMultipleFormats && selectedFormats.length > 0 && <fieldset className="logistique-format-list">
                  <legend>Formats de l’activité</legend>
                  {availableFormats.map(({ id, label, capacity }) =>
                    <label key={id}>
                      <input type="checkbox" checked={selectedFormats.includes(id)}
                        disabled={selectedFormats.length === 1 && selectedFormats.includes(id)}
                        onChange={(event) => changeLogistiqueFormats(event.target.checked
                          ? [...selectedFormats, id] : selectedFormats.filter((format) => format !== id))} />
                      {label} · {capacity}
                    </label>)}
                </fieldset>}
                {formatNotice && <p className="muted" role="status">{formatNotice}</p>}
              </> : null}
              {showWording && <SelectBox label="Formulation des questions" value={logistiqueWordingMode(activeBlock, 'CFC')}
                onChange={(wording) => {
                  if (wording !== 'normal' && wording !== 'falc') return
                  const right = activeBlock.a5RightLibre
                  updatePage({ logistiqueWordingMode: wording,
                    libreItems: activeBlock.libreItems?.map((item) => applyLogistiqueWording(item, wording)),
                    ...(right ? { a5RightLibre: { ...right, items: right.items.map((item) => applyLogistiqueWording(item, wording)) } } : {}),
                  })
                }}>
                <option value="normal">Normal</option>
                <option value="falc">FALC</option>
              </SelectBox>}
              {isClosest && <SelectBox label="Leurres" value={String(closestDecoyCount(activeBlock.closestDecoyCount))}
                onChange={value => updatePage({ closestDecoyCount: Number(value) })}>
                {Array.from({ length: MAX_CLOSEST_DECOYS }, (_, index) => index + 1)
                  .map(value => <option key={value} value={value}>{value}</option>)}
              </SelectBox>}
              {countsChainLoops && <SelectBox label="Nombre de maillons" value={String(chainLoopCount(activeBlock.chainLoopCount))}
                onChange={value => updatePage({ chainLoopCount: chainLoopCount(Number(value)) })}>
                {Array.from({ length: MAX_CHAIN_LOOPS - MIN_CHAIN_LOOPS + 1 }, (_, index) => index + MIN_CHAIN_LOOPS)
                  .map(value => <option key={value} value={value}>{value}</option>)}
              </SelectBox>}
              {countsBubbles && <>
                <div className="select-shell">
                  <label htmlFor={quantityId}>{countsTargets ? 'Nombre de cibles' : 'Nombre de bulles'}</label>
                  <NumberEntry id={quantityId} className="pill-input" min={1} max={MAX_BUBBLE_COUNT} step={1}
                    value={bubbleCount(activeBlock.bubbleCount ?? (countsTargets ? DEFAULT_TARGET_COUNT : undefined))}
                    onChange={event => updatePage({ ...(countsTargets ? clearLibreContentFreeze() : {}), bubbleCount: bubbleCount(Number(event.target.value)) })} />
                </div>
                <div className="select-shell">
                  <label htmlFor={`${quantityId}-target`}>{countsTargets ? 'Résultat cible' : 'Total à obtenir'}</label>
                  <NumberEntry id={`${quantityId}-target`} className="pill-input" min={1} max={MAX_BUBBLE_TARGET} step={1}
                    value={bubbleTarget(activeBlock.bubbleTarget)}
                    onChange={event => updatePage({ ...clearLibreContentFreeze(), bubbleTarget: bubbleTarget(Number(event.target.value)) })} />
                </div>
              </>}
              {countsFishingDecoys && <>
                <SelectBox label={usesHunt ? 'Nombre de fusils' : usesNets ? 'Nombre de filets' : 'Nombre de cannes à pêche'} value={String(fishingRodCount(activeBlock.fishingRodCount))}
                  onChange={value => updatePage({ fishingRodCount: Number(value) })}>
                  {Array.from({ length: MAX_FISHING_COUNT - MIN_FISHING_COUNT + 1 }, (_, index) => index + MIN_FISHING_COUNT)
                    .map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
                <div className="select-shell">
                <label htmlFor={quantityId}>{usesHunt ? 'Animaux leurres' : usesNets ? 'Oiseaux leurres' : 'Nombre de poissons leurres'}</label>
                <NumberEntry id={quantityId} className="pill-input" min={0} max={MAX_FISHING_DECOYS} step={1}
                  value={fishingDecoyCount(activeBlock.fishingDecoyCount, usesNets || usesHunt)}
                  onChange={event => updatePage({ fishingDecoyCount: fishingDecoyCount(Number(event.target.value), usesNets || usesHunt) })} />
                </div>
              </>}
              {countsFlowers && <>
                <label className="select-shell">
                  <span>Fleurs à colorier</span>
                  <NumberEntry className="pill-input" min={MIN_BUTTERFLY_FLOWERS} max={MAX_BUTTERFLY_FLOWERS}
                    value={butterflyFlowerCount(activeBlock.butterflyFlowerCount)}
                    onChange={event => updatePage({ butterflyFlowerCount: butterflyFlowerCount(event.currentTarget.valueAsNumber) })} />
                </label>
                <label className="select-shell">
                  <span>Fleurs leurres</span>
                  <NumberEntry className="pill-input" min={0} max={MAX_BUTTERFLY_DECOYS}
                    value={butterflyDecoyCount(activeBlock.butterflyDecoyCount)}
                    onChange={event => updatePage({ butterflyDecoyCount: butterflyDecoyCount(event.currentTarget.valueAsNumber) })} />
                </label>
              </>}
              {sizesFeeders && <>
                <SelectBox label="Sacs à relier" value={String(feederBagCount(activeBlock.feederBagCount))}
                  onChange={value => updatePage({ feederBagCount: Number(value) })}>
                  {FEEDER_BAG_COUNTS.map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
                <SelectBox label="Sacs leurres" value={String(feederDecoyCount(activeBlock.feederDecoyCount))}
                  onChange={value => updatePage({ feederDecoyCount: Number(value) })}>
                  {FEEDER_DECOY_COUNTS.map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
              </>}
              {isSquirrel && <>
                <ColumnsToggle label="Colonnes d’arbres" value={squirrelSize.width}
                  choices={Array.from({ length: squirrelSize.maxWidth - SQUIRREL_MIN_SIDE + 1 }, (_, i) => i + SQUIRREL_MIN_SIDE)}
                  onChange={squirrelColumns => updatePage({ ...clearLibreContentFreeze(), squirrelColumns })} />
                <SelectBox label="Rangées d’arbres" value={String(squirrelSize.height)}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), squirrelRows: Number(value) })}>
                  {Array.from({ length: squirrelSize.maxHeight - SQUIRREL_MIN_SIDE + 1 }, (_, i) => i + SQUIRREL_MIN_SIDE)
                    .map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
              </>}
              {countsKeysAndDoors && <>
                <SelectBox label="Clés" value={String(keyCounts.keys)} onChange={value => updatePage({ keyCount: Number(value) })}>
                  {Array.from({ length: MAX_KEYS - MIN_KEYS + 1 }, (_, index) => index + MIN_KEYS)
                    .map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
                <SelectBox label="Portes" value={String(keyCounts.doors)} onChange={value => updatePage({ doorCount: Number(value) })}>
                  {Array.from({ length: keyCounts.keys }, (_, index) => index + 1)
                    .map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
                <SelectBox label="Portes leurres" value={String(keyCounts.decoys)} onChange={value => updatePage({ doorDecoyCount: Number(value) })}>
                  {Array.from({ length: MAX_DECOY_DOORS + 1 }, (_, value) =>
                    <option key={value} value={value}>{value}</option>)}
                </SelectBox>
              </>}
              {sizesSubtractionPath && <>
                <SelectBox label="Colonnes de la grille" value={String(pathSize.width)}
                  onChange={value => updatePage({ subtractionPathColumns: Number(value) })}>
                  {SUBTRACTION_PATH_COLUMNS.map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
                <SelectBox label="Lignes de la grille" value={String(pathSize.height)}
                  onChange={value => updatePage({ subtractionPathRows: Number(value) })}>
                  {SUBTRACTION_PATH_ROWS.map(value => <option key={value} value={value}>{value}</option>)}
                </SelectBox>
              </>}
              {sizesBeeMaze && <>
                <ColumnsToggle label="Colonnes de la ruche" value={beeSize.width} choices={BEE_COLUMNS}
                  onChange={beeColumns => updatePage({ ...clearLibreContentFreeze(), beeColumns })} />
                <SelectBox label="Rangées de la ruche" value={String(beeSize.height)}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), beeRows: Number(value) })}>
                  {BEE_ROWS.map(rows => <option key={rows} value={rows}>{rows}</option>)}
                </SelectBox>
              </>}
              {isBlackjackType(activeBlock.exerciseType) && <>
                <SelectBox label="Variante" value={String(activeBlock.blackjackCards ?? 2)}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), blackjackCards: value === '4' ? 4 : 2 })}>
                  <option value="2">Deux cartes</option>
                  <option value="4">Quatre cartes</option>
                </SelectBox>
                <div className="select-shell">
                  <label htmlFor={`${quantityId}-blackjack`}>Total à obtenir</label>
                  <NumberEntry id={`${quantityId}-blackjack`} className="pill-input" min={0} max={BLACKJACK_MAX_TARGET} step={1}
                    value={blackjackTarget(activeBlock.blackjackTarget)}
                    onChange={event => updatePage({ ...clearLibreContentFreeze(), blackjackTarget: blackjackTarget(Number(event.target.value)) })} />
                </div>
              </>}
              {sizesPyramid && <>
                <SelectBox label="Variante" value={activeBlock.pyramidVariant ?? 'base'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), pyramidVariant: value === 'trous' ? 'trous' : 'base' })}>
                  <option value="base">Base donnée</option>
                  <option value="trous">À trous</option>
                </SelectBox>
                <div className="select-shell">
                  <span>Forme des cases</span>
                  <div className="mode-toggle is-2" role="group" aria-label="Forme des cases">
                    <button type="button" className={activeBlock.pyramidShape !== 'hexagone' ? 'active' : undefined}
                      aria-label="Carré" title="Carré" aria-pressed={activeBlock.pyramidShape !== 'hexagone'}
                      onClick={() => updatePage({ pyramidShape: 'carre' })}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <rect x="3.5" y="3.5" width="13" height="13" />
                      </svg>
                    </button>
                    <button type="button" className={activeBlock.pyramidShape === 'hexagone' ? 'active' : undefined}
                      aria-label="Hexagone" title="Hexagone" aria-pressed={activeBlock.pyramidShape === 'hexagone'}
                      onClick={() => updatePage({ pyramidShape: 'hexagone' })}>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <polygon points="10,2.5 16.5,6.25 16.5,13.75 10,17.5 3.5,13.75 3.5,6.25" />
                      </svg>
                    </button>
                  </div>
                </div>
                <SelectBox label="Nombre d’étages" value={String(pyramidLevelCount(activeBlock.pyramidLevels))}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), pyramidLevels: Number(value) })}>
                  {PYRAMID_LEVELS.map(levels => <option key={levels} value={levels}>{levels}</option>)}
                </SelectBox>
                <ColumnsToggle label="Colonnes de pyramides" choices={[1, 2, 3]}
                  value={activeBlock.pyramidColumns ?? (pyramidLevelCount(activeBlock.pyramidLevels) === 3 ? 3 : 1)}
                  onChange={pyramidColumns => updatePage({ pyramidColumns })} />
              </>}
              {countsDiscs && <SelectBox label="Nombres par disque" value={String(colorBeamsNumberCount(activeBlock.beamNumberCount))}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), beamNumberCount: Number(value) })}>
                {beamNumberCounts.map(count => <option key={count} value={count}>{count}</option>)}
              </SelectBox>}
              {adjustsNumbers && <SelectBox label="Nombres par question" value={String(comparisonNumberCount(comparisonVariant, activeBlock.comparisonNumberCount))}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), comparisonNumberCount: Number(value) })}>
                {COMPARISON_NUMBER_COUNTS.map(count => <option key={count} value={count}>{count}</option>)}
              </SelectBox>}
              {comparisonVariant === 'ranger' && <SelectBox label="Présentation des nombres" value={activeBlock.comparisonPlainNumbers ? 'texte' : 'cadres'}
                onChange={value => updatePage({ comparisonPlainNumbers: value === 'texte' })}>
                <option value="cadres">Avec cadres</option>
                <option value="texte">En ligne, séparés par des tirets</option>
              </SelectBox>}
              {hasSelectionGrid && <>
                <SelectBox label={hasBrickWall ? 'Lignes du mur' : 'Lignes de sacs'} value={String(selectionSize.rows)}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), comparisonGridRows: Number(value) })}>
                  {(hasBrickWall ? BRICK_ROW_COUNTS : SELECTION_ROW_COUNTS).map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
                <ColumnsToggle label={hasBrickWall ? 'Colonnes du mur' : 'Colonnes de sacs'} value={selectionSize.columns}
                  choices={SELECTION_COLUMN_COUNTS} onChange={comparisonGridColumns => updatePage({ ...clearLibreContentFreeze(), comparisonGridColumns })} />
              </>}
              {mathAssessment !== 'standard' && isTpmLike && evalMode && blockPointsTotal(sheetItems, 1) > 0 &&
              (mathAssessment !== 'custom' || sheetItems.some((item) => !item.noPoints && item.layout !== 'theory' && item.points == null)) &&
              !(
                isTpmConsignesType(activeBlock.exerciseType) ||
                isTcmCfrConsignesType(activeBlock.exerciseType) ||
                isTcmCscConsignesType(activeBlock.exerciseType)
              ) ? (
                <label className="select-shell">
                  <span>Points par question</span>
                  <NumberEntry
                    className="pill-input"
                    inputMode="decimal"
                    min={0.5}
                    max={20}
                    step={0.5}
                    aria-label="Points par question de l’exercice sélectionné"
                    value={activeBlock.pointsPerQuestion ?? ''}
                    placeholder="1"
                    onChange={(event) => {
                      updatePage({ pointsPerQuestion: parsePointsInput(event.target.value) })
                    }}
                  />
                  <small className="muted">
                    Exercice{' '}
                    {activeSheet?.blocks?.[safeBlockIndex]?.exerciseIndex ?? firstExerciseNo + safeBlockIndex} :{' '}
                    {formatPointsLabel(
                      blockPointsTotal(
                        activeSheet?.blocks?.[safeBlockIndex]?.items ?? [],
                        activeBlock.pointsPerQuestion ?? 1,
                      ),
                    )}{' '}
                    · total du test : {formatPointsLabel(sheetTotalPoints)}
                  </small>
                </label>
              ) : null}
              {isTpmLike && !isTpmConsignesType(activeBlock.exerciseType) &&
                !isTcmCfrConsignesType(activeBlock.exerciseType) && !isTcmCscConsignesType(activeBlock.exerciseType) &&
                blockPointsTotal(sheetItems, activeBlock.pointsPerQuestion ?? 1) > 0 && (
                  <TextField label="Consigne de correction" multiline rows={3}
                    value={activeBlock.correctionInstruction ?? ''}
                    placeholder={mathCorrectionInstruction(activeBlock.exerciseType, activeBlock.pointsPerQuestion ?? 1)}
                    onChange={(correctionInstruction) => updatePage({ correctionInstruction: correctionInstruction || undefined })} />
              )}
              {activeBlock.exerciseType === 'tcm-cfr-ex25' || activeBlock.exerciseType === 'tcm-cfr-ex26' ? (
                <div className="mode-toggle-block">
                  <b>Forme</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Afficher la forme">
                    <button
                      type="button"
                      className={activeBlock.geoFigureHelp !== false ? 'active' : undefined}
                      aria-pressed={activeBlock.geoFigureHelp !== false}
                      onClick={() => updatePage({ geoFigureHelp: true })}
                    >
                      Affichée
                    </button>
                    <button
                      type="button"
                      className={activeBlock.geoFigureHelp === false ? 'active' : undefined}
                      aria-pressed={activeBlock.geoFigureHelp === false}
                      onClick={() => updatePage({ geoFigureHelp: false })}
                    >
                      Masquée
                    </button>
                  </div>
                </div>
              ) : null}
              {activeBlock.exerciseType === 'tcm-csc-ex01' || activeBlock.exerciseType === 'tcm-csc-ex02' || activeBlock.exerciseType === 'tcm-csc-ex03' ? (
                <div className="mode-toggle-block">
                  <b>Vitesse de la consigne</b>
                  <div className="mode-toggle is-3" role="group" aria-label="Vitesse de la consigne">
                    {(['-25%', '-35%', '-50%'] as const).map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        className={(activeBlock.deniseRate ?? '-25%') === rate ? 'active' : undefined}
                        aria-pressed={(activeBlock.deniseRate ?? '-25%') === rate}
                        onClick={() => updatePage({ deniseRate: rate })}
                      >
                        {rate.replace('-', '−').replace('%', ' %')}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {activeBlock.exerciseType === 'tcm-csc-ex18' ? (
                <div className="select-shell" data-control-help>
                  <div className="help-field-heading"><span>Taille des formes</span>
                    <FieldHelp label="la taille des formes">La taille des formes s’applique à l’intérieur du cadre actuel.</FieldHelp>
                  </div>
                  <select
                    aria-label="Taille des formes"
                    value={String(activeBlock.countShapeScale ?? 2)}
                    onChange={(event) => {
                      const scale = Number(event.target.value)
                      if (scale !== 1 && scale !== 2 && scale !== 3) return
                      const libreItems = activeBlock.libreItems?.map((item) =>
                        item.cscTask?.kind === 'large-count'
                          ? { ...item, cscTask: { ...item.cscTask, scale } }
                          : item,
                      )
                      updatePage({
                        countShapeScale: scale,
                        ...(libreItems ? { libreItems } : {}),
                      })
                    }}
                  >
                    <option value="1">Taille simple</option>
                    <option value="2">Taille double</option>
                    <option value="3">Taille triple</option>
                  </select>
                </div>
              ) : null}
              {activeBlock.exerciseType === 'tcm-csc-ex18' ? (
                <div className="select-shell" data-control-help>
                  <div className="help-field-heading"><span>Formes dans le cadre</span>
                    <FieldHelp label="le nombre de formes">Saisissez un total de 12 à 80. Un champ vide lance un tirage.</FieldHelp>
                  </div>
                  <CountIconTotalField
                    value={activeBlock.countIconTotal}
                    onChange={(countIconTotal) => updatePage({ countIconTotal })}
                  />
                </div>
              ) : null}
              {activeBlock.exerciseType === 'tcm-csc-ex16' ? (
                <>
                  {[0, 1].map((index) => (
                    <label className="select-shell" key={index}>
                      <span>Série {index + 1}</span>
                      <select
                        aria-label={`Série ${index + 1}`}
                        value={activeBlock.logiqueIds?.[index] ?? ''}
                        onChange={(event) => {
                          const next = [activeBlock.logiqueIds?.[0] ?? '', activeBlock.logiqueIds?.[1] ?? '']
                          next[index] = event.target.value
                          updatePage({ logiqueIds: next.some(Boolean) ? next : undefined })
                        }}
                      >
                        <option value="">Au hasard</option>
                        {logiqueBankOptions('logique-suite-graphique').map((choice) => {
                          const match = /p(\d+)-e(\d+)/.exec(choice.id)
                          const label = match ? `Planche ${Number(match[1])}, série ${Number(match[2])}` : choice.id
                          return <option key={choice.id} value={choice.id}>{label}</option>
                        })}
                      </select>
                    </label>
                  ))}
                </>
              ) : null}
              {isTcf && !frenchAssessment &&
              evalMode &&
              !isTcfConsignesType(activeBlock.exerciseType) &&
              tcfIsPeTaggedSlot(activeBlock.exerciseType) ? (
                <div className="tcf-question-points">
                  <label className="select-shell">
                    <span>Points (total de l’exercice)</span>
                    <NumberEntry
                      className="pill-input"
                      inputMode="decimal"
                      min={0.5}
                      max={50}
                      step={0.5}
                      aria-label="Points total de l’exercice"
                      value={activeBlock.pointsPerQuestion ?? ''}
                      placeholder="1"
                      onChange={(event) => {
                        updatePage({
                          pointsPerQuestion: parsePointsInput(event.target.value),
                          tcfQuestionPoints: undefined,
                        })
                      }}
                    />
                  </label>
                  <label className="select-shell">
                    <span>Détail du barème</span>
                    <textarea
                      className="pill-input tcf-textarea"
                      rows={3}
                      value={activeBlock.tcfPointsDetail ?? ''}
                      placeholder="Ex. : 4 × 1 pt (une réplique) + 2 pts (formule de politesse)"
                      onChange={(event) =>
                        updatePage({ tcfPointsDetail: event.target.value || undefined })
                      }
                    />
                  </label>
                  <small className="muted">
                    Exercice{' '}
                    {activeSheet?.blocks?.[safeBlockIndex]?.exerciseIndex ??
                      firstExerciseNo + safeBlockIndex}{' '}
                    : {formatPointsLabel(activeBlock.pointsPerQuestion ?? 1)} · total du test :{' '}
                    {formatPointsLabel(sheetTotalPoints)}
                  </small>
                </div>
              ) : null}
              {isTcf && !frenchAssessment &&
              evalMode &&
              !isTcfConsignesType(activeBlock.exerciseType) &&
              !tcfIsPeTaggedSlot(activeBlock.exerciseType) &&
              (tcfCoAudioSlotCount(activeBlock.exerciseType) != null ||
                tcfCeCanDifferentiatePoints(activeBlock.exerciseType)) ? (
                <div className="tcf-question-points">
                  {(() => {
                    const typeId = activeBlock.exerciseType
                    const isCo = tcfCoAudioSlotCount(typeId) != null
                    const byImage = isCo && tcfCoPointsRowLabel(typeId, 0).startsWith('Image')
                    const n = isCo
                      ? (!byImage ? activeBlock.tcfExercise?.questions.length : undefined) ??
                        tcfCoComposeQuestionCount(typeId, activeBlock.tcfQuestionCount)
                      : tcfCeQuestionCountHint(
                          typeId,
                          tcfNiveauFromDifficulty(activeBlock.difficulty),
                          activeBlock.tcfBankId,
                          activeBlock.tcfExercise,
                          activeBlock.tcfQuestionCount,
                          activeSheet?.domain,
                        )
                    const canDiff = isCo
                      ? tcfCoCanDifferentiatePoints(typeId)
                      : tcfCeCanDifferentiatePoints(typeId)
                    const pointsLabel = byImage ? 'Points par image' : 'Points par question'
                    const differentiated =
                      canDiff &&
                      Array.isArray(activeBlock.tcfQuestionPoints) &&
                      activeBlock.tcfQuestionPoints.length > 0
                    const uniform = activeBlock.pointsPerQuestion ?? 1
                    const exNo =
                      activeSheet?.blocks?.[safeBlockIndex]?.exerciseIndex ??
                      firstExerciseNo + safeBlockIndex
                    const totalHint = (
                      <small className="muted">
                        Exercice {exNo} :{' '}
                        {formatPointsLabel(
                          blockPointsTotal(
                            activeSheet?.blocks?.[safeBlockIndex]?.items ?? [],
                            uniform,
                          ),
                        )}{' '}
                        · total du test : {formatPointsLabel(sheetTotalPoints)}
                      </small>
                    )
                    return (
                      <>
                        {canDiff ? (
                          <div className="mode-toggle-block">
                            <b>{pointsLabel}</b>
                            <div
                              className="mode-toggle"
                              role="group"
                              aria-label={`${pointsLabel} : identiques ou différents`}
                            >
                              <button
                                type="button"
                                className={!differentiated ? 'active' : undefined}
                                aria-pressed={!differentiated}
                                onClick={() =>
                                  updatePage({
                                    tcfQuestionPoints: undefined,
                                    pointsPerQuestion: activeBlock.pointsPerQuestion,
                                  })
                                }
                              >
                                Identiques
                              </button>
                              <button
                                type="button"
                                className={differentiated ? 'active' : undefined}
                                aria-pressed={differentiated}
                                onClick={() => {
                                  if (n <= 0) return
                                  updatePage({
                                    tcfQuestionPoints: Array.from({ length: n }, () => uniform),
                                    pointsPerQuestion: activeBlock.pointsPerQuestion,
                                  })
                                }}
                              >
                                Différents
                              </button>
                            </div>
                          </div>
                        ) : (
                          <b>{pointsLabel}</b>
                        )}
                        {differentiated ? (
                          Array.from({ length: n }, (_, i) => {
                            const stored = activeBlock.tcfQuestionPoints?.[i]
                            const rowLabel = isCo
                              ? tcfCoPointsRowLabel(typeId, i)
                              : `Question ${i + 1}`
                            return (
                              <label className="select-shell" key={`q-pts-${i}`}>
                                <span>{rowLabel}</span>
                                <NumberEntry
                                  className="pill-input"
                                  inputMode="decimal"
                                  min={0.5}
                                  max={20}
                                  step={0.5}
                                  aria-label={`Points de ${rowLabel.toLowerCase()}`}
                                  value={stored == null ? '' : stored}
                                  placeholder="1"
                                  onChange={(event) => {
                                    const nextPts = parsePointsInput(event.target.value)
                                    const next: Array<number | null> = Array.from(
                                      { length: n },
                                      (_, k) =>
                                        k === i
                                          ? (nextPts ?? null)
                                          : (activeBlock.tcfQuestionPoints?.[k] ?? uniform),
                                    )
                                    updatePage({ tcfQuestionPoints: next })
                                  }}
                                />
                              </label>
                            )
                          })
                        ) : (
                          <label className="select-shell">
                            <span className="visually-hidden">{pointsLabel}</span>
                            <NumberEntry
                              className="pill-input"
                              inputMode="decimal"
                              min={0.5}
                              max={20}
                              step={0.5}
                              aria-label={pointsLabel}
                              value={activeBlock.pointsPerQuestion ?? ''}
                              placeholder="1"
                              onChange={(event) => {
                                updatePage({
                                  pointsPerQuestion: parsePointsInput(event.target.value),
                                  tcfQuestionPoints: undefined,
                                })
                              }}
                            />
                          </label>
                        )}
                        {totalHint}
                      </>
                    )
                  })()}
                </div>
              ) : null}
              {isTcf && !frenchAssessment &&
              evalMode &&
              !isTcfConsignesType(activeBlock.exerciseType) &&
              tcfCoAudioSlotCount(activeBlock.exerciseType) == null &&
              !tcfCeCanDifferentiatePoints(activeBlock.exerciseType) &&
              !tcfIsPeTaggedSlot(activeBlock.exerciseType) ? (
                <label className="select-shell">
                  <span>Points par question</span>
                  <NumberEntry
                    className="pill-input"
                    inputMode="decimal"
                    min={0.5}
                    max={20}
                    step={0.5}
                    aria-label="Points par question de l’exercice sélectionné"
                    value={activeBlock.pointsPerQuestion ?? ''}
                    placeholder="1"
                    onChange={(event) => {
                      updatePage({ pointsPerQuestion: parsePointsInput(event.target.value) })
                    }}
                  />
                  <small className="muted">
                    Exercice{' '}
                    {activeSheet?.blocks?.[safeBlockIndex]?.exerciseIndex ?? firstExerciseNo + safeBlockIndex} :{' '}
                    {formatPointsLabel(
                      blockPointsTotal(
                        activeSheet?.blocks?.[safeBlockIndex]?.items ?? [],
                        activeBlock.pointsPerQuestion ?? 1,
                      ),
                    )}{' '}
                    · total du test : {formatPointsLabel(sheetTotalPoints)}
                  </small>
                </label>
              ) : null}
              {isOralComprehensionExercise(activeBlock.exerciseType) ||
              activeBlock.exerciseType.includes('-com-ecrite') ? (
                <div className="mode-toggle-block" data-control-help>
                  <b>Saut de page <FieldHelp label="le saut de page">{isGramTheory
                    ? 'Un bloc page ajoute une feuille au même bouton de page.'
                    : 'Suite auto ajoute une feuille au-delà de quatre questions.'}</FieldHelp></b>
                  <div className="mode-toggle" role="group" aria-label="Saut de page pour les questions">
                    <button
                      type="button"
                      className={!activeBlock.continueOnNextPage ? 'active' : ''}
                      onClick={() => updatePage({ continueOnNextPage: false })}
                    >
                      Une fiche
                    </button>
                    <button
                      type="button"
                      className={activeBlock.continueOnNextPage ? 'active' : ''}
                      onClick={() => updatePage({ continueOnNextPage: true })}
                    >
                      {isGramTheory ? 'Blocs page' : 'Suite auto'}
                    </button>
                  </div>
                </div>
              ) : null}
              {soutienKind === 'lettres-phrase' ||
              soutienKind === 'determinants' ||
              soutienKind === 'compter' ||
              soutienKind === 'lire' ? (
                <div className="mode-toggle-block" data-control-help>
                  <b>Niveau des phrases <FieldHelp label="le niveau des phrases">
                    Tous mélange les niveaux A1, A2 et B1. Les phrases comptent 5 à 7 mots en A1, 8 à 12 en A2 et 13 à 15 en B1.
                  </FieldHelp></b>
                  <div className="mode-toggle is-4" role="group" aria-label="Niveau des phrases">
                    {SOUTIEN_LEVEL_FILTERS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={(activeBlock.soutienLevel ?? 'all') === opt.id ? 'active' : ''}
                        onClick={() => updatePage({ soutienLevel: opt.id })}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isLogistiqueTheory && (hasSummary || hasFalc || theoryOptions.length > 0 || libreMode && theoryView === 'resume') && (
                <div className="mode-toggle-block">
                  <b>Version de la théorie</b>
                  <div className={`mode-toggle is-${Math.min(theoryViews.length, 3)}`} role="group" aria-label="Version de la théorie">
                    {theoryViews.map((view) => (
                      <button
                        key={view}
                        type="button"
                        className={[theoryView === view ? 'active' : '',
                          theoryViews.length > 3 && theoryOptions.some((option) => option === view) ? 'logistique-theory-option' : '',
                        ].filter(Boolean).join(' ')}
                        aria-pressed={theoryView === view}
                        disabled={view === 'resume' && !hasSummary}
                        onClick={() => {
                          if (view === theoryView) return
                          if (activeBlock.libreItems?.length &&
                            !window.confirm('Changer de version et remplacer le contenu personnalisé de cette activité ?')) return
                          updatePage({
                            logistiqueTheoryView: view,
                            columns: 1,
                            libreItems: undefined,
                            libreInstruction: undefined,
                            tcfPageBreakAfter: undefined,
                          })
                        }}
                      >
                        {view === 'complet' ? 'Complet' : view === 'resume' ? 'Résumé' : view === 'falc' ? 'FALC' : logistiqueTheoryOptionLabels[view]}
                      </button>
                    ))}
                  </div>
                  {!hasSummary && <small className="muted">Résumé indisponible dans cette révision.</small>}
                </div>
              )}

    </>
  )
}
