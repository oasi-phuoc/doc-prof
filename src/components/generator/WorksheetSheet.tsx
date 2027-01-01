import { vocabularyLayout } from '@/fle/entrainement/blocs'
import { Listening, listeningCode } from '@/fle/co/Listening'
import { listeningSet } from '@/fle/listening-set'
import { Ecoute } from '@/fle/dossier/Ecoute'
import { groupUrl, comprehension } from '@/fle/vocabulaire/groupe'
import { supportCO } from '@/fle/co/banque'
import { flePadding } from '@/fle/layout'
import { ContextSheet } from '@/fle/grammaire/contextes/ContextSheet'
import { FideSheet } from '@/fle/fide/FideSheet'
import { Salutations } from '@/fle/Salutations'
import { FleForms } from '@/fle/comprehension/forms'
import { fitFleContent } from '@/fle/fit-content'
import { ScenarioPage } from '@/fle/scenarios/ScenarioPage'
import { isFleGuide } from '@/fle/folio'
import { canDraw } from '@/fle/dossier/worksheet'
import { parts as dossierParts } from '@/fle/dossier/parcours'
import { Dossier } from '@/fle/dossier/Dossier'
import { realMapPlan } from '@/math/real-map-catalog'
import { fleActivity } from '@/fle/catalog'
import { EncounterPage } from '@/fle/enchante/EncounterPage'
import { LessonPage } from '@/fle/b1/LessonPage'
import { RolePlayPage } from '@/fle/b1/RolePlayPage'
import { FlePage } from '@/grammaire/theory/fle/FlePage'
import { fleSourceDomain, isFleDomain } from '@/fle/domains'
import { isReadingChartExercise } from '@/math/reading-charts'
import { isGroupedPerimeterExercise, perimeterWorksheetItem } from '@/math/mesures'
import { isExpressionEvaluation } from '@/math/evaluate-expressions'
import { READ_TEMPERATURE, TEMPERATURE_VARIATION } from '@/math/relative-practice'
import { GrammarCoTrueFalse } from '@/components/item-view/grammar-co-true-false'
import { FractionChoiceTracks } from '@/components/item-view/worksheet-practice'
import { TraceSegmentExample, TwoUnitReferences } from '@/components/item-view/measurement-workshop'
import { TRACE_SEGMENTS } from '@/math/trace-segments'
import { POINTS_ON_LINES } from '@/math/points-on-lines'
import { PETANQUE } from '@/math/petanque'
import { BROKEN_LINES } from '@/math/broken-lines'
import { FLOORBOARD_PUZZLE } from '@/math/floorboard-puzzle'
import { BALANCE_WEIGHTS, MEASURE_UNIT_STRIP } from '@/math/measurement-workshop'
import { isTransformationExercise } from '@/math/coord-transformations'
import { geometryPractice } from '@/math/geometry-curriculum-practice'
import { MEASURE_SEGMENTS } from '@/math/measured-segments'
import { fillsPictureActivityPage, SUBTRACTION_MENTAL, isMentalArithmetic, isPicturePyramid, mentalArithmeticSettings } from '@/math/arithmetic-pictures'
import { MentalTable } from '@/components/item-view/mental-practice'
import { isMentalTable, isOrganisedCalculation } from '@/math/mental-practice'
import { activityLayoutStyle } from '@/math/activity-spacing'
import { picturePracticeCapacity } from '@/math/picture-exercise-catalog'
import { isLogistiqueDomain, logistiqueType } from '@/logistique/catalog'
import { LOGISTIQUE_BANKS, LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { sliceLogistiqueMatch } from '@/logistique/matching'
import { logistiquePageHasFalc } from '@/logistique/pagination'
import { isLogistiqueChartPresentation, sliceLogistiqueTable } from '@/logistique/tables'
import { isWrittenProblem } from '@/math/problem-help'
import { isGroupedProblem } from '@/math/grouped-problems'
import epcaLogo from '@/assets/logos/epca.svg'
import { grammarPageBreakQuestionId } from '@/grammaire/curriculum/pagination'
import { grammarScenarioFor } from '@/grammaire/exercises/parcours'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { isSocieteTheoryType } from '@/societe/types'
import { isVieScolaireTheoryType } from '@/vie-scolaire/types'
import { isSanteTheoryType } from '@/sante/catalog'
import { Children, Fragment, memo, useLayoutEffect, useMemo, useRef, type CSSProperties, type HTMLAttributes, type ReactElement } from 'react'
import './worksheet-typography.css'
import { StudyTheoryLayout } from './StudyTheoryLayout'
import '@/logistique-pq/worksheet.css'
import { ExerciseFrame } from '@/components/math/ExerciseFrame'
import { renderMathInstruction, renderSheetCopy } from '@/components/sheet-copy'
import { WorksheetImage } from '@/components/WorksheetImage'
import { isMathCardPractice, DECIMAL_EQUAL_RESULTS, FRACTION_CHOICE_TRACK, isDecimalSurfaceCalculation, isIntegerTrackPractice, TRACK_QUESTION_EXTRA_GAP } from '@/math/worksheet-practice'
import { NUMBER_CROSSWORDS } from '@/math/number-crosswords'
import { FRACTION_PRIORITIES } from '@/math/fraction-priorities'
import { ROOT_SIMPLIFY } from '@/math/root-practice'
import { POWER_SIMPLIFY } from '@/math/power-templates'
import { PRIORITIES_EXERCISE } from '@/math/power-practice'
import { CLASSIFY_ANGLES } from '@/math/geometry-practice'
import { FIGURE_PROPERTIES } from '@/math/figures-school'
import { isGeometryStoryProblem } from '@/math/geometry-story-problems'
import { problemTextLevelFor } from '@/math/problem-statement'
import { RIGHT_ANGLE_WORKSHOP, SYMMETRY_WORKSHOP } from '@/math/geometry-workshop'
import { REFLECTION_GRID_EXERCISE } from '@/math/isometry'
import { ClassifyAnglesTable, FigurePropertiesTable } from '@/components/item-view/classify-angles'
import { CASE_BOARD_EXTRA_ROW_GAP, minimumColumnGap, paperMargin } from '@/math/activity-spacing'
import { isReperageFormes } from '@/math/coord-reperage'
import { COMMON_NUMBER_EQUATION } from '@/math/common-number-lists'
import { boundsSteps, INSERT_NUMBER } from '@/math/number-intervals'
import { ItemView, tokenizeAlgebra } from '@/components/ItemView'
import { WorksheetSettings, WorksheetSettingsScope } from './WorksheetSettings'
import {
  ALPHA_SOUTIEN_REFERENCE,
  DocumentFooter,
  InstitutionalDocumentHeader,
  isAlphaSoutienDomain,
  SheetBody,
  type InstitutionalHeader,
} from '@/components/math/PrintDocumentChrome'
import { DecomposeExample, DecomposeFormulaExample } from '@/components/item-view/decompose'
import { MathWorkedExample } from '@/components/item-view/guided-practice'
import { RealMapFigure, RealMapQuestions } from '@/components/item-view/real-map'
import { GRID_TRAILS } from '@/math/reperage-games'
import { CountQuestion, IllustratedCountingInstructions } from '@/components/item-view/counting-collections'
import { CfrGuidedExample } from '@/components/item-view/cfr-guided'
import { MathGeometryExample } from '@/components/item-view/guided-geometry'
import { FundamentalExample } from '@/components/item-view/fundamental-practice'
import { ShortProblemExample } from '@/components/item-view/short-problems'
import { NumberBetweenExample, NumberBoundsExample, NumberCombinationExample } from '@/components/item-view/numeracy-workshop'
import { LogistiqueLessonView } from '@/components/item-view/logistique-lesson'
import { LogistiqueWorkshop } from '@/components/item-view/logistique-atelier'
import { LogistiqueGlossaryTable, MathGlossaryTable } from '@/components/item-view/glossary-table'
import { FORMES_VOCABULARY, isMathTopicGlossary } from '@/math/glossary-banks'
import { exerciseTypeById, isDraftPadExercise } from '@/math/catalog'
import { isGuidedColumnType, isSingleColumnPractice } from '@/math/guided-practice'
import { isFundamentalPractice } from '@/math/fundamental-practice'
import { worksheetBlockColumns } from './sheet-items'
import { formatPointsLabel } from '@/tpm/test'
import { fitCorrectionNotes } from './correction-layout'
import { defaultMarkingRule, worksheetBlockPoints } from '@/tpm/correction'
import { isReperageConstruire } from '@/math/coord-reperage'
import { CONNECT_NUMBERS } from '@/math/number-reading'
import { CONFETTI_INSTRUCTION, COUNT_COLLECTIONS, isCountingCollectionCardTemplate } from '@/math/counting-collections'
import type {
  CoordReply,
  CoordShape,
  MathItem,
  PreviewMode,
  WorksheetBlock,
  WorksheetPage,
} from '@/math/types'
import type { TcfTypeReponse } from '@/tcf/types'
import { TcfFormMarginIcons } from '@/components/tcf/TcfFormIcons'
import {
  isGramDualFormExercise,
  isGramMarginFormExercise,
} from '@/grammaire/exercises/qui-suis-je-ui'
import { parseGramExerciseType } from '@/grammaire/exercises/subthemes'
import { clampInlineBlankPx } from '@/tcf/inline-blank'
import { tcfPeSlotDefaults } from '@/tcf/pe-defaults'
import { isTcfConsignesType, isTpfFamilyDomain } from '@/tcf/catalog'
import { TcfImageFrames } from '@/components/tcf/TcfImage'

const CSC_BOLD = ['Écrivez', 'Entourez', 'Complétez', 'Rangez', 'Comparez', 'Décomposez', 'Calculez', 'calculez', 'Posez', 'Reproduisez', 'reliez', 'Cochez', 'Dessinez', 'Résolvez', 'Coloriez', 'Nommez', 'Mesurez', 'Convertissez', 'Répondez', 'Lisez', 'milliers', 'centaines', 'dizaines', 'unités']
function markCscInstruction(text: string): string {
  const marked = CSC_BOLD.reduce((value, word) => value.replaceAll(word, `[[b]]${word}[[/b]]`), text)
  return marked.startsWith('[[b]]Comparez[[/b]]') ? marked.replaceAll('<', '[[c]]<[[/c]]').replaceAll('>', '[[c]]>[[/c]]').replaceAll('=', '[[c]]=[[/c]]') : marked
}
/** Les anciennes fiches peuvent encore avoir une consigne vide pour ces problèmes. */
function cfrSideProblemInstruction(block: WorksheetBlock): string | null {
  if (block.exerciseType !== 'tcm-cfr-ex25' && block.exerciseType !== 'tcm-cfr-ex26') return null
  return markCscInstruction('Résolvez le problème.')
}

function cscSheetCopy(type: string, instruction: string): { text: string; example: string | null } {
  if (type !== 'tcm-csc-ex08' && type !== 'tcm-cfr-ex05' && !type.startsWith('tpm-decompose')) return { text: markCscInstruction(instruction), example: null }
  const lines = instruction.split('\n')
  const index = lines.findIndex((line) => line.startsWith('Exemple'))
  if (index < 0) return { text: markCscInstruction(instruction), example: null }
  return {
    text: markCscInstruction(lines.filter((_, line) => line !== index).join('\n')),
    example: lines[index]!.replace(/^Exemple\s*:\s*/, ''),
  }
}

function wrapLogistiqueFigures(figures: WorksheetBlock['logistiqueWrappedFigures'], items: ReactElement[]): ReactElement[] {
  if (!figures?.length) return items
  const result: ReactElement[] = []
  let offset = 0
  for (const { start, end, placement } of figures) {
    result.push(...items.slice(offset, start),
      <div className={`logistique-theory-wrap${placement === 'gauche' ? ' is-left' : ''}`} key={items[start]?.key}>
        {items.slice(start, end)}
      </div>,
    )
    offset = end
  }
  return [...result, ...items.slice(offset)]
}

function WorksheetItems({groupedOperations=false,study,children,...props}:HTMLAttributes<HTMLDivElement>&{
  groupedOperations?: boolean
  study?: { items: MathItem[]; title: string; opening: boolean }
}) {
  if (study) return <StudyTheoryLayout items={study.items} content={Children.toArray(children)} fallbackTitle={study.title} opening={study.opening} />
  if(!groupedOperations)return <div {...props}>{children}</div>
  const items=Children.toArray(children) as ReactElement<{item:MathItem}>[]
  // Preserve any legacy freely edited operation outside the CSC addition/subtraction groups.
  if(items.some(child=>child.props.item.op!=='+'&&child.props.item.op!=='−'))return <div {...props}>{children}</div>
  return <div className="csc-operation-groups">{(['+','−'] as const).map(operation=>{
    const group=items.filter(child=>child.props.item.op===operation)
    return group.length?<ExerciseFrame key={operation} title={operation==='+'?'Addition':'Soustraction'} className="csc-operation-group"><div {...props}>{group}</div></ExerciseFrame>:null
  })}</div>
}

function isStudyTheoryBlock(block: WorksheetBlock) {
  const { exerciseType, items } = block
  return items.length > 0 && items.every((item) => Boolean(item.theoryBlock || item.societeSupport && item.grammarTheoryFalc)) &&
    (isGrammaireTheoryType(exerciseType) || isSocieteTheoryType(exerciseType) ||
      isVieScolaireTheoryType(exerciseType) || isSanteTheoryType(exerciseType))
}

export function defaultCoordQuestionReply(exerciseType: string): CoordReply {
  return isReperageConstruire(exerciseType) ? 'draw' : 'text'
}

export function fallbackBlocks(page: WorksheetPage): WorksheetBlock[] {
  return [
    {
      exerciseIndex: 1,
      title: 'Exercice 1',
      instruction: page.instruction,
    plainInstructionColors: page.plainInstructionColors,
      items: page.items,
      columns: page.columns,
      exerciseType: page.exerciseType,
      givens: page.givens,
      problemDraftGrids: page.problemDraftGrids,
      problemHelp: page.problemHelp,
      problemTextLevel: problemTextLevelFor(page.domain, page.exerciseType, page.problemTextLevel),
      formulaireLetterGrid: page.formulaireLetterGrid,
      inlineBlankPx: page.inlineBlankPx,
      questionGapPx: page.questionGapPx,
      questionPaddingPx: page.questionPaddingPx,
      activityLayout: page.activityLayout,
      perimeterOutlineColor: page.perimeterOutlineColor,
      columnGapPx: page.columnGapPx,
      answerLineHeightPx: page.answerLineHeightPx,
      answerLineWidthPx: page.answerLineWidthPx,
      answerLineAutoWidth: page.answerLineAutoWidth,
      oralAnswerModes: page.oralAnswerModes,
    },
  ]
}

export function RefreshIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden>
      <path
        fill="currentColor"
        d="M13.5 2.5a.75.75 0 0 0-1.5 0v1.2A5.5 5.5 0 1 0 13.4 10a.75.75 0 1 0-1.3-.75 4 4 0 1 1-1.05-3.7H9.25a.75.75 0 0 0 0 1.5h3.5A.75.75 0 0 0 13.5 6V2.5Z"
      />
    </svg>
  )
}

