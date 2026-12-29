import { LoadingScreen } from '@/components/LoadingScreen'
import { CFR_PLAN_TYPE } from '@/math/swiss-routes'
import { ActivityInstruction } from '@/components/generator/ActivityQuestions'
import { mathInstructionLines, removePrintScaleInstruction } from '@/math/instructions'
import { isFishingPractice, SUM_BUBBLES } from '@/math/illustrated-arithmetic'
import { decimalBoundsExerciseType } from '@/math/number-intervals'
import { freeDecimalPlaces } from '@/math/difficulty'
import { groupedProblemOperationFilter, isGroupedProblem, problemSelectionForOperations } from '@/math/grouped-problems'
import { isGeometryStoryProblem } from '@/math/geometry-story-problems'
import { COMPLEX_PROBLEMS } from '@/math/complex-problems'
import { changeCountingCollection, COUNT_COLLECTIONS } from '@/math/counting-collections'
import { FLOORBOARD_PUZZLE } from '@/math/floorboard-puzzle'
import { BROKEN_LINES } from '@/math/broken-lines'
import { PETANQUE } from '@/math/petanque'
import { isQuadrantBoard } from '@/math/reperage-practice'
import { isSingleMeasurementScene } from '@/math/measurement-pictures'
import { CIRCLE_SHAPE_WORKSHOP, MOSAIC_WORKSHOP, POINT_CLOUD_WORKSHOP } from '@/math/geometry-workshop'
import { TOWN_MAP } from '@/math/town-map'
import { REAL_MAP_TYPE } from '@/math/guided-practice'
import { lazy, Suspense, useState } from 'react'
import type { ExerciseBlock, MathItem, WorksheetPage } from '@/math/types'
import type { GameTemplate } from '@/jeux/templates'
import { PhraseLibreEditor, isPhraseLibreEditable } from '@/francais/PhraseLibreEditor'
import type { SoutienComplete, SoutienVowelBank } from '@/francais/soutien/banks'
import {
  defaultSoutienMotsEntries,
  SoutienMotsLibreEditor,
} from '@/francais/soutien/SoutienMotsLibreEditor'
import {
  defaultSoutienCompleterEntries,
  SOUTIEN_COMPLETER_MAX,
  SoutienCompleterLibreEditor,
} from '@/francais/soutien/SoutienCompleterLibreEditor'
import { DEFAULT_GAME_FONT_SIZE } from '@/jeux/font-size'
import { REGLEMENT_IMAGE_CHOICES, TCF_REGLEMENT_INSTRUCTION, TCF_REGLEMENT_TYPE } from '@/tcf/ce-reglement'
import { cfrMatchingFor } from '@/tcf/cfr-ce-documents'
import type { TcfExercise, TcfNiveau } from '@/tcf/types'
import { isLogistiqueReferenceType, logistiqueModules, logistiquePresentationFor, logistiqueType } from '@/logistique/catalog'
import { logistiqueQuestionItems, logistiqueQuestionPhotos } from '@/logistique/generate'
import { logistiqueItemPresentation, logistiqueRemainingSlots, logistiqueReplacementChoices, redrawLogistiqueEvaluation } from '@/logistique/libre'
import { logistiqueWordingMode } from '@/logistique/wording'
import { randomSeed } from '@/math/rng'
import { isLogistiqueStoryQuestion, logistiqueStoryQuestionChoices, originalLogistiqueStoryQuestion } from '@/logistique/evaluation'
import { LogistiqueLibreBank } from './LogistiqueLibreBank'

function tcfSupportExercise(items: MathItem[] | undefined): TcfExercise | undefined {
  const tcf = items?.find((item) => item.tcf?.kind === 'support')?.tcf
  return tcf?.kind === 'support' ? tcf.exercise : undefined
}
import { MIXED_PROPERTIES } from '@/math/shape-properties'
import { GenericLibreEditor } from '@/components/generator/GenericLibreEditor'
import { identifyItems } from '@/components/generator/libre/flat-items'
import { TheoryEditor } from '@/components/generator/libre/TheoryEditor'
import { getAcmActivity } from '@/acm/catalog'
import { santeExerciseForType } from '@/sante/generate'
import { santeReadingBank } from '@/sante/reading'
import { ImageField, TextField } from '@/tcf/fields'
import { societeSelectedSupport, societeSupportWithEdits } from '@/societe/communication-bank'
import { isSocieteVocabType } from '@/societe/types'
import { grammarScenarioFor } from '@/grammaire/exercises/parcours'
import { defaultGrammarCoLevel, grammarCoEntries } from '@/grammaire/exercises/co-bank'
import { grammarCoThemeForType } from '@/grammaire/exercises/co-themes'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import { grammarCutIds, grammarRequestKey } from '@/grammaire/curriculum/generate'
import { illustratedVocabCandidates } from './libre/illustrated-vocab'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { SelectBox } from './SelectBox'
import { tcfInformationParts } from '@/components/tcf/TcfInformations'
import { audioOrderKind } from '@/francais/soutien/audio-order'
import type { GrammarSnapshot } from '@/grammaire/curriculum/types'
import type { SheetBlockItems } from '@/components/generator/sheet-items'
import { RealMapQuestionSettings } from './RealMapQuestionSettings'
import { TownMapQuestionSettings } from './TownMapFields'
import { VocabAddWordRow } from '@/components/generator/VocabAddWordRow'
import type { VocabWordEntry } from '@/francais/vocab-learn'

type LibreActivityEditorProps = {
  activeBlock: ExerciseBlock
  activeSheet: WorksheetPage | undefined
  genericContent?: Pick<WorksheetPage['blocks'][number], 'items' | 'instruction'> | null
  safeBlockIndex: number
  isPhraseDomain: boolean
  isNumberLibreDomain: boolean
  liveArithmetic: boolean
  arithmeticContent: SheetBlockItems | null
  liveTcf: boolean
  evalMode: boolean
  livePhrase: boolean
  liveAcm: boolean
  liveSante: boolean
  liveSociete: boolean
  liveTcfInformation: boolean
  liveGrammarScenario: boolean
  onGrammarStage: (stage: number) => void
  fixedGrammarOral: boolean
  grammarWordVocab: SheetBlockItems | null
  theory: SheetBlockItems | null
  measuredFigures: SheetBlockItems | null
  textExercise: SheetBlockItems | null
  letterGrid: SheetBlockItems | null
  logic: SheetBlockItems | null
  phraseOrder: SheetBlockItems | null
  alphaQuestions: SheetBlockItems | null
  gattegnoContent: SheetBlockItems | null
  syllableContent: SheetBlockItems | null
  listenContent: SheetBlockItems | null
  syllableMatchContent: SheetBlockItems | null
  wordSearchContent: SheetBlockItems | null
  soutienPhrases: SheetBlockItems | null
  audioOrderContent: SheetBlockItems | null
  syllableBank: SoutienVowelBank | null | undefined
  grammarSelection: GrammarSnapshot | null
  grammarCanRegenerate: boolean
  arithmeticId: string
  halfEditor?: { value: 'left' | 'right'; setValue: (half: 'left' | 'right') => void; content: SheetBlockItems | null; id: string;
    twin?: { content: SheetBlockItems | null; id: string } }
  maxQuestions: number
  transientFields: Record<string, string>
  onTransientField: (id: string, text: string | null) => void
  isCalliDomain: boolean
  isJeuxDomain: boolean
  isTcf: boolean
  isGrammaireExercise: boolean
  isTpmLike: boolean
  mathAssessment?: 'standard' | 'custom' | null
  frenchAssessment?: 'standard' | 'custom' | null
  assessmentDefaultPoints?: number
  isDroites: boolean
  isConstruire: boolean
  soutienKind: string | undefined
  liveWords: boolean
  alphaWords: boolean
  soutienType1Words: readonly string[]
  soutienType1WordPool: readonly string[]
  soutienCompletes: readonly SoutienComplete[]
  soutienBankWords: readonly string[]
  calliIsPhrases: boolean
  calliFields: string[]
  setCalliFieldAt: (index: number, value: string) => void
  removeCalliField: (index: number) => void
  addCalliExtraWord: (entry: VocabWordEntry) => void
  jeuxTemplate: GameTemplate | null | undefined
  jeuxText: string
  tcfNiveau: TcfNiveau
  /** Exercice réellement affiché, même s’il est sur une autre feuille de la suite. */
  renderedExercise?: TcfExercise
  logistiqueItemsOnSheet?: MathItem[]
  logistiqueActiveItems?: MathItem[]
  logistiqueDefaultPoints?: number
  updatePage: (patch: Partial<ExerciseBlock>) => void
  increaseQuestions: (patch: Partial<ExerciseBlock>) => void
  /** Régénère l’exercice actif (autres nombres / autre tirage banque). */
  onRegenerateBlock?: (blockIndex: number, half?: 'left' | 'right', target?: string | readonly string[]) => void
}

