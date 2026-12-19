import { isFullWidthSupport } from '@/math/worksheet-columns'
import { memo } from 'react'
import { sameWorksheetData } from '@/math/worksheet-build-cache'
import { SoundMemoView } from './item-view/sound-memo'
import { IsometryBlock } from './item-view/isometry'
import { renderActivityPrompt, renderMathInstruction } from '@/components/sheet-copy'
import { MeasurementWorkshopView } from './item-view/measurement-workshop'
import { AliciaVocaView } from './item-view/alicia-voca'
import { hasSeparateAnswerFrame } from './item-view/math-answer-frame'
import { FrameNumber, ItemContent } from './item-view/math-frame-number'
import { WorksheetPracticeView } from './item-view/worksheet-practice'
import { ReadingChartView } from './item-view/reading-chart'
import { MentalPracticeView } from './item-view/mental-practice'
import { ComparisonActivityView } from './item-view/comparison-activities'
import { CountingActivityView } from './item-view/counting-activities'
import { CommonNumberLists } from './item-view/common-number-lists'
import { ArithmeticPictureView } from './item-view/picture-arithmetic'
import { MeasurementPictureView } from './item-view/measurement-pictures'
import { AcmActivityView } from '@/acm/AcmActivityView'
import { SantePracticeView } from './item-view/sante-pratique'
import {PhraseSvcBlock} from './item-view/phrase-svc'
import type { CoordShape, MathItem, PreviewMode } from '@/math/types'
import { isWrittenProblem } from '@/math/problem-help'
import type { TcfTypeReponse } from '@/tcf/types'
import { TcfFormMarginIcons } from '@/components/tcf/TcfFormIcons'
import { CardGrid } from '@/jeux/CardGrid'
import type { GameBoard } from '@/jeux/types'
import { CalligraphyView } from './math/CalligraphyView'
import { GattegnoChart } from './math/GattegnoChart'
import { GlossaryFigure } from './math/GlossaryFigure'
import { LogiqueBlock } from './item-view/logique'
import { ExerciseFrame } from './math/ExerciseFrame'
import { TcfItemView } from './tcf/TcfItemView'
import { WorksheetSettings } from './generator/WorksheetSettings'
import { GrammarQuestionView } from './item-view/grammar'
import { isGrammarQuestion } from '@/grammaire/curriculum/validation'
import { AlgebraEvaluationTable, AlgebraRow, EquationRow, PriorityResponseRow } from './item-view/algebra'
import { ColumnOp, DivisionColumn } from './item-view/columns'
import { DecomposeBlock } from './item-view/decompose'
import { CscTaskBlock, CscProblemBlock } from './item-view/tcm-csc'
import { OpTableBlock } from './item-view/op-table'
import { CompareRow, EncadrementRow, OrderRow, SequenceRow } from './item-view/compare'
import { CoordBlock, GeoBlock } from './item-view/geo-coord'
import { ReperagePracticeGraphic } from './item-view/reperage-practice'
import {
  AudioDictationBlock,
  MetroMapBlock,
  SegmentMeasureBlock,
  SymmetryGridBlock,
} from './item-view/tcm-cfr'
import {
  ConvertRow,
  FractionShapeBlock,
  InlinePrompt,
  PlaceValueRow,
  ProblemBlock,
  SelectPillsRow,
  StackedPrompt,
  TheoryBlockView,
  EquationBlock,
} from './item-view/problems'
import { GridTrailView, SnackTableView } from './item-view/reperage-games'
import { NumberWorkshopView } from './item-view/numeracy-workshop'
import { GeometryWorkshopView } from './item-view/geometry-workshop'
import { ClassificationAngleImage } from './item-view/classify-angles'
import { GridFriezeView } from './item-view/grid-frieze'
import { FigureConstructionView } from './item-view/figure-construction'
import { ConnectNumberDrawing } from './item-view/number-reading'
import { CountingCollectionsView } from './item-view/counting-collections'
import { BagArithmeticView, IllustratedArithmeticView } from './item-view/illustrated-arithmetic'
import { ProblemStudyView } from './item-view/problem-study'
import { LogicFrieze } from './item-view/logic-frieze'
import type { FrisePalette } from '@/logique/frise'
import type { ProblemChoiceFormat } from '@/math/problem-study'
import {
  PhraseBuildBlock,
  PhraseColorBlock,
  PhraseOrderBlock,
  PhraseWriteBlock,
} from './item-view/phrase'
import {PhraseImagesBlock} from './item-view/phrase-images'
import {
  AudioOrderBlock,
  MarkLetterBlock,
  SyllablePronounceBlock,
  CountIconsBlock,
  CountSoundBlock,
  DeterminantFillBlock,
  DicteeGridBlock,
  ListenCheckBlock,
  PhraseScrambleBlock,
  ReadPhrasesBlock,
  SyllableCompleteBlock,
  SyllableSoundBlock,
} from './item-view/soutien'
import {
  AudioMatchBlock,
  LetterGridRow,
  SyllableTableBlock,
  VocabMatch,
  VocabTable,
  VocabWrite,
  WordSearchBlock,
} from './item-view/vocab'