export type WorksheetSheetProps = {
  themeColor?: string
  page: WorksheetPage
  mode: PreviewMode
  institutional: InstitutionalHeader
  evalMode: boolean
  pageNumber: number
  total: number
  /** Rang physique dans la pile imprimée (1 = première feuille). Sert aux marges miroir. */
  sheetIndex: number
  /** Total de points de toute la fiche (toutes les pages). */
  documentTotalPoints: number
  pointsPerQuestion?: number
  /** Affiche le bouton grille / sans grille sur chaque problème (aperçu seulement). */
  interactiveDraftGrids?: boolean
  onToggleDraftGrid?: (index: number, blockIndex?: number) => void
  /** Pastille QCM / texte / images pour la compréhension orale. */
  interactiveOralModes?: boolean
  onCycleOralAnswerMode?: (index: number, blockIndex: number, page: WorksheetPage) => void
  /** Affiche les icônes de formats disponibles sur les questions TCF. */
  interactiveTcfOptions?: boolean
  /** Affiche le contrôle de saut de page réservé aux fiches TCF. */
  interactiveTcfPageBreaks?: boolean
  onSelectTcfForm?: (index: number, form: TcfTypeReponse, blockIndex: number, sheet: WorksheetPage) => void
  /** Qui suis-je Infos/Verbe : bascule QCM ↔ texte pour tout l’exercice. */
  onSelectTcfFormForExercise?: (form: TcfTypeReponse, blockIndex: number, sheet: WorksheetPage) => void
  onToggleTcfPageBreak?: (index: number, blockIndex: number, questionModeIndex: number | undefined, page: WorksheetPage) => void
  onToggleFormulaireLetterGrid?: (blockIndex: number) => void
  settingsTarget?: HTMLElement | null
  settingsBlockIndex?: number
  onOpenExerciseLayout?: (block: number, half: WorksheetSheetProps['asHalf'], page: WorksheetPage, trigger: HTMLElement) => void
  onMoveExercise?: (block: number, delta: -1 | 1, page: WorksheetPage) => void
  exerciseMoveOptions?: (block: number, page: WorksheetPage) => readonly [boolean, boolean]
  /** Bouton refresh : régénère uniquement cet exercice (et éventuellement une moitié A5). */
  onRegenerateBlock?: (blockIndex: number, half: 'left' | 'right' | undefined, page: WorksheetPage) => void
  canRegenerateBlock?: (blockIndex: number, half: 'left' | 'right' | undefined, page: WorksheetPage) => boolean
  /** Afficher le bouton de régénération à côté du titre dans l’aperçu. */
  showExerciseRefresh?: boolean
  /**
   * Force l’en-tête même si pageNumber > 1.
   * Les moitiés A5 l’activent toujours (chaque mini-fiche est autonome).
   */
  forceHeader?: boolean
  /** Masque en-tête et pied : exercices seulement. */
  hideChrome?: boolean
  /** Moitié A5 : racine en `.a5-half` au lieu de `.worksheet-sheet`. */
  asHalf?: 'left' | 'right'
  coordEdit?: {
    selectedKind: CoordShape | null
    placingOrigin?: boolean
    onPlace: (x: number, y: number, kind: CoordShape) => void
    onPlaceOrigin?: (col: number, row: number) => void
    onRemove: (x: number, y: number) => void
  }
}

function useWorksheetExerciseActions(props: WorksheetSheetProps) {
  // A retained exercise still sends clicks to the currently displayed revision.
  const current = useRef(props)
  useLayoutEffect(() => { current.current = props }, [props])
  const hasRefresh = Boolean(props.onRegenerateBlock)
  const hasLayout = Boolean(props.onOpenExerciseLayout)
  const hasMove = Boolean(props.onMoveExercise)
  const hasDraftGrid = Boolean(props.onToggleDraftGrid)
  const hasOralMode = Boolean(props.onCycleOralAnswerMode)
  const hasForm = Boolean(props.onSelectTcfForm)
  const hasExerciseForm = Boolean(props.onSelectTcfFormForExercise)
  const hasBreak = Boolean(props.onToggleTcfPageBreak)
  const hasFormGrid = Boolean(props.onToggleFormulaireLetterGrid)
  return useMemo(() => ({
    onOpenExerciseLayout: hasLayout ? (block: number, half: WorksheetSheetProps['asHalf'], trigger: HTMLElement) =>
      current.current.onOpenExerciseLayout?.(block, half, current.current.page, trigger) : undefined,
    onMoveExercise: hasMove ? (block: number, delta: -1 | 1) =>
      current.current.onMoveExercise?.(block, delta, current.current.page) : undefined,
    onRegenerateBlock: hasRefresh ? (block: number, half: WorksheetSheetProps['asHalf']) =>
      current.current.onRegenerateBlock?.(block, half, current.current.page) : undefined,
    onToggleDraftGrid: hasDraftGrid ? (index: number, block: number) =>
      current.current.onToggleDraftGrid?.(index, block) : undefined,
    onCycleOralAnswerMode: hasOralMode ? (index: number, block: number) =>
      current.current.onCycleOralAnswerMode?.(index, block, current.current.page) : undefined,
    onSelectTcfForm: hasForm ? (index: number, form: TcfTypeReponse, block: number) =>
      current.current.onSelectTcfForm?.(index, form, block, current.current.page) : undefined,
    onSelectTcfFormForExercise: hasExerciseForm ? (form: TcfTypeReponse, block: number) =>
      current.current.onSelectTcfFormForExercise?.(form, block, current.current.page) : undefined,
    onToggleTcfPageBreak: hasBreak ? (index: number, block: number, question: number | undefined) =>
      current.current.onToggleTcfPageBreak?.(index, block, question, current.current.page) : undefined,
    onToggleFormulaireLetterGrid: hasFormGrid ? (block: number) =>
      current.current.onToggleFormulaireLetterGrid?.(block) : undefined,
  }), [hasRefresh, hasLayout, hasMove, hasDraftGrid, hasOralMode, hasForm, hasExerciseForm, hasBreak, hasFormGrid])
}

function sameSheetProps<T extends { canRegenerateBlock?: WorksheetSheetProps['canRegenerateBlock'] }>(previous: T, next: T) {
  const keys = Object.keys(previous) as (keyof T)[]
  return keys.length === Object.keys(next).length && keys.every(key =>
    key === 'canRegenerateBlock' || Object.hasOwn(next, key) && Object.is(previous[key], next[key]))
}

function sameRegenerationButtons(page: WorksheetPage | undefined, half: WorksheetSheetProps['asHalf'],
  previous: WorksheetSheetProps['canRegenerateBlock'], next: WorksheetSheetProps['canRegenerateBlock']) {
  if (!page || previous === next) return true
  const blocks = page.blocks.length ? page.blocks : fallbackBlocks(page)
  return blocks.every((block, index) => {
    const source = block.sourceBlockIndex ?? index
    return (previous?.(source, half, page) === false) === (next?.(source, half, page) === false)
  })
}