const GameContentPanel = lazy(() => import('@/jeux/GameContentPanel').then(m => ({ default: m.GameContentPanel })))
const TcfExerciseEditor = lazy(() => import('@/tcf/TcfExerciseEditor').then(m => ({ default: m.TcfExerciseEditor })))
const LogistiqueEvaluationEditor = lazy(() => import('./LogistiqueEvaluationEditor').then(m => ({ default: m.LogistiqueEvaluationEditor })))
const AcmLibreEditor = lazy(() => import('@/acm/AcmLibreEditor').then(m => ({ default: m.AcmLibreEditor })))
const GrammarEditor = lazy(() => import('@/components/generator/libre/GrammarEditor').then(m => ({ default: m.GrammarEditor })))
const TpmLibreEditor = lazy(() => import('@/components/generator/TpmLibreEditor').then(m => ({ default: m.TpmLibreEditor })))
const GattegnoLibreEditor = lazy(() => import('@/components/generator/libre/GattegnoLibreEditor').then(m => ({ default: m.GattegnoLibreEditor })))
const FigureMeasureEditor = lazy(() => import('@/components/generator/libre/FigureMeasureEditor').then(m => ({ default: m.FigureMeasureEditor })))
const LogicEditor = lazy(() => import('@/components/generator/libre/LogicEditor').then(m => ({ default: m.LogicEditor })))
const AlphaQuestionsEditor = lazy(() => import('@/components/generator/libre/AlphaQuestionsEditor').then(m => ({ default: m.AlphaQuestionsEditor })))
const GrammarWordVocabEditor = lazy(() => import('./libre/GrammarWordVocabEditor').then(m => ({ default: m.GrammarWordVocabEditor })))
const SyllableEditor = lazy(() => import('@/components/generator/libre/SyllableEditor').then(m => ({ default: m.SyllableEditor })))
const ListenCheckEditor = lazy(() => import('@/components/generator/libre/ListenCheckEditor').then(m => ({ default: m.ListenCheckEditor })))
const SyllableMatchEditor = lazy(() => import('@/components/generator/libre/SyllableMatchEditor').then(m => ({ default: m.SyllableMatchEditor })))
const WordSearchEditor = lazy(() => import('@/components/generator/libre/WordSearchEditor').then(m => ({ default: m.WordSearchEditor })))
const SoutienPhraseRowsEditor = lazy(() => import('@/components/generator/libre/SoutienPhraseRowsEditor').then(m => ({ default: m.SoutienPhraseRowsEditor })))
const AudioOrderEditor = lazy(() => import('@/components/generator/libre/AudioOrderEditor').then(m => ({ default: m.AudioOrderEditor })))
const LetterGridEditor = lazy(() => import('@/components/generator/libre/LetterGridEditor').then(m => ({ default: m.LetterGridEditor })))