import { GrammarWordVocab } from './item-view/grammar-word-vocab'
import { GrammarCoTrueFalse } from './item-view/grammar-co-true-false'
import { SpatialPracticeView } from './item-view/spatial-practice'
import { TownMapView } from './item-view/town-map'
import { ParkPerimeterView } from './item-view/park-perimeter'
import { SpatialReasoningView } from './item-view/spatial-reasoning'
import { TableAndGraph } from './item-view/function-practice'
import { AreaFigures, SolidViewChoices } from './item-view/geometry-practice'
import { MeasurementScale, MeasurementUnitChoice } from './item-view/measurement-practice'
import { RulerMeasurementRow, RulerSegmentFigure } from './item-view/guided-practice'
import { CfrGuidedView } from './item-view/cfr-guided'
import { RectangleMeasuresPractice, TranslationPractice } from './item-view/guided-geometry'
import { RealMapFigure, RealMapQuestions } from './item-view/real-map'
import { FundamentalLength, FundamentalShape } from './item-view/fundamental-practice'
import { MathTheoryView } from './item-view/math-theory'
import { SocieteSupportView } from '@/societe/SupportView'
import { LengthUnitComparison, MenuPriceTable } from './item-view/foundations-practice'
import { BaseTenCollection, MixedBaseTenCollection } from './item-view/base-ten'
import { FunctionValueTable, NumberLinePractice } from './item-view/number-representations'
import { RelativeTemperature } from './item-view/relative-practice'
import { ExpressionIllustration } from './item-view/expression-practice'
import { FunctionExerciseVisual } from './item-view/function-exercises'
import { ConversionPracticeVisual } from './item-view/conversion-practice'

const exerciseImages = import.meta.glob<string>('../math/media/cube-nets/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
})

export type { AlgebraFracToken, AlgebraTokenPart } from './item-view/algebra'
export { AlgebraRow, tokenizeAlgebra } from './item-view/algebra'