export const WorksheetSheet = memo(function WorksheetSheet(props: WorksheetSheetProps) {
  const {
    page, mode, institutional, evalMode, pageNumber, total, sheetIndex, documentTotalPoints, pointsPerQuestion = 1, themeColor,
    interactiveDraftGrids = false, interactiveOralModes = false, interactiveTcfOptions = false, interactiveTcfPageBreaks = false,
    settingsTarget, settingsBlockIndex, canRegenerateBlock, showExerciseRefresh = true, forceHeader = false,
    hideChrome = false, asHalf, coordEdit,
  } = props
  const sheetRef = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const panel = sheetRef.current
    const body = panel?.querySelector<HTMLElement>(':scope > .sheet-body')
    if (!panel || !body || !body.querySelector('.tcm-marking-rule')) return
    const fit = () => fitCorrectionNotes(panel)
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(body)
    panel.addEventListener('load', fit, true)
    document.fonts.addEventListener('loadingdone', fit)
    return () => {
      observer.disconnect()
      panel.removeEventListener('load', fit, true)
      document.fonts.removeEventListener('loadingdone', fit)
      body.removeAttribute('data-compact-marking')
      body.style.removeProperty('--marking-scale')
    }
  }, [page, mode, evalMode, pointsPerQuestion, asHalf, hideChrome])
  const actions = useWorksheetExerciseActions(props)
  const isJeuxSheet = page.domain === 'jeux'
  const hasMathTheory = page.items.some((item) => item.mathTheory)
  const sourceDomain = fleSourceDomain(page.domain, page.blocks[0]?.exerciseType ?? page.exerciseType)
  const healthLesson = sourceDomain === 'santé' && (hasMathTheory || page.items.some(({ layout }) => layout === 'vocab-table'))
  const mathStudyLayout = page.domain === 'algèbre' || page.domain === 'géométrie' || sourceDomain === 'santé'
  const blocks = page.blocks.length > 0 ? page.blocks : fallbackBlocks(page)
  const collectionPage = blocks[0]?.exerciseType === COUNT_COLLECTIONS
  const hasStudyTheory = blocks.some(isStudyTheoryBlock)
  const studyOpening = blocks.some((block) => (block.itemOffset ?? 0) === 0 && isStudyTheoryBlock(block))
  const modeledMath = mathStudyLayout && hasMathTheory
  const theoryModelTitle = hasStudyTheory || modeledMath
    ? page.items[0]?.grammarStudy?.title ?? page.items[0]?.mathTheory?.title ?? blocks[0]?.title : undefined
  const shapeVocabularyTitle = blocks.find(block => block.exerciseType === FORMES_VOCABULARY)?.title
  const bodyTitle = theoryModelTitle ?? shapeVocabularyTitle
  const theoryModelOpening = studyOpening || modeledMath && (blocks[0]?.itemOffset ?? 0) === 0 && (blocks[0]?.mathStudyPage ?? 1) === 1 &&
    page.items.some(({ mathTheory }) => mathTheory && mathTheory.additionSheet?.page !== 2)
  const realMapPart = page.blocks[0]?.realMapPart
  const geometryContinuation = page.domain === 'géométrie' && page.blocks[0]?.mathStudyPage === 2
  const workshopFace = page.items[0]?.logistiqueWorkshopPage?.face
  const showHeader =
    (page.domain !== LOGISTIQUE_PQ_DOMAIN || institutional.showPqHeader === true) &&
    !page.items[0]?.logistiqueLesson && workshopFace !== 'verso' && !hideChrome && !isJeuxSheet && !geometryContinuation && !page.cePosterSheet && realMapPart !== 'questions' &&
    (hasStudyTheory || modeledMath ? theoryModelOpening : Boolean(asHalf) || forceHeader || pageNumber === 1 || healthLesson)
  const showFooter = !hideChrome && !isJeuxSheet
  const hasGuidedGrammar = page.items.some(({ grammarStudy }) => grammarStudy?.strict && !grammarStudy.source)
  const largePlan = page.domain === 'géométrie' && (realMapPart === 'combined' || page.items.some(item => item.isometry) || page.blocks.some(({ exerciseType }) =>
    isTransformationExercise(exerciseType) ||
    [geometryPractice.coordinates, 'reperage-identifier-cadran', 'reperage-cadrans-lire', 'reperage-plan-vallee'].includes(exerciseType)))
  const compactMathHeader = largePlan || Boolean(asHalf && modeledMath && sourceDomain !== 'santé') || !theoryModelTitle && (hasGuidedGrammar || Boolean(asHalf) && (
    collectionPage || hasMathTheory || hasStudyTheory || page.items.some(({ subtractionObjects, readingChart }) => subtractionObjects || readingChart) || page.blocks.some(({ exerciseType }) =>
      Boolean(picturePracticeCapacity(exerciseType, true)) || [BROKEN_LINES, FLOORBOARD_PUZZLE, BALANCE_WEIGHTS, DECIMAL_EQUAL_RESULTS,
        MEASURE_SEGMENTS, MEASURE_UNIT_STRIP, TRACE_SEGMENTS, POINTS_ON_LINES, geometryPractice.units, NUMBER_CROSSWORDS, FRACTION_PRIORITIES,
        CLASSIFY_ANGLES, FIGURE_PROPERTIES, RIGHT_ANGLE_WORKSHOP, SYMMETRY_WORKSHOP, geometryPractice.protractor].includes(exerciseType) ||
      isGeometryStoryProblem(exerciseType) || isMathCardPractice(exerciseType) || isDecimalSurfaceCalculation(exerciseType) || isGuidedColumnType(exerciseType) || isSingleColumnPractice(exerciseType) || isFundamentalPractice(exerciseType))))
  const margins = page.worksheetMargins
  const customStyles = Object.fromEntries((['top', 'right', 'bottom', 'left'] as const).flatMap(side => {
    const value = paperMargin(margins?.[side])
    return value == null ? [] : [[`--worksheet-margin-${side}`, `${value}mm`]]
  }))
  const parity = (isFleDomain(page.domain) ? pageNumber : sheetIndex) % 2 === 1 ? 'sheet-odd' : 'sheet-even'
  const isDraftPadPage = page.items.some(
    (item) =>
      item.layout === 'equation' ||
      item.layout === 'algebra' ||
      (item.layout === 'geo' && Boolean(item.calcAnswer || item.responseAnswer)) ||
      isWrittenProblem(item),
  )
  /** Soutien FR : Colonnes = grille interne ; la feuille A4 reste 1 colonne. */
  const sheetColumns = page.items.some((item) =>
    [
      'vocab-table',
      'letter-grid',
      'syllable-table',
      'vocab-match',
      'syllable-complete',
      'listen-check',
      'syllable-sound',
      'syllable-pronounce',
      'mark-letter',
      'phrase-scramble',
      'determinant-fill',
      'dictee-grid',
      'count-sound',
      'read-phrases',
      'audio-match',
      'audio-order',
      'word-search',
    ].includes(item.layout),
  )
    ? 1
    : page.columns
  const isSoutienFr = sourceDomain === 'soutien-fr'
  const isAlphabetisation = page.domain === 'alphabetisation'
  const interview = page.domain === LOGISTIQUE_PQ_DOMAIN
  const compactHeader = asHalf && (page.domain === 'acm' || page.domain === 'grammaire' || sourceDomain === 'société' ||
    sourceDomain === 'vie-scolaire' || sourceDomain === 'santé' || isTpfFamilyDomain(page.domain) ||
    workshopFace || (isLogistiqueDomain(page.domain) && (logistiquePageHasFalc(page) ||
      page.blocks.some(block => block.logistiqueHistoryComparison))))
  const hasLogistiqueStory = isLogistiqueDomain(page.domain) && page.blocks.some((block) =>
    block.logistiqueDetachedNarratives?.length || block.items.some((item) => item.logistiqueNarrative))
  const hasCompactLogistiqueActivity = Boolean(asHalf && (page.logistiqueCompactWording || page.items.some(({ logistiqueTable }) =>
    logistiqueTable?.presentation === 'cas-mixte' || logistiqueTable?.presentation === 'processus-a-completer' ||
    isLogistiqueChartPresentation(logistiqueTable?.presentation))))
  const domainClass = interview ? ' is-logistique-pq'
    : isLogistiqueDomain(page.domain) ? ' is-logistique'
    : page.domain === 'tcm-csc' ? ' is-tcm-csc' : page.domain === 'tcm-cfr' ? ' is-tcm-cfr' : page.domain === 'tpm' ? ' is-tpm' : ''
  const posterClass = page.cePosterSheet
    ? ` is-ce-poster${page.cePosterLandscape && !asHalf ? ' is-ce-poster-landscape' : ''}`
    : ''
  const Root = asHalf ? 'div' : 'article'
  const rootClass = asHalf
    ? `a5-half is-${asHalf}${isJeuxSheet ? ' is-jeux' : ''}${isSoutienFr ? ' is-soutien-fr' : ''}${isAlphabetisation ? ' is-alphabetisation' : ''}${evalMode ? ' is-eval' : ''}`
    : `worksheet-sheet ${parity}${isJeuxSheet ? ' is-jeux' : ''}${isSoutienFr ? ' is-soutien-fr' : ''}${isAlphabetisation ? ' is-alphabetisation' : ''}${evalMode ? ' is-eval' : ''}`
  const flePage = page.items[0]?.flePage
  const activity = flePage && fleActivity(flePage.typeId)
  if (flePage && activity && (activity.kind === 'page' || activity.kind === 'b1' || flePage.encounter || flePage.dossier)) {
    const source = blocks[0]?.sourceBlockIndex ?? 0
    const dossier = flePage.dossier
    const lessonTitle = dossier?.options.fide ? page.items[0].prompt : undefined
    if (dossier?.cardSide) return <Root className={rootClass+' is-fle-page is-fle-card'}
      data-worksheet-domain={page.domain} data-worksheet-config={page.configIndex} data-worksheet-questions={1}>
      {activity.lesson === 'B1' ? <RolePlayPage face={dossier} correction={mode==='answers'}/>
        : <Dossier lesson={activity.lesson} face={dossier} correction={mode==='answers'}/>}
    </Root>
    const offset = blocks[0]?.itemOffset ?? 0
    // Les anciennes tâches en quatre pages partagent un bloc. Réserver des positions
    // distinctes aux formats de chaque page, même pour une sélection partielle.
    const formStart = offset * 32
    const guide = isFleGuide(page)
    const questionStart=blocks[0]?.fleQuestionStart??0
    const support=blocks[0]?.fleSupport
    const suite=questionStart>0 || support==='after'
    const skill=dossier && !dossier.cardSide && !dossier.options.fide && ['CO','CE','PO','PE'].includes(dossier.part)
    const number = page.fleNumbering ?? (skill ? {title:dossierParts[dossier.part]+(suite?' · suite':''),exercises:undefined} : undefined)
    const track=!suite && skill && dossier.part==='CO' && !dossier.options.coMode && activity.lesson!=='B1' && dossier.unit!=='salutations'
      ? supportCO(dossier.unit,dossier.options.track) : undefined
    const audioCode=!suite && skill && dossier.part==='CO' && dossier.options.coMode
      ? listeningCode(dossier.unit,dossier.options)
      : !suite && skill && dossier.part==='CO' && dossier.unit==='salutations'
      ? listeningSet(dossier.options.draw).selection : track?.src ? comprehension(track.src).code : undefined
    const refreshLabel = dossier ? 'Actualiser · ' + dossierParts[dossier.part] : flePage.encounter?.exercise === 'task' ? 'Renouveler les quatre pages de la situation' : 'Renouveler la fiche'
    const vocabularyTitle = dossier?.part==='lexique' && !dossier.map && dossier.options.view!=='explanation'
    const second = blocks[1]?.items[0]?.flePage?.dossier
    const pairedLesson = second && vocabularyLayout(blocks) && activity.lesson!=='B1' ? activity.lesson : undefined
    const renderHeading = (source:number, title=number?.title) => (number || (dossier && !dossier.cardSide) || flePage.encounter) && <div className={number ? 'exercise-heading fle-heading' : 'no-print fle-toolbar'}>
        <div className="exercise-heading-title-row">
          {number && <h3>{number.exercises ? <span className="fle-exercise-no">{title}</span> : title}
            {(number.exercises || skill) && mode==='answers' && ' · Corrigé'}</h3>}
          {(flePage.encounter || (dossier && canDraw({ ...dossier.options, part: dossier.part, step: dossier }))) && showExerciseRefresh && actions.onRegenerateBlock && !asHalf && <button
            type="button" className="no-print exercise-refresh-btn fle-refresh" title={refreshLabel} aria-label={refreshLabel}
            disabled={canRegenerateBlock?.(source, asHalf, page) === false}
            onClick={() => actions.onRegenerateBlock?.(source, asHalf)}><RefreshIcon /></button>}
          {dossier && !(activity.kind === 'b1' && activity.part === 'point') && actions.onOpenExerciseLayout && !asHalf && <button type="button"
            className="no-print exercise-refresh-btn fle-edit" aria-label={'Modifier le contenu · ' + (pairedLesson ? title : dossierParts[dossier.part])}
            title="Modifier le contenu" onClick={event => actions.onOpenExerciseLayout?.(source, asHalf, event.currentTarget)}>
            <span aria-hidden="true">⚙</span>
          </button>}
          {audioCode && <Ecoute key={audioCode} src={groupUrl(audioCode)} selection={audioCode} label="Compréhension orale"/>}
        </div>
      </div>
    const heading = dossier?.options.fide ? undefined : renderHeading(source)
    const widthFor = (block:WorksheetBlock) => block.answerLineAutoWidth ? '100%'
      : block.answerLineWidthPx != null ? String(block.answerLineWidthPx)+'px' : undefined
    const lineWidth = !pairedLesson ? widthFor(blocks[0]) : undefined
    return <Root style={{...customStyles,'--worksheet-answer-line-width':lineWidth,
      '--fle-question-padding':flePadding(blocks[0]?.questionPaddingPx,dossier)+'px'} as CSSProperties}
      data-fle-suite={suite || undefined} data-answer-line-sizing={lineWidth ? 'fixed' : undefined} className={rootClass + ' is-fle-page' + (guide ? ' is-fle-guide' : '')} data-worksheet-domain={page.domain}
      data-worksheet-config={page.configIndex} data-worksheet-questions={1} data-worksheet-continuation={page.isContinuation || undefined}>
      {!guide && showHeader && <InstitutionalDocumentHeader config={institutional} evalMode={evalMode}
        totalPoints={evalMode ? documentTotalPoints : undefined} fallbackTitle={lessonTitle}/>}
      {!vocabularyTitle && heading}
      <FleForms.Provider value={{
        modes:blocks[0]?.tcfFormModes ?? page.tcfFormModes, start:formStart,
        questionStart, support, manualStart:blocks[0]?.tcfQuestionPageBreakBefore?.includes(questionStart+1),
        toggleBreak:interactiveTcfPageBreaks && actions.onToggleTcfPageBreak && (skill || flePage.encounter)
          ? before=>actions.onToggleTcfPageBreak!(0,source,before) : undefined,
        change:interactiveTcfOptions && actions.onSelectTcfForm
          ? (i,form)=>actions.onSelectTcfForm!(i-offset,form,source) : undefined,
      }}>
      <FleContent>
      {dossier?.options.fide ? <FideSheet id={dossier.options.fide} index={dossier.index} twistIndex={dossier.options.fideTwist}
        support={dossier.options.fideSupport}
        hasTitle={showHeader && (!institutional.documentTitle.trim() || institutional.documentTitle.trim()===lessonTitle)}
        correction={mode==='answers'}/>
      : dossier?.options.context ? <ContextSheet face={dossier} correction={mode==='answers'}/>
      : dossier?.part==='CO' && dossier.options.coMode ? <Listening face={dossier} correction={mode==='answers'}/>
      : pairedLesson && dossier && second ? <article className="fle-paired">
        {[dossier,second].map((face,index)=>{
          const block=blocks[index]
          const width=widthFor(block)
          return <div key={index} style={{'--worksheet-answer-line-width':width,
            '--fle-question-padding':flePadding(block.questionPaddingPx,face)+'px'} as CSSProperties}
            data-answer-line-sizing={width ? 'fixed' : undefined}>
            {index===1 && renderHeading(block.sourceBlockIndex ?? 1,'Exercice '+number?.exercises?.[1])}
            <Dossier lesson={pairedLesson} face={face} correction={mode==='answers'}/>
          </div>
        })}
      </article> : dossier && (dossier.options.scenario != null || dossier.unit==='salutations' && dossier.part==='CE') && ['CE','PO','PE'].includes(dossier.part)
        ? <ScenarioPage face={dossier} level={activity.lesson === 'B1' ? 'B1' : activity.lesson.level} correction={mode === 'answers'}/>
        : dossier?.part === 'PO' && activity.lesson === 'B1' ? <RolePlayPage face={dossier} correction={mode === 'answers'}/>
        : activity.kind === 'b1' ? <LessonPage support={support} revision={dossier?.options.grammarRevision} practice={dossier?.options.practice} activity={activity} batch={dossier?.vocabularyBatch ?? dossier?.grammarBatch ?? blocks[0]?.flePracticeRange} correction={mode === 'answers'}
            draw={activity.part==='genre-nombre' ? dossier?.options.draw : dossier?.options.grammarRevision ? dossier.options.draw ?? flePage.variant : undefined}/>
        : flePage.dossier && activity.lesson !== 'B1' ? <Dossier audioInHeading={!!audioCode || suite} lexiconHeading={vocabularyTitle ? heading : undefined} exerciseNumbers={number?.exercises} lesson={activity.lesson} face={flePage.dossier} correction={mode === 'answers'}/>
        : flePage.encounter ? <EncounterPage draw={flePage.encounter} correction={mode === 'answers'}/>
        : activity.kind === 'page' && activity.greeting ? <Salutations page={activity.greeting} correction={mode==='answers'}/>
        : activity.kind === 'page' && <FlePage lesson={activity.lesson} sheet={activity.sheet} page={activity.page}
          variant={flePage.variant} face={flePage.face} correction={mode === 'answers' && activity.page !== 'words'} />}
      </FleContent>
      </FleForms.Provider>
      {!guide && showFooter && <DocumentFooter pageNumber={pageNumber} total={total} reference={institutional.reference}/>}
    </Root>
  }
  const occurrences = new Map<string, number>()
  const sheet = (
    <Root ref={node => { sheetRef.current = node }}
      data-math-correction={mode === 'answers' && (page.domain === 'algèbre' || page.domain === 'géométrie') || undefined}
      data-worksheet-domain={page.domain}
      data-worksheet-source={sourceDomain}
      data-custom-exercise-gap={page.exerciseGapPx != null || undefined}
      data-worksheet-config={page.configIndex}
      data-worksheet-questions={page.items.length}
      data-algebra-flow={page.measureMathRows || undefined}
      data-worksheet-continuation={page.isContinuation || undefined}
      className={rootClass + domainClass + posterClass + (compactMathHeader ? ' has-compact-math-header' : compactHeader ? ' has-compact-header' : '') +
        (hasLogistiqueStory ? ' has-logistique-story' : '') + (hasCompactLogistiqueActivity ? ' has-compact-logistique-activity' : '')}
      style={{
        ...customStyles,
        '--sheet-columns': sheetColumns,
        '--worksheet-exercise-gap': page.exerciseGapPx == null ? undefined : `${page.exerciseGapPx}px`,
        '--csc-exercise-gap': page.domain === 'tcm-csc' ? `${page.exerciseGapPx ?? 50}px` : undefined,
      } as CSSProperties}
    >
      {showHeader ? (
        <InstitutionalDocumentHeader
          config={isLogistiqueDomain(page.domain) ? {
            ...institutional,
            logoSrc: epcaLogo,
            schoolName: page.domain === LOGISTIQUE_EVALUATION_DOMAIN
              ? `Logistique ${logistiqueType(page.exerciseType)?.diploma ?? ''}`.trim()
              : LOGISTIQUE_BANKS.find(({ id }) => id === page.domain)!.label,
          } : bodyTitle && institutional.documentTitle.trim().localeCompare(bodyTitle, 'fr', { sensitivity: 'base' }) === 0
            ? { ...institutional, documentTitle: '' }
            : institutional}
          evalMode={evalMode}
          totalPoints={evalMode ? documentTotalPoints : undefined}
          fallbackTitle={workshopFace || hasMathTheory || hasStudyTheory || shapeVocabularyTitle || realMapPart || blocks.some(block => block.exerciseIndex > 0) ? undefined : page.title}
        />
      ) : null}
      <SheetBody>
        {blocks.map((block, renderedBlockIndex) => {
          const blockIndex = block.sourceBlockIndex ?? renderedBlockIndex
          const identity = `${blockIndex}:${block.sourceDocumentIndex ?? 0}:${block.itemOffset ?? 0}`
          const occurrence = occurrences.get(identity) ?? 0
          occurrences.set(identity, occurrence + 1)
          const [canMoveUp, canMoveDown] = props.exerciseMoveOptions?.(blockIndex, page) ?? []
          return <WorksheetExercise key={`${identity}:${occurrence}`}
            block={block} blockIndex={blockIndex} domain={fleSourceDomain(page.domain, block.exerciseType)} pageTitle={page.title}
            headerTitle={institutional.documentTitle.trim() || page.title} showHeader={showHeader}
            pageDraftGrids={blockIndex === 0 ? page.problemDraftGrids : undefined}
            pageOralModes={blockIndex === 0 ? page.oralAnswerModes : undefined}
            pageTcfForms={blockIndex === 0 ? page.tcfFormModes : undefined}
            measureMathRows={page.measureMathRows} isDraftPadPage={isDraftPadPage}
            activitySettingsTarget={settingsTarget === undefined ? undefined : blockIndex === settingsBlockIndex ? settingsTarget : null}
            mode={mode} evalMode={evalMode} pointsPerQuestion={pointsPerQuestion} asHalf={asHalf} themeColor={themeColor}
            interactiveDraftGrids={interactiveDraftGrids} interactiveOralModes={interactiveOralModes}
            interactiveTcfOptions={interactiveTcfOptions} interactiveTcfPageBreaks={interactiveTcfPageBreaks}
            showExerciseRefresh={showExerciseRefresh} refreshDisabled={canRegenerateBlock?.(blockIndex, asHalf, page) === false}
            coordEdit={settingsBlockIndex === undefined || blockIndex === settingsBlockIndex ? coordEdit : undefined}
            canMoveUp={canMoveUp} canMoveDown={canMoveDown} actions={actions} />
        })}
      </SheetBody>
      {showFooter ? (
        <DocumentFooter
          pageNumber={pageNumber}
          total={total}
          showPageNumber={!realMapPart}
          reference={
            isAlphaSoutienDomain(page.domain) ? ALPHA_SOUTIEN_REFERENCE : institutional.reference
          }
        />
      ) : null}
    </Root>
  )
  return <TcfImageFrames.Provider value={isTpfFamilyDomain(page.domain)}>{sheet}</TcfImageFrames.Provider>
}, (previous, next) => sameSheetProps(previous, next) &&
  (next.showExerciseRefresh === false || sameRegenerationButtons(next.page, next.asHalf, previous.canRegenerateBlock, next.canRegenerateBlock)))