export function LibreActivityEditor({
  activeBlock,
  activeSheet,
  genericContent,
  safeBlockIndex,
  isPhraseDomain,
  isNumberLibreDomain,
  liveArithmetic,
  arithmeticContent,
  liveTcf,
  evalMode,
  livePhrase,
  liveAcm,
  liveSante,
  liveSociete,
  liveTcfInformation,
  liveGrammarScenario,
  onGrammarStage,
  fixedGrammarOral,
  grammarWordVocab,
  theory,
  measuredFigures,
  textExercise,
  letterGrid,
  logic,
  phraseOrder,
  alphaQuestions,
  gattegnoContent,
  syllableContent,
  listenContent,
  syllableMatchContent,
  wordSearchContent,
  soutienPhrases,
  audioOrderContent,
  syllableBank,
  grammarSelection,
  grammarCanRegenerate,
  arithmeticId,
  halfEditor,
  maxQuestions,
  transientFields,
  onTransientField,
  isCalliDomain,
  isJeuxDomain,
  isTcf,
  isGrammaireExercise,
  isTpmLike,
  mathAssessment,
  frenchAssessment,
  assessmentDefaultPoints,
  isDroites,
  isConstruire,
  soutienKind,
  liveWords,
  alphaWords,
  soutienType1Words,
  soutienType1WordPool,
  soutienCompletes,
  soutienBankWords,
  calliIsPhrases,
  calliFields,
  setCalliFieldAt,
  removeCalliField,
  addCalliExtraWord,
  jeuxTemplate,
  jeuxText,
  tcfNiveau,
  renderedExercise,
  logistiqueItemsOnSheet,
  logistiqueActiveItems,
  logistiqueDefaultPoints = 1,
  updatePage,
  increaseQuestions,
  onRegenerateBlock,
}: LibreActivityEditorProps) {
  const [questionNotice, setQuestionNotice] = useState<{ activity: string; message: string }>()
  const logistics = logistiqueType(activeBlock.exerciseType)
  const storyEvaluation = evalMode && activeBlock.logistiqueEvaluation?.mode === 'histoire'
  const story = storyEvaluation ? activeBlock.logistiqueEvaluation?.story : undefined
  const storyModules = activeBlock.logistiqueSelection?.modules ?? (logistics ? [logistics.module] : [])
  const logistiqueQuestionType = logistics && !isLogistiqueReferenceType(logistics.id) ? logistics : undefined
  const wording = logistiqueQuestionType ? logistiqueWordingMode(activeBlock, logistiqueQuestionType.diploma) : undefined
  const genericItems = activeBlock.libreItems ?? logistiqueActiveItems ?? genericContent?.items ?? activeSheet?.blocks[safeBlockIndex]?.items ?? []
  const logistiquePhotos = logistiqueQuestionType ? {
    defaultModule: logistiqueQuestionType.module,
    byModule: logistiqueQuestionPhotos(logistiqueQuestionType,
      activeBlock.logistiqueSelection?.modules ??
        [...new Set(genericItems.map((item) => item.logistiqueSource?.module ?? item.logistiqueLocalModule ?? logistiqueQuestionType.module))],
      activeBlock.logistiqueBankRevision),
  } : undefined
  const independentEvaluation = evalMode && !storyEvaluation && Boolean(logistiqueQuestionType)
  const allowedModules = independentEvaluation && logistiqueQuestionType
    ? activeBlock.logistiqueSelection?.modules ?? [logistiqueQuestionType.module]
    : evalMode ? activeBlock.logistiqueSelection?.modules : undefined
  const quantities = independentEvaluation ? activeBlock.logistiqueSelection?.quantities : undefined
  const remainingSlots = quantities && logistiqueQuestionType
    ? logistiqueRemainingSlots(halfEditor?.content?.items ?? genericItems, logistiqueQuestionType.module, quantities) : undefined
  const logistiqueEditor = logistiqueQuestionType ? {
    kind: logistiqueQuestionType.kind,
    diploma: logistiqueQuestionType.diploma,
    revision: activeBlock.logistiqueBankRevision,
    wording,
    evaluation: evalMode,
    story: storyEvaluation,
    remainingSlots,
    defaultModule: logistiqueQuestionType.module,
    modules: logistiqueModules(logistiqueQuestionType.domain).filter(({ code }) =>
      !allowedModules || allowedModules.includes(code)),
    original(item: MathItem) {
      const source = item.logistiqueSource
      if (!source) return undefined
      if (isLogistiqueStoryQuestion(source.revision) && story) {
        return originalLogistiqueStoryQuestion(story, storyModules, item)
      }
      return logistiqueQuestionItems(logistiqueQuestionType, [source.module], activeBlock.logistiqueBankRevision, logistiqueItemPresentation(item), wording)
        .find((entry) => entry.logistiqueSource?.id === source.id)
    },
  } : undefined
  const renderedBlock = activeSheet?.blocks.find((block, position) => (block.sourceBlockIndex ?? position) === safeBlockIndex)
  const countCollections = activeBlock.exerciseType === COUNT_COLLECTIONS
  const santeMatch = renderedBlock?.items.find(({ santePractice }) =>
    santePractice?.kind === 'match' && santePractice.left.some(({ id }) => id),
  )?.santePractice
  const activeItems = activeBlock.libreItems ?? genericContent?.items ?? renderedBlock?.items ?? []
  const mapItem = renderedBlock?.items[0] ?? activeItems[0]
  const townMap = activeBlock.exerciseType === TOWN_MAP ? mapItem?.townMap : undefined
  const realMap = activeBlock.exerciseType === REAL_MAP_TYPE || activeBlock.exerciseType === CFR_PLAN_TYPE ? mapItem?.sionMap : undefined
  const phraseItems = gattegnoContent?.items ?? activeBlock.phraseItems ?? []
  const rightHalf = halfEditor?.value === 'right'
  const schoolVocabulary = isSchoolKind(activeBlock.exerciseType, 'lexique')
  const vocabContent = grammarWordVocab && (schoolVocabulary ? halfEditor?.content ?? grammarWordVocab : grammarWordVocab)
  const editedActivityId = halfEditor?.id ?? arithmeticId
  const resizedIllustration = isFishingPractice(activeBlock.exerciseType) ||
    [SUM_BUBBLES, CIRCLE_SHAPE_WORKSHOP, MOSAIC_WORKSHOP, POINT_CLOUD_WORKSHOP, TOWN_MAP, REAL_MAP_TYPE].includes(activeBlock.exerciseType)
    ? renderedBlock?.items : undefined
  const legacyQuantities = (liveArithmetic || countCollections) && Boolean(activeBlock.countingCollectionQuantities)
  const renderedQuantities = legacyQuantities ? arithmeticContent?.items : undefined
  const legacyFloorboard = activeBlock.exerciseType === FLOORBOARD_PUZZLE &&
    activeBlock.libreItems?.some(item => !item.measurementWorkshop?.floorboardPuzzle)
  const legacyBrokenLines = activeBlock.exerciseType === BROKEN_LINES &&
    activeBlock.libreItems?.some(item => !item.measurementWorkshop?.brokenLines)
  const singleBoard = isSingleMeasurementScene(activeBlock.exerciseType) || isQuadrantBoard(activeBlock.exerciseType)
  const useRenderedBoard = legacyFloorboard || legacyBrokenLines || singleBoard || isGeometryStoryProblem(activeBlock.exerciseType)
  const arithmeticItems = liveArithmetic ? identifyItems(halfEditor?.content?.items ?? resizedIllustration ??
    renderedQuantities ?? (useRenderedBoard ? arithmeticContent?.items : activeBlock.libreItems) ?? arithmeticContent?.items ?? activeItems, editedActivityId)
    : countCollections ? identifyItems(halfEditor?.content?.items ?? genericContent?.items ?? activeItems, editedActivityId) : activeItems
  const logicContent = logic && (halfEditor?.content ?? logic)
  const questions = textExercise ? halfEditor?.content ?? textExercise :
    logistiqueQuestionType ? halfEditor?.content ?? { items: genericItems,
      instruction: activeBlock.libreInstruction ?? logistiqueQuestionType.instruction } : null
  const composeLogistique = Boolean(evalMode && logistiqueEditor && questions)
  const compositionItems = composeLogistique && questions ? identifyItems(questions.items, editedActivityId) : []
  const compositionConfig = { ...activeBlock,
    count: rightHalf ? activeBlock.a5RightLibre?.count ?? activeBlock.count : activeBlock.count,
    domain: activeSheet?.domain ?? logistiqueQuestionType?.domain ?? 'logistique-eva' }
  const compositionElsewhere = logistiqueItemsOnSheet?.filter((item) => !logistiqueActiveItems?.includes(item)) ?? []
  const questionInstruction = logistiqueQuestionType && !questions?.items.length
    ? activeBlock.libreInstruction ?? logistiqueQuestionType.instruction
    : questions?.instruction ?? ''
  const wordListContent = letterGrid && (halfEditor?.content ?? letterGrid)
  const orderedPhrases = phraseOrder && (halfEditor?.content ?? phraseOrder)
  const syllables = syllableContent && (halfEditor?.content ?? syllableContent)
  const listening = listenContent && (halfEditor?.content ?? listenContent)
  const syllableMatches = syllableMatchContent && (halfEditor?.content ?? syllableMatchContent)
  const wordSearches = wordSearchContent && (halfEditor?.content ?? wordSearchContent)
  const soutienPhraseContent = soutienPhrases && (halfEditor?.content ?? soutienPhrases)
  const audioSeries = audioOrderContent && (halfEditor?.content ?? audioOrderContent)
  const savedArithmeticInstruction = removePrintScaleInstruction(activeBlock.libreInstruction)
  const migratedArithmeticInstruction = useRenderedBoard || savedArithmeticInstruction !== activeBlock.libreInstruction
    ? arithmeticContent?.instruction : undefined
  const arithmeticInstruction = halfEditor?.content?.instruction ?? migratedArithmeticInstruction ?? savedArithmeticInstruction ?? genericContent?.instruction ??
    activeSheet?.blocks[safeBlockIndex]?.instruction ?? ''
  const savedAcm = activeBlock.libreItems?.find((item) => item.acm && item.acmStepOffset === undefined)
  const acm = liveAcm ? savedAcm?.acm ?? getAcmActivity(activeBlock.exerciseType) : undefined
  const societySource = liveSociete && !activeBlock.libreItems?.length
    ? societeSelectedSupport(activeBlock.exerciseType, activeBlock.societeSupportId) : undefined
  const societyExercise = societySource?.exercise
  const legacySocietyExercise = societyExercise && activeBlock.tcfExercise?.type_exercice !== societyExercise.type_exercice
    ? societeSupportWithEdits(societyExercise, activeBlock.tcfExercise) : undefined
  const communication = liveSociete ? legacySocietyExercise ?? societyExercise
    : liveSante ? renderedExercise ?? santeExerciseForType(activeBlock.exerciseType) : undefined
  const healthReadingSource = liveSante && communication?.competence === 'CE'
    ? santeReadingBank(activeBlock.exerciseType)?.find(({ id }) => id === communication.id) : undefined
  const societeTrueFalse = Boolean(societySource?.statements?.length) && activeBlock.grammarCoFormat === 'true-false'
  const statements = societeTrueFalse ? activeBlock.societeCoStatements ?? societySource?.statements : undefined
  const tcfInformation = liveTcfInformation && activeItems.find(({ tcf }) => tcf?.kind === 'informations')
  const reglement = activeBlock.exerciseType === TCF_REGLEMENT_TYPE
    ? renderedBlock?.items.find(({ tcf }) => tcf?.kind === 'ce_reglement')?.tcf : undefined
  const tcfReading = renderedExercise ?? tcfSupportExercise(renderedBlock?.items)
  const cfrMatching = activeSheet?.domain === 'tcf-cfr' && tcfReading?.competence === 'CE' && cfrMatchingFor(tcfReading)
  const scenario = liveGrammarScenario ? grammarScenarioFor(activeBlock.exerciseType) : undefined
  const grammarAudioTheme = isGrammaireExercise ? grammarCoThemeForType(activeBlock.exerciseType) : undefined
  const grammarAudioEntries = grammarAudioTheme
    ? grammarCoEntries(grammarAudioTheme.id, activeBlock.grammarCoLevel ?? defaultGrammarCoLevel(grammarAudioTheme.id)) : []
  const grammarCoSourceId = activeBlock.grammarCoFormat === 'true-false' ? activeBlock.grammarCoAudioId ?? activeBlock.tcfExercise?.id
    : activeBlock.tcfExercise?.id ?? renderedExercise?.id ?? activeBlock.grammarCoAudioId
  const grammarAudioBank = (grammarAudioEntries.find(({ exercise }) => exercise.id === grammarCoSourceId)
    ?? grammarAudioEntries[0])?.exercise
  const shownGrammarStatements = grammarAudioBank && activeBlock.grammarCoFormat === 'true-false'
    ? activeItems.flatMap((item) => item.grammarCoTrueFalse ?? []) : []
  const grammarStatements = grammarAudioBank && shownGrammarStatements.length ? grammarCoStatements(grammarAudioBank) : undefined
  const stageIndex = activeSheet?.blocks.find((block, position) => (block.sourceBlockIndex ?? position) === safeBlockIndex)
    ?.items[0]?.grammarScenarioStage ?? 0
  const stage = scenario?.stages[stageIndex]
  function editActivityItems(items: MathItem[], instruction: string, keepCount = false, newCount?: number) {
    const twin = halfEditor?.twin
    const previousQuantities = legacyQuantities && twin?.content ? {
      id: twin.id, instruction: twin.content.instruction, items: identifyItems(twin.content.items, twin.id),
    } : undefined
    const quantityPatch = legacyQuantities ? { countingCollectionQuantities: undefined } : {}
    const { problemSelection, exerciseType } = activeBlock
    const operationSelection = problemSelectionForOperations(groupedProblemOperationFilter(exerciseType, problemSelection))
    const fixedProblem = problemSelection && problemSelection !== operationSelection &&
      (isGroupedProblem(exerciseType) || isGeometryStoryProblem(exerciseType) || exerciseType === COMPLEX_PROBLEMS)
    const selectionPatch = fixedProblem && items.some(({ problemTemplateId }) => problemTemplateId && problemTemplateId !== problemSelection)
      ? { problemSelection: operationSelection } : {}
    if (rightHalf) {
      updatePage({ ...quantityPatch,
        ...selectionPatch,
        ...(previousQuantities && { libreId: previousQuantities.id, libreItems: previousQuantities.items, libreInstruction: previousQuantities.instruction }),
        a5RightLibre: { id: editedActivityId, items, instruction, count: newCount ?? activeBlock.a5RightLibre?.count },
      })
      return
    }
    const breaks = logistiqueEditor && activeBlock.tcfPageBreakAfter && questions
      ? new Set(identifyItems(questions.items, editedActivityId).flatMap(({ libreId }, index) =>
        activeBlock.tcfPageBreakAfter?.[index] ? [libreId] : []))
      : undefined
    const count = logistiqueEditor ? Math.max(1, items.length)
      : items.filter(({ pictureMath }) => pictureMath?.kind !== 'pyramid' || !pictureMath.example).length
    const patch: Partial<ExerciseBlock> = {
      libreId: editedActivityId, libreItems: items, libreInstruction: instruction,
      ...quantityPatch,
      ...selectionPatch,
      ...(previousQuantities ? { a5RightLibre: { ...previousQuantities, count: activeBlock.a5RightLibre?.count } }
        : composeLogistique && !activeBlock.a5RightLibre && twin?.content ? { a5RightLibre: {
        id: twin.id, instruction: twin.content.instruction, count: activeBlock.count,
        items: identifyItems(twin.content.items.map((item) => ({ ...item, libreId: undefined })), twin.id),
      } } : {}),
      ...(breaks ? { tcfPageBreakAfter: items.map(({ libreId }) => breaks.has(libreId)) } : {}),
      ...(newCount !== undefined ? { count: newCount } : !singleBoard && !halfEditor && (!isTpmLike || mathAssessment === 'custom' && arithmeticItems.length === activeBlock.count) &&
        !keepCount && count !== activeBlock.count ? { count } : {}),
    }
    if (exerciseType === MIXED_PROPERTIES) {
      // A manual choice follows its question when the teacher moves or removes it.
      const previous = arithmeticItems
      patch.propertyShapes = items.map(item => {
        const position = previous.findIndex(other => other.libreId === item.libreId)
        return previous[position]?.propertyShape === item.propertyShape
          ? activeBlock.propertyShapes?.[position] ?? '' : item.propertyShape ?? ''
      })
    }
    if (patch.count !== undefined && patch.count > activeBlock.count) increaseQuestions(patch)
    else updatePage(patch)
  }
  function redrawQuestions(target?: string) {
    if (!(independentEvaluation || storyEvaluation) || !logistiqueQuestionType || !questions) {
      onRegenerateBlock?.(safeBlockIndex, halfEditor?.value, target)
      return
    }
    const items = identifyItems(questions.items, editedActivityId)
    const next = redrawLogistiqueEvaluation(compositionConfig, items, randomSeed(), compositionElsewhere, target, composeLogistique)
    if (!next) {
      setQuestionNotice({
        activity: editedActivityId,
        message: storyEvaluation ? 'Aucune variante disponible pour cette sélection.'
          : target ? 'Aucune autre question compatible dans le module et le format retenus.'
          : 'Le tirage ne peut pas être renouvelé avec les places et les questions disponibles.',
      })
      return
    }
    setQuestionNotice(undefined)
    editActivityItems(next, questionInstruction, true)
  }
  const renderedWords = liveWords ? activeItems.find((item) => item.layout === 'vocab-table')?.vocabEntries
    ?.map(({ id, label, imageSrc }) => ({ id, label, imageSrc })) : undefined
  const renderedCompletes = liveWords ? activeItems.find((item) => item.layout === 'syllable-complete')?.syllableCompletes
    ?.map(({ article, word, before, blank, after, imageSrc }, index) => ({
      id: `soutien-comp-occurrence-${index}`, article, word, before, blank, after, imageSrc,
    })) : undefined
  return (
    <Suspense fallback={<LoadingScreen variant="inline" title="Ouverture des réglages" />}>
      {santeMatch?.kind === 'match' && !textExercise && (
        <div className="quad-libre-block" aria-label="Paires à relier">
          <ActivityInstruction><TextField label="Consigne" value={activeBlock.libreInstruction ?? renderedBlock?.instruction ?? ''} multiline rows={2}
            onChange={(libreInstruction) => updatePage({ libreInstruction, libreItems: undefined })} /></ActivityInstruction>
          {santeMatch.left.map(({ id, image }, index) => {
            if (!id || !image) return null
            const number = (santeMatch.offset ?? 0) + index + 1
            const label = santeMatch.right[santeMatch.links[index]!] ?? ''
            const updatePair = (nextLabel: string, imageSrc: string) => updatePage({
              santeMatchEdits: { ...activeBlock.santeMatchEdits, [id]: { label: nextLabel, imageSrc } },
              libreItems: undefined,
            })
            return (
              <details className="libre-theory-block" key={id} name={`sante-paire-${editedActivityId}`}>
                <summary>{number}. {label}</summary>
                <ImageField durable label={`Image ${number}`} value={image.src} onChange={(src) => updatePair(label, src)} />
                <TextField label={`Énoncé ${number}`} value={label} onChange={(next) => updatePair(next, image.src)} />
              </details>
            )
          })}
        </div>
      )}
      {acm && <AcmLibreEditor key={`${editedActivityId}:${acm.id}`} activity={{
        ...acm, description: activeBlock.libreInstruction ?? acm.description,
      }} id={`${editedActivityId}:${acm.id}`} fields={transientFields} writeField={onTransientField}
        onChange={(activity) => editActivityItems([{
          ...savedAcm, layout: 'acm', acm: activity, answer: '', hideItemNumber: true, noPoints: true,
        }], activity.description)} />}
      {halfEditor && (
        <div className="mode-toggle is-2" role="group" aria-label="Demi-feuille à modifier">
          {(['left', 'right'] as const).map((half) => (
            <button key={half} type="button" className={halfEditor.value === half ? 'active' : ''}
              aria-pressed={halfEditor.value === half} onClick={() => halfEditor.setValue(half)}>
              {half === 'left' ? 'Gauche' : 'Droite'}
            </button>
          ))}
        </div>
      )}
      {theory ? (
        <TheoryEditor exerciseType={activeBlock.exerciseType} items={theory.items} fixedAssessmentSummary={Boolean(mathAssessment)} onChange={(libreItems, removedIndex) => {
          const breaks = activeBlock.tcfPageBreakAfter
          updatePage({
            libreItems,
            ...(removedIndex === undefined || !breaks ? {} : {
              tcfPageBreakAfter: breaks.filter((_, index) => index !== removedIndex),
            }),
          })
        }} />
      ) : null}
      {measuredFigures?.items.length ? (
        <FigureMeasureEditor maxQuestions={maxQuestions} type={activeBlock.exerciseType} variant={activeBlock.numeracyVariant} difficulty={activeBlock.difficulty}
          items={identifyItems(measuredFigures.items, editedActivityId)} instruction={measuredFigures.instruction}
          fields={transientFields} writeField={onTransientField}
          onInstruction={(instruction) => editActivityItems(identifyItems(measuredFigures.items, editedActivityId), instruction)}
          onChange={(items) => editActivityItems(items, measuredFigures.instruction)}
          onRegenerate={(id) => onRegenerateBlock?.(safeBlockIndex, undefined, id)} />
      ) : null}
      {wordListContent?.items.length ? (
        <LetterGridEditor items={wordListContent.items} instruction={wordListContent.instruction}
          activityId={`${editedActivityId}:${activeBlock.exerciseType}`} fields={transientFields} writeField={onTransientField}
          onChange={(items) => halfEditor ? editActivityItems(items, wordListContent.instruction)
            : updatePage({ libreItems: items, libreInstruction: wordListContent.instruction })}
          onInstruction={(instruction) => halfEditor ? editActivityItems(wordListContent.items, instruction)
            : updatePage({ libreInstruction: instruction, libreItems: wordListContent.items })} />
      ) : null}
      {logicContent?.items.length ? (
        <LogicEditor maxQuestions={maxQuestions} type={activeBlock.exerciseType} items={identifyItems(logicContent.items, editedActivityId)} instruction={logicContent.instruction}
          frisePalette={renderedBlock?.frisePalette}
          onChange={(items) => editActivityItems(items, logicContent.instruction)}
          onInstruction={(instruction) => editActivityItems(identifyItems(logicContent.items, editedActivityId), instruction)}
          onRegenerate={(id) => onRegenerateBlock?.(safeBlockIndex, halfEditor?.value, id)} />
      ) : null}
      {orderedPhrases?.items.length ? (
        <PhraseLibreEditor key={editedActivityId} reviewOrder exerciseType={activeBlock.exerciseType} instruction={orderedPhrases.instruction}
          items={identifyItems(orderedPhrases.items, editedActivityId)}
          maxQuestions={maxQuestions} onRegenerate={() => onRegenerateBlock?.(safeBlockIndex, halfEditor?.value)}
          onChangeItems={(items) => editActivityItems(items, orderedPhrases.instruction)}
          onChangeInstruction={(instruction) => editActivityItems(identifyItems(orderedPhrases.items, editedActivityId), instruction)} />
      ) : null}
      {alphaQuestions?.items.length ? (
        <AlphaQuestionsEditor maxQuestions={maxQuestions} key={`${editedActivityId}:${activeBlock.exerciseType}`} type={activeBlock.exerciseType} instruction={alphaQuestions.instruction}
          items={identifyItems(alphaQuestions.items, editedActivityId)} fields={transientFields} writeField={onTransientField}
          onChange={editActivityItems} onRegenerate={(id) => onRegenerateBlock?.(safeBlockIndex, undefined, id)} />
      ) : null}
      {gattegnoContent?.items.some(({ layout }) => layout === 'phrase-svc' || layout === 'gattegno-chart') ? (
        <GattegnoLibreEditor maxQuestions={maxQuestions} key={`${editedActivityId}:${activeBlock.exerciseType}`} instruction={gattegnoContent.instruction}
          items={identifyItems(gattegnoContent.items, editedActivityId)} fields={transientFields} writeField={onTransientField}
          onChange={editActivityItems} onRegenerate={gattegnoContent.items.some(({ layout }) => layout === 'phrase-svc')
            ? (id) => onRegenerateBlock?.(safeBlockIndex, halfEditor?.value, id) : undefined} />
      ) : null}
      {syllables && syllableBank && syllables.items.map((item, index) => (
        <SyllableEditor key={`${editedActivityId}:${index}`} item={item} bank={syllableBank}
          activityId={`${editedActivityId}:${activeBlock.exerciseType}:${index}`} fields={transientFields} writeField={onTransientField}
          onChange={(next) => {
            const items = syllables.items.map((current, position) => position === index ? next : current)
            if (halfEditor) editActivityItems(items, syllables.instruction)
            else updatePage({ libreItems: items, libreInstruction: syllables.instruction })
          }} />
      ))}
      {listening && syllableBank && listening.items.map((item, index) => (
        <ListenCheckEditor key={`${editedActivityId}:${index}`} item={item} bank={syllableBank}
          id={`${editedActivityId}:${activeBlock.exerciseType}:${index}`} fields={transientFields} writeField={onTransientField}
          onChange={(next) => editActivityItems(listening.items.map((current, position) =>
            position === index ? next : current), listening.instruction, true)} />
      ))}
      {syllableMatches?.items.map((item, index) => (
        <SyllableMatchEditor key={`${editedActivityId}:${index}`} item={item}
          id={`${editedActivityId}:${activeBlock.exerciseType}:${index}`} fields={transientFields} writeField={onTransientField}
          onChange={(next) => editActivityItems(syllableMatches.items.map((current, position) =>
            position === index ? next : current), syllableMatches.instruction, true)} />
      ))}
      {wordSearches?.items.map((item, index) => item.wordSearch && (
        <WordSearchEditor key={`${editedActivityId}:${index}`} item={{ ...item, wordSearch: item.wordSearch }}
          id={`${editedActivityId}:${activeBlock.exerciseType}:${index}`} fields={transientFields} writeField={onTransientField}
          onChange={(next) => editActivityItems(wordSearches.items.map((current, position) =>
            position === index ? next : current), wordSearches.instruction, true)} />
      ))}
      {soutienPhraseContent && syllableBank && soutienPhraseContent.items.map((item, index) => (
        <SoutienPhraseRowsEditor key={`${editedActivityId}:${index}`} item={item} bank={syllableBank}
          id={`${editedActivityId}:${activeBlock.exerciseType}:${index}`} fields={transientFields} writeField={onTransientField}
          onChange={(next) => editActivityItems(identifyItems(soutienPhraseContent.items.map((current, position) =>
            position === index ? next : current), editedActivityId), soutienPhraseContent.instruction, true)} />
      ))}
      {audioSeries?.items.length && syllableBank && audioOrderKind(soutienKind) ? (
        <AudioOrderEditor items={identifyItems(audioSeries.items, editedActivityId)} bank={syllableBank} kind={soutienKind}
          preferred={soutienType1Words} excluded={activeBlock.soutienExcludeWords}
          onChange={(items) => editActivityItems(items, audioSeries.instruction, true)} />
      ) : null}
      {logistiqueQuestionType && !storyEvaluation && !composeLogistique && (
        <LogistiqueLibreBank key={logistiqueQuestionType.id} type={logistiqueQuestionType} revision={activeBlock.logistiqueBankRevision}
          presentation={logistiquePresentationFor(activeBlock)}
          wording={wording}
          items={logistiqueItemsOnSheet ?? genericItems}
          allowedModules={allowedModules}
          remainingSlots={remainingSlots}
          onReroll={onRegenerateBlock ? () => redrawQuestions() : undefined}
          onAdd={(added) => {
            if (questions) editActivityItems(identifyItems([...questions.items, ...added], editedActivityId), questionInstruction)
            else updatePage({ libreItems: [...genericItems, ...added] })
          }} />
      )}
      {story && !composeLogistique && <button type="button" className="button small secondary" onClick={() => redrawQuestions()}>
        Renouveler les questions de la trame
      </button>}
      {!composeLogistique && (independentEvaluation || storyEvaluation) && questionNotice?.activity === editedActivityId &&
        <p className="muted" role="status">{questionNotice.message}</p>}
      {composeLogistique && logistiqueQuestionType && logistiqueEditor ? (
        <LogistiqueEvaluationEditor key={editedActivityId} config={compositionConfig} type={logistiqueQuestionType}
          story={story} modules={logistiqueEditor.modules} items={compositionItems} otherItems={compositionElsewhere}
          instruction={questionInstruction} points={activeBlock.pointsPerQuestion ?? logistiqueDefaultPoints}
          note={questionNotice?.activity === editedActivityId ? questionNotice.message : undefined}
          onRenew={redrawQuestions} onRestore={logistiqueEditor.original}
          onClearQuestion={(item) => item.options?.forEach((_, position) => onTransientField?.(`${item.libreId}:choix:${position}`, null))}
          onChange={(items, count) => {
            setQuestionNotice(undefined)
            editActivityItems(identifyItems(items, editedActivityId), questionInstruction, true, count)
          }}
          onInstruction={(instruction) => editActivityItems(compositionItems, instruction, true)}
          renderEditor={(view, selectCreated) => <GenericLibreEditor direct instruction={questionInstruction} items={compositionItems}
            logistiqueEditView={view} logistique={logistiqueEditor} logistiquePhotos={logistiquePhotos}
            fields={transientFields} writeField={onTransientField}
            onChangeInstruction={(instruction) => editActivityItems(compositionItems, instruction, true)}
            onChangeItems={(items) => {
              const identified = identifyItems(items, editedActivityId)
              editActivityItems(identified, questionInstruction, true)
              if (identified.length > compositionItems.length) selectCreated(identified.at(-1)?.libreId)
            }} />}
        />
      ) : questions && (questions.items.length > 0 || logistiqueEditor) ? (
        <GenericLibreEditor
          key={editedActivityId}
          direct
          maxQuestions={maxQuestions}
          instruction={questionInstruction}
          items={identifyItems(questions.items, editedActivityId)}
          editableCalculation={logistics?.kind === 'maths'}
          logistique={logistiqueEditor}
          logistiqueReplacements={story ? item => logistiqueStoryQuestionChoices(story, storyModules, item)
            : logistiqueQuestionType && !storyEvaluation ? (item, existing) =>
              logistiqueReplacementChoices(logistiqueQuestionType, item, existing, activeBlock.logistiqueBankRevision, wording,
                logistiquePresentationFor(activeBlock)) : undefined}
          logistiquePhotos={logistiquePhotos}
          fields={transientFields}
          writeField={onTransientField}
          onChangeInstruction={(instruction) => editActivityItems(identifyItems(questions.items, editedActivityId), instruction, true)}
          onChangeItems={(items) => editActivityItems(items, questionInstruction,
            questions.items.length !== activeBlock.count && questions.items.some(({ santePractice }) => santePractice))}
          onRegenerate={redrawQuestions}
        />
      ) : null}
      {isPhraseDomain &&
      isPhraseLibreEditable(activeBlock.exerciseType) ? (
        <PhraseLibreEditor
          exerciseType={activeBlock.exerciseType}
          items={identifyItems(phraseItems, editedActivityId)}
          maxQuestions={maxQuestions}
          instruction={
            gattegnoContent?.instruction ??
            activeBlock.phraseInstruction ??
            ''
          }
          onRegenerate={onRegenerateBlock && (() => onRegenerateBlock(safeBlockIndex))}
          onChangeItems={(items) => updatePage(livePhrase
            ? { phraseItems: items, count: items.length || activeBlock.count }
            : { phraseItems: items })}
          onChangeInstruction={(phraseInstruction) => updatePage(livePhrase
            ? { phraseInstruction, phraseItems }
            : { phraseInstruction })}
        />
      ) : null}
      {(townMap || realMap) && <>
        <ActivityInstruction><label className="libre-field is-line">
          <span>Consigne</span>
          <textarea className="libre-line-input is-textarea" rows={2} value={realMap?.cfr ? renderedBlock?.instruction : arithmeticInstruction}
            onChange={event => realMap?.cfr ? updatePage({ libreInstruction: event.currentTarget.value })
              : editActivityItems(arithmeticItems, event.currentTarget.value, true)} />
        </label></ActivityInstruction>
        {townMap && <TownMapQuestionSettings key={editedActivityId} practice={townMap} block={activeBlock} updatePage={updatePage} />}
        {realMap && <RealMapQuestionSettings key={editedActivityId} data={realMap} update={updatePage} />}
      </>}
      {!townMap && !realMap && !theory && !measuredFigures && !questions && (isNumberLibreDomain || isTpmLike) && !isDroites && !isConstruire ? (
        <TpmLibreEditor
          key={editedActivityId}
          liveArithmetic={liveArithmetic}
          fixedTest={isTpmLike && mathAssessment !== 'custom'}
          assessmentPoints={mathAssessment === 'custom' ? activeBlock.pointsPerQuestion ?? assessmentDefaultPoints : undefined}
          exerciseType={decimalBoundsExerciseType(activeBlock.exerciseType, activeBlock.numeracyVariant)}
          problemSettings={activeBlock}
          onChangeParkQuestion={selection => updatePage({ ...selection, libreItems: undefined, a5RightLibre: undefined })}
          problemDecimalPlaces={activeBlock.numberLibre && isGroupedProblem(activeBlock.exerciseType)
            ? activeBlock.numberDecimals ? freeDecimalPlaces(activeBlock.numberDecimalPlaces ?? 2) : 0 : undefined}
          problemBounds={activeBlock.numberLibre && (isGroupedProblem(activeBlock.exerciseType) || isGeometryStoryProblem(activeBlock.exerciseType)) &&
            (activeBlock.numberMin != null || activeBlock.numberMax != null)
            ? { min: activeBlock.numberMin, max: activeBlock.numberMax } : undefined}
          instruction={isNumberLibreDomain && !activeBlock.libreInstruction && activeBlock.exerciseType !== PETANQUE ? mathInstructionLines(arithmeticInstruction).join('\n') : arithmeticInstruction}
          items={arithmeticItems}
          givens={renderedBlock?.givens}
          maxQuestions={singleBoard ? 1 : maxQuestions}
          transient={liveArithmetic ? { fields: transientFields, write: onTransientField } : undefined}
          onChangeQuantity={countCollections ? (index, key, value) => {
            const items = changeCountingCollection(arithmeticItems, index, { key, value })
            if (items) editActivityItems(items, arithmeticInstruction, true)
            else updatePage({ libreItems: undefined,
              countingCollectionQuantities: { ...activeBlock.countingCollectionQuantities, [key]: value } })
          } : undefined}
          onRegenerate={countCollections ? (id) => {
            const ids = typeof id === 'string' ? [id] : id
            const selected = arithmeticItems.flatMap((item, index) =>
              !item.libreLocked && item.libreId && (!ids || ids.includes(item.libreId)) ? [index] : [])
            const seed = randomSeed()
            const redrawn = new Set<number>()
            const items = selected.reduce((items, index) => {
              const collection = items[index]?.countingCase
              const group = collection?.linkedPanel === undefined ? undefined : collection.recipes?.[0]?.key
              if (group !== undefined) {
                const locked = items.some(({ libreLocked, countingCase }) => libreLocked && countingCase?.recipes?.[0]?.key === group)
                if (redrawn.has(group) || locked) return items
                redrawn.add(group)
              }
              return changeCountingCollection(items, index, { seed: seed + index }) ?? items
            }, arithmeticItems)
            if (items !== arithmeticItems) editActivityItems(items, arithmeticInstruction, true)
            else if (!ids && !arithmeticItems.some(item => item.libreLocked)) onRegenerateBlock?.(safeBlockIndex, halfEditor?.value)
          } : liveArithmetic ? (id) => onRegenerateBlock?.(safeBlockIndex, halfEditor?.value, id) : undefined}
          onChangeInstruction={(libreInstruction) => {
            if (liveArithmetic || countCollections) editActivityItems(arithmeticItems, libreInstruction, countCollections)
            else updatePage({ libreInstruction, libreItems: arithmeticItems })
          }}
          onChangeItems={(libreItems) => liveArithmetic || countCollections
            ? editActivityItems(libreItems, arithmeticInstruction, countCollections)
            : updatePage({ libreItems })}
        />
      ) : null}
      {soutienKind === 'mots' ? (
        <SoutienMotsLibreEditor
          key={`${arithmeticId}-${activeBlock.exerciseType}`}
          entries={
            (liveWords && !activeBlock.soutienMotsLibre ? undefined : activeBlock.soutienMotsEntries) ??
            renderedWords ??
            defaultSoutienMotsEntries(soutienType1Words)
          }
          suggestedWords={soutienType1WordPool}
          onChange={(soutienMotsEntries) => updatePage(liveWords ? {
            soutienMotsLibre: true,
            soutienMotsEntries,
            ...(alphaWords ? { count: soutienMotsEntries.length } : {}),
          } : { soutienMotsEntries })}
        />
      ) : null}
      {soutienKind === 'completer' ? (
        <SoutienCompleterLibreEditor
          key={`${arithmeticId}-${activeBlock.exerciseType}`}
          entries={
            (!liveWords || activeBlock.soutienCompleterLibre) && activeBlock.soutienCompleterEntries?.length
              ? activeBlock.soutienCompleterEntries
              : renderedCompletes ?? defaultSoutienCompleterEntries(soutienCompletes)
          }
          suggestedWords={soutienBankWords}
          max={liveWords ? 18 : SOUTIEN_COMPLETER_MAX}
          onChange={(soutienCompleterEntries) =>
            updatePage(liveWords ? {
              soutienCompleterLibre: true,
              soutienCompleterEntries,
              count: soutienCompleterEntries.length,
            } : { soutienCompleterEntries })
          }
        />
      ) : null}
      {isCalliDomain ? (
        <div className="quad-libre-block">
          <b>{calliIsPhrases ? 'Phrases à recopier' : 'Mots à recopier'}</b>
          <p className="type-hint muted">
            Une ligne par modèle. L’ordre ici est l’ordre sur la fiche.
          </p>
          <ul
            className="calli-fields"
            aria-label={calliIsPhrases ? 'Phrases à recopier' : 'Mots ou phrases à recopier'}
          >
            {calliFields.map((value, index) => (
              <li className="calli-field-row" key={`calli-libre-${index}`}>
                <span className="calli-field-num">{index + 1}.</span>
                {calliIsPhrases ? <textarea
                  className="pill-input"
                  rows={2}
                  value={value}
                  aria-label={`Modèle ${index + 1}`}
                  spellCheck
                  onChange={(event) => setCalliFieldAt(index, event.target.value)}
                /> : <input
                  className="pill-input"
                  type="text"
                  value={value}
                  aria-label={`Modèle ${index + 1}`}
                  spellCheck
                  onChange={(event) => setCalliFieldAt(index, event.target.value)}
                />}
                <button
                  type="button"
                  className="calli-field-remove"
                  aria-label={`Supprimer la ligne ${index + 1}`}
                  onClick={() => removeCalliField(index)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <div className="game-extra-words">
            <VocabAddWordRow
              withImage={false}
              placeholder={calliIsPhrases ? 'Nouvelle phrase' : 'Mot ou phrase'}
              onAdd={addCalliExtraWord}
            />
          </div>
        </div>
      ) : null}
      {isJeuxDomain && jeuxTemplate ? (
        <GameContentPanel
          typeId={activeBlock.exerciseType}
          template={jeuxTemplate}
          entries={activeBlock.gameEntries}
          text={jeuxText}
          gameSource={activeBlock.gameSource}
          gameTopic={activeBlock.gameTopic}
          gameSelectedIds={activeBlock.gameSelectedIds}
          gameBackColor={activeBlock.gameBackColor}
          gameSeriesName={activeBlock.gameSeriesName}
          gameBorderId={activeBlock.gameBorderId}
          gameBorderRectoId={
            activeBlock.gameBorderRectoId !== undefined
              ? activeBlock.gameBorderRectoId
              : activeBlock.gameBorderId
          }
          gameBorderVersoId={
            activeBlock.gameBorderVersoId !== undefined
              ? activeBlock.gameBorderVersoId
              : activeBlock.gameBorderId
          }
          gameFontSize={activeBlock.gameFontSize ?? DEFAULT_GAME_FONT_SIZE}
          gameAlpha={activeBlock.gameAlpha}
          onChange={(next) => updatePage(next)}
        />
      ) : null}
      {tcfInformation && tcfInformation.tcf?.kind === 'informations' && (
        <section className="quad-libre-block" aria-label="Consignes du test">
          {tcfInformationParts.map(({ id, titre, slogan }) => {
            const content = tcfInformation.tcf
            if (content?.kind !== 'informations') return null
            return <TextField key={id} label={titre} value={content.descriptions?.[id] ?? slogan}
              onChange={(value) => editActivityItems([{ ...tcfInformation,
                tcf: { ...content, descriptions: { ...content.descriptions, [id]: value } },
              }], arithmeticInstruction, true)} />
          })}
        </section>
      )}
      {reglement?.kind === 'ce_reglement' ? (
        <section className="quad-libre-block" aria-label="Images et phrases du règlement">
          <ActivityInstruction><TextField label="Consigne" value={activeBlock.libreInstruction ?? ''} placeholder={TCF_REGLEMENT_INSTRUCTION}
            onChange={value => updatePage({ libreInstruction: value || undefined })} /></ActivityInstruction>
          {reglement.signs.map((sign, index) => <div className="tcf-editor-card" key={sign.id}>
            <ImageField label={`Image ${index + 1}`} value={sign.src} durable imageChoices={REGLEMENT_IMAGE_CHOICES}
              onChange={src => updatePage({ tcfReglementImages: { ...activeBlock.tcfReglementImages, [sign.id]: src } })} />
            <TextField label={`Phrase de l’image ${index + 1}`} value={sign.text}
              onChange={text => updatePage({ tcfReglementTexts: { ...activeBlock.tcfReglementTexts, [sign.id]: text } })} />
          </div>)}
        </section>
      ) : null}
      {isTcf && !liveTcfInformation && activeBlock.exerciseType !== TCF_REGLEMENT_TYPE ? (
        <TcfExerciseEditor
          live={liveTcf}
          scored={evalMode}
          niveau={tcfNiveau}
          typeId={activeBlock.exerciseType}
          exercise={activeBlock.tcfExercise}
          bankId={activeBlock.tcfBankId}
          shownId={activeSheet?.blocks[safeBlockIndex]?.items.find((item) => item.tcfExerciseId)?.tcfExerciseId}
          questionCount={activeBlock.tcfQuestionCount}
          domain={activeSheet?.domain}
          hideQuestions={Boolean(cfrMatching)}
          assessment={frenchAssessment ?? undefined}
          questionPoints={frenchAssessment ? undefined : activeBlock.tcfQuestionPoints}
          assessmentFormModes={activeBlock.tcfFormModes}
          assessmentPageBreakAfter={activeBlock.tcfPageBreakAfter}
          assessmentQuestionPageBreakBefore={activeBlock.tcfQuestionPageBreakBefore}
          fallbackExercise={renderedExercise ?? tcfSupportExercise(activeSheet?.blocks[safeBlockIndex]?.items)}
          onReroll={() => onRegenerateBlock?.(safeBlockIndex)}
          onChange={(patch) => {
            const exercise = patch.tcfExercise
            const keepsImagePoints = exercise?.type_exercice === 'association_images' && renderedExercise?.type_exercice === 'association_images' &&
              exercise.points === renderedExercise.points && exercise.situations.length === renderedExercise.situations.length &&
              exercise.situations.every(({ id }, index) => id === renderedExercise.situations[index]?.id)
            updatePage(frenchAssessment === 'custom' && exercise ? {
              ...patch,
              ...(keepsImagePoints ? {} : { tcfQuestionPoints: undefined }),
              ...(exercise.competence === 'PE' ? { pointsPerQuestion: exercise.points } : {}),
            } : patch)
          }}
        />
      ) : null}
      {communication && <TcfExerciseEditor variant="activité" live scored={evalMode} niveau={communication.niveau}
        typeId={activeBlock.exerciseType} exercise={activeBlock.tcfExercise} fallbackExercise={communication}
        questionBank={healthReadingSource} assessmentFormModes={activeBlock.tcfFormModes}
        assessmentPageBreakAfter={activeBlock.tcfPageBreakAfter} assessmentQuestionPageBreakBefore={activeBlock.tcfQuestionPageBreakBefore}
        hideQuestions={societeTrueFalse}
        onChange={(patch) => updatePage({ ...patch, libreItems: undefined, libreInstruction: undefined,
          ...(healthReadingSource && patch.tcfExercise ? { count: patch.tcfExercise.questions.length } : {}),
        })} />}
      {statements && <section className="quad-libre-block" aria-label="Affirmations vrai ou faux">
        {statements.map((statement, index) => {
          const update = (patch: Partial<typeof statement>) => updatePage({
            societeCoStatements: statements.map((entry, position) => position === index ? { ...entry, ...patch } : entry),
          })
          return <fieldset key={statement.id} className="tcf-question-editor">
            <legend>Affirmation {index + 1}</legend>
            <TextField label="Énoncé" value={statement.text} onChange={(text) => update({ text })} />
            <SelectBox label="Réponse" value={statement.correct ? 'vrai' : 'faux'}
              onChange={(value) => update({ correct: value === 'vrai' })}>
              <option value="vrai">Vrai</option>
              <option value="faux">Faux</option>
            </SelectBox>
            <TextField label="Justification" value={statement.evidence} onChange={(evidence) => update({ evidence })} />
          </fieldset>
        })}
      </section>}
      {scenario && stage && (
        <section aria-label={stage.title}>
          <SelectBox label="Étape du parcours" value={String(stageIndex)} onChange={(value) => onGrammarStage(Number(value))}>
            {scenario.stages.map(({ title }, index) => <option value={index} key={title}>{title}</option>)}
          </SelectBox>
          <TcfExerciseEditor key={stage.exercise.id} variant="grammaire" fixedSource live scored={evalMode}
            niveau={stage.exercise.niveau} typeId={activeBlock.exerciseType}
            fallbackExercise={stage.exercise} exercise={activeBlock.grammarScenarioExercises?.[stage.exercise.id]}
            onChange={({ tcfExercise }) => {
              const edits = { ...activeBlock.grammarScenarioExercises }
              if (tcfExercise) edits[stage.exercise.id] = tcfExercise
              else delete edits[stage.exercise.id]
              updatePage({ grammarScenarioExercises: Object.keys(edits).length ? edits : undefined })
            }} />
        </section>
      )}
      {vocabContent && (
        <GrammarWordVocabEditor maxQuestions={schoolVocabulary ? 100 : maxQuestions}
          key={editedActivityId}
          schoolVocabulary={schoolVocabulary}
          items={identifyItems(vocabContent.items, editedActivityId)}
          instruction={vocabContent.instruction}
          onChange={(items, instruction) => editActivityItems(items, instruction,
            isSocieteVocabType(activeBlock.exerciseType), schoolVocabulary && rightHalf ? items.length : undefined)}
          onRegenerate={onRegenerateBlock && illustratedVocabCandidates(activeBlock.exerciseType, 0, false, activeSheet?.domain).some(({ grammarWordVocab: card }) =>
            vocabContent.items.every((item) => item.grammarWordVocab?.id !== card?.id))
            ? (id) => onRegenerateBlock(safeBlockIndex, schoolVocabulary ? halfEditor?.value : undefined, id) : undefined}
          onReset={rightHalf && schoolVocabulary
            ? activeBlock.a5RightLibre ? () => updatePage({ a5RightLibre: undefined }) : undefined
            : activeBlock.libreItems ? () => updatePage({ libreItems: undefined, libreInstruction: undefined }) : undefined} />
      )}
      {grammarSelection ? (
        <GrammarEditor fle={activeBlock.topic.startsWith('fle-')} key={arithmeticId} selection={grammarSelection} activityId={arithmeticId} maxQuestions={maxQuestions}
          fields={transientFields} writeField={onTransientField}
          onRegenerate={grammarCanRegenerate ? (id) => onRegenerateBlock?.(safeBlockIndex, undefined, id) : undefined}
          onChange={(grammarSnapshot) => {
            const reading = grammarSnapshot.presentation === 'document-set'
            const keepSupport = !activeBlock.grammarSupportId ||
              grammarSnapshot.questions.length === 1 && grammarSnapshot.questions[0]?.id === activeBlock.grammarSupportId
            if (keepSupport && !reading && grammarSnapshot.questions.length === activeBlock.count) {
              updatePage({ grammarSnapshot, libreItems: undefined, libreInstruction: undefined })
              return
            }
            const quantity = reading ? { grammarDocumentCount: grammarSnapshot.questions.length } : { count: grammarSnapshot.questions.length }
            const amount = keepSupport ? quantity : { ...quantity, grammarSupportId: undefined }
            const cutIds = grammarCutIds(grammarSnapshot)
            updatePage({ ...amount,
              ...(reading && { tcfFormModes: undefined }),
              grammarSnapshot: { ...grammarSnapshot, requestKey: grammarRequestKey({ ...activeBlock, ...amount }) },
              grammarPageBreakAfterQuestionIds: activeBlock.grammarPageBreakAfterQuestionIds?.filter((id) => cutIds.has(id)),
              libreItems: undefined, libreInstruction: undefined,
            })
          }} />
      ) : grammarAudioBank && shownGrammarStatements && grammarStatements ? (
        <details className="quad-libre-block libre-theory-block">
          <summary>Affirmations de la banque ({shownGrammarStatements.length} / {grammarStatements.length})</summary>
          <ul className="tcf-bank-question-list" aria-label="Affirmations de la banque">
            {grammarStatements.map(({ id, text }) => {
              const checked = shownGrammarStatements.some((statement) => statement.id === id)
              return <li key={id}>
                <label className="tcf-bank-question-toggle">
                  <input type="checkbox" checked={checked} disabled={checked && shownGrammarStatements.length === 1}
                    onChange={(event) => {
                      const selected = new Set(shownGrammarStatements.map((statement) => statement.id))
                      const ids = grammarStatements.filter((statement) =>
                        statement.id === id ? event.target.checked : selected.has(statement.id)).map((statement) => statement.id)
                      updatePage({ grammarCoStatementSelection: { audioId: grammarAudioBank.id, ids },
                        libreItems: undefined, libreInstruction: undefined })
                    }} />
                  <span>{text}</span>
                </label>
              </li>
            })}
          </ul>
          {activeBlock.grammarCoStatementSelection && <button type="button" className="button small secondary"
            onClick={() => updatePage({ grammarCoStatementSelection: undefined, libreItems: undefined, libreInstruction: undefined })}>
            Réinitialiser le choix
          </button>}
        </details>
      ) : isGrammaireExercise && !grammarWordVocab && !scenario ? (
        <TcfExerciseEditor
          variant="grammaire"
          fixedSource={fixedGrammarOral}
          live={liveTcf}
          scored={evalMode}
          niveau={tcfNiveau}
          typeId={activeBlock.exerciseType}
          exercise={activeBlock.tcfExercise}
          questionBank={grammarAudioBank}
          fallbackExercise={
            renderedExercise ?? tcfSupportExercise(activeSheet?.blocks[safeBlockIndex]?.items)
          }
          onChange={(patch) => updatePage(patch)}
          onReroll={() => onRegenerateBlock?.(safeBlockIndex)}
        />
      ) : null}
      {/* Un seul éditeur générique — évite le doublon (ex. domaines nombres). */}
      {!isTpmLike &&
      !genericItems.some(item=>item.flePage) &&
      !isNumberLibreDomain &&
      !isPhraseDomain &&
      !liveAcm &&
      !liveSante &&
      !santeMatch &&
      !communication &&
      !liveGrammarScenario &&
      !grammarWordVocab &&
      !isCalliDomain &&
      !isJeuxDomain &&
      !isTcf &&
      !isGrammaireExercise &&
      !theory &&
      !questions &&
      !letterGrid &&
      !logic &&
      !phraseOrder &&
      !alphaQuestions &&
      !syllableContent &&
      !listenContent &&
      !syllableMatchContent &&
      !wordSearchContent &&
      !soutienPhrases &&
      !audioOrderContent &&
      soutienKind !== 'mots' &&
      soutienKind !== 'completer' &&
      !(isDroites || isConstruire) ? (
          <GenericLibreEditor
            instruction={
              activeBlock.libreInstruction ?? genericContent?.instruction ??
              activeSheet?.blocks[safeBlockIndex]?.instruction ??
              ''
            }
            items={identifyItems(genericItems, editedActivityId)}
            maxQuestions={maxQuestions}
            editableCalculation={logistics?.kind === 'maths'}
            logistiquePhotos={logistiquePhotos}
            onChangeInstruction={(libreInstruction) => updatePage({ libreInstruction, libreItems: genericItems })}
            onChangeItems={(libreItems) => editActivityItems(libreItems,
              activeBlock.libreInstruction ?? genericContent?.instruction ?? activeSheet?.blocks[safeBlockIndex]?.instruction ?? '')}
          />
      ) : null}
    </Suspense>
  )
}
