import { lessonTopic, fleTypeDefaults } from '@/fle/curriculum'
import { fleLevelForDomain, fleSections, fleSourceDomain, isFleDomain } from '@/fle/domains'
import { CFR_PLAN_TYPE } from '@/math/swiss-routes'
import { MapLocationSelect } from './MapLocationSelect'
import { REAL_MAP_TYPE } from '@/math/guided-practice'
import { createRng, randomSeed } from '@/math/rng'
import { ALL_PROPERTIES_THEORY, MIXED_PROPERTIES, redrawMixedProperties, shapeStudies } from '@/math/shape-properties'
import { LayoutFields } from './ActivitySections'
import { geometryPractice, quadrantSettings, quadrantVariants } from '@/math/geometry-curriculum-practice'
import { PRIORITY_PLACE_GROUPS, priorityPlacementDefaults } from '@/math/priority-calculation'
import { DEFAULT_ISOMETRY_VARIANT, isometryReflectionAxis, isometryVariants, REFLECTION_GRID_EXERCISE } from '@/math/isometry'
import { AXIAL_SYMMETRY_ON_AXES, AXIAL_SYMMETRY_VARIANTS, axialSymmetryVariant, CENTRAL_SYMMETRY_ON_AXES, CENTRAL_SYMMETRY_VARIANTS } from '@/math/coord-transformations'
import { solidViewVariants } from '@/math/solid-view-models'
import { FRACTION_DENOMINATORS, FRACTION_NUMBER_LINE, FRACTION_PARTITION } from '@/math/worksheet-practice'
import { supportsComparisonAnswerFormat } from '@/math/comparison'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { countingChoices, countingTypes, DECIMAL_LINE_KNOWN_COUNTS, FRENCH_COUNTING_CASES, NUMBER_CHOICE_COUNTS } from '@/math/counting'
import { mentalTypes, squirrelLimit, SQUIRREL_MIN, SQUIRREL_MAX } from '@/math/mental-practice'
import { isWordVocabType, wordVocabInstruction } from '@/grammaire/exercises/word-vocab'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import { hasSocieteAtlasQuestions } from '@/societe/atlas'
import { societeSelectedSupport } from '@/societe/communication-bank'
import { isSocieteCoType, isSocieteVocabType } from '@/societe/types'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { schoolVocabInstruction } from '@/vie-scolaire/generate'
import { retainedSchoolSupport } from '@/vie-scolaire/legacy'
import { selectedSchoolAudio } from '@/vie-scolaire/listening'
import { isMathReferenceType, mathTheoryTopic, mathTheoryUnitForType } from '@/math/theory-lessons'
import { subtractionTheoryForType } from '@/math/subtraction-theory'
import { isTransformationExercise } from '@/math/coord-transformations'
import { isMathProblemHelpType, isWrittenProblem, problemImages } from '@/math/problem-help'
import { problemTextLevelFor } from '@/math/problem-statement'
import { geometryStoryQuestionLimit, geometryStoryVariants } from '@/math/geometry-story-problems'
import { groupedProblemOperationFilter, groupedProblemOperations, groupedProblemQuestionLimit, isGroupedProblem, isGroupedProblemSource,
  problemFamilyMinimumCount, problemSelectionForOperations } from '@/math/grouped-problems'
import { GRID_TRAILS, SNACK_TABLE } from '@/math/reperage-games'
import { reperageExercises } from '@/math/reperage-practice'
import { COUNT_COLLECTIONS, COUNTING_CASES, countingCollectionDefaultCount, countingCollectionTemplateFor } from '@/math/counting-collections'
import { ILLUSTRATED_DIVISION } from '@/math/illustrated-division'
import { BASE_TEN_EXCHANGES, NUMERACY_VARIANTS, isDecimalClueLine, isNumberLineWorkshop, NUMBER_SEQUENCE, SEQUENCE_STEP_DISPLAYS, sequenceStepLimit, type NumeracyVariantType, type SequenceStepDisplay } from '@/math/numeracy-workshop'
import { COMPARE_ANGLES, COMPARE_ANGLE_MAX, comparisonAngleCount } from '@/math/measurement-workshop'
import { CIRCLE_SHAPE_WORKSHOP, POINT_CLOUD_WORKSHOP, RIGHT_ANGLE_MAX, RIGHT_ANGLE_WORKSHOP, rightAngleFigureCount, SHAPE_SEARCH_CAPACITY, shapeSearchCounts, WORKSHOP_VARIANTS, workshopFigureCount, type GeometryWorkshopType } from '@/math/geometry-workshop'
import { defaultShapeAnswerFormat, isShapeAnswerExercise, SHAPE_ANSWER_FORMATS, SHAPE_VOCABULARY_PRACTICE,
  visualShapeName, vocabularyShapes, type ShapeAnswerFormat, type VocabularyShape } from '@/math/visual-shapes'