type WorksheetExerciseProps = Pick<WorksheetSheetProps,
  'mode' | 'evalMode' | 'asHalf' | 'interactiveDraftGrids' | 'interactiveOralModes' |
  'interactiveTcfOptions' | 'interactiveTcfPageBreaks' | 'coordEdit' | 'showExerciseRefresh' | 'themeColor'> & {
  actions: ReturnType<typeof useWorksheetExerciseActions>
  block: WorksheetBlock
  blockIndex: number
  domain: WorksheetPage['domain']
  pageTitle: string
  headerTitle: string
  showHeader: boolean
  measureMathRows: boolean | undefined
  pageDraftGrids: WorksheetPage['problemDraftGrids']
  pageOralModes: WorksheetPage['oralAnswerModes']
  pageTcfForms: WorksheetPage['tcfFormModes']
  refreshDisabled: boolean
  canMoveUp?: boolean
  canMoveDown?: boolean
  pointsPerQuestion: number
  isDraftPadPage: boolean
  activitySettingsTarget: HTMLElement | null | undefined
}

const WorksheetExercise = memo(function WorksheetExercise({
  block, blockIndex, domain, pageTitle, headerTitle, showHeader, measureMathRows,
  pageDraftGrids, pageOralModes, pageTcfForms, activitySettingsTarget, refreshDisabled, canMoveUp, canMoveDown,
  mode, asHalf, evalMode, pointsPerQuestion, isDraftPadPage, showExerciseRefresh, themeColor,
  interactiveDraftGrids, interactiveOralModes, interactiveTcfOptions, interactiveTcfPageBreaks, actions, coordEdit,
}: WorksheetExerciseProps) {
  const { onRegenerateBlock, onOpenExerciseLayout, onMoveExercise, onToggleDraftGrid, onCycleOralAnswerMode, onSelectTcfForm,
    onSelectTcfFormForExercise, onToggleTcfPageBreak, onToggleFormulaireLetterGrid } = actions
  const itemOffset = block.itemOffset ?? 0
  const questionActionsAt = useMemo(() => {
    const toggleFormulaire = onToggleFormulaireLetterGrid && (() => onToggleFormulaireLetterGrid(blockIndex))
    const bind = (index: number) => ({
      toggleDraftGrid: interactiveDraftGrids && onToggleDraftGrid ? () => onToggleDraftGrid(index, blockIndex) : undefined,
      cycleOralAnswerMode: interactiveOralModes && onCycleOralAnswerMode ? () => onCycleOralAnswerMode(index, blockIndex) : undefined,
      selectForm: interactiveTcfOptions && onSelectTcfForm ? (form: TcfTypeReponse) => onSelectTcfForm(index, form, blockIndex) : undefined,
      selectFormAt: interactiveTcfOptions && onSelectTcfForm
        ? (modeIndex: number, form: TcfTypeReponse) => onSelectTcfForm(modeIndex - itemOffset, form, blockIndex) : undefined,
      toggleQuestionBreak: interactiveTcfPageBreaks && onToggleTcfPageBreak
        ? (question: number) => onToggleTcfPageBreak(index, blockIndex, question) : undefined,
      toggleBreak: interactiveTcfPageBreaks && onToggleTcfPageBreak
        ? () => onToggleTcfPageBreak(index, blockIndex, undefined) : undefined,
      toggleFollowingBreak: interactiveTcfPageBreaks && onToggleTcfPageBreak
        ? () => onToggleTcfPageBreak(index + 1, blockIndex, undefined) : undefined,
      toggleFormulaire,
    })
    const bound = new Map<number, ReturnType<typeof bind>>()
    return (index: number) => {
      const current = bound.get(index)
      if (current) return current
      const controls = bind(index)
      bound.set(index, controls)
      return controls
    }
  }, [blockIndex, itemOffset, interactiveDraftGrids, interactiveOralModes,
    interactiveTcfOptions, interactiveTcfPageBreaks, onToggleDraftGrid, onCycleOralAnswerMode,
    onSelectTcfForm, onToggleTcfPageBreak, onToggleFormulaireLetterGrid])
  const interview = domain === LOGISTIQUE_PQ_DOMAIN
  const isJeuxSheet = domain === 'jeux'
  const mathStudyLayout = domain === 'algèbre' || domain === 'géométrie' || domain === 'santé'
  const blankPx = block.inlineBlankPx == null ? undefined : clampInlineBlankPx(block.inlineBlankPx)
  const peBlank = tcfPeSlotDefaults(block.exerciseType)?.inlineBlankPx
  const inlineBlankClass = blankPx == null ? '' : ' has-inline-blank-width'
  const answerLineClass = block.answerLineHeightPx == null ? '' : ' has-answer-line-height'
  const answerLineSizing = block.answerLineAutoWidth ? 'auto' : block.answerLineWidthPx != null ? 'fixed' : undefined
  const caseBoardExtra = isReperageFormes(block.exerciseType) ? CASE_BOARD_EXTRA_ROW_GAP : 0
  const spacingAttributes = {
    'data-answer-line-sizing': answerLineSizing,
    'data-question-padding': block.questionPaddingPx || undefined,
  }
  const markWords = block.items[0]?.markLetterWords?.length
  const markColumns = asHalf && markWords && markWords > 10 ? 3 : 2
  const activityStyle = {
    ...activityLayoutStyle(block.activityLayout),
    '--inline-blank-px': blankPx == null ? undefined : `${blankPx}px`,
    '--tcf-blank-inline-px': peBlank == null ? undefined : `${peBlank}px`,
    '--question-gap': block.questionGapPx == null ? undefined : `${block.questionGapPx}px`,
    '--worksheet-question-padding': block.questionPaddingPx != null ? `${block.questionPaddingPx}px` : undefined,
    '--mark-letter-rows': markWords ? Math.ceil(markWords / markColumns) : undefined,
    '--mark-letter-columns': markWords ? markColumns : undefined,
    '--case-board-row-extra': caseBoardExtra ? `${caseBoardExtra}px` : undefined,
    '--worksheet-answer-line-width': answerLineSizing === 'auto' ? '100%' : block.answerLineWidthPx == null
      ? undefined : `${block.answerLineWidthPx}px`,
    '--activity-answer-line-height': block.answerLineHeightPx == null ? undefined : `${block.answerLineHeightPx}px`,
  } as CSSProperties
  const exerciseName = block.exerciseIndex > 0 ? `l’exercice ${block.exerciseIndex}` : 'cet exercice'
  const sideName = asHalf === 'left' ? ' de gauche' : asHalf === 'right' ? ' de droite' : ''
  const refreshLabel = `Régénérer ${exerciseName}${sideName}`
  const documentOnly = block.document && block.items.length === 0
  const refresh = onRegenerateBlock && showExerciseRefresh && !documentOnly && !isTcfConsignesType(block.exerciseType) ? (
    <button type="button" className="no-print exercise-refresh-btn"
      disabled={refreshDisabled}
      aria-label={refreshLabel} title={refreshLabel}
      onClick={() => onRegenerateBlock(blockIndex, asHalf)}>
      <RefreshIcon />
    </button>
  ) : null
  const layoutActions = onOpenExerciseLayout && (
    <span className="worksheet-inline-actions no-print">
      <button type="button" className="exercise-refresh-btn" title={`Mise en page · ${exerciseName}`}
        aria-label={`Mise en page · ${exerciseName}${sideName}`} aria-controls="activity-layout"
        onClick={event => onOpenExerciseLayout(blockIndex, asHalf, event.currentTarget)}>
        <span aria-hidden="true">⚙</span>
      </button>
      {onMoveExercise && (canMoveUp || canMoveDown) && itemOffset === 0 && <>
        <button type="button" className="exercise-refresh-btn" disabled={!canMoveUp} title="Monter l’exercice"
          aria-label={`Monter ${exerciseName}`} onClick={() => onMoveExercise(blockIndex, -1)}>
          <span aria-hidden="true">↑</span>
        </button>
        <button type="button" className="exercise-refresh-btn" disabled={!canMoveDown} title="Descendre l’exercice"
          aria-label={`Descendre ${exerciseName}`} onClick={() => onMoveExercise(blockIndex, 1)}>
          <span aria-hidden="true">↓</span>
        </button>
      </>}
    </span>
  )
  const blockPts = worksheetBlockPoints(block, pointsPerQuestion)
  const pointsBadge = formatPointsLabel(blockPts)
  const marking = evalMode && mode === 'answers' && blockPts > 0
    ? block.correctionInstruction?.trim() || defaultMarkingRule(block, pointsPerQuestion) : undefined
  const after = block.correctionPosition === 'after'
  const lastSlice = (block.itemOffset ?? 0) + block.items.length >= (block.sourceQuestionCount ?? block.items.length)
  const titleNote = marking && !after && <span className="tcm-marking-rule">{marking}</span>
  const endNote = marking && after && lastSlice && <div className="tcm-marking-rule is-after">{marking}</div>
  const lesson = block.items[0]?.logistiqueLesson
  if (lesson && logistiqueType(block.exerciseType)?.kind === 'theorie') {
    return <WorksheetSettingsScope target={activitySettingsTarget}>
      <section className="exercise-block has-log-lesson" data-source-block-index={blockIndex}
        data-exercise-type={block.exerciseType} style={activityStyle}>
        <div className="no-print exercise-refresh-floating">{layoutActions}</div>
        <LogistiqueLessonView page={lesson} />
      </section>
    </WorksheetSettingsScope>
  }
  const workshop = block.items[0]?.logistiqueWorkshopPage
  if (workshop && logistiqueType(block.exerciseType)?.kind === 'atelier') {
    return <section className="exercise-block has-log-atelier" data-source-block-index={blockIndex}
      data-exercise-type={block.exerciseType} style={activityStyle}>
      <div className="no-print exercise-refresh-floating">{layoutActions}</div>
      <LogistiqueWorkshop page={workshop} answers={mode === 'answers'} />
    </section>
  }
  const map = block.items[0]?.sionMap
  if (block.realMapPart && map) {
    return (
      <section key={`plan-${blockIndex}-${block.realMapPart}`} className={`exercise-block real-map-sheet${inlineBlankClass}${answerLineClass}`}
        {...spacingAttributes}
        data-exercise-type={block.exerciseType}
        data-real-map-part={block.realMapPart}
        data-source-block-index={blockIndex} style={activityStyle}>
        <header className="exercise-heading">
          <div className="exercise-heading-main">
            <div className="exercise-heading-title-row">
              <h3>{block.realMapPart === 'questions' ? 'Questions sur le plan' : block.title}{map.cfr && ` · ${realMapPlan(map.planId).label}`}</h3>
              {map.cfr && evalMode && blockPts > 0 && <span className="instruction-points">/ {pointsBadge}</span>}
              {block.realMapPart !== 'map' && titleNote}
              {block.realMapPart !== 'questions' && refresh}
              {layoutActions}
            </div>
            {(map.cfr ? block.realMapPart === 'map' : block.realMapPart !== 'map') && <p className="exercise-instruction">{renderMathInstruction(block.instruction)}</p>}
          </div>
        </header>
        {block.realMapRotated ? <div className="real-map-rotation-space">
          <div className="real-map-rotated"><RealMapFigure data={map} mode={mode} /></div>
        </div> : block.realMapPart !== 'questions' && <RealMapFigure data={map} mode={mode} />}
        {block.realMapPart !== 'map' && <RealMapQuestions data={map} mode={mode} />}
        {block.realMapPart !== 'map' && endNote}
      </section>
    )
  }
  if (block.items.length && block.items.every((item) => item.logistiqueGlossaryEntry)) {
    return (
      <WorksheetSettingsScope target={activitySettingsTarget} key={`glossaire-${blockIndex}`}>
        <section className={`exercise-block${answerLineClass}`} {...spacingAttributes} data-exercise-type={block.exerciseType}
          data-source-block-index={blockIndex} style={activityStyle}>
          <LogistiqueGlossaryTable block={block}
            onBreakAfter={interactiveTcfPageBreaks && onToggleTcfPageBreak
              ? (index) => onToggleTcfPageBreak(index + 1, blockIndex, undefined) : undefined} />
        </section>
      </WorksheetSettingsScope>
    )
  }
  if (isMathTopicGlossary(block.exerciseType)) {
    const titleInHeader = block.exerciseType !== FORMES_VOCABULARY && showHeader &&
      headerTitle === block.title
    return (
      <WorksheetSettingsScope target={activitySettingsTarget} key={`glossaire-${blockIndex}`}>
        <section className={`exercise-block${answerLineClass}`} {...spacingAttributes} data-exercise-type={block.exerciseType}
          data-source-block-index={blockIndex} style={activityStyle}>
          <MathGlossaryTable block={block} caption={titleInHeader ? undefined : block.title} />
        </section>
      </WorksheetSettingsScope>
    )
  }
  const algebraItems = block.items.filter((item) => item.layout === 'algebra')
  const maxTokens =
    algebraItems.length > 0
      ? Math.max(...algebraItems.map((item) => tokenizeAlgebra(item.prompt ?? '').length))
      : 0
  const blockDraft = block.items.some(
    (item) =>
      item.layout === 'equation' ||
      item.layout === 'algebra' ||
      (item.layout === 'geo' && Boolean(item.calcAnswer || item.responseAnswer)) ||
      isWrittenProblem(item),
  )
  const acmActivity = block.items.find((item) => item.acm)?.acm
  const blockHeading = block.title
  const mentalExample = isMentalArithmetic(block.exerciseType)
    ? mentalArithmeticSettings(block.exerciseType, block.additionMentalVariant).example : undefined
  const onlySheep = block.items.length > 0 && block.items.every(item => item.countingCase?.id === 'moutons')
  const showBlockTitle = !onlySheep &&
    (!acmActivity || !showHeader || headerTitle !== blockHeading)
  const sideProblemInstruction = cfrSideProblemInstruction(block)
  const cscCopy = sideProblemInstruction == null && block.instruction && (/^tcm-c(?:sc|fr)-/.test(block.exerciseType) || block.exerciseType.startsWith('tpm-decompose')) ? cscSheetCopy(block.exerciseType, block.instruction) : null
  const collection = block.items[0]?.countingCase
  const numberWorkshop = block.items[0]?.numberWorkshop
  const intervalStep = numberWorkshop?.kind === 'bounds' ? numberWorkshop.step : block.intervalStep ?? boundsSteps[block.exerciseType]
  const collectionGrid = isCountingCollectionCardTemplate(collection?.id) && block.items.every(({ countingCase }) =>
      countingCase?.id === collection?.id && countingCase?.panels.length === 1)
  const groupQuestion = collectionGrid && collection?.id === 'groupes-de-dix'
    ? block.items.at(-1)?.countingCase?.questions?.[0] : undefined
  const collectionInstruction = collectionGrid && (collection?.id === 'confettis' ? CONFETTI_INSTRUCTION : collection?.instructions.join(' '))
  const instructionText = interview && mode === 'answers' && block.items.length > 0 ? 'Repères de réponse'
    : sideProblemInstruction ?? (cscCopy ? cscCopy.text : block.instruction || collectionInstruction)
  const mathInstruction = domain === 'algèbre' || domain === 'géométrie'
  const sharedCollectionInstructions = collection && instructionText && (collectionGrid || block.instruction) && (
    <IllustratedCountingInstructions math={mathInstruction} lines={!block.instruction && collection.id === 'tableau-de-formes' ? collection.instructions : [instructionText]}
      pictures={Object.assign({}, ...block.items.map(item => item.countingCase?.pictures))} />
  )
  const groupedProblem = isGroupedProblem(block.exerciseType)
  const shortProblem = groupedProblem ? undefined : block.items[0]?.shortProblem
  const studyTheory = isStudyTheoryBlock(block)
  const isTheoryBlock = studyTheory || block.items.some((item) => item.layout === 'theory')
  const chartPage = isReadingChartExercise(block.exerciseType) && block.items.length === 1 && Boolean(block.items[0]?.readingChart)
  const blockColumns = worksheetBlockColumns(block)
  const angleCards = block.exerciseType === RIGHT_ANGLE_WORKSHOP && block.items.length === 1 && block.items[0]?.geometryWorkshop?.angleCards
  const symmetryCards = block.exerciseType === SYMMETRY_WORKSHOP
  const fractionChoices = block.exerciseType === FRACTION_CHOICE_TRACK
    ? block.items.flatMap(({ worksheetPractice: practice }) => practice?.fractionChoice && practice.track ? [practice.track] : [])
    : []
  const priorityGrid = block.items.some(item => item.worksheetPractice?.priority)
  const intervalColumnGap = minimumColumnGap(blockColumns, block.items)
  const commonNumberEquations = block.exerciseType === 'multiples-pgcd' || block.exerciseType === 'multiples-ppcm'
  const commonArgumentsWidth = commonNumberEquations
    ? Math.max(0, ...block.items.map(item => COMMON_NUMBER_EQUATION.exec(item.prompt ?? '')?.[2]?.length ?? 0))
    : 0
  // Chaque colonne partage la largeur de son calcul le plus long, dans la police de la fiche.
  const alignsSimplifications = block.exerciseType === POWER_SIMPLIFY || block.exerciseType === ROOT_SIMPLIFY
  const powerSamples = alignsSimplifications
    ? Array.from({ length: blockColumns }, (_, column) => block.items.flatMap((item, index) => {
      const expression = item.worksheetPractice?.powerQuestion?.lines[0]?.[0]
      return index % blockColumns === column && typeof expression === 'string' ? [expression.replace(/\s*=\s*$/, '')] : []
    }).join('\n')) : undefined
  const columnGap = alignsSimplifications && blockColumns > 1
    ? Math.max(25, block.columnGapPx ?? 0) : blockColumns > 1 ? block.columnGapPx ??
    (block.exerciseType === 'figures-nommer' ? (asHalf ? 25 : 40)
      : commonNumberEquations ? (asHalf ? 24 : 32)
      : block.items[0]?.illustratedArithmetic?.kind === 'dice' ? 28 : undefined) : undefined
  const perQ = block.pointsPerQuestion ?? pointsPerQuestion
  const isGrammarScenario = Boolean(grammarScenarioFor(block.exerciseType))
  const firstTableRange = block.logistiqueTheorySlices?.[0]?.subquestionRange
  const continuedSlice = !interview && ((block.itemOffset ?? 0) > 0 || Boolean(firstTableRange?.start || firstTableRange?.hideSupport)) && !isGrammarScenario &&
    !(block.document && block.logistiqueDetachedNarratives?.length)
  const variableValues = block.givens?.length ? (
    <p className={`sheet-givens${isExpressionEvaluation(block.exerciseType) ? ' is-expression-values' : ''}`} aria-label="Valeurs des variables">
      {block.givens.map((given, index) => (
        <span key={given.letter}>
          {index > 0 ? <span className="given-sep"> · </span> : null}
          <span className="given-letter">{given.letter}</span>
          {' = '}
          <span className="given-value">{String(given.value).replace('.', ',')}</span>
        </span>
      ))}
    </p>
  ) : null
  const dualForm = isGramDualFormExercise(block.exerciseType)
  const marginForm = isGramMarginFormExercise(block.exerciseType)
  const firstQuestion = block.items.find(
    (item) =>
      item.layout === 'tcf' && (item.tcf?.kind === 'qcm' || item.tcf?.kind === 'lignes'),
  )
  const dualFormSelect =
    dualForm && firstQuestion?.layout === 'tcf'
      ? firstQuestion.tcf &&
        (firstQuestion.tcf.kind === 'qcm' || firstQuestion.tcf.kind === 'lignes')
        ? firstQuestion.tcf.formSelect
        : undefined
      : undefined
  const dualActive =
    dualFormSelect &&
    (block.tcfFormModes?.[
      block.items.findIndex(
        (item) =>
          item.layout === 'tcf' &&
          (item.tcf?.kind === 'qcm' || item.tcf?.kind === 'lignes'),
      ) + (block.itemOffset ?? 0)
    ] ??
      dualFormSelect.active)
  const hideBanque =
    parseGramExerciseType(block.exerciseType)?.kindId === 'verbe-pastilles' &&
    (dualActive === 'qcm_texte' ||
      (dualActive == null && dualFormSelect?.active === 'qcm_texte'))
  return (
    <WorksheetSettingsScope target={activitySettingsTarget} key={`${block.exerciseType}-${block.exerciseIndex}`}>
    <section
      className={`exercise-block${evalMode ? ' is-evaluation' : ''}${isGrammarScenario ? ' is-grammar-scenario' : ''}${inlineBlankClass}${answerLineClass}`}
      {...spacingAttributes}
      data-exercise-type={block.exerciseType}
      data-perimeter-outline={!isTheoryBlock && exerciseTypeById[block.exerciseType]?.topic === 'perimetres'
        ? block.perimeterOutlineColor ?? 'default' : undefined}
      data-chart-page={chartPage || undefined}
      data-fill-picture-page={chartPage || angleCards || symmetryCards || [CLASSIFY_ANGLES, FIGURE_PROPERTIES, REFLECTION_GRID_EXERCISE, geometryPractice.protractor, READ_TEMPERATURE, TEMPERATURE_VARIATION].includes(block.exerciseType) || fillsPictureActivityPage(block.exerciseType) || undefined}
      data-plain-instruction-colors={mathInstruction && block.plainInstructionColors || undefined}
      data-collection-grid={collectionGrid ? collection?.id : undefined}
      data-source-block-index={blockIndex}
      data-question-offset={measureMathRows ? block.itemOffset ?? 0 : undefined}
      data-groupings-size={block.exerciseType === 'nombres-groupements' ? Math.min(3, block.sourceQuestionCount ?? block.items.length) : undefined}
      style={activityStyle}
    >
      {continuedSlice && domain === 'tpf' && block.exerciseType.startsWith('tpf-ce-') ? (
        <header className="exercise-heading">
          <div className="exercise-heading-main">
            <div className="exercise-heading-title-row"><h3>{pageTitle} (suite)</h3></div>
          </div>
        </header>
      ) : null}
      {(isJeuxSheet || isTheoryBlock || continuedSlice) && (layoutActions || !isTheoryBlock && refresh) && (
        <div className="no-print exercise-refresh-floating">{!isTheoryBlock && refresh}{layoutActions}</div>
      )}
      {isJeuxSheet || isTheoryBlock || continuedSlice ? null : (
      <header className="exercise-heading">
        <div className="exercise-heading-main">
          <div className="exercise-heading-title-row">
            {showBlockTitle ? <h3>{blockHeading}</h3> : null}
            {titleNote}
            {refresh}
            {layoutActions}
            <WorksheetSettings label="Toute l’activité">
            {dualForm &&
            dualFormSelect &&
            dualActive &&
            onSelectTcfFormForExercise ? (
              <TcfFormMarginIcons
                filled={dualFormSelect.filled.filter(
                  (f) => f === 'qcm_texte' || f === 'lignes',
                )}
                active={dualActive}
                forms={['qcm_texte', 'lignes']}
                layout="inline"
                onSelect={(form) => onSelectTcfFormForExercise(form, blockIndex)}
              />
            ) : null}
            {parseGramExerciseType(block.exerciseType)?.kindId === 'formulaire' &&
            onToggleFormulaireLetterGrid ? (
              <button
                type="button"
                className={`no-print draft-grid-chip ${
                  block.formulaireLetterGrid ? 'on' : 'off'
                }`}
                onClick={() => onToggleFormulaireLetterGrid(blockIndex)}
                aria-pressed={Boolean(block.formulaireLetterGrid)}
                title={
                  block.formulaireLetterGrid
                    ? 'Cases lettre / chiffre (une par case)'
                    : 'Lignes de réponse classiques'
                }
              >
                Grille
              </button>
            ) : null}
            </WorksheetSettings>
            {evalMode && blockPts > 0 ? (
              <span className="instruction-points">/ {pointsBadge}</span>
            ) : null}
          </div>
          {sharedCollectionInstructions || (instructionText && numberWorkshop?.kind === 'group' && numberWorkshop.frogs ? (
            <IllustratedCountingInstructions math={mathInstruction} lines={[instructionText]} />
          ) : instructionText ? (
            <p className="exercise-instruction">{mathInstruction && block.exerciseType !== PETANQUE
              ? renderMathInstruction(instructionText) : renderSheetCopy(instructionText, true)}</p>
          ) : null)}
          {cscCopy?.example ? <p className="csc-decompose-example">{cscCopy.example}</p> : null}
          {isMentalArithmetic(block.exerciseType) && (mentalExample
            ? <DecomposeFormulaExample calculation={mentalExample} />
            : <DecomposeExample op={block.exerciseType === SUBTRACTION_MENTAL ? '−' : '+'} />)}
          {variableValues}
        </div>
      </header>
      )}
      {continuedSlice && sharedCollectionInstructions}
      {continuedSlice && isExpressionEvaluation(block.exerciseType) && variableValues}
      {continuedSlice && [MEASURE_UNIT_STRIP, geometryPractice.units, MEASURE_SEGMENTS, TRACE_SEGMENTS, POINTS_ON_LINES, BROKEN_LINES, BALANCE_WEIGHTS, GRID_TRAILS].includes(block.exerciseType) && instructionText &&
        <p className="exercise-instruction">{renderMathInstruction(instructionText)}</p>}
      {block.exerciseType === TRACE_SEGMENTS && !continuedSlice && <TraceSegmentExample />}
      {block.items[0]?.measurementWorkshop?.twoUnits && (
        <TwoUnitReferences lengths={block.items[0].measurementWorkshop.twoUnits.lengths} />
      )}
      {block.document ? (
        <div className={`exercise-document is-${block.document.kind}`}>
          {block.document.title && (!interview || !showBlockTitle || block.document.title !== blockHeading)
            ? <p className="exercise-document-title">{block.document.title}</p> : null}
          {block.document.interviewThemes && (
            <table className="pq-interview-themes" aria-label="Thèmes principaux de l’entretien">
              {block.document.interviewThemes.map(({ label, focus }, index) => (
                <tbody key={label}>
                  <tr><th scope="rowgroup" colSpan={2}>Thème principal {index + 1} · {label}</th></tr>
                  <tr><th scope="row">À expliquer</th><td>{focus}</td></tr>
                </tbody>
              ))}
            </table>
          )}
          {block.document.pqSteps && (
            <ol className="lesson-flow" aria-label="Étapes du travail">
              {block.document.pqSteps.map(step => <li key={step}>{step}</li>)}
            </ol>
          )}
          {block.document.actions && (
            <ol className="pq-work-actions" start={(block.document.actionOffset ?? 0) + 1}>
              {block.document.actions.map(({ text, image }, index) => (
                <li key={text} data-step={(block.document?.actionOffset ?? 0) + index + 1}>
                  <figure>
                    <WorksheetImage src={image.src} alt={image.alt} />
                  </figure>
                  <p>{renderSheetCopy(text, true)}</p>
                </li>
              ))}
            </ol>
          )}
          {block.document.pqReview && (
            <div className="pq-review">
              <div className="pq-example"><strong>Exemple au travail</strong>{block.document.pqReview.example}</div>
              <div className="pq-knowledge"><strong>À connaître</strong>
                {block.document.pqReview.knowledge.map(point => <p key={point}>{point}</p>)}</div>
              <div className="pq-observed"><strong>Ce que les experts observent</strong>
                {block.document.pqReview.observed.map(point => <p key={point}>{point}</p>)}</div>
            </div>
          )}
          {interview && (block.document.actionOffset !== undefined || block.document.interviewThemes) ? (
            <aside className="pq-reference"><strong>Références</strong>{block.document.text}</aside>
          ) : block.document.kind === 'written' || mode === 'answers' ? (
            <p className="exercise-document-text">{renderSheetCopy(block.document.text, interview)}</p>
          ) : (
            <p className="exercise-document-listen">Écoutez le dialogue. La transcription figure au corrigé.</p>
          )}
        </div>
      ) : null}
      {!evalMode && !continuedSlice && <MathWorkedExample exerciseType={block.exerciseType} subtractionAcrossZero={block.items[0]?.subtractionExchange?.digits.length === 3} />}
      {!evalMode && block.items[0]?.cfrGuided && <CfrGuidedExample practice={block.items[0].cfrGuided} />}
      {!evalMode && <MathGeometryExample exerciseType={block.exerciseType} />}
      {!evalMode && !continuedSlice && <FundamentalExample exerciseType={block.exerciseType} />}
      {!evalMode && !block.itemOffset && shortProblem && <ShortProblemExample problem={shortProblem} />}
      {!continuedSlice && intervalStep && <NumberBoundsExample step={intervalStep} />}
      {!continuedSlice && (numberWorkshop?.kind === 'between' || block.exerciseType === INSERT_NUMBER) && <NumberBetweenExample />}
      {!continuedSlice && numberWorkshop?.kind === 'group' && numberWorkshop.consecutiveNumbers && <NumberCombinationExample />}
      {documentOnly ? null : block.exerciseType === 'multiples-reconnaitre' && block.items.every(item => item.prompt && (item.answer === 'Vrai' || item.answer === 'Faux'))
        ? <GrammarCoTrueFalse mode={mode} heading="Énoncé" offset={block.itemOffset}
          statements={block.items.map((item, index) => ({ id: String(index), text: item.prompt!, correct: item.answer === 'Vrai', evidence: '' }))} />
        : fractionChoices.length > 0 && fractionChoices.length === block.items.length
        ? <FractionChoiceTracks tracks={fractionChoices} show={mode === 'answers'} />
        : block.exerciseType === CLASSIFY_ANGLES && block.items.length > 0 && block.items.every(item => item.exerciseImage?.kind === 'angles')
        ? <ClassifyAnglesTable items={block.items} show={mode === 'answers'} offset={itemOffset} />
        : block.exerciseType === FIGURE_PROPERTIES && block.items.length > 0 && block.items.every(item => item.propertyLines?.length)
        ? <FigurePropertiesTable items={block.items} show={mode === 'answers'} offset={itemOffset} />
        : isMentalTable(block.exerciseType) ? <MentalTable items={block.items} offset={block.itemOffset ?? 0}
        show={mode === 'answers'} evaluation={evalMode} organisedCalculation={isOrganisedCalculation(block.exerciseType)} /> : <WorksheetItems
        data-columns={blockColumns}
        data-column-padding={blockColumns > 1 && block.columnPaddingPx || undefined}
        data-history-comparison={block.logistiqueHistoryComparison}
        data-priority-grid={priorityGrid || undefined}
        data-interval-columns={intervalColumnGap > 0 || undefined}
        groupedOperations={/^tcm-csc-ex(?:10|11)$/.test(block.exerciseType)}
        study={studyTheory ? { items: block.items, title: exerciseTypeById[block.exerciseType]?.label ?? pageTitle,
          opening: (block.itemOffset ?? 0) === 0 } : undefined}
        className={`exercise-grid${block.questionGapPx == null ? '' : ' has-question-gap'}${block.exerciseType === 'transformations-tracer-axes' ? ' coord-grid-columns' : ''}${
          block.items.every((item) => item.layout === 'algebra')
            ? ' algebra-grid'
            : block.items.every((item) => item.layout === 'theory')
              ? ' theory-grid'
              : blockDraft || isDraftPadPage
                ? ' problem-grid'
                : ''
        }`}
        style={
          {
            '--exercise-row-gap': priorityGrid ? `${block.questionGapPx ?? 50}px` : isIntegerTrackPractice(block.exerciseType)
              ? `calc(var(--question-gap, var(--ex-grid-row-gap)) + ${TRACK_QUESTION_EXTRA_GAP}px)`
              : block.questionGapPx != null ? `${block.questionGapPx}px` : powerSamples ? '22px' : undefined,
            columnGap: priorityGrid ? block.columnGapPx ?? 50 : intervalColumnGap ? intervalColumnGap + (columnGap ?? 0) : columnGap,
            '--sheet-columns': blockColumns,
            '--worksheet-column-padding': blockColumns > 1 && block.columnPaddingPx ? `${block.columnPaddingPx}px` : undefined,
            '--common-number-arguments-width': commonArgumentsWidth ? `${commonArgumentsWidth}ch` : undefined,
          } as CSSProperties
        }
      >
        {block.logistiqueFalcContinuation && (
          <h4 className="theory-heading is-sub" data-logistique-falc={block.logistiqueFalcContinuation.logistiqueFalcTone}>
            {block.logistiqueFalcContinuation.text} (suite)
          </h4>
        )}
        {wrapLogistiqueFigures(block.logistiqueWrappedFigures, block.items.map((item, index) => {
          const controls = questionActionsAt(index)
          const padLeft =
            item.layout === 'algebra' && !item.algebraAnswerBelow
              ? Math.max(0, maxTokens - tokenizeAlgebra(item.prompt ?? '').length) : 0
          const draftGrid = isLogistiqueDomain(domain) ||
            (block.problemDraftGrids?.[index] ?? pageDraftGrids?.[index] ?? true)
          const oralAnswerMode =
            block.oralAnswerModes?.[index] ?? pageOralModes?.[index] ?? item.answerMode ?? 'qcm'
          const theorySlice = block.logistiqueTheorySlices?.[index]
          const sourceIndex = theorySlice?.sourceIndex ?? index + (block.itemOffset ?? 0)
          const subquestionRange = theorySlice?.subquestionRange
          const printableItem = theorySlice?.theoryBlock ? { ...item, theoryBlock: theorySlice.theoryBlock }
            : item.logistiqueMatching && subquestionRange ? sliceLogistiqueMatch(item, subquestionRange.start, subquestionRange.end)
            : item.logistiqueTable && subquestionRange ? sliceLogistiqueTable(item, item.logistiqueTable, subquestionRange)
            : block.logistiqueDetachedNarratives?.includes(sourceIndex) ? { ...item, logistiqueNarrative: undefined } : item
          const tcfFormMode =
            block.tcfFormModes?.[sourceIndex] ?? pageTcfForms?.[sourceIndex]
          const tcfPageBreakBefore =
            sourceIndex > 0 &&
            !(item.tcf?.kind === 'audio_cadre' && item.tcf.startsInsideAudio) &&
            Boolean(
              block.tcfPageBreakAfter?.[sourceIndex - 1],
            )
          const theoryBreakCount = block.logistiqueSourceItemCount ??
            block.tcfPageBreakAfter?.length ??
            block.items.length + (block.itemOffset ?? 0)
          const isTheoryPageBreakable =
            item.layout === 'theory' &&
            (item.theoryBlock?.kind === 'section' || isLogistiqueDomain(domain) ||
              (item.grammarTheoryFalc && item.theoryBlock?.kind !== 'heading')) &&
            (!item.grammarStudy?.blackFrames || item.grammarStudy.sectionEnd) &&
            theorySlice?.isLast !== false &&
            sourceIndex < theoryBreakCount - 1
          const isGrammarPageBreakable=(isFleDomain(domain) || domain==='grammaire' && block.exerciseType.startsWith('gram-ex-')) && (
            item.grammar?grammarPageBreakQuestionId(item)!==undefined:!item.hideItemNumber&&item.layout!=='theory'&&(item.layout!=='tcf'||item.tcf?.kind==='qcm'||item.tcf?.kind==='lignes'||item.tcf?.kind==='dialogue')
          )
          const isQuestionPageBreakable = isGrammarPageBreakable || (isLogistiqueDomain(domain) && item.layout !== 'theory')
          const canBreakAfter = isTheoryPageBreakable || isQuestionPageBreakable && theorySlice?.isLast !== false
          const theoryPageBreakAfter = isGrammarPageBreakable && item.grammar
            ? Boolean(block.grammarPageBreakAfterQuestionIds?.includes(grammarPageBreakQuestionId(item)!)) : Boolean(
            block.tcfPageBreakAfter?.[sourceIndex] ??
              item.theoryPageBreakAfter,
          )
          const blockAllowsDraftGrid = isDraftPadExercise(block.exerciseType)
          const isTcfQuestion =
            item.layout === 'tcf' &&
            (item.tcf?.kind === 'qcm' || item.tcf?.kind === 'lignes')
          const isTcfAudioCadre =
            item.layout === 'tcf' && item.tcf?.kind === 'audio_cadre'
          const itemKey = item.tcf?.kind === 'audio_cadre' ? item.tcf.audioSrc
            : item.grammarCoTrueFalse?.length ? item.audioSrc : item.answer
          const hasInternalQuestionBreak = isTcfAudioCadre || Boolean(item.grammarCoTrueFalse?.length)
          const isMetroQuestion =
            item.layout === 'metro-map' && Boolean(item.metroMapHidden) && (item.metroQuestions?.length ?? 0) > 0
          const isTcfPageBreakable =
            isTcfQuestion ||
            isTcfAudioCadre ||
            Boolean(item.grammarCoTrueFalse?.length && !item.grammarCoStatementOffset) ||
            isMetroQuestion ||
            (item.layout === 'tcf' && (item.tcf?.kind === 'dialogue' || item.tcf?.kind === 'ce_association_answers'))
          const showMarginForms =
            interactiveTcfOptions &&
            isTcfQuestion &&
            !dualForm &&
            (marginForm || !parseGramExerciseType(block.exerciseType))
          const showCadreForms =
            interactiveTcfOptions &&
            isTcfAudioCadre &&
            !dualForm &&
            (marginForm || !parseGramExerciseType(block.exerciseType))
          const isFormulaireItem = item.layout === 'tcf' && item.tcf?.kind === 'formulaire'
          const pyramid = isPicturePyramid(block.exerciseType) && item.pictureMath?.kind === 'pyramid'
            ? item.pictureMath : undefined
          const question = (
            <ItemView
              powerColumnSample={powerSamples?.[index % blockColumns]}
              expandReadingChart={chartPage}
              grammarTheory={item.layout === 'theory' && isGrammaireTheoryType(block.exerciseType)}
              letterOrder={block.exerciseType === 'alpha-alphabet-alphabet-ordre'}
              santeVocabulary={domain === 'santé'}
              schoolVocabulary={domain === 'vie-scolaire'}
              mathStudyLayout={mathStudyLayout}
              studyTheory={studyTheory}
              mathStudyPage={block.mathStudyPage}
              compactMathStudy={Boolean(asHalf)}
              key={`${block.exerciseType}-${block.exerciseIndex}-${index}-${itemKey ?? ''}-${tcfFormMode ?? ''}`}
              item={isGroupedPerimeterExercise(block.exerciseType) ? perimeterWorksheetItem(printableItem) : printableItem}
              mathInstructions={mathInstruction}
              alignLengthConversion={domain === 'géométrie' && block.exerciseType === 'conversions-longueur'}
              mathAnswerColor={mathInstruction ? themeColor : undefined}
              assessmentPoints={isLogistiqueDomain(domain) && evalMode && !isTheoryBlock && !subquestionRange?.start && !subquestionRange?.hideSupport && !item.noPoints && perQ > 0
                ? formatPointsLabel(item.points ?? perQ) : undefined}
              editIndex={pyramid ? pyramid.example ? undefined : sourceIndex - 1
                : item.tcf ? item.tcf.kind === 'qcm' || item.tcf.kind === 'lignes' ? item.tcf.numero - 1 : undefined
                : item.layout === 'theory' || item.grammarCoTrueFalse ? undefined : sourceIndex}
              settingsLabel={domain === 'vie-scolaire' && item.grammarWordVocab ? `Mot ${sourceIndex + 1}`
                : item.layout === 'theory' ? `Section ${sourceIndex + 1}`
                : item.tcf?.kind === 'qcm' || item.tcf?.kind === 'lignes' ? `Question ${item.tcf.numeroLabel ?? item.tcf.numero}`
                : item.tcf?.kind === 'audio_cadre' ? item.tcf.audioLabel
                : pyramid ? pyramid.example ? 'Exemple' : `Question ${sourceIndex}` : `Question ${sourceIndex + 1}`}
              mode={mode}
              showSolidDrawingExample={!evalMode && sourceIndex === 0}
              solidViewDoublePerspective={block.solidViewDoublePerspective}
              centerColumnCalculation={domain === 'algèbre'}
              itemLabel={item.propertyShape ? String(sourceIndex + 1)
                : /^tcm-(?:csc|cfr)-ex0[12]$/.test(block.exerciseType) ? String.fromCharCode(65 + index + itemOffset) : undefined}
              seriesNumber={/^tcm-(?:csc|cfr)-ex16$/.test(block.exerciseType) ? index + itemOffset + 1 : undefined}
              numberedSeries={block.exerciseType === 'tcm-csc-ex16'}
              hideNumber={block.exerciseType === RIGHT_ANGLE_WORKSHOP || block.exerciseType === CONNECT_NUMBERS || block.exerciseType === COUNT_COLLECTIONS ||
                item.illustratedArithmetic?.kind === 'fishing' || item.illustratedArithmetic?.kind === 'bubbles' || item.illustratedArithmetic?.kind === 'dice' || item.illustratedArithmetic?.kind === 'chain' ||
                item.pictureMath?.kind === 'bee' || item.pictureMath?.kind === 'thirty' || item.pictureMath?.kind === 'pyramid' || item.pictureMath?.kind === 'birds' ||
                /^tcm-csc-ex(?:10|11)$/.test(block.exerciseType) || /^tcm-cfr-ex(?:07|08|09|10|16)$/.test(block.exerciseType)}
              mixedBaseTen={block.exerciseType === 'nombres-groupements'}
              index={pyramid ? Math.max(0, sourceIndex - 1) : block.problemHelp || item.problemStudy || item.frise || item.numberDrawing || item.countingCase || item.bagObject || item.illustratedArithmetic || item.lineOperands || item.figureAppearance || shortProblem || isLogistiqueDomain(domain) || interview || isFleDomain(domain) || domain === 'grammaire' ||
                domain === 'santé' || domain === 'algèbre' || symmetryCards || item.spatialReasoning?.kind === 'side' || item.spatialReasoning?.kind === 'top' ||
                /^tcm-csc-ex(?:10|11)$/.test(block.exerciseType) ? sourceIndex : index}
              algebraPadLeft={padLeft}
              centerAlgebraNumber={block.exerciseType === PRIORITIES_EXERCISE || exerciseTypeById[block.exerciseType]?.topic === 'equations'}
              draftGrid={draftGrid}
              problemHelp={block.problemHelp ?? false}
              problemTextLevel={block.problemTextLevel}
              groupedProblem={groupedProblem}
              problemChoiceFormat={block.problemChoiceFormat}
              geometryWorkshopPart={block.geometryWorkshopPart}
              coordQuestionPadding={caseBoardExtra + (block.questionPaddingPx ?? 0)}
              frisePalette={block.frisePalette}
              stackGeo={/^tcm-cfr-ex2[2-6]$/.test(block.exerciseType) || block.exerciseType.includes('peri-aire')}
              readableGeo={/^tcm-cfr-ex2[2-6]$/.test(block.exerciseType)}
              showGeoFigure={block.geoFigureHelp !== false}
              onToggleDraftGrid={blockAllowsDraftGrid && !isLogistiqueDomain(domain) ? controls.toggleDraftGrid : undefined}
              oralAnswerMode={item.selectVariant === 'oral' ? oralAnswerMode : undefined}
              onCycleOralAnswerMode={item.selectVariant === 'oral' ? controls.cycleOralAnswerMode : undefined}
              tcfFormMode={isTcfQuestion ? tcfFormMode : undefined}
              tcfFormModes={
                isTcfAudioCadre
                  ? (block.tcfFormModes ?? pageTcfForms)
                  : undefined
              }
              hideTcfFormIcons={dualForm || !showMarginForms}
              tcfFormsOnSheet={isTpfFamilyDomain(domain)}
              onSelectTcfForm={showMarginForms ? controls.selectForm : undefined}
              onSelectTcfFormAt={showCadreForms ? controls.selectFormAt : undefined}
              inlineTcfPageBreak={isFleDomain(domain) || isTpfFamilyDomain(domain) || ['grammaire', 'société', 'vie-scolaire', 'santé'].includes(domain)}
              tcfQuestionPageBreakBefore={hasInternalQuestionBreak ? block.tcfQuestionPageBreakBefore : undefined}
              onToggleTcfQuestionPageBreak={hasInternalQuestionBreak ? controls.toggleQuestionBreak : undefined}
              tcfPageBreakBefore={isTcfPageBreakable ? tcfPageBreakBefore : undefined}
              onToggleTcfPageBreak={
                isTcfPageBreakable && (!isTcfAudioCadre || tcfPageBreakBefore) && sourceIndex > 0
                  ? controls.toggleBreak
                  : undefined
              }
              pageBreakAfterKind={isQuestionPageBreakable ? 'question' :
                isTheoryPageBreakable && (isLogistiqueDomain(domain) || item.grammarStudy?.sectionEnd) ? 'section' : undefined}
              theoryPageBreakAfter={canBreakAfter ? theoryPageBreakAfter : undefined}
              onToggleTheoryPageBreakAfter={
                canBreakAfter
                  ? (item.grammar ? controls.toggleBreak : controls.toggleFollowingBreak)
                  : undefined
              }
              formulaireLetterGrid={Boolean(block.formulaireLetterGrid)}
              onToggleFormulaireLetterGrid={
                isFormulaireItem &&
                (activitySettingsTarget === undefined || parseGramExerciseType(block.exerciseType)?.kindId !== 'formulaire')
                  ? controls.toggleFormulaire
                  : undefined
              }
              hideMotsBanque={hideBanque}
              coordEdit={item.layout === 'coord' ? coordEdit : undefined}
            />
          )
          if (isFleDomain(domain) && item.grammar?.unit.kind==='reading' && item.grammar.readingPart?.kind==='question') {
            return <FleForms.Provider key={question.key} value={{
              modes:block.tcfFormModes ?? pageTcfForms, start:sourceIndex,
              change:controls.selectFormAt,
            }}>{question}</FleForms.Provider>
          }
          const step = interview && item.logistiquePqStep
          if (!step || block.items[index - 1]?.logistiquePqStep?.number === step.number) return question
          return (
            <Fragment key={question.key}>
              <div className="pq-oral-step">
                {step.image && <WorksheetImage src={step.image.src} alt={step.image.alt} />}
                <div>
                  <h4>Étape {step.number} sur {step.total} · {step.title}</h4>
                  <p><strong>Exemple</strong> « {step.example} »</p>
                </div>
              </div>
              {question}
            </Fragment>
          )
        }))}
      </WorksheetItems>}
      {groupQuestion && <CountQuestion question={groupQuestion} solved={mode === 'answers'} />}
      {endNote}
    </section>
    </WorksheetSettingsScope>
  )
})