export const ItemView = memo(function ItemView({
  item,
  mode,
  index,
  powerColumnSample,
  editIndex,
  settingsLabel = `Question ${index + 1}`,
  assessmentPoints,
  itemLabel,
  seriesNumber,
  numberedSeries = false,
  centerColumnCalculation = false,
  hideNumber: hideNumberOverride = false,
  grammarTheory = false,
  letterOrder = false,
  santeVocabulary = false,
  schoolVocabulary = false,
  mathInstructions = false,
  alignLengthConversion = false,
  coordQuestionPadding,
  expandReadingChart = false,
  mathAnswerColor,
  mathStudyLayout = false,
  studyTheory = false,
  mathStudyPage,
  compactMathStudy = false,
  algebraPadLeft = 0,
  centerAlgebraNumber = false,
  draftGrid = true,
  problemHelp = false,
  problemTextLevel,
  groupedProblem = false,
  onToggleDraftGrid,
  oralAnswerMode,
  onCycleOralAnswerMode,
  tcfFormMode,
  tcfFormModes,
  tcfQuestionPageBreakBefore,
  onToggleTcfQuestionPageBreak,
  inlineTcfPageBreak,
  onSelectTcfForm,
  onSelectTcfFormAt,
  tcfFormsOnSheet,
  tcfPageBreakBefore,
  onToggleTcfPageBreak,
  theoryPageBreakAfter,
  pageBreakAfterKind,
  onToggleTheoryPageBreakAfter,
  hideTcfFormIcons = false,
  formulaireLetterGrid = false,
  stackGeo = false,
  readableGeo = false,
  showGeoFigure = true,
  showSolidDrawingExample = false,
  solidViewDoublePerspective = false,
  onToggleFormulaireLetterGrid,
  hideMotsBanque = false,
  problemChoiceFormat,
  geometryWorkshopPart,
  mixedBaseTen = false,
  frisePalette,
  coordEdit,
}: {
  item: MathItem
  mode: PreviewMode
  index: number
  editIndex?: number
  powerColumnSample?: string
  settingsLabel?: string
  assessmentPoints?: string
  itemLabel?: string
  /** Bandeau de série pour le rangement et la logique du TCM CSC. */
  seriesNumber?: number
  numberedSeries?: boolean
  centerColumnCalculation?: boolean
  hideNumber?: boolean
  grammarTheory?: boolean
  letterOrder?: boolean
  santeVocabulary?: boolean
  schoolVocabulary?: boolean
  mathInstructions?: boolean
  alignLengthConversion?: boolean
  expandReadingChart?: boolean
  mathAnswerColor?: string
  mathStudyLayout?: boolean
  studyTheory?: boolean
  mathStudyPage?: 1 | 2 | 3
  compactMathStudy?: boolean
  /** Cases vides à gauche pour aligner verticalement les atomes entre questions. */
  algebraPadLeft?: number
  coordQuestionPadding?: number
  centerAlgebraNumber?: boolean
  /** Zone de brouillon avec grille 4×4 mm (problèmes). */
  draftGrid?: boolean
  problemHelp?: boolean
  problemTextLevel?: import('@/math/types').ProblemTextLevel
  groupedProblem?: boolean
  geometryWorkshopPart?: 'figures' | 'clues'
  mixedBaseTen?: boolean
  problemChoiceFormat?: ProblemChoiceFormat
  frisePalette?: FrisePalette
  showSolidDrawingExample?: boolean
  solidViewDoublePerspective?: boolean
  onToggleDraftGrid?: () => void
  oralAnswerMode?: 'qcm' | 'text' | 'images'
  onCycleOralAnswerMode?: () => void
  /** TCF : forme active Texte / Image / Phrase. */
  tcfFormMode?: TcfTypeReponse
  /** Modes par index global (cadres multi-questions). */
  tcfFormModes?: Array<TcfTypeReponse | undefined>
  tcfQuestionPageBreakBefore?: number[]
  onToggleTcfQuestionPageBreak?: (modeIndex: number) => void
  inlineTcfPageBreak?: boolean
  onSelectTcfForm?: (form: TcfTypeReponse) => void
  /** TCF : sélection de forme par index global (ex. questions dans un cadre Audio). */
  onSelectTcfFormAt?: (modeIndex: number, form: TcfTypeReponse) => void
  tcfFormsOnSheet?: boolean
  /** TCF : cette question (et les suivantes) commence une nouvelle page. */
  tcfPageBreakBefore?: boolean
  onToggleTcfPageBreak?: () => void
  /** Théorie : la section suivante commence sur une nouvelle page. */
  pageBreakAfterKind?: 'question' | 'section'
  theoryPageBreakAfter?: boolean
  onToggleTheoryPageBreakAfter?: () => void
  /** Masquer les icônes de forme en marge (ex. dual form sur le titre). */
  hideTcfFormIcons?: boolean
  formulaireLetterGrid?: boolean
  /** TCM CFR 23–27 : forme centrée, grille de calcul en dessous. */
  stackGeo?: boolean
  readableGeo?: boolean
  /** TCM CFR 26–27 : masquer la forme quand l’aide est coupée. */
  showGeoFigure?: boolean
  onToggleFormulaireLetterGrid?: () => void
  hideMotsBanque?: boolean
  coordEdit?: {
    selectedKind: CoordShape | null
    placingOrigin?: boolean
    onPlace: (x: number, y: number, kind: CoordShape) => void
    onPlaceOrigin?: (col: number, row: number) => void
    onRemove: (x: number, y: number) => void
  }
}) {
  const isProblem = isWrittenProblem(item)
  const isEquation = item.layout === 'equation'
  const isGeoCalc = item.layout === 'geo' && Boolean(item.calcAnswer || item.responseAnswer)
  const isAlgebraDraft = item.layout === 'algebra'
  /** Inline (ex. substitution) : brouillon seulement si le chip grille est branché. */
  const isInlineDraft = item.layout === 'inline' && !item.priorityResponse && Boolean(onToggleDraftGrid)
  const isDraftPad = isProblem || isEquation || isGeoCalc || isAlgebraDraft || isInlineDraft || item.measurementWorkshop?.calculationDraft
  const isStackedText = item.layout === 'text' && !item.aliciaVoca && !item.problemStudy && !item.numberDrawing && !item.countingCase && !item.figureConstruction && !item.geometryWorkshop && !item.numberWorkshop && !item.trail && !item.snackTable && !item.illustratedArithmetic && !isProblem && !item.rectangleMeasures && !item.translationPractice && !item.sionMap && !item.cfrGuided && !item.commonNumberLists && !item.rulerSegment?.unit
  const isOralSelect = item.layout === 'select' && item.selectVariant === 'oral'
  const resolvedOralMode = oralAnswerMode ?? item.answerMode ?? 'qcm'
  const oralItem = isOralSelect ? { ...item, answerMode: resolvedOralMode } : item
  const oralModeLabel =
    resolvedOralMode === 'text' ? 'Texte' : resolvedOralMode === 'images' ? 'Images' : 'QCM'
  const tcfFormSelect =
    item.layout === 'tcf' && (item.tcf?.kind === 'qcm' || item.tcf?.kind === 'lignes')
      ? item.tcf.formSelect
      : undefined
  const tcfActiveForm = tcfFormMode && tcfFormSelect?.filled.includes(tcfFormMode)
    ? tcfFormMode : tcfFormSelect?.active
  const tcfFormIcons = !hideTcfFormIcons && tcfFormSelect && tcfActiveForm && onSelectTcfForm ? (
    <TcfFormMarginIcons filled={tcfFormSelect.filled} active={tcfActiveForm}
      imagePossible={tcfFormSelect.imagePossible} onSelect={onSelectTcfForm} />
  ) : null
  const isFormulaire =
    item.layout === 'tcf' && item.tcf?.kind === 'formulaire'
  /** Support / production : pleine largeur ; QCM / lignes suivent les colonnes. */
  const tcfFullWidth = isFullWidthSupport(item)
  const isMetroQuestion = item.layout === 'metro-map' && Boolean(item.metroMapHidden) && (item.metroQuestions?.length ?? 0) > 0
  const showTcfPageChip = Boolean(
    onToggleTcfPageBreak &&
      (isMetroQuestion || item.grammarCoTrueFalse?.length ||
        (item.layout === 'tcf' &&
          (item.tcf?.kind === 'qcm' ||
            item.tcf?.kind === 'lignes' ||
            item.tcf?.kind === 'audio_cadre' ||
            item.tcf?.kind === 'ce_association_answers' ||
            item.tcf?.kind === 'dialogue'))),
  )
  const grammarPart=item.grammar?.readingPart??item.grammar?.scenarioPart
  const showTheoryPageChip = Boolean(
    onToggleTheoryPageBreakAfter && (item.layout === 'theory' && item.theoryBlock?.kind === 'section' || pageBreakAfterKind != null),
  )
  const pageBreakChipLabel = showTheoryPageChip
    ? pageBreakAfterKind==='question' ? theoryPageBreakAfter?'Annuler le saut de page après cette question':'Ajouter un saut de page après cette question' : theoryPageBreakAfter
      ? 'Annuler le saut de page après cette section'
      : 'Passer la section suivante sur une nouvelle page'
    : tcfPageBreakBefore
      ? 'Remettre cette question et les suivantes sur la page précédente'
      : 'Passer cette question et les suivantes sur une nouvelle page'
  const pageBreakInPreview = inlineTcfPageBreak && (!showTheoryPageChip || pageBreakAfterKind === 'question')
  const pageBreakChip = showTcfPageChip || showTheoryPageChip ? (
    <button
      type="button"
      className={`no-print draft-grid-chip draft-grid-chip-margin tcf-page-chip ${
        (showTheoryPageChip ? theoryPageBreakAfter : tcfPageBreakBefore) ? 'on' : 'off'
      }`}
      aria-pressed={Boolean(showTheoryPageChip ? theoryPageBreakAfter : tcfPageBreakBefore)}
      aria-label={pageBreakChipLabel}
      title={pageBreakChipLabel}
      onClick={showTheoryPageChip ? onToggleTheoryPageBreakAfter : onToggleTcfPageBreak}
    >
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
        <path
          d="M4 2.5h5.2L12 5.3V13.5H4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 2.5V5.3H12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 8.2h4M6 10.8h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </button>
  ) : null
  const santeNumberInside = item.santePractice?.kind === 'image-phrase' || item.santePractice?.kind === 'draw' ||
    item.santePractice?.kind === 'line' && Boolean(item.santePractice.image) ||
    item.santePractice?.kind === 'choice' && Boolean(item.santePractice.audio) && !item.santePractice.transcript
  const isColumnCalculation = item.layout === 'column' || item.layout === 'column-empty' || item.layout === 'division-column'
  const hideNumber =
    hideNumberOverride || centerColumnCalculation && isColumnCalculation ||
    Boolean(item.spatialReasoning && item.spatialReasoning.kind !== 'side' && item.spatialReasoning.kind !== 'top') ||
    Boolean(item.hideItemNumber) ||
    item.worksheetPractice?.percentage?.kind === 'collection' ||
    item.worksheetPractice?.power?.kind === 'square' ||
    Boolean(item.relativeTemperature) ||
    Boolean(item.problemStudy) ||
    item.cscTask?.kind === 'large-count' ||
    item.cscTask?.kind === 'number-grid' ||
    item.cscTask?.kind === 'problem' ||
    item.layout === 'gattegno-chart' ||
    item.layout === 'phrase-write' ||
    item.layout === 'vocab-table' ||
    item.layout === 'vocab-match' && !item.logistiqueMatching ||
    item.layout === 'letter-grid' ||
    item.layout === 'syllable-complete' ||
    item.layout === 'syllable-table' ||
    item.layout === 'listen-check' ||
    item.layout === 'syllable-sound' ||
    item.layout === 'syllable-pronounce' ||
    item.layout === 'mark-letter' ||
    item.layout === 'phrase-scramble' ||
    item.layout === 'determinant-fill' ||
    item.layout === 'dictee-grid' ||
    item.layout === 'count-sound' ||
    item.layout === 'read-phrases' ||
    item.layout === 'audio-match' ||
    item.layout === 'audio-order' ||
    item.layout === 'word-search' ||
    item.layout === 'theory' ||
    item.layout === 'glossary' ||
    item.layout === 'card-grid' ||
    item.layout === 'calligraphy' ||
    item.layout === 'tcf' ||
    item.layout === 'metro-map' ||
    item.layout === 'symmetry-grid' ||
    item.layout === 'segment-measure' ||
    item.layout === 'audio-dictation' ||
    item.layout === 'societe-support'
    || item.layout === 'csc-task' && item.cscTask?.kind !== 'operator'
  const questionLabel = item.coordScene || santeNumberInside || (hideNumber && itemLabel === undefined) || seriesNumber !== undefined
    ? null
    : itemLabel ?? (grammarPart?.kind === 'question' ? grammarPart.number : index + 1)
  const hasAnswerFrame = mathInstructions && questionLabel !== null && hasSeparateAnswerFrame(item, Boolean(isDraftPad))
  const itemNumber = hasAnswerFrame || questionLabel === null ? null : <div className="item-number">{questionLabel}.</div>
  const numberBesideAlgebra = centerAlgebraNumber && item.layout === 'algebra' && item.cscTask?.kind !== 'problem'
  const hasFalcWording = (item.logistiqueWording && item.logistiqueWording.falc === item.prompt) ||
    item.logistiqueTable?.questions?.some(({ wording, prompt }) => wording?.falc === prompt && wording.falc !== wording.normal)
  return (
    <div
      className={`exercise-item layout-${item.layout}${isDraftPad ? ' is-problem' : ''}${
        isOralSelect ? ' is-oral' : ''
      }${tcfFullWidth ? ' is-tcf-full' : ''}${grammarTheory || item.grammarTheoryFalc ? ' grammar-theory-item' : ''}${item.grammarTheoryFalc ? ' is-falc' : ''}`}
      data-edit-question={editIndex}
      data-edit-question-id={item.grammar?.id ?? item.libreId}
      data-logistique-falc={hasFalcWording ? '' : undefined}
      data-problem-study={item.problemStudy?.kind}
    >
      <WorksheetSettings label={settingsLabel}>
      {isDraftPad && onToggleDraftGrid ? (
        <button
          type="button"
          className={`no-print draft-grid-chip draft-grid-chip-margin ${draftGrid ? 'on' : 'off'}`}
          onClick={onToggleDraftGrid}
          aria-pressed={draftGrid}
          title="Grille de brouillon"
        >
          {draftGrid ? 'Grille' : 'Sans'}
        </button>
      ) : null}
      {isFormulaire && onToggleFormulaireLetterGrid ? (
        <button
          type="button"
          className={`no-print draft-grid-chip draft-grid-chip-margin ${
            formulaireLetterGrid ? 'on' : 'off'
          }`}
          onClick={onToggleFormulaireLetterGrid}
          aria-pressed={formulaireLetterGrid}
          title={
            formulaireLetterGrid
              ? 'Cases lettre / chiffre (une par case)'
              : 'Lignes de réponse classiques'
          }
        >
          Grille
        </button>
      ) : null}
      {isOralSelect && onCycleOralAnswerMode ? (
        <button
          type="button"
          className={`no-print draft-grid-chip draft-grid-chip-margin oral-mode-chip ${
            resolvedOralMode === 'qcm' ? 'on' : 'off'
          }`}
          onClick={onCycleOralAnswerMode}
          aria-label={`Mode de réponse : ${oralModeLabel}. Cliquer pour changer.`}
          title={
            item.imagesAvailable
              ? 'QCM → texte libre → images'
              : 'QCM → texte libre (images indisponibles pour cette question)'
          }
        >
          {oralModeLabel}
        </button>
      ) : null}
      {!tcfFormsOnSheet && tcfFormIcons}
      {!pageBreakInPreview && pageBreakChip}
      </WorksheetSettings>
      {pageBreakInPreview && pageBreakChip}
      {tcfFormsOnSheet && tcfFormIcons}
      {item.priorityResponse !== 'rewrite' && item.layout !== 'equation' && !numberBesideAlgebra && itemNumber}
      <ItemContent frameNumber={hasAnswerFrame ? questionLabel : null}>
        {item.aliciaVoca && <AliciaVocaView word={item.aliciaVoca} />}
        {item.logistiqueNarrative && <p className="logistique-narrative-passage">{item.logistiqueNarrative}</p>}
        {assessmentPoints && <p className="logistique-assessment-points">{assessmentPoints}</p>}
        {item.layout === 'acm' && item.acm ? <AcmActivityView activity={item.acm} stepOffset={item.acmStepOffset} /> : null}
        {item.layout==='grammar' ? isGrammarQuestion(item.grammar) ? <GrammarQuestionView question={item.grammar} mode={mode}/> : <p>Question grammaticale à vérifier.</p> : null}
        {(item.layout === 'column' || item.layout === 'column-empty') && <ColumnOp item={item} mode={mode} centered={centerColumnCalculation} />}
        {item.layout === 'division-column' && <DivisionColumn item={item} mode={mode} centered={centerColumnCalculation} />}
        {item.layout === 'op-table' && <OpTableBlock item={item} mode={mode} />}
        {item.layout === 'decompose' && <DecomposeBlock item={item} mode={mode} />}
        {item.layout === 'csc-task' && <CscTaskBlock item={item} mode={mode} />}
        {item.comparison && <ComparisonActivityView activity={item.comparison} prompt={mathInstructions && item.prompt ? renderMathInstruction(item.prompt) : renderActivityPrompt(item.prompt)} answer={item.answer} show={mode === 'answers'} />}
        {item.counting && <CountingActivityView activity={item.counting} show={mode === 'answers'} />}
        {item.measurementWorkshop && <MeasurementWorkshopView activity={item.measurementWorkshop} show={mode === 'answers'} draftGrid={draftGrid} />}
        {item.worksheetPractice && <WorksheetPracticeView powerColumnSample={powerColumnSample} activity={item.worksheetPractice} show={mode === 'answers'} />}
        {item.readingChart && <ReadingChartView chart={item.readingChart} show={mode === 'answers'} expand={expandReadingChart} />}
        {item.mentalPractice && <MentalPracticeView activity={item.mentalPractice} show={mode === 'answers'} />}
        {item.pictureMath && <ArithmeticPictureView activity={item.pictureMath} answer={item.answer} show={mode === 'answers'} />}
        {item.measurement && <MeasurementPictureView activity={item.measurement} answer={item.answer} show={mode === 'answers'} />}
        {item.layout === 'compare' && <CompareRow item={item} mode={mode} />}
        {item.layout === 'encadrement' && <EncadrementRow item={item} mode={mode} />}
        {item.trail && <GridTrailView exercise={item.trail} mode={mode} />}
        {item.snackTable && <SnackTableView snack={item.snackTable} mode={mode} />}
        {item.numberWorkshop && <NumberWorkshopView data={item.numberWorkshop} mode={mode} />}
        {item.geometryWorkshop && <GeometryWorkshopView workshop={item.geometryWorkshop} mode={mode} part={geometryWorkshopPart}
          answerColor={mathAnswerColor} questionNumber={item.geometryWorkshop.symmetryCard ? index + 1 : undefined} />}
        {item.gridFrieze && <GridFriezeView patterns={item.gridFrieze} mode={mode} />}
        {item.figureConstruction && <FigureConstructionView item={item} exercise={item.figureConstruction} mode={mode} />}
        {item.numberDrawing && <ConnectNumberDrawing drawing={item.numberDrawing} mode={mode} themeColor={mathAnswerColor} />}
        {item.countingCase && <CountingCollectionsView exercise={item.countingCase} mode={mode} compact={compactMathStudy} />}
        {item.bagObject && <BagArithmeticView item={item} mode={mode} />}
        {item.illustratedArithmetic && <IllustratedArithmeticView item={item} exercise={item.illustratedArithmetic} mode={mode} number={index + 1} />}
        {item.problemStudy && <ProblemStudyView item={item} study={item.problemStudy} mode={mode} format={problemChoiceFormat} />}
        {item.frise && <LogicFrieze frise={item.frise} mode={mode} palette={frisePalette} />}
        {item.reperageVisual && <ReperagePracticeGraphic visual={item.reperageVisual} mode={mode} options={item.options} />}
        {item.layout === 'select' && item.reperageVisual?.kind !== 'arrows' && !item.problemStudy && (item.selectVariant === 'measurement-unit'
          ? <MeasurementUnitChoice item={item} show={mode === 'answers'} />
          : <SelectPillsRow item={oralItem} mode={mode} />)}
        {item.layout === 'theory' && (
          item.soundMemo ? <SoundMemoView memo={item.soundMemo} />
            : item.mathTheory ? <MathTheoryView lesson={item.mathTheory} studyLayout={mathStudyLayout} studyPage={mathStudyPage}
            compact={compactMathStudy} /> : <TheoryBlockView item={item} study={studyTheory} />
        )}
        {item.layout === 'glossary' && item.glossary ? (
          <div className={`glossary-card${item.glossary.figure ? '' : ' without-figure'}${item.glossary.completeTerm ? ' is-completion' : ''}`}>
            {item.glossary.figure && (
              <div className="glossary-figure-wrap">
                <GlossaryFigure id={item.glossary.figure} legacyId={item.glossary.sourceId} />
              </div>
            )}
            <div className="glossary-text">
              {!item.glossary.completeTerm && <p className="glossary-term">{item.glossary.term}</p>}
              <p className="glossary-definition">{item.glossary.definition}</p>
              {item.glossary.completeTerm && <span className={`answer-line-field${mode === 'answers' ? ' filled' : ''}`}>
                {mode === 'answers' ? item.glossary.term : '\u00a0'}
              </span>}
              {item.glossary.example && <p className="glossary-example">{item.glossary.example}</p>}
            </div>
          </div>
        ) : null}
        {item.layout === 'letter-grid' && <LetterGridRow item={item} mode={mode} />}
        {item.layout === 'syllable-table' && <SyllableTableBlock item={item} />}
        {item.layout === 'order' && <OrderRow item={item} mode={mode} series={seriesNumber} letterOrder={letterOrder} />}
        {item.layout === 'sequence' && <SequenceRow item={item} mode={mode} />}
        {item.layout === 'fraction-shape' && <FractionShapeBlock item={item} mode={mode} />}
        {item.layout === 'geo' && (seriesNumber !== undefined && item.geoNameCard ? (
          <ExerciseFrame title={`Forme ${seriesNumber}`} className="cfr-forme-frame">
            <GeoBlock item={item} mode={mode} draftGrid={draftGrid} stack={stackGeo} showFigure={showGeoFigure} readableGeo={readableGeo} mathInstructions={mathInstructions} />
          </ExerciseFrame>
        ) : (
          <GeoBlock item={item} mode={mode} draftGrid={draftGrid} stack={stackGeo} showFigure={showGeoFigure} readableGeo={readableGeo} mathInstructions={mathInstructions} />
        ))}
        {item.layout === 'coord' && <CoordBlock item={item} mode={mode} coordEdit={coordEdit} questionPadding={coordQuestionPadding} />}
        {item.layout === 'algebra' && item.cscTask?.kind === 'problem' && <CscProblemBlock item={item} mode={mode} draftGrid={draftGrid} />}
        {item.layout === 'algebra' && item.cscTask?.kind !== 'problem' && (
          <AlgebraRow item={item} mode={mode} padLeft={algebraPadLeft} draftGrid={draftGrid}
            number={numberBesideAlgebra ? itemNumber : undefined} />
        )}
        {item.layout === 'equation' && <EquationBlock item={item} mode={mode} draftGrid={draftGrid} number={itemNumber} />}
        {item.layout === 'place-value' && <PlaceValueRow item={item} mode={mode} />}
        {item.layout === 'phrase-svc' && <PhraseSvcBlock item={item} mode={mode} />}
        {item.layout === 'phrase-color' && <PhraseColorBlock item={item} mode={mode} />}
        {item.layout === 'phrase-order' && <PhraseOrderBlock item={item} mode={mode} colorTokens={!item.plainPhraseOrder} />}
        {item.layout === 'phrase-build' && <PhraseBuildBlock item={item} mode={mode} />}
        {item.layout === 'phrase-write' && <PhraseWriteBlock item={item} mode={mode} />}
        {item.layout === 'phrase-images' && <PhraseImagesBlock item={item} mode={mode} />}
        {item.layout === 'gattegno-chart' && <GattegnoChart mode={item.chartMode} cells={item.chartCells} />}
        {item.layout === 'vocab-table' && <VocabTable item={item} santeVocabulary={santeVocabulary} />}
        {item.santePractice && <SantePracticeView task={item.santePractice} mode={mode} number={itemLabel ?? index + 1} />}
        {item.layout === 'vocab-match' && <VocabMatch item={item} mode={mode} />}
        {item.layout === 'vocab-write' && <VocabWrite item={item} mode={mode} />}
        {item.layout === 'syllable-complete' && (
          <SyllableCompleteBlock item={item} mode={mode} />
        )}
        {item.layout === 'listen-check' && <ListenCheckBlock item={item} mode={mode} />}
        {item.layout === 'syllable-sound' && (
          <SyllableSoundBlock item={item} mode={mode} />
        )}
        {item.layout === 'mark-letter' && <MarkLetterBlock item={item} mode={mode} />}
        {item.layout === 'syllable-pronounce' && (
          <SyllablePronounceBlock item={item} />
        )}
        {item.layout === 'phrase-scramble' && (
          <PhraseScrambleBlock item={item} mode={mode} />
        )}
        {item.layout === 'determinant-fill' && (
          <DeterminantFillBlock item={item} mode={mode} />
        )}
        {item.layout === 'dictee-grid' && (
          <DicteeGridBlock item={item} mode={mode} />
        )}
        {item.layout === 'count-sound' && (
          <CountSoundBlock item={item} mode={mode} />
        )}
        {item.layout === 'read-phrases' && <ReadPhrasesBlock item={item} />}
        {item.layout === 'audio-match' && (
          <AudioMatchBlock item={item} mode={mode} />
        )}
        {item.layout === 'audio-order' && (
          <AudioOrderBlock item={item} mode={mode} />
        )}
        {item.layout === 'word-search' && (
          <WordSearchBlock item={item} mode={mode} />
        )}
        {item.layout === 'card-grid' && item.gameBoard ? (
          <CardGrid board={item.gameBoard as GameBoard} />
        ) : null}
        {item.layout === 'calligraphy' && item.calligraphy ? (
          <CalligraphyView item={item} />
        ) : null}
        {item.layout === 'count-icons' && <CountIconsBlock item={item} mode={mode} />}
        {item.layout === 'tcf' && (
          <TcfItemView
            item={item}
            mode={mode}
            tcfFormMode={tcfActiveForm}
            tcfFormModes={tcfFormModes}
            tcfPageBreakBefore={tcfPageBreakBefore}
            tcfQuestionPageBreakBefore={tcfQuestionPageBreakBefore}
            onToggleTcfQuestionPageBreak={onToggleTcfQuestionPageBreak}
            inlineTcfPageBreak={inlineTcfPageBreak}
            onSelectTcfFormAt={onSelectTcfFormAt}
            tcfFormsOnSheet={tcfFormsOnSheet}
            formulaireLetterGrid={formulaireLetterGrid}
            hideMotsBanque={hideMotsBanque}
          />
        )}
        {item.layout === 'logique' && (seriesNumber===undefined ? <LogiqueBlock item={item} mode={mode} /> : <ExerciseFrame title={numberedSeries ? String(seriesNumber) : `Série ${seriesNumber}`} className="csc-logic-series"><LogiqueBlock item={item} mode={mode}/></ExerciseFrame>)}
        {item.societeSupport && <SocieteSupportView support={item.societeSupport} mode={mode} />}
        {item.layout === 'audio-dictation' && <AudioDictationBlock item={item} mode={mode} />}
        {item.layout === 'symmetry-grid' && (item.isometry
          ? <IsometryBlock practice={item.isometry} showAnswer={mode === 'answers'} />
          : <SymmetryGridBlock item={item} mode={mode} />)}
        {item.layout === 'segment-measure' && <SegmentMeasureBlock item={item} mode={mode} />}
        {item.layout === 'metro-map' && <MetroMapBlock item={item} mode={mode} />}
        {item.menuPrices && <MenuPriceTable prices={item.menuPrices} />}
        {isProblem && <ProblemBlock mathInstructions={mathInstructions} item={item} mode={mode} draftGrid={draftGrid} showHelp={problemHelp} grouped={groupedProblem} textLevel={problemTextLevel} />}
        {item.exerciseImage?.kind === 'angles' ? <ClassificationAngleImage id={item.exerciseImage.id} /> : item.exerciseImage && (
          <img
            className="math-exercise-image"
            src={exerciseImages[`../math/media/${item.exerciseImage.kind}/${item.exerciseImage.id}.png`]}
            alt="Assemblage de six carrés"
          />
        )}
        {item.baseTen && (mixedBaseTen ? <MixedBaseTenCollection collection={item.baseTen} mode={mode} />
          : <BaseTenCollection collection={item.baseTen} />)}
        {item.shapePractice && <FundamentalShape shape={item.shapePractice} />}
        {item.lengthPractice && <FundamentalLength length={item.lengthPractice} />}
        {item.cfrGuided && <CfrGuidedView practice={item.cfrGuided} mode={mode} />}
        {item.lengthUnits && <LengthUnitComparison lengths={item.lengthUnits} mode={mode} />}
        {item.areaFigures && <AreaFigures figures={item.areaFigures} />}
        {item.solidViews && <SolidViewChoices solid={item.solidViews} />}
        {item.grammarWordVocab && <GrammarWordVocab card={item.grammarWordVocab} mode={mode} schoolStyle={schoolVocabulary} />}
        {item.grammarCoTrueFalse && item.tcf?.kind !== 'audio_cadre' && <GrammarCoTrueFalse statements={item.grammarCoTrueFalse} mode={mode}
          offset={item.grammarCoStatementOffset} breaks={tcfQuestionPageBreakBefore} onBreak={onToggleTcfQuestionPageBreak} />}
        {item.spatial && <SpatialPracticeView practice={item.spatial} mode={mode} />}
        {item.townMap && <TownMapView practice={item.townMap} mode={mode} />}
        {item.parkPerimeter && <ParkPerimeterView practice={item.parkPerimeter} mode={mode} />}
        {item.spatialReasoning && <SpatialReasoningView practice={item.spatialReasoning} mode={mode}
          showDrawingExample={showSolidDrawingExample} doublePerspective={solidViewDoublePerspective} />}
        {item.measureScale && <MeasurementScale scale={item.measureScale} />}
        {item.rulerSegment && (item.rulerSegment.unit
          ? <RulerMeasurementRow segment={item.rulerSegment} prompt={item.prompt} mode={mode} />
          : <RulerSegmentFigure segment={item.rulerSegment} />)}
        {item.conversionPractice && <ConversionPracticeVisual item={item} mode={mode} />}
        {item.rectangleMeasures && <RectangleMeasuresPractice rectangle={item.rectangleMeasures} mode={mode} />}
        {item.translationPractice && <TranslationPractice practice={item.translationPractice} mode={mode} />}
        {item.sionMap && <><RealMapFigure data={item.sionMap} mode={mode} /><RealMapQuestions data={item.sionMap} mode={mode} /></>}
        {item.numberLine && (item.numberLine.from != null
          ? <div className="relative-movement-exercise">
            <EquationRow item={item.op ? item : { ...item, op: '+' }} mode={mode} />
            <NumberLinePractice line={item.numberLine} show={mode === 'answers'} />
          </div>
          : <NumberLinePractice line={item.numberLine} />)}
        {item.relativeTemperature && <RelativeTemperature temperatures={item.relativeTemperature} show={mode === 'answers'} />}
        {item.expressionPractice && <ExpressionIllustration practice={item.expressionPractice} mode={mode} answer={item.answer} />}
        {item.functionExercise && <FunctionExerciseVisual exercise={item.functionExercise} mode={mode} />}
        {item.commonNumberLists && item.a != null && item.b != null &&
          <CommonNumberLists kind={item.commonNumberLists} a={item.a} b={item.b} answer={item.answer} mode={mode} />}
        {item.graphPractice && <TableAndGraph graph={item.graphPractice} prompt={item.prompt ?? ''} mode={mode} />}
        {item.functionPairs && <FunctionValueTable pairs={item.functionPairs} show={mode === 'answers'}
          proportionTable={item.proportionTable} />}
        {item.algebraEvaluationTable && <AlgebraEvaluationTable table={item.algebraEvaluationTable} show={mode === 'answers'} />}
        {isStackedText && item.numberLine?.from == null && !item.relativeTemperature && !item.proportionTable && !item.algebraEvaluationTable && !item.townMap && !item.parkPerimeter && item.reperageVisual?.kind !== 'position-scene' &&
          item.functionExercise?.kind !== 'table' && item.functionExercise?.kind !== 'draw' &&
          item.expressionPractice?.kind !== 'rectangle' &&
          item.conversionPractice?.kind !== 'table' &&
          !(mixedBaseTen && item.baseTen) && !item.convert && !item.graphPractice && !item.spatial && !item.spatialReasoning && !item.grammarCoTrueFalse && !item.grammarWordVocab &&
          <StackedPrompt mathInstructions={mathInstructions} item={item} mode={mode} showHelp={problemHelp} />}
        {!isProblem &&
          !isStackedText &&
          !item.bagObject && !item.illustratedArithmetic && item.layout === 'inline' &&
          (item.priorityResponse ? <PriorityResponseRow item={item} mode={mode} number={item.priorityResponse === 'rewrite' ? itemNumber : undefined} />
            : item.convert ? <ConvertRow item={item} mode={mode} aligned={alignLengthConversion} /> : <InlinePrompt item={item} mode={mode} />)}
        {isInlineDraft ? (
          <div
            className={`draft-pad draft-pad-short ${draftGrid ? 'with-grid' : 'plain'}`}
            aria-label="Zone de brouillon"
          ><FrameNumber /></div>
        ) : null}
        {mode === 'answers' && assessmentPoints && item.logistiqueAssessment?.criteria && (
          <p className="logistique-assessment-criteria">{item.logistiqueAssessment.criteria}</p>
        )}
      </ItemContent>
    </div>
  )
}, (previous, next) => {
  const keys = Object.keys(previous) as Array<keyof typeof previous>
  if (keys.length !== Object.keys(next).length ||
      keys.some(key => key !== 'item' && (!Object.hasOwn(next, key) || !Object.is(previous[key], next[key])))) return false
  if (previous.item === next.item) return true

  // Assigning editor IDs to the questions does not change their appearance.
  const { libreId: _previousId, ...before } = previous.item
  const { libreId: _nextId, ...after } = next.item
  return sameWorksheetData(before, after)
})