import { COMPLETE_FIGURES, SHAPE_REASONS, TARGET_SHAPES, type TargetShape } from '@/math/figure-construction'
import { isMentalArithmetic, mentalArithmeticVariant, mentalArithmeticVariants, pictureMathTypes } from '@/math/arithmetic-pictures'
import { isSchoolColumn, schoolColumnVariants } from '@/math/column-arith'
import { isOperationTable, additionTableVariant, operationTableVariants } from '@/math/op-table'
import { DICE_TOTALS } from '@/math/illustrated-arithmetic'
import { comparisonOperations, isConfigurableArithmeticLine, type LineTermCount } from '@/math/line-arithmetic'
import { UNDERSTAND_PROBLEM } from '@/math/problem-study'
import { FRISE_PALETTES, FRISE_TYPE, type FrisePalette } from '@/logique/frise'
import { TcfCeFormatControl, TcfCeTextFontControl } from './TcfCeFormatControl'
import { ceFalcTextFor } from '@/tcf/ce-falc'
import { cfrMatchingFor, cfrPreparedMatching, cfrReadingPair } from '@/tcf/cfr-ce-documents'
import { MAX_REGLEMENT_COUNT, reglementCount, TCF_REGLEMENT_TYPE } from '@/tcf/ce-reglement'
import { PhraseImageLabelControls } from './PhraseImageLabelControls'
import { fleActivity, fleTypes } from '@/fle/catalog'
import { FleActivityFields } from './FleActivityFields'
import type { FlePosition } from '@/grammaire/theory/fle/FleCourse'
import type { FleChoice } from '@/grammaire/theory/fle/banks'
import { GrammarCoLevelControl } from './GrammarCoLevelControl'
import { GrammarLevelControl } from './GrammarLevelControl'
import { grammarSupportChange, GrammarSupportPicker } from './GrammarSupportPicker'
import { CurriculumSupportPicker } from './CurriculumSupportPicker'
import { canReplaceActivitySupport } from './SupportBankSelect'
import { isTheoryMenuType, santeLevelForMenu, santeMenuLevels, santeTypeMenuChoices } from './generator-derived'
import { GRAMMAR_CO_LEVELS, grammarCoThemeForType } from '@/grammaire/exercises/co-themes'
import { defaultGrammarCoLevel, grammarCoEntries, hasGrammarCoTheme } from '@/grammaire/exercises/co-bank'
import { grammarSkillGroupForType, grammarSkillSupports, grammarTypeForMenu } from '@/grammaire/exercises/skill-banks'
import { grammarScenarioFor, grammarScenarios } from '@/grammaire/exercises/parcours'
import { ACCESS_DOMAIN_OPTIONS, ACTIVE_DOMAIN_OPTIONS } from '@/access'
import { ALICIA_DOMAIN } from '@/alicia/access'
import { SelectBox } from '@/components/generator/SelectBox'
import { applyType, clearLibreContentFreeze } from '@/components/generator/page-helpers'
import { DIFFICULTY_OPTIONS } from '@/math/difficulty'
import { worksheetValueRange } from '@/math/worksheet-values'
import { REPEATED_ADDITION, REPEATED_ADDITION_MAX_CARDS, repeatedAdditionCardLimit } from '@/math/number-representations'
import { isLogistiqueDomain, isLogistiqueReferenceType, logistiqueSubthemes, logistiqueType, logistiqueTypeForDomain, logistiqueTypeForSubtheme, type LogistiqueDiploma } from '@/logistique/catalog'
import { LOGISTIQUE_BANKS, LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { logistiquePqExerciseType, logistiquePqInterviewSubject, logistiquePqInterviewSubjects } from '@/logistique-pq/catalog'
import { logistiqueEligibleCount } from '@/logistique/generate'
import { LogistiqueEvaluationFields } from './LogistiqueEvaluationFields'
import { exerciseTypeById } from '@/math/catalog'
import { santeDefinitionFormatFor } from '@/sante/pratique-catalogue'
import { isSanteTheoryType, SANTE_PAIN_COMPREHENSION_TYPE, SANTE_PAIN_FORM_TYPE, SANTE_PAIN_LISTENING_TYPE, SANTE_PAIN_SITUATION_LISTENING_TYPE, santeActivityByType, santeActivityCompetence, santeActivityLevel, santeAnatomyListeningTopic, santeLevelsForTopic, santePainChoiceFormat, santePracticeForType, santeThemeDisplayLevels } from '@/sante/catalog'
import { SANTE_DISEASES_THEORY, santeDiseases, selectedSanteDiseases } from '@/sante/maladies'
import { anatomyLabel, anatomyVocabulary } from '@/sante/anatomie'
import { BODY_GAME_TYPE } from '@/sante/jeu-corps'
import { AcmActivityPicker } from '@/acm/AcmActivityPicker'
import {
  centeredOrigin,
  isReperageCadrans,
  isReperageComposer,
  isReperageFormes,
  remapMarksToOrigin,
  resolveAxesGrid, READING_GRID_SIZE, READING_GRID_CELL_MM,
} from '@/math/coord-reperage'
import { QUAD_SHAPE_LABELS } from '@/math/mesures'
import { TcfCoAudioSlotsPicker, tcfCoAudioSlotCount } from '@/tcf/co-audio-slots'
import { TcfActivityPicker } from '@/tcf/TcfActivityPicker'
import { TCF_B1_DOMAIN, tcfMenuLabel, tcfSlotShownInMenu } from '@/tcf/catalog'
import { tcfTaggedSlotKind } from '@/tcf/tagged-picker'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import type { TcfNiveau } from '@/tcf/types'
import { lazy, Suspense, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import type {
  Difficulty,
  Domain,
  ExerciseBlock,
  Figure,
  MathItem,
  PageConfig,
  WorksheetPage,
} from '@/math/types'
import { resolveAlphaSelection } from '@/alphabetisation/themes'
import { resolveSoutienSelection } from '@/francais/soutien/themes'
import { supportsActivityDifficulty } from './activity-settings'
import { ceArtFor } from '@/tcf/ce-art'
import { blockItemsForConfig, tcfExerciseOnConfig } from './sheet-items'
import { applyAssociationDialogueSlot, tcfExerciseAudios, type TcfAudioEntry } from '@/tcf/audio-bank'
import { isGroupedTcfAudio, replaceTcfAudioTrack } from '@/tcf/co-regeneration'
import { checkTcfSupport, identifyTcfQuestions } from '@/tcf/libre-questions'
import { keepTcfQuestionSettings } from '@/tcf/assessment'

export type DomainThemeTypeFieldsProps = {
  isJeuxDomain: boolean
  isCalliDomain: boolean
  evalMode: boolean
  showModeSwitch: boolean
  pointsPerQuestion: number
  setPointsPerQuestion: Dispatch<SetStateAction<number>>
  sheetTotalPoints: number
  worksheets: WorksheetPage[]
  pageIndex: number
  isTpmLike: boolean
  frenchAssessment?: 'standard' | 'custom' | null
  onChooseAssessmentActivity?: (patch: Partial<ExerciseBlock>) => void
  activePage: PageConfig
  changeDomain: (next: Domain, diploma?: LogistiqueDiploma) => void
  allowedDomains: Domain[]
  accessAccount: string | null
  isTcf: boolean
  tcfNiveau: TcfNiveau
  soutienSelection:
    | ReturnType<typeof resolveSoutienSelection>
    | ReturnType<typeof resolveAlphaSelection>
  activeBlock: ExerciseBlock
  changeTopic: (topic: string, typeId?: string) => void
  available: Array<{ id: string; label: string }>
  isSoutienFr: boolean
  isAlphabetisation: boolean
  changeSoutienLetter: (letterId: string) => void
  changeSoutienSound: (soundId: string) => void
  isGrammaireDomain: boolean
  isLogique: boolean
  gramSubthemes: Array<{ id: string; label: string }>
  gramSubtheme: { id: string; label: string } | undefined
  changeGramSubtheme: (subId: string) => void
  isPhraseDomain: boolean
  libreMode: boolean
  safeBlockIndex: number
  updatePage: (patch: Partial<ExerciseBlock>) => void
  applyQuestionIncrease: (patch: Partial<ExerciseBlock>) => boolean
  typeChoices: Array<{ id: string; label: string }>
  activeAsPage: PageConfig
  isReperage: boolean
  isVocabLearn: boolean
  isGramTheory: boolean
  isNumberLibreDomain: boolean
  isQuadType: boolean
  quadPool: Figure[]
  children?: ReactNode
}

const OfficeDialog = lazy(() => import('./LogistiqueOfficeDialog'))

function OfficeButton({ diploma, module }: { diploma: LogistiqueDiploma; module: string }) {
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" className="button full secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      Bureautique · Exercices et évaluations
    </button>
    {open && <Suspense fallback={<span role="status">Ouverture du catalogue…</span>}>
      <OfficeDialog diploma={diploma} initialModule={module} onClose={() => setOpen(false)} />
    </Suspense>}
  </>
}

const FleCourseDialog = lazy(() => import('@/grammaire/theory/fle/FleCourse'))

function FleCourseButton({ activeBlock, updatePage }: Pick<DomainThemeTypeFieldsProps, 'activeBlock' | 'updatePage'>) {
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<FlePosition>()
  function selectExercise(choice: FleChoice, next: FlePosition) {
    if (!canReplaceActivitySupport(activeBlock)) return
    if (choice.kind === 'communication') {
      updatePage(grammarSupportChange(activeBlock, choice.source, choice.support))
    } else {
      const { bank, type } = choice
      updatePage({
        ...applyType(type, activeBlock),
        grammarActivityId: bank.activityId,
        grammarLevel: bank.level,
        grammarBankRevision: bank.revision,
        grammarPresentation: bank.presentations[0],
        count: Math.min(6, bank.units.length),
        columns: 1,
      })
    }
    setPosition(next)
    setOpen(false)
  }
  return <>
    <button type="button" className="button secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>Cours FLE · A1, A2 et B1</button>
    {open && <Suspense fallback={<span>Ouverture du cours…</span>}>
      <FleCourseDialog position={position} onUse={selectExercise} close={() => setOpen(false)} />
    </Suspense>}
  </>
}

export function DomainThemeTypeFields(p: DomainThemeTypeFieldsProps) {
  const {
    isJeuxDomain,
    isCalliDomain,
    evalMode,
    showModeSwitch,
    pointsPerQuestion,
    setPointsPerQuestion,
    sheetTotalPoints,
    worksheets,
    pageIndex,
    isTpmLike,
    frenchAssessment,
    onChooseAssessmentActivity,
    activePage,
    changeDomain,
    allowedDomains,
    isTcf,
    tcfNiveau,
    soutienSelection,
    activeBlock,
    changeTopic,
    available,
    isSoutienFr,
    isAlphabetisation,
    changeSoutienLetter,
    changeSoutienSound,
    isGrammaireDomain,
    isLogique,
    gramSubthemes,
    gramSubtheme,
    changeGramSubtheme,
    isPhraseDomain,
    libreMode,
    safeBlockIndex,
    updatePage,
    applyQuestionIncrease,
    typeChoices,
    activeAsPage,
    isReperage,
    isVocabLearn,
    isGramTheory,
    isNumberLibreDomain,
    isQuadType,
    quadPool,
  } = p
  const sourceDomain = fleSourceDomain(activePage.domain, activeBlock.exerciseType)
  const fleLevel = isFleDomain(activePage.domain) ? fleLevelForDomain(activePage.domain) : undefined
  const fleTopic = fleLevel ? lessonTopic(fleLevel, activeBlock.exerciseType, activeBlock.topic) : activeBlock.topic
  const fle = fleActivity(activeBlock.exerciseType) ?? (fleLevel && (sourceDomain === 'grammaire' || sourceDomain === 'santé' || sourceDomain === 'vie-scolaire')
    ? fleTypes.find(type => type.topic === fleTopic) : undefined)
  const section = fleLevel && fleSections.find(({ id }) => id === sourceDomain)
  const subtopics = section ? available.filter(topic => fleSourceDomain(activePage.domain, topic.id) === sourceDomain) : []
  const math = activePage.domain === 'algèbre' || activePage.domain === 'géométrie'
  const storyVariants = geometryStoryVariants(activeBlock.exerciseType)
  const problemOperation = groupedProblemOperationFilter(activeBlock.exerciseType, activeBlock.problemSelection)
  const problemPresentation = Boolean(storyVariants) || isGroupedProblem(activeBlock.exerciseType)
  const showProblemImages = problemImages(activeBlock)
  const writtenMathProblem = problemPresentation || activePage.domain === 'algèbre' &&
    Boolean(blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items.some(isWrittenProblem))
  const problemTextLevel = problemTextLevelFor(activePage.domain, activeBlock.exerciseType, activeBlock.problemTextLevel)
  const problemOperations = groupedProblemOperations(activeBlock.exerciseType)
  const sequenceMax = activeBlock.exerciseType === NUMBER_SEQUENCE ? sequenceStepLimit(activeBlock.difficulty ?? 'moyen',
    math ? worksheetValueRange(activeBlock) : undefined) : 0
  const readingQuestionCount = isGrammaireDomain && activeBlock.grammarPresentation === 'document-set'
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items
      .filter(item => item.grammar?.readingPart?.kind === 'question').length
    : undefined
  const isCountingCollection = activeBlock.exerciseType === COUNT_COLLECTIONS
  const collectionTemplate = countingCollectionTemplateFor(activeBlock.countingCollectionTemplate)
  const santeLevels = activePage.domain === 'santé' ? santeMenuLevels(activeBlock.topic) : []
  const santeMenuLevel = santeLevelForMenu(activeBlock.exerciseType, santeLevels)
  const santeBodyGame = activeBlock.exerciseType === BODY_GAME_TYPE
  const santeLevel = santeBodyGame ? activeBlock.santeBodyGameLevel ?? 'A1' : santeMenuLevel
  const fractionDenominatorLabel = activeBlock.exerciseType === FRACTION_PARTITION ? 'Découpage'
    : activeBlock.exerciseType === FRACTION_NUMBER_LINE ? 'Dénominateur' : undefined
  const numeracyVariants = NUMERACY_VARIANTS[activeBlock.exerciseType as NumeracyVariantType]
  const compareOperations = comparisonOperations(activeBlock.exerciseType)
  const comparisonFormat = supportsComparisonAnswerFormat(activeBlock.exerciseType)
  const isometryOptions = isometryVariants(activeBlock.exerciseType)
  const reflectionExercise = activeBlock.exerciseType === REFLECTION_GRID_EXERCISE
  const reflectionAxis = isometryReflectionAxis(activeBlock.geometryWorkshopVariant, activeBlock.coordSymmetryAxis)
  const axialSymmetry = activeBlock.exerciseType === AXIAL_SYMMETRY_ON_AXES
  const workshopVariants = axialSymmetry ? AXIAL_SYMMETRY_VARIANTS
    : activeBlock.exerciseType === CENTRAL_SYMMETRY_ON_AXES ? CENTRAL_SYMMETRY_VARIANTS
    : WORKSHOP_VARIANTS[activeBlock.exerciseType as GeometryWorkshopType] ?? isometryOptions ?? solidViewVariants(activeBlock.exerciseType)
  const workshopVariant = axialSymmetry ? axialSymmetryVariant(activeBlock.geometryWorkshopVariant, activeBlock.coordLibre ? activeBlock.coordSymmetryAxis : undefined)
    : workshopVariants && activeBlock.geometryWorkshopVariant && Object.hasOwn(workshopVariants, activeBlock.geometryWorkshopVariant)
      ? activeBlock.geometryWorkshopVariant : isometryOptions ? DEFAULT_ISOMETRY_VARIANT : workshopVariants && Object.keys(workshopVariants)[0]
  const shapeCounts = shapeSearchCounts(activeBlock.geometryWorkshopFigureCount,
    activeBlock.geometryWorkshopCorrectCount, activeBlock.geometryWorkshopDecoyCount)
  const schoolColumn = isSchoolColumn(activeBlock.exerciseType)
  const operationTable = isOperationTable(activeBlock.exerciseType)
  const mentalArithmetic = isMentalArithmetic(activeBlock.exerciseType)
  const isPq = activePage.domain === LOGISTIQUE_PQ_DOMAIN
  const currentExercise = isPq ? logistiquePqExerciseType(activeBlock.exerciseType)
    : isGroupedProblemSource(activeBlock.exerciseType) ? exerciseTypeById[activeBlock.exerciseType] : undefined
  const visibleTypeChoices = activePage.domain === 'santé'
    ? santeTypeMenuChoices(typeChoices, activeBlock.exerciseType, santeMenuLevel)
    : currentExercise && !typeChoices.some(({ id }) => id === currentExercise.id)
      ? [currentExercise, ...typeChoices] : typeChoices
  const santePractice = santePracticeForType(activeBlock.exerciseType)
  const definitionFormat = santeDefinitionFormatFor(activeBlock.santeDefinitionFormat)
  const diagramFormat = activeBlock.santeDiagramFormat ?? 'texte'
  const painFormat = activeBlock.santePainFormat ?? 'texte'
  const painChoiceFormat = santePainChoiceFormat(activeBlock)
  const writing = libreMode && (sourceDomain === 'santé' && santeActivityCompetence(activeBlock.exerciseType) === 'PE' ||
    sourceDomain === 'vie-scolaire' && isSchoolKind(activeBlock.exerciseType, 'pe') ||
    sourceDomain === 'société' && activeBlock.exerciseType.endsWith('-pe'))
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items.find(item => item.tcf?.kind === 'ecriture')?.tcf : undefined
  const listeningTopic = santeAnatomyListeningTopic(activeBlock)
  const showTcfBank = isTcf && frenchAssessment !== 'standard'
  const isReglement = activeBlock.exerciseType === TCF_REGLEMENT_TYPE
  const tcfAudioSlotCount = tcfCoAudioSlotCount(activeBlock.exerciseType)
  const shownTcf = isTcf ? tcfExerciseOnConfig(worksheets, pageIndex, safeBlockIndex) ?? activeBlock.tcfExercise : undefined
  function changeTcfSource(patch: Partial<ExerciseBlock>) {
    const next = { ...clearLibreContentFreeze(), tcfScenario: undefined, tcfFormModes: undefined, tcfPageBreakAfter: undefined,
      tcfQuestionPageBreakBefore: undefined, ...patch }
    if (onChooseAssessmentActivity) {
      onChooseAssessmentActivity(next)
      return
    }
    if (canReplaceActivitySupport(activeBlock)) updatePage(next)
  }
  const editableAssociation = shownTcf?.type_exercice === 'association_images' && shownTcf.support.audios?.length ? shownTcf : undefined
  const replaceableTracks = isGroupedTcfAudio(shownTcf) ? shownTcf.support.audios : editableAssociation?.support.audios
  function changeTcfAudioSlot(entries: readonly TcfAudioEntry[], index: number) {
    if (editableAssociation && index < (editableAssociation.support.audios?.length ?? 0)) {
      for (const entry of entries) {
        const next = applyAssociationDialogueSlot(editableAssociation, entry, index)
        if (next === editableAssociation) continue
        updatePage({ tcfExercise: checkTcfSupport(editableAssociation, next),
          tcfAudioSlots: tcfExerciseAudios(next), tcfAudioPickMode: 'libre' })
        return true
      }
      window.alert('Aucune piste compatible avec les situations actuelles.')
      return true
    }
    const entry = entries[0]
    if (!entry || !isGroupedTcfAudio(shownTcf) || index >= shownTcf.support.audios.length) return false
    if (activeBlock.tcfExercise?.questions.some(({ audio, libreLocked }, position) =>
      audio === index + 1 || (audio == null && shownTcf.type_exercice === 'six_courts' && (position === index || libreLocked))) &&
        !window.confirm('Remplacer cette piste et ses questions modifiées ou verrouillées ?')) return true
    const current = identifyTcfQuestions(shownTcf)
    const next = replaceTcfAudioTrack(current, entry, index)
    updatePage({ ...keepTcfQuestionSettings(current, next, activeBlock), tcfExercise: next,
      tcfAudioSlots: tcfExerciseAudios(next), tcfAudioPickMode: 'libre',
      ...(frenchAssessment === 'custom' ? { tcfQuestionPoints: undefined } : {}),
    })
    return true
  }
  const logisticsDomain = isLogistiqueDomain(activePage.domain)
  const interviewSubjects = isPq ? logistiquePqInterviewSubjects(activeBlock.exerciseType) : undefined
  const dedicatedEvaluation = activePage.domain === LOGISTIQUE_EVALUATION_DOMAIN
  const logisticsSubthemes = logisticsDomain ? logistiqueSubthemes(activeBlock.topic) : []
  const logisticsType = logistiqueType(activeBlock.exerciseType)
  const logisticsModule = logisticsType?.module
  const mixedActivity = logisticsDomain && evalMode && logisticsType && !isLogistiqueReferenceType(logisticsType.id)
  const subthemes = logisticsDomain ? logisticsSubthemes : gramSubthemes
  const subthemeId = logisticsDomain
    ? logisticsSubthemes.find((entry) => entry.code === logisticsModule)?.id
    : gramSubtheme?.id
  const changeSubtheme = (id: string) => {
    if (!logisticsDomain) {
      changeGramSubtheme(id)
      return
    }
    const type = logistiqueTypeForSubtheme(id, activeBlock.exerciseType)
    if (!type || !logistiqueTypeForDomain(type.id, activePage.domain) || type.topic !== activeBlock.topic) return
    if ((activeBlock.libreItems?.length || activeBlock.logistiqueEvaluation?.story || Object.keys(activeBlock.logistiqueWorkshop?.edits ?? {}).length) &&
      !window.confirm('Changer de module remplacera les modifications de cette activité. Continuer ?')) return
    updatePage(applyType(type, activeBlock))
  }
  const grammarCoTheme = grammarCoThemeForType(activeBlock.exerciseType)
  const grammarSkill = isGrammaireDomain ? grammarSkillGroupForType(activeBlock.topic, activeBlock.exerciseType) : undefined
  const grammarScenario = isGrammaireDomain ? grammarScenarioFor(activeBlock.exerciseType) : undefined
  const grammarCoBank = grammarSkill?.skill === 'CO' ? grammarSkillSupports(grammarSkill) : []
  const schoolAudio = selectedSchoolAudio(activeBlock.exerciseType, activeBlock.grammarCoAudioId, fleLevel, retainedSchoolSupport(activeBlock))
  const societyListening = isSocieteCoType(activeBlock.exerciseType)
    ? societeSelectedSupport(activeBlock.exerciseType, activeBlock.societeSupportId) : undefined
  const fixedListening = Boolean(societyListening?.statements?.length || schoolAudio?.statements.length)
  const showGrammarCoLevel = grammarCoTheme && (activeBlock.exerciseType.endsWith('-co-theme') || hasGrammarCoTheme(grammarCoTheme.id))
  const grammarCoLevel = activeBlock.grammarCoLevel ?? (grammarCoTheme ? defaultGrammarCoLevel(grammarCoTheme.id) : 'A1')
  const grammarCoAudios = grammarCoTheme ? grammarCoEntries(grammarCoTheme.id,grammarCoLevel) : []
  const curriculumReading = sourceDomain === 'santé' || sourceDomain === 'société' || sourceDomain === 'vie-scolaire'
  const ceSupport = curriculumReading || isTcf && activeBlock.exerciseType.startsWith('tcf-ce')
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items.find((item) => item.tcf?.kind === 'support')?.tcf
    : undefined
  const ceExercise = ceSupport?.kind === 'support' && ceSupport.exercise.competence === 'CE' ? ceSupport.exercise : undefined
  const isCscReading = activePage.domain === 'tcf-csc'
  const isCfrReading = activePage.domain === 'tcf-cfr'
  const isB1Reading = activePage.domain === TCF_B1_DOMAIN
  const isCfrMatching = Boolean(isCfrReading && ceExercise && cfrMatchingFor(ceExercise))
  const isPreparedTable = isCfrReading && ceExercise && cfrPreparedMatching(ceExercise.id)
  const cfrPair = isCfrReading && ceExercise ? cfrReadingPair(ceExercise) : undefined
  const ceCanUseImage = Boolean(ceExercise && !isPreparedTable && (cfrPair
    ? cfrPair.every(({ exercise }) => ceArtFor(exercise, true))
    : (isCscReading || isCfrReading || curriculumReading) && ceArtFor(ceExercise, isCfrReading)))
  const falcLevel = ceExercise && !isPreparedTable && (isCscReading || isCfrReading || isB1Reading) && ceFalcTextFor(ceExercise)
    ? isB1Reading ? 'B1.1' : isCfrReading ? 'A2.1' : 'A1.1'
    : undefined
  const preferredCeFormat = activeBlock.tcfCeFormat ?? (sourceDomain === 'société' ? 'image' : 'texte')
  const ceShowsImage = preferredCeFormat === 'image' && ceCanUseImage
  const ceFormat = ceShowsImage ? 'image' : preferredCeFormat === 'falc' && falcLevel ? 'falc' : 'texte'
  const showDocumentPoints = (showModeSwitch || logisticsDomain) && evalMode && !isTpmLike && !isTcf && worksheets.some(({ blocks }) =>
    blocks.some(({ items, pointsPerQuestion }) => pointsPerQuestion == null && items.some((item) =>
      item.layout !== 'theory' && !item.noPoints && item.points == null)))
  const selectedGrammarCoAudio = grammarCoAudios.find(({ exercise }) =>
    exercise.id === (activeBlock.grammarCoAudioId ?? activeBlock.tcfExercise?.id)) ?? grammarCoAudios[0]
  const availableTrueFalse = selectedGrammarCoAudio ? grammarCoStatements(selectedGrammarCoAudio.exercise).length : 0
  const placementTask = activePage.domain === 'tpf' ? tpfPlacementTask(activeBlock.exerciseType) : undefined
  const subthemeField = !mixedActivity && !fle && (isGrammaireDomain || logisticsDomain) && subthemes.length > 1 ? (
    <SelectBox label={logisticsDomain ? 'Module' : 'Sous-thème'} value={subthemeId ?? subthemes[0]!.id} onChange={changeSubtheme}>
      {subthemes.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
    </SelectBox>
  ) : null
  return (
    <>
              <div className="activity-route-fields">
              <div className="activity-settings-pair">
              <SelectBox label="Domaine" disabled={allowedDomains.length <= 1} value={activePage.domain} onChange={(value) => changeDomain(value as Domain)}>
                {ACCESS_DOMAIN_OPTIONS.filter(domain => domain.id === activePage.domain ||
                  (ACTIVE_DOMAIN_OPTIONS.includes(domain) && allowedDomains.includes(domain.id))).map(
                  (domain) => (
                    <option value={domain.id} key={domain.id} disabled={!ACTIVE_DOMAIN_OPTIONS.includes(domain)}>
                      {domain.label}
                    </option>
                  ),
                )}
              </SelectBox>
              {fleLevel ? (
                <SelectBox label="Thème" value={section?.id ?? fleTopic} onChange={value => {
                  const first = available.find(topic => fleSourceDomain(activePage.domain, topic.id) === value)
                  changeTopic(first?.id ?? value)
                }}>
                  {available.filter(topic => fleSourceDomain(activePage.domain, topic.id) === activePage.domain)
                    .map(topic => <option key={topic.id} value={topic.id}>{topic.label}</option>)}
                  {fleSections.filter(group => available.some(topic => fleSourceDomain(activePage.domain, topic.id) === group.id))
                    .map(group => <option key={group.id} value={group.id}>{group.label}</option>)}
                </SelectBox>
              ) : mixedActivity || isTpmLike || frenchAssessment || (available.length < 2 && activePage.domain !== ALICIA_DOMAIN) ? (
                <SelectBox label={isTcf ? 'Compétence' : 'Thème'} disabled value={activeBlock.topic} onChange={changeTopic}>
                  <option value={activeBlock.topic}>{available.find(({ id }) => id === activeBlock.topic)?.label ?? activeBlock.topic}</option>
                </SelectBox>
              ) : (
                <SelectBox
                  label={isTcf ? 'Compétence' : 'Thème'}
                  value={soutienSelection?.theme.id ?? activeBlock.topic}
                  onChange={changeTopic}
                >
                  {available.map((topic) => {
                    const levels = activePage.domain !== 'santé' ? ''
                      : (santeThemeDisplayLevels[topic.id] ?? santeLevelsForTopic(topic.id).join('/'))
                    return <option value={topic.id} key={topic.id}>{levels ? `${levels} - ${topic.label}` : topic.label}</option>
                  })}
                </SelectBox>
              )}
              </div>
              <div className="activity-settings-pair">
              {section && (
                <SelectBox label="Sous-thème" value={activeBlock.topic} onChange={changeTopic}>
                  {subtopics.map(topic => <option key={topic.id} value={topic.id}>{topic.label}</option>)}
                </SelectBox>
              )}
              {logisticsDomain && subthemeField}
              {fle ? <FleActivityFields key={fle.id} activity={fle} block={activeBlock} update={updatePage}
                items={blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items} />
                : activePage.domain === 'acm' ? (
                <AcmActivityPicker
                  key={`${pageIndex}:${safeBlockIndex}:${activeBlock.topic}`}
                  exerciseType={activeBlock.exerciseType}
                  choices={typeChoices}
                  onChange={(value) => {
                    const type = exerciseTypeById[value]
                    if (type && value !== activeBlock.exerciseType) updatePage(applyType(type, activeBlock))
                  }}
                />
              ) : isTpmLike || frenchAssessment || visibleTypeChoices.length <= 1 && !grammarSkill ? (
                <SelectBox label={isTcf ? 'Exercice' : 'Type d’exercice'} disabled value={activeBlock.exerciseType}>
                  <option value={activeBlock.exerciseType}>{tcfMenuLabel(activeBlock.exerciseType, tcfNiveau) ?? exerciseTypeById[activeBlock.exerciseType]?.label ?? activeBlock.exerciseType}</option>
                </SelectBox>
              ) : (
              <SelectBox
                label={isTcf ? 'Exercice' : 'Type d’exercice'}
                value={grammarSkill?.menuType.id ?? activeBlock.exerciseType}
                onChange={(value) => {
                  const groupedType = isGrammaireDomain ? grammarTypeForMenu(activeBlock.topic, value, gramSubtheme?.id) : undefined
                  const type = groupedType ?? exerciseTypeById[value] ?? (isPq ? logistiquePqExerciseType(value) : undefined)
                  if (!type || type.id === activeBlock.exerciseType || value === grammarSkill?.menuType.id) return
                  if (placementTask && tpfPlacementTask(value)) {
                    changeTopic(type.topic, value)
                    return
                  }
                  const editedReference = (logisticsDomain || isMathReferenceType(activeBlock.exerciseType)) &&
                    (activeBlock.libreItems?.length || activeBlock.logistiqueEvaluation?.story || Object.keys(activeBlock.logistiqueWorkshop?.edits ?? {}).length)
                  const editedFigure = isTransformationExercise(activeBlock.exerciseType) && activeBlock.coordLibre && activeBlock.coordMarks?.length
                  if ((editedReference || editedFigure) &&
                      !window.confirm('Changer de type remplacera les modifications de cette activité. Continuer ?')) return
                  if (
                    (isReperageFormes(value) && isReperageFormes(activeBlock.exerciseType)) ||
                    (isReperageCadrans(value) && isReperageCadrans(activeBlock.exerciseType))
                  ) {
                    const readingDefaults = value === 'reperage-cadrans-lire' && !activeBlock.coordLibre
                      ? { coordCols: READING_GRID_SIZE, coordRows: READING_GRID_SIZE, coordCellMm: READING_GRID_CELL_MM } as const
                      : {}
                    const fromComposer = isReperageComposer(activeBlock.exerciseType)
                    const toComposer = isReperageComposer(value)
                    if (fromComposer !== toComposer && isReperageCadrans(value)) {
                      const grid = resolveAxesGrid(activeAsPage, activeBlock.difficulty)
                      const unit = grid.unitSquares
                      const stored = {
                        col: activeBlock.coordOriginCol ?? grid.cols / 2,
                        row: activeBlock.coordOriginRow ?? grid.rows / 2,
                      }
                      const center = centeredOrigin(grid.cols, grid.rows)
                      const remapped = fromComposer
                        ? remapMarksToOrigin(activeBlock.coordMarks ?? [], stored, center, unit)
                        : activeBlock.coordMarks
                      updatePage({
                        ...clearLibreContentFreeze(),
                        exerciseType: value,
                        topic: type.topic,
                        track: type.track,
                        coordLibre: activeBlock.coordLibre,
                        ...readingDefaults,
                        coordMarks: remapped,
                        coordOriginCol: toComposer ? center.col : undefined,
                        coordOriginRow: toComposer ? center.row : undefined,
                      })
                      return
                    }
                    updatePage({
                      ...clearLibreContentFreeze(),
                      exerciseType: value,
                      topic: type.topic,
                      track: type.track,
                      coordLibre: activeBlock.coordLibre,
                      ...readingDefaults,
                    })
                    return
                  }
                  const patch = applyType(type, activeBlock)
                  if (mixedActivity && !isLogistiqueReferenceType(value) && activeBlock.logistiqueSelection) {
                    patch.logistiqueSelection = { modules: activeBlock.logistiqueSelection.modules }
                  }
                  updatePage({ ...patch, ...fleTypeDefaults(activePage.domain, type.id) })
                }}
              >
                {visibleTypeChoices
                  .filter((type) => !isTcf || tcfSlotShownInMenu(type.id, tcfNiveau))
                  .map((type) => {
                    const pending = logisticsDomain && logistiqueEligibleCount(type.id) === 0
                    return (
                      <option value={type.id} key={type.id} disabled={pending && isLogistiqueReferenceType(type.id)}>
                        {isTheoryMenuType(type.id) ? type.label : tcfMenuLabel(type.id, tcfNiveau) ?? (!santeActivityCompetence(type.id) ? santeActivityByType.get(type.id)?.label : undefined) ?? type.label}{pending ? ' (à compléter)' : ''}
                      </option>
                    )
                  })}
              </SelectBox>
              )}
              {(activeBlock.exerciseType === REAL_MAP_TYPE || activeBlock.exerciseType === CFR_PLAN_TYPE) &&
                <MapLocationSelect planId={blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items[0]?.sionMap?.planId ?? activeBlock.realMapId}
                  update={updatePage} />}
              {storyVariants && <SelectBox label="Variante" value={activeBlock.geometryWorkshopVariant ?? 'mixte'}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), geometryWorkshopVariant: value, problemSelection: undefined,
                  count: Math.min(activeBlock.count, geometryStoryQuestionLimit(activeBlock.exerciseType, value) ?? activeBlock.count) })}>
                {Object.entries(storyVariants).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </SelectBox>}
              {problemOperations.length > 1 && <SelectBox label="Variante" value={problemOperation}
                onChange={operation => {
                  const type = activeBlock.exerciseType
                  const problemSelection = problemSelectionForOperations(operation)
                  const limit = groupedProblemQuestionLimit(type, problemSelection) ?? activeBlock.count
                  const count = Math.min(limit, Math.max(activeBlock.count, problemFamilyMinimumCount(type, problemSelection)))
                  updatePage({ ...clearLibreContentFreeze(), problemSelection, count })
                }}>
                <option value="">Toutes les opérations</option>
                {problemOperations.map(({ key, label }) => <option key={key} value={key}>{label}</option>)}
              </SelectBox>}
              {isCountingCollection && (
                <SelectBox label="Variante" value={collectionTemplate?.id ?? ''}
                  onChange={value => {
                    const template = countingCollectionTemplateFor(value)
                    if (template) updatePage({ ...clearLibreContentFreeze(), countingCollectionTemplate: template.id,
                      countingCollectionQuantities: undefined, count: countingCollectionDefaultCount(template.id) })
                  }}>
                  {!collectionTemplate && <option value="" disabled>Choisir une variante</option>}
                  {COUNTING_CASES.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                </SelectBox>
              )}
              {fractionDenominatorLabel && (
                <SelectBox label={fractionDenominatorLabel} value={activeBlock.numeracyVariant ?? 'aleatoire'}
                  onChange={numeracyVariant => updatePage({ ...clearLibreContentFreeze(), numeracyVariant })}>
                  <option value="aleatoire">Aléatoire (de 2 à 10 parts)</option>
                  {FRACTION_DENOMINATORS.map(parts => <option key={parts} value={String(parts)}>{parts} parts</option>)}
                </SelectBox>
              )}
              {numeracyVariants && (
                <SelectBox label="Variante" value={activeBlock.exerciseType === BASE_TEN_EXCHANGES && activeBlock.numeracyVariant === 'compter'
                  ? 'blocs' : activeBlock.numeracyVariant ?? (isNumberLineWorkshop(activeBlock.exerciseType) ? 'fleches' : Object.keys(numeracyVariants)[0])}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), numeracyVariant: value,
                    ...(activeBlock.exerciseType === PRIORITY_PLACE_GROUPS && priorityPlacementDefaults(value)),
                    ...(activeBlock.exerciseType === ILLUSTRATED_DIVISION && { numberSecondMin: undefined, numberSecondMax: undefined }),
                  })}>
                  {Object.entries(numeracyVariants).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {isDecimalClueLine(activeBlock.exerciseType, activeBlock.numeracyVariant) && (
                <SelectBox label="Nombres déjà écrits" value={String(activeBlock.decimalLineKnownCount ?? '')}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), decimalLineKnownCount: value ? Number(value) : undefined })}>
                  <option value="">Aléatoire (2 à 4)</option>
                  {DECIMAL_LINE_KNOWN_COUNTS.map(count => <option key={count} value={String(count)}>{count}</option>)}
                </SelectBox>
              )}
              {mentalArithmetic && <SelectBox label="Variante" value={mentalArithmeticVariant(activeBlock.additionMentalVariant)}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), additionMentalVariant: mentalArithmeticVariant(value) })}>
                {Object.entries(mentalArithmeticVariants(activeBlock.exerciseType)).map(([id, variant]) =>
                  <option key={id} value={id}>{variant.label}</option>)}
              </SelectBox>}
              {schoolColumn && <SelectBox label="Variante" value={activeBlock.additionColumnVariant ?? 'poses'}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), additionColumnVariant: value === 'a-poser' ? 'a-poser' : 'poses' })}>
                {Object.entries(schoolColumnVariants(activeBlock.exerciseType)).map(([id, variant]) =>
                  <option key={id} value={id}>{variant.label}</option>)}
              </SelectBox>}
              {operationTable && <SelectBox label="Variante" value={additionTableVariant(activeBlock.additionTableVariant)}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), additionTableVariant: additionTableVariant(value) })}>
                {Object.entries(operationTableVariants(activeBlock.exerciseType)).map(([id, variant]) =>
                  <option key={id} value={id}>{variant.label}</option>)}
              </SelectBox>}
              {comparisonFormat && (
                <SelectBox label={compareOperations ? 'Variante' : 'Format de réponse'} value={activeBlock.numeracyVariant ?? 'ligne'}
                  onChange={numeracyVariant => updatePage({ numeracyVariant, libreInstruction: undefined })}>
                  <option value="ligne">Trait pour écrire le symbole</option>
                  <option value="pastilles">Symboles à entourer</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === GRID_TRAILS && (
                <SelectBox label="Variante" value={activeBlock.reperageVariant ?? 'pirate'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), reperageVariant: value })}>
                  <option value="pirate">Le pirate</option>
                  <option value="damier">Le damier</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === SNACK_TABLE && (
                <SelectBox label="Variante" value={activeBlock.reperageVariant === 'garcons' ? 'garcons' : 'filles'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), reperageVariant: value, count: 1 })}>
                  <option value="filles">Filles</option>
                  <option value="garcons">Garçons</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === geometryPractice.coordinates && (
                <SelectBox label="Variante" value={quadrantSettings(activeBlock).variant}
                  onChange={reperageVariant => updatePage({ reperageVariant })}>
                  {Object.entries(quadrantVariants).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {isReperageFormes(activeBlock.exerciseType) && (
                <SelectBox label="Variante" value={activeBlock.exerciseType === 'reperage-placer' || activeBlock.reperageVariant === 'placer' ? 'placer' : 'lire'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), exerciseType: 'reperage-lire', reperageVariant: value })}>
                  <option value="lire">Lire les codes des cases</option>
                  <option value="placer">Placer des formes</option>
                </SelectBox>
              )}
              {workshopVariants && (
                <SelectBox label="Variante" value={workshopVariant}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), geometryWorkshopVariant: value,
                    ...(reflectionExercise && { coordSymmetryAxis: reflectionAxis }),
                    ...(activeBlock.exerciseType === RIGHT_ANGLE_WORKSHOP && { geometryWorkshopFigureCount: undefined }) })}>
                  {Object.entries(workshopVariants).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {reflectionExercise && <SelectBox label="Axe de symétrie" value={reflectionAxis}
                onChange={value => updatePage({ coordSymmetryAxis: value === 'x' ? 'x' : 'y' })}>
                <option value="y">Axe vertical</option>
                <option value="x">Axe horizontal</option>
              </SelectBox>}
              {activeBlock.exerciseType === RIGHT_ANGLE_WORKSHOP && (
                <SelectBox label={activeBlock.geometryWorkshopVariant === 'robot' ? 'Nombre de parcours' : activeBlock.geometryWorkshopVariant === 'reperer' ? 'Nombre de figures' : 'Nombre d’angles'}
                  value={String(rightAngleFigureCount(activeBlock.geometryWorkshopVariant, activeBlock.geometryWorkshopFigureCount))}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), geometryWorkshopFigureCount: Number(value), count: 1 })}>
                  {Array.from({ length: RIGHT_ANGLE_MAX }, (_, i) => i + 1).map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
              )}
              {activeBlock.exerciseType === COMPARE_ANGLES && (
                <SelectBox label="Nombre d’angles" value={String(comparisonAngleCount(activeBlock.geometryWorkshopFigureCount))}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), geometryWorkshopFigureCount: Number(value), count: 1 })}>
                  {Array.from({ length: COMPARE_ANGLE_MAX - 1 }, (_, i) => i + 2).map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
              )}
              {activeBlock.exerciseType === COMPLETE_FIGURES && (
                <SelectBox label="Variante" value={activeBlock.figureCompletionVariant ?? 'classique'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), figureCompletionVariant: value === 'nuages' ? 'nuages' : 'classique', count: value === 'nuages' ? 4 : 3 })}>
                  <option value="classique">Figures à compléter</option>
                  <option value="nuages">Figures dans les nuages</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === ALL_PROPERTIES_THEORY && (
                <SelectBox label="Présentation" value={activeBlock.shapeTheoryDetailed ? 'detail' : 'ensemble'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), shapeTheoryDetailed: value === 'detail' })}>
                  <option value="ensemble">Synthèse des {shapeStudies.length} formes</option>
                  <option value="detail">Cours détaillé des {shapeStudies.length} formes</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === MIXED_PROPERTIES && (
                <fieldset className="mixed-shape-settings">
                  <legend>Forme par question</legend>
                  <SelectBox label="Propriétés par forme" value={activeBlock.difficulty ?? 'moyen'}
                    onChange={value => updatePage({ ...clearLibreContentFreeze(), difficulty: value as Difficulty })}>
                    <option value="facile">3 propriétés</option>
                    <option value="moyen">4 propriétés</option>
                    <option value="avance">Toutes</option>
                  </SelectBox>
                  {Array.from({ length: activeBlock.count }, (_, i) => (
                    <SelectBox key={i} label={`Question ${i + 1}`} value={activeBlock.propertyShapes?.[i] || 'auto'}
                      onChange={value => {
                        const propertyShapes = Array.from({ length: activeBlock.count }, (_, n) => activeBlock.propertyShapes?.[n] ?? '')
                        propertyShapes[i] = value === 'auto' ? '' : value
                        const refresh = (items: MathItem[]) => redrawMixedProperties(items, propertyShapes, activeBlock.difficulty,
                          createRng(randomSeed()), (item, index) => index === i ||
                            (!item.libreLocked && !propertyShapes[index] && item.propertyShape === value))
                        const right = activeBlock.a5RightLibre
                        updatePage({ propertyShapes,
                          libreItems: activeBlock.libreItems && refresh(activeBlock.libreItems),
                          a5RightLibre: right && { ...right, items: refresh(right.items) },
                        })
                      }}>
                      <option value="auto">Au hasard</option>
                      {shapeStudies.map(study => <option key={study.id} value={study.id}>{study.name}</option>)}
                    </SelectBox>
                  ))}
                </fieldset>
              )}
              {activeBlock.exerciseType === SHAPE_REASONS && (
                <SelectBox label="Variante" value={activeBlock.targetShape ?? 'square'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), targetShape: value as TargetShape })}>
                  {Object.entries(TARGET_SHAPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {activeBlock.exerciseType === DICE_TOTALS && (
                <SelectBox label="Variante" value={activeBlock.diceOutcome ?? 'wins'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), diceOutcome: value === 'loses' ? 'loses' : 'wins' })}>
                  <option value="wins">Tina gagne toujours</option>
                  <option value="loses">Tina perd toujours</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === UNDERSTAND_PROBLEM && (
                <SelectBox label="Variante" value={activeBlock.problemChoiceFormat ?? 'images'}
                  onChange={value => updatePage({ problemChoiceFormat: value === 'images' ? 'images' : 'texte' })}>
                  <option value="texte">Texte</option>
                  <option value="images">Images</option>
                </SelectBox>
              )}
              {activeBlock.exerciseType === FRISE_TYPE && (
                <SelectBox label="Variante" value={activeBlock.friseMode ?? 'formes'}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), friseMode: value === 'quadrillage' ? 'quadrillage' : 'formes',
                    count: value === 'quadrillage' ? 1 : 7 })}>
                  <option value="formes">Formes et couleurs</option>
                  <option value="quadrillage">Bandes quadrillées</option>
                </SelectBox>
              )}

              {activeBlock.exerciseType === countingTypes.french && (
                <SelectBox label="Variante" value={String(activeBlock.countingFrenchCase ?? '')}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), countingFrenchCase: value === '' ? undefined : Number(value) })}>
                  <option value="">Tirage aléatoire</option>
                  {Array.from({ length: FRENCH_COUNTING_CASES }, (_, i) => <option key={i} value={i}>Grille {i + 1}</option>)}
                </SelectBox>
              )}
              </div>
              </div>
              {logisticsType && logisticsType.domain === activePage.domain && logisticsType.topic.endsWith('-theme-800') &&
                <OfficeButton key={logisticsType.id} diploma={logisticsType.diploma} module={logisticsType.module} />}
              {p.children}
              {showDocumentPoints && (
                <div className="mode-toggle-block activity-document-mode">
                  <label>
                    Points par question
                    <NumberEntry
                      className="pill-input"
                      min={1}
                      max={20}
                      value={pointsPerQuestion}
                      onChange={(event) =>
                        setPointsPerQuestion(Math.max(1, Math.min(20, Number(event.target.value) || 1)))
                      }
                    />
                    <small className="muted">Total document {sheetTotalPoints} pts</small>
                  </label>
                </div>
              )}

              <div className="activity-route-fields">
              {grammarSkill && <GrammarSupportPicker group={grammarSkill} block={activeBlock} onChange={updatePage} />}
              {grammarScenario && !fle && <SelectBox label="Parcours" value={grammarScenario.type.id} onChange={(id) => {
                const next = grammarScenarioFor(id)
                if (next && canReplaceActivitySupport(activeBlock)) updatePage(applyType(next.type, activeBlock))
              }}>
                {grammarScenarios.map(({ type }) => <option key={type.id} value={type.id}>{type.label}</option>)}
              </SelectBox>}
              {dedicatedEvaluation && <SelectBox label="Diplôme" value={logisticsType?.diploma ?? 'AFP'}
                onChange={(value) => changeDomain(LOGISTIQUE_EVALUATION_DOMAIN, value as LogistiqueDiploma)}>
                {LOGISTIQUE_BANKS.map(({ diploma }) => <option key={diploma} value={diploma}>{diploma}</option>)}
              </SelectBox>}
              {mixedActivity ? (
                <LogistiqueEvaluationFields key={logisticsType.id} type={logisticsType}
                  themes={available} activeBlock={activeBlock} updatePage={updatePage} defaultPoints={pointsPerQuestion}
                  applyQuestionIncrease={applyQuestionIncrease}
                  items={blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items ?? []} />
              ) : null}
              {(isSoutienFr || isAlphabetisation) && soutienSelection && soutienSelection.theme.letters.length > 1 ? (
                <SelectBox
                  label={
                    isAlphabetisation && activePage.topic === 'alpha-phrases'
                      ? 'Histoire'
                      : isAlphabetisation && activePage.topic === 'alpha-mots'
                        ? 'Leçon'
                        : 'Lettre'
                  }
                  value={soutienSelection.letter.id}
                  onChange={changeSoutienLetter}
                >
                  {soutienSelection.theme.letters.map((letter) => (
                    <option value={letter.id} key={letter.id}>
                      {isAlphabetisation ? letter.label : letter.letterUpper}
                    </option>
                  ))}
                </SelectBox>
              ) : null}
              {!logisticsDomain && subthemeField}
              {(isSoutienFr || isAlphabetisation) &&
              soutienSelection &&
              soutienSelection.letter.sounds.length > 1 ? (
                <div className="mode-toggle-block">
                  <b>Son</b>
                  <div
                    className={`mode-toggle is-${Math.min(4, soutienSelection.letter.sounds.length)}`}
                    role="group"
                    aria-label="Son de la lettre"
                  >
                    {soutienSelection.letter.sounds.map((sound) => (
                      <button
                        key={sound.id}
                        type="button"
                        className={soutienSelection.sound.id === sound.id ? 'active' : ''}
                        onClick={() => changeSoutienSound(sound.id)}
                      >
                        {sound.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {isPhraseDomain&&activeBlock.exerciseType.endsWith('-images')&&<PhraseImageLabelControls labels={activeBlock.phraseImageLabels} shown={activeBlock.phraseImageShownCategories} onLabels={phraseImageLabels=>updatePage({phraseImageLabels})} onShown={phraseImageShownCategories=>updatePage({phraseImageShownCategories})}/>}
              {santeLevels.length > 1 ? (
                <div className="mode-toggle-block">
                  <b>Niveau</b>
                  <div className={`mode-toggle is-${santeLevels.length}`} role="group" aria-label="Niveau">
                    {santeLevels.map((level) => (
                      <button key={level} type="button" aria-pressed={santeLevel === level}
                        className={santeLevel === level ? 'active' : ''}
                        onClick={() => {
                          if (santeLevel === level) return
                          const family = activeBlock.exerciseType.replace(/-(?:a1|a2|b1)$/, '')
                          const matching = typeChoices.filter((type) => santeActivityLevel(type.id) === level)
                          const next = matching.find((type) => type.id.replace(/-(?:a1|a2|b1)$/, '') === family) ?? matching[0]
                          const type = next && exerciseTypeById[next.id]
                          if (type) updatePage(applyType(type, activeBlock))
                        }}>{level}</button>
                    ))}
                  </div>
                </div>
              ) : null}
              {interviewSubjects && (
                <SelectBox label="Thème des questions"
                  value={logistiquePqInterviewSubject(activeBlock.exerciseType, activeBlock.logistiquePqInterviewSubject).id}
                  onChange={(value) => {
                    const subject = interviewSubjects.find(({ id }) => id === value)
                    if (!subject || subject.id === activeBlock.logistiquePqInterviewSubject) return
                    if ((activeBlock.libreItems?.length || activeBlock.a5RightLibre?.items.length) &&
                      !window.confirm('Changer le thème remplacera les questions modifiées. Continuer ?')) return
                    updatePage({
                      ...clearLibreContentFreeze(),
                      logistiquePqInterviewSubject: subject.id,
                      count: subject.questions.length,
                    })
                  }}>
                  {interviewSubjects.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                </SelectBox>
              )}
              {isTcf && !isReglement && (showTcfBank || onChooseAssessmentActivity) && <TcfActivityPicker
                typeId={activeBlock.exerciseType} niveau={tcfNiveau} sameLevel={activePage.domain === TCF_B1_DOMAIN}
                placement={Boolean(placementTask)} bankId={activeBlock.tcfBankId}
                firstAudio={activeBlock.tcfAudioSlots?.[0]} exercise={shownTcf}
                domain={activePage.domain} hideQuestionCount={isCfrMatching}
                normalSettings={!libreMode && showTcfBank && !placementTask ? {
                  scenario: activeBlock.tcfScenario,
                  questionCount: activeBlock.tcfQuestionCount,
                  filterThemes: tcfAudioSlotCount == null && tcfTaggedSlotKind(activeBlock.exerciseType, tcfNiveau) == null &&
                    (shownTcf?.competence === 'PE' || shownTcf?.competence === 'PO'),
                  onQuestionCount: (count) => {
                    if (canReplaceActivitySupport(activeBlock)) updatePage({ tcfQuestionCount: count, tcfExercise: undefined })
                  },
                } : undefined}
                onChange={changeTcfSource}
              />}
              {isReglement ? <>
                <SelectBox label="Nombre d’images" value={String(reglementCount(activeBlock.tcfReglementCount))}
                  onChange={value => updatePage({ tcfReglementCount: Number(value) })}>
                  {Array.from({ length: MAX_REGLEMENT_COUNT }, (_, index) => <option key={index + 1}>{index + 1}</option>)}
                </SelectBox>
                <LayoutFields><SelectBox label="Position des images" value={activeBlock.tcfReglementReversed ? 'droite' : 'gauche'}
                  onChange={value => updatePage({ tcfReglementReversed: value === 'droite' })}>
                  <option value="gauche">Images à gauche</option>
                  <option value="droite">Images à droite</option>
                </SelectBox></LayoutFields>
              </> : null}
              {(activeBlock.exerciseType === ILLUSTRATED_DIVISION || activeBlock.exerciseType === pictureMathTypes.chocolateDivision) && <SelectBox label="Reste"
                value={activeBlock.divisionWithRemainder ? 'possible' : 'sans'}
                onChange={value => updatePage({ ...clearLibreContentFreeze(), divisionWithRemainder: value === 'possible' })}>
                <option value="sans">Sans reste</option>
                <option value="possible">Reste possible</option>
              </SelectBox>}
              {activeBlock.exerciseType === countingTypes.write && activeBlock.numeracyVariant === 'entourer' && (
                <SelectBox label="Nombres proposés" value={String(countingChoices(activeBlock.countingChoiceCount))}
                  onChange={value => updatePage({ countingChoiceCount: Number(value) })}>
                  {NUMBER_CHOICE_COUNTS.map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
              )}
              {curriculumReading && (
                <CurriculumSupportPicker domain={sourceDomain} fleLevel={fleLevel} block={activeBlock} onChange={updatePage} />
              )}
              <LayoutFields>{writing?.kind === 'ecriture' && (
                <label className="libre-field is-line">
                  <span>Nombre de lignes</span>
                  <NumberEntry className="libre-line-input" min={1} max={24} step={1}
                    value={activeBlock.santePeLines ?? writing.nbLignes}
                    onChange={(event) => {
                      const value = event.currentTarget.valueAsNumber
                      if (Number.isInteger(value) && value >= 1 && value <= 24) updatePage({ santePeLines: value })
                    }} />
                </label>
              )}</LayoutFields>
              {listeningTopic && (
                <SelectBox label="Pistes à inclure (facultatif)" multipleValues={activeBlock.santeListeningPhrases ?? []}
                  onChange={(id) => {
                    if (!canReplaceActivitySupport(activeBlock)) return
                    const selected = activeBlock.santeListeningPhrases ?? []
                    const pistes = selected.includes(id) ? selected.filter((entry) => entry !== id) : [...selected, id]
                    updatePage({ santeListeningPhrases: pistes.length ? pistes : undefined, tcfExercise: undefined, tcfFormModes: undefined,
                      count: pistes.length || Math.min(5, anatomyVocabulary[listeningTopic].filter(({ audio }) => audio).length),
                    })
                  }}>
                  {anatomyVocabulary[listeningTopic].filter(({ audio }) => audio).map((term) => (
                    <option key={term.id} value={term.id}>{anatomyLabel(term)}</option>
                  ))}
                </SelectBox>
              )}
              {activeBlock.exerciseType === SANTE_DISEASES_THEORY && (() => {
                const selected = selectedSanteDiseases(activeBlock.santeDiseaseIds).map(({ id }) => id)
                return <SelectBox label="Maladies à inclure" multipleValues={selected} onChange={(id) => {
                  const ids = selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id]
                  if (ids.length) updatePage({ ...clearLibreContentFreeze(), santeDiseaseIds: ids })
                }}>
                  {santeDiseases.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </SelectBox>
              })()}
              {santeBodyGame && !fleLevel && (
                <>
                  <div className="mode-toggle-block">
                    <b>Niveau de lecture</b>
                    <div className="mode-toggle is-2" role="group" aria-label="Niveau de lecture">
                      {(['A1', 'A2'] as const).map((level) => <button key={level} type="button"
                        aria-pressed={santeLevel === level} className={santeLevel === level ? 'active' : undefined}
                        onClick={() => {
                          if (santeLevel !== level) updatePage({ santeBodyGameLevel: level, santeBodyTextId: undefined,
                            tcfExercise: undefined, libreItems: undefined, tcfFormModes: undefined })
                        }}>{level}</button>)}
                    </div>
                  </div>
                </>
              )}
              {santePractice?.kind === 'reperes' && (
                <div className="mode-toggle-block">
                  <b>Format des réponses</b>
                  <div className="mode-toggle" role="group" aria-label="Format des réponses">
                    {([['texte', 'Texte à écrire'], ['qcm', 'QCM']] as const)
                      .map(([format, label]) => <button key={format} type="button" aria-pressed={diagramFormat === format}
                        className={diagramFormat === format ? 'active' : undefined}
                        onClick={() => {
                          if (diagramFormat !== format) updatePage({ santeDiagramFormat: format, libreItems: undefined })
                        }}>{label}</button>)}
                  </div>
                </div>
              )}
              {activeBlock.exerciseType === SANTE_PAIN_FORM_TYPE && (
                <div className="mode-toggle-block">
                  <b>Format des réponses</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Format des réponses">
                    {([['texte', 'Texte'], ['qcm', 'QCM']] as const).map(([format, label]) => (
                      <button key={format} type="button" aria-pressed={painFormat === format}
                        className={painFormat === format ? 'active' : undefined}
                        onClick={() => updatePage({ santePainFormat: format })}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
              {(activeBlock.exerciseType === SANTE_PAIN_COMPREHENSION_TYPE || activeBlock.exerciseType === SANTE_PAIN_LISTENING_TYPE ||
                activeBlock.exerciseType === SANTE_PAIN_SITUATION_LISTENING_TYPE) && (
                <div className="mode-toggle-block">
                  <b>Format du QCM</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Format du QCM">
                    {([['texte', 'Texte'], ['images', 'Image']] as const).map(([format, label]) => (
                      <button key={format} type="button" aria-pressed={painChoiceFormat === format}
                        className={painChoiceFormat === format ? 'active' : undefined}
                        onClick={() => updatePage({ santePainComprehensionFormat: format })}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
              {(santePractice?.kind === 'definition' || isSchoolKind(activeBlock.exerciseType, 'definition')) && (
                <div className="mode-toggle-block">
                  <b>Format des définitions</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Format des définitions">
                    {([['definition-images', 'QCM'], ['definition-relier', 'Relier']] as const)
                      .map(([format, label]) => <button key={format} type="button" aria-pressed={definitionFormat === format}
                        className={definitionFormat === format ? 'active' : undefined}
                        onClick={() => {
                          if (definitionFormat !== format) updatePage({ santeDefinitionFormat: format, libreItems: undefined,
                            ...(format === 'definition-relier' && activeBlock.count > 8 ? { count: 8 } : {}),
                          })
                        }}>{label}</button>)}
                  </div>
                </div>
              )}
              </div>
              {isGrammaireDomain && showGrammarCoLevel ? (
                <GrammarCoLevelControl
                  value={grammarCoLevel}
                  levels={GRAMMAR_CO_LEVELS.filter(level => grammarCoBank.some(({ supports }) =>
                    supports.some(support => support.level === level)))}
                  onChange={level => {
                    const eligible = grammarCoBank.filter(({ supports }) => supports.some(support => support.level === level))
                    const row = eligible.find(({ source }) => source.subthemeId === grammarCoTheme.subId) ?? eligible[0]
                    const support = row?.supports.find(support => support.level === level)
                    if (row && support && canReplaceActivitySupport(activeBlock)) updatePage(grammarSupportChange(activeBlock, row.source, support))
                  }}
                />
              ) : null}
              {((mathTheoryTopic(activeBlock.exerciseType) &&
                !mathTheoryUnitForType(activeBlock.exerciseType) &&
                !(activePage.domain === 'algèbre' && subtractionTheoryForType(activeBlock.exerciseType))) ||
                (isSanteTheoryType(activeBlock.exerciseType) && activeBlock.exerciseType !== SANTE_DISEASES_THEORY)) && (
                <LayoutFields><SelectBox label="Numérotation des étapes" value={activeBlock.mathTheoryStepNumbering ??
                  (activePage.domain === 'algèbre' || activePage.domain === 'géométrie' ? 'plain' : 'circle')}
                  onChange={(value) => updatePage({ mathTheoryStepNumbering: value === 'plain' ? 'plain' : 'circle' })}>
                  <option value="circle">Numéros dans des cercles</option>
                  <option value="plain">Numéros simples en gras</option>
                </SelectBox></LayoutFields>
              )}
              {activePage.domain === 'grammaire' && <FleCourseButton activeBlock={activeBlock} updatePage={updatePage} />}
              {isGrammaireDomain ? <GrammarLevelControl fixedLevel={Boolean(fleLevel)} block={activeBlock} readingQuestionCount={readingQuestionCount} onChange={updatePage}/> : null}
              {(isGrammaireDomain && isWordVocabType(activeBlock.exerciseType)) ||
                isSocieteVocabType(activeBlock.exerciseType) || isSchoolKind(activeBlock.exerciseType, 'lexique') ? (
                <SelectBox label="Présentation" value={activeBlock.grammarVocabRecall ? 'recall' : 'learn'}
                  onChange={(value) => {
                    const recall = value === 'recall'
                    const schoolVocabulary = isSchoolKind(activeBlock.exerciseType, 'lexique')
                    if (schoolVocabulary || isGrammaireDomain && isWordVocabType(activeBlock.exerciseType)) {
                      const current = activeBlock.libreInstruction
                      const defaultInstruction = (schoolVocabulary ? schoolVocabInstruction : wordVocabInstruction)(Boolean(activeBlock.grammarVocabRecall))
                      const right = activeBlock.a5RightLibre
                      updatePage({ grammarVocabRecall: recall,
                        ...(current === defaultInstruction ? { libreInstruction: undefined } : {}),
                        ...(schoolVocabulary && right?.instruction === defaultInstruction
                          ? { a5RightLibre: { ...right, instruction: undefined } } : {}),
                      })
                    } else updatePage({ ...clearLibreContentFreeze(), grammarVocabRecall: recall })
                  }}>
                  <option value="learn">Lire les mots</option>
                  <option value="recall">Retrouver les mots</option>
                </SelectBox>
              ) : null}
              {hasSocieteAtlasQuestions(activeBlock.exerciseType) || isSchoolKind(activeBlock.exerciseType, 'pratique') ? (
                <SelectBox label="Présentation" value={activeBlock.completionPresentation ?? 'choice'}
                  onChange={(value) => updatePage({ ...clearLibreContentFreeze(), completionPresentation: value === 'gap' ? 'gap' : 'choice' })}>
                  <option value="choice">QCM</option>
                  <option value="gap">Lacune</option>
                </SelectBox>
              ) : null}
              {(isGrammaireDomain && availableTrueFalse > 0) || fixedListening ? (
                <SelectBox label="Présentation" value={activeBlock.grammarCoFormat ?? 'questions'}
                  onChange={(value) => updatePage({
                    ...(isSocieteCoType(activeBlock.exerciseType) || selectedGrammarCoAudio
                      ? { libreItems: undefined, libreInstruction: undefined } : clearLibreContentFreeze()),
                    grammarCoFormat: value === 'true-false' ? 'true-false' : 'questions',
                    count: fixedListening ? activeBlock.count : Math.max(1, Math.min(activeBlock.count,
                      value === 'true-false' ? availableTrueFalse : (selectedGrammarCoAudio?.exercise.questions.length ?? 1))),
                    ...(selectedGrammarCoAudio ? {} : { tcfPageBreakAfter: undefined }),
                  })}>
                  <option value="questions">Questions</option>
                  <option value="true-false">Vrai ou faux</option>
                </SelectBox>
              ) : null}
              <LayoutFields>
              {(libreMode && ceSupport?.kind === 'support' && ceSupport.exercise.competence === 'CE' && !ceShowsImage) || placementTask?.competence === 'CE' ? <TcfCeTextFontControl value={activeBlock.tcfCeTextFont} onChange={tcfCeTextFont => updatePage({ tcfCeTextFont })} /> : null}
              {ceCanUseImage || falcLevel ? (
                <TcfCeFormatControl value={ceFormat} canUseImage={ceCanUseImage} falcLevel={falcLevel}
                  hasMatchingTable={isCfrMatching}
                  onChange={(tcfCeFormat) => updatePage({ tcfCeFormat })} />
              ) : null}
              </LayoutFields>
              {showTcfBank && tcfAudioSlotCount != null && tcfAudioSlotCount > 1 ? (
                <TcfCoAudioSlotsPicker
                  niveau={tcfNiveau}
                  sameLevel={activePage.domain === TCF_B1_DOMAIN}
                  typeId={activeBlock.exerciseType}
                  slots={replaceableTracks ?? (shownTcf?.competence === 'CO' ? tcfExerciseAudios(shownTcf) : activeBlock.tcfAudioSlots)}
                  expanded={libreMode}
                  replaceableTrackCount={replaceableTracks?.length ?? 0}
                  onPickAudio={changeTcfAudioSlot}
                  onChange={changeTcfSource}
                />
              ) : null}
              {activePage.domain === 'acm' ||
              activePage.domain === 'géométrie' ||
              sourceDomain === 'santé' ||
              isReperage ||
              isPhraseDomain ||
              isJeuxDomain ||
              isCalliDomain ||
              isVocabLearn ||
              isGramTheory || fleLevel ||
              isMathReferenceType(activeBlock.exerciseType) ||
              isGrammaireDomain ||
              logisticsDomain ||
              isLogique ||
              isSoutienFr ||
              isAlphabetisation ||
              isTcf ||
              isTpmLike ||
              math ||
              (!libreMode && (activeBlock.libreItems?.length || activeBlock.numberLibre)) ||
              !supportsActivityDifficulty(activeBlock.exerciseType, activeBlock.count, activeBlock.numeracyVariant) ? null : (
                <SelectBox label={activeBlock.libreItems?.length ? 'Niveau du prochain tirage' : 'Niveau'} value={activeBlock.difficulty ?? 'moyen'}
                  onChange={(value) => updatePage({ difficulty: value as Difficulty })}>
                  {DIFFICULTY_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {activeBlock.exerciseType === mentalTypes.squirrel && <label className="select-shell">
                <span>Nombre max.</span>
                <NumberEntry className="pill-input" min={SQUIRREL_MIN} max={SQUIRREL_MAX}
                  key={squirrelLimit(activeBlock.difficulty ?? 'moyen', activeBlock.numberMax)}
                  defaultValue={squirrelLimit(activeBlock.difficulty ?? 'moyen', activeBlock.numberMax)}
                  onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur() }}
                  onBlur={(event) => {
                    const value = event.currentTarget.valueAsNumber
                    const limit = Number.isFinite(value) ? squirrelLimit(activeBlock.difficulty ?? 'moyen', value) : undefined
                    event.currentTarget.value = String(limit ?? squirrelLimit(activeBlock.difficulty ?? 'moyen'))
                    updatePage({ numberMax: limit })
                  }} />
              </label>}
              {activeBlock.exerciseType === NUMBER_SEQUENCE && <>
                <SelectBox label="Pas de la suite" value={String(activeBlock.sequenceIncrement == null || !sequenceMax ? 'auto' : Math.min(activeBlock.sequenceIncrement, sequenceMax))}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), sequenceIncrement: value === 'auto' ? undefined : Number(value) })}>
                  <option value="auto">Pas variés</option>
                  {Array.from({ length: sequenceMax }, (_, index) => index + 1).map(step => <option key={step} value={step}>De {step} en {step}</option>)}
                </SelectBox>
                <div className="mode-toggle-block">
                  <b>Affichage du pas</b>
                  <div className="mode-toggle is-3" role="group" aria-label="Affichage du pas">
                    {(Object.keys(SEQUENCE_STEP_DISPLAYS) as SequenceStepDisplay[]).map(display => {
                      const active = (activeBlock.sequenceStepDisplay ?? 'texte') === display
                      return <button type="button" key={display} className={active ? 'active' : ''}
                        aria-pressed={active} onClick={() => updatePage({ sequenceStepDisplay: display })}>
                        {SEQUENCE_STEP_DISPLAYS[display]}
                      </button>
                    })}
                  </div>
                </div>
              </>}
              {activeBlock.exerciseType === CIRCLE_SHAPE_WORKSHOP && <>
                <SelectBox label="Bonnes formes" value={String(shapeCounts.correct)} onChange={value => {
                  const correct = Number(value)
                  updatePage({ count: 1, geometryWorkshopCorrectCount: correct,
                    geometryWorkshopDecoyCount: Math.min(shapeCounts.decoys, SHAPE_SEARCH_CAPACITY - correct) })
                }}>
                  {Array.from({ length: SHAPE_SEARCH_CAPACITY }, (_, i) => i + 1).map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
                <SelectBox label="Leurres" value={String(shapeCounts.decoys)} onChange={value => {
                  const decoys = Number(value)
                  updatePage({ count: 1, geometryWorkshopCorrectCount: Math.min(shapeCounts.correct, SHAPE_SEARCH_CAPACITY - decoys),
                    geometryWorkshopDecoyCount: decoys })
                }}>
                  {Array.from({ length: SHAPE_SEARCH_CAPACITY }, (_, i) => <option key={i} value={i}>{i}</option>)}
                </SelectBox>
              </>}
              {activeBlock.exerciseType === POINT_CLOUD_WORKSHOP && (
                <SelectBox label="Nuages de points"
                  value={String(workshopFigureCount(activeBlock.exerciseType, activeBlock.geometryWorkshopFigureCount))}
                  onChange={value => updatePage({ geometryWorkshopFigureCount: Number(value), count: 1 })}>
                  {Array.from({ length: 8 }, (_, i) => i + 1).map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
              )}
              {(isShapeAnswerExercise(activeBlock.exerciseType) || activeBlock.exerciseType === reperageExercises.positions) && (
                <SelectBox label={activeBlock.exerciseType === reperageExercises.positions ? 'Variante' : 'Format'} value={activeBlock.shapeAnswerFormat ??
                  (activeBlock.exerciseType === reperageExercises.positions ? 'image' : defaultShapeAnswerFormat(activeBlock.exerciseType))} onChange={value => {
                  const format = value as ShapeAnswerFormat
                  updatePage({ shapeAnswerFormat: format, columns: 1 })
                }}>
                  {Object.entries(SHAPE_ANSWER_FORMATS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {activeBlock.exerciseType === SHAPE_VOCABULARY_PRACTICE && (
                <SelectBox label="Forme" value={activeBlock.vocabularyShape ?? 'all'} onChange={value => {
                  updatePage({ ...clearLibreContentFreeze(), vocabularyShape: value === 'all' ? undefined : value as VocabularyShape })
                }}>
                  <option value="all">Toutes les formes</option>
                  {vocabularyShapes.map(shape => <option key={shape} value={shape}>{visualShapeName(shape)}</option>)}
                </SelectBox>
              )}
              {isConfigurableArithmeticLine(activeBlock.exerciseType) && activeBlock.numeracyVariant !== 'trous' && <>
                <SelectBox label="Nombre de termes" value={String(activeBlock.lineTermCount ?? 2)}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), lineTermCount: Number(value) as LineTermCount })}>
                  {[2, 3, 4, 5].map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
                <label className="activity-option-check">
                  <input type="checkbox" checked={activeBlock.lineRoundPair !== false}
                    onChange={event => updatePage({ ...clearLibreContentFreeze(), lineRoundPair: event.currentTarget.checked })} />
                  <span>Deux termes donnent un nombre rond</span>
                </label>
              </>}
              {activeBlock.exerciseType === REPEATED_ADDITION && (
                <SelectBox label="Maximum de cartes" value={String(repeatedAdditionCardLimit(activeBlock.repeatedAdditionCardCount))}
                  onChange={value => updatePage({ ...clearLibreContentFreeze(), repeatedAdditionCardCount: repeatedAdditionCardLimit(Number(value)) })}>
                  {Array.from({ length: REPEATED_ADDITION_MAX_CARDS }, (_, i) => i + 1)
                    .map(count => <option key={count} value={count}>{count}</option>)}
                </SelectBox>
              )}
              {activeBlock.exerciseType === FRISE_TYPE && activeBlock.friseMode !== 'quadrillage' && (
                <LayoutFields><SelectBox label="Couleurs du lot" value={activeBlock.frisePalette ?? 'auto'}
                  onChange={value => updatePage({ frisePalette: Object.hasOwn(FRISE_PALETTES, value) ? value as FrisePalette : undefined })}>
                  <option value="auto">Automatiques</option>
                  {Object.entries(FRISE_PALETTES).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
                </SelectBox></LayoutFields>
              )}
              {problemPresentation ? <>
                <div className="problem-presentation-options">
                  <div className="mode-toggle-block">
                    <b>Présentation</b>
                    <div className="mode-toggle" role="group" aria-label="Présentation du problème">
                      <button type="button" className={!showProblemImages ? 'active' : ''}
                        aria-pressed={!showProblemImages} onClick={() => updatePage({ problemHelp: false })}>Texte</button>
                      <button type="button" className={showProblemImages ? 'active' : ''}
                        aria-pressed={Boolean(showProblemImages)} onClick={() => updatePage({ problemHelp: true })}>Images</button>
                    </div>
                  </div>
                </div>
              </> : isNumberLibreDomain && isMathProblemHelpType(activeBlock.exerciseType) && (
                <button
                  type="button"
                  className="button small secondary"
                  aria-pressed={Boolean(activeBlock.problemHelp)}
                  onClick={() => updatePage({ problemHelp: !activeBlock.problemHelp })}
                >
                  {activeBlock.problemHelp ? 'Masquer l’aide illustrée' : 'Afficher l’aide illustrée'}
                </button>
              )}
              {writtenMathProblem && <div className="mode-toggle-block">
                <b>Texte du problème</b>
                <div className="mode-toggle" role="group" aria-label="Texte du problème">
                  {([['a2', 'Normal'], ['a1', 'FALC']] as const).map(([level, label]) => (
                    <button key={level} type="button" className={problemTextLevel === level ? 'active' : ''}
                      aria-pressed={problemTextLevel === level} onClick={() => updatePage({ problemTextLevel: level === 'a1' ? 'falc' : 'a2' })}>{label}</button>
                  ))}
                </div>
              </div>}
              {isQuadType ? (
                <div className="quad-libre-block">
                  <div className="mode-toggle-block">
                    <b>Formes</b>
                    <div className="mode-toggle">
                      <button
                        type="button"
                        className={!activeBlock.quadLibre ? 'active' : ''}
                        onClick={() => updatePage({ quadLibre: false, quadShapes: undefined })}
                      >
                        Hasard
                      </button>
                      <button
                        type="button"
                        className={activeBlock.quadLibre ? 'active' : ''}
                        onClick={() =>
                          updatePage({
                            quadLibre: true,
                            quadShapes: activeBlock.quadShapes?.length ? activeBlock.quadShapes : [...quadPool],
                          })
                        }
                      >
                        Choisir
                      </button>
                    </div>
                  </div>
                  {activeBlock.quadLibre ? (
                    <div className="quad-shape-list">
                      {quadPool.map((figure) => {
                        const selected = (activeBlock.quadShapes ?? quadPool).includes(figure)
                        return (
                          <button
                            key={figure}
                            type="button"
                            className={selected ? 'active' : ''}
                            aria-pressed={selected}
                            onClick={() => {
                              const current = activeBlock.quadShapes ?? [...quadPool]
                              const next = selected
                                ? current.filter((item) => item !== figure)
                                : [...current, figure]
                              updatePage({ quadShapes: next.length ? next : [figure] })
                            }}
                          >
                            {QUAD_SHAPE_LABELS[figure] ?? figure}
                          </button>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              ) : null}

    </>
  )
}