/** Feuille A4 paysage coupée en deux mini-fiches A5 (même exercice, graines indépendantes). */
export const DualA5Sheet = memo(function DualA5Sheet({
  leftPage,
  rightPage,
  ...sheetProps
}: Omit<WorksheetSheetProps, 'page' | 'asHalf' | 'forceHeader'> & {
  leftPage?: WorksheetPage
  rightPage?: WorksheetPage
}) {
  const isJeuxSheet = (leftPage ?? rightPage)?.domain === 'jeux'
  const parity = sheetProps.sheetIndex % 2 === 1 ? 'sheet-odd' : 'sheet-even'
  return (
    <article
      className={`worksheet-sheet is-a5-double ${parity}${isJeuxSheet ? ' is-jeux' : ''}${sheetProps.evalMode ? ' is-eval' : ''}`}
    >
      {leftPage ? <WorksheetSheet
        {...sheetProps}
        page={leftPage}
        asHalf="left"
        forceHeader={!sheetProps.hideChrome}
      /> : <div className="a5-half is-left" aria-hidden="true" />}
      <div className="a5-cut-guide" aria-hidden="true">
        <span className="a5-cut-mark" />
      </div>
      {rightPage ? <WorksheetSheet
        {...sheetProps}
        page={rightPage}
        settingsTarget={leftPage && sheetProps.settingsTarget ? null : sheetProps.settingsTarget}
        asHalf="right"
        forceHeader={!sheetProps.hideChrome}
      /> : <div className="a5-half is-right" aria-hidden="true" />}
    </article>
  )
}, (previous, next) => sameSheetProps(previous, next) &&
  (next.showExerciseRefresh === false || (
    sameRegenerationButtons(next.leftPage, 'left', previous.canRegenerateBlock, next.canRegenerateBlock) &&
    sameRegenerationButtons(next.rightPage, 'right', previous.canRegenerateBlock, next.canRegenerateBlock)
  )))

// Les anciennes pages ont des images de dimensions fixes. Ajuster leur contenu
// dans la place réelle laissée par le bandeau, la reliure et le pied de page.
function FleContent({children}:{children:React.ReactNode}) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const box = ref.current!
    const fit = ()=>fitFleContent(box)
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    box.addEventListener('load',fit,true)
    document.fonts.addEventListener('loadingdone',fit)
    return ()=>{
      observer.disconnect()
      box.removeEventListener('load',fit,true)
      document.fonts.removeEventListener('loadingdone',fit)
    }
  },[children])
  return <div className="fle-sheet-content" ref={ref}>{children}</div>
}
