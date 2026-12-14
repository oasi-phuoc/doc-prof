import { isLogistiqueDomain, isLogistiqueReferenceType } from '@/logistique/catalog'
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { OperationProgressDialog } from '@/components/OperationProgressDialog'
import { waitForExport } from './abortable-export'
import { useWorksheetImageSources, WorksheetPrintImages } from '@/components/WorksheetImage'
import { waitForGrammarPrintImages } from '@/components/grammar/print-media'
import { waitForTcfPrintImages } from '@/tcf/object-transparency'
import { waitForWorksheetDiagrams } from '@/components/math/diagram-print'
import { PeEvaluationSheet } from '@/components/tcf/PeEvaluationSheet'
import { peEvaluationsOf, type PeEvaluation } from '@/tcf/pe-evaluation'
import { isGrammarReadingType } from '@/grammaire/exercises/reading-types'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { A4Frame } from '@/components/generator/A4Frame'
import { GrammarTheoryReading } from '@/components/generator/GrammarTheoryReading'
import type { A5WorksheetPair } from '@/components/generator/sheet-format'
import { DualA5Sheet, WorksheetSheet } from '@/components/generator/WorksheetSheet'
import { InteractionCorrigeSheet, OralDescriptionCorrigeSheet } from '@/components/tcf/InteractionCorrigeSheet'
import { TranscriptionAppendixSheet } from '@/components/tcf/TranscriptionAppendixSheet'
import { interactionCorrectionPages, isOralOnlyWorksheet, oralInteractionsOf, oralRepliesOf, type InteractionTurn, type OralCorrectionExercise } from '@/tcf/interaction-lines'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { TcfRepliqueLocuteur } from '@/tcf/types'
import {
  collectWorksheetTranscriptions,
  paginateTranscriptions,
} from '@/tcf/transcriptions'
import { isOralComprehensionExercise, isProblemExercise } from '@/components/generator/page-helpers'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import type {
  CoordShape,
  ExerciseBlock,
  PreviewMode,
  WorksheetPage,
} from '@/math/types'
import type { TcfTypeReponse } from '@/tcf/types'

type PdfExportProgress = 'preparing' | 'browser-print' | { page: number; total: number }

type OralCorrectionAppendix = { exercise: OralCorrectionExercise; domain: string; afterSheet: number; activityKey: string } & (
  { kind: 'po-description' } | { kind: 'po'; speaker: TcfRepliqueLocuteur; turns: InteractionTurn[]; part: number }
)

type CorrectionAppendix = { kind: 'pe'; evaluation: PeEvaluation; afterSheet: number } | OralCorrectionAppendix

type PreviewAppendix = CorrectionAppendix | { kind: 'transcription'; index: number }

export type ResultPanelProps = {
  editCoordinates: boolean
  settingsTarget?: HTMLElement | null
  settingsBlockIndex: number
  correctionsToReview?: boolean
  printIssue?: string
  isTcf: boolean
  isGrammaireExercise?: boolean
  isTcmCfr: boolean
  isTcmCsc?: boolean
  cscAudioBusy?: boolean
  cscAudioError?: string
  downloadActiveTcmCscAudios: () => void | Promise<void>
  isSoutienFr: boolean
  isAlphabetisation: boolean
  isSoutienMots: boolean
  isSoutienCompleter: boolean
  isSoutienEcouter: boolean
  soutienKind: string | undefined
  downloadActiveTcfAudios: () => void | Promise<void>
  downloadActiveTcmCfrAudios: () => void | Promise<void>
  downloadActiveSoutienCompleterAudio: () => void | Promise<void>
  downloadActiveSoutienEcouterAudio: () => void | Promise<void>
  downloadActiveSoutienMotsAudio: () => void | Promise<void>
  downloadActiveSoutienPhrases: () => void
  preparePrint: (includesCorrections: boolean) => boolean | null
  printName?: string
  pageOverflow?: boolean
  printCorrections: boolean
  correctionFontScale: number
  documentActionsTarget: HTMLDivElement | null
  documentMode?: ReactNode
  pdfFeedbackTarget: HTMLDivElement | null
  onSaveFiche: () => void
  onOpenBook: () => void
  isCalliDomain: boolean
  isJeuxDomain: boolean
  previewFrameRef: RefObject<HTMLDivElement | null>
  seed: number
  previewWorksheets: WorksheetPage[]
  printWorksheets: WorksheetPage[]
  sheetProps: {
    mode: PreviewMode
    institutional: InstitutionalHeader
    evalMode: boolean
    documentTotalPoints: number
    pointsPerQuestion: number
    onRegenerateBlock: (targetBlock: number, half: 'left' | 'right' | undefined, page: WorksheetPage) => void
    canRegenerateBlock?: (targetBlock: number, half: 'left' | 'right' | undefined, page: WorksheetPage) => boolean
    showExerciseRefresh?: boolean
    hideChrome?: boolean
  }
  chromeProps: {
    institutional: InstitutionalHeader
    evalMode: boolean
    documentTotalPoints: number
    pointsPerQuestion: number
    hideChrome?: boolean
  }
  a5Pairs: A5WorksheetPair[] | null
  printA5Pairs: A5WorksheetPair[] | null
  repaginateMathForPrint: (limits: Readonly<Record<number, number>>) => {
    worksheets: WorksheetPage[]
    pairs: A5WorksheetPair[] | null
  }
  previewSheet: WorksheetPage | undefined
  previewSheetIndex: number
  pageExerciseBlocks: ExerciseBlock[]
  activeBlock: ExerciseBlock
  toggleDraftGrid: (itemIndex: number, targetBlock?: number) => void
  cycleOralAnswerMode: (itemIndex: number, targetBlock?: number, renderedSheet?: WorksheetPage) => void
  selectTcfForm?: (itemIndex: number, form: TcfTypeReponse, targetBlock?: number, renderedSheet?: WorksheetPage) => void
  selectTcfFormForExercise?: (form: TcfTypeReponse, targetBlock?: number, renderedSheet?: WorksheetPage) => void
  toggleFormulaireLetterGrid: (targetBlock?: number) => void
  toggleTcfPageBreak: (itemIndex: number, targetBlock?: number, sheetIndex?: number, questionModeIndex?: number, renderedSheet?: WorksheetPage) => void
  isComposer: boolean
  coordTool: string
  selectedCoordShape: CoordShape | null
  placeCoordMark: (x: number, y: number, kind: CoordShape) => void
  placeOrigin: (col: number, row: number) => void
  removeCoordMark: (x: number, y: number) => void
}

function isPqReferenceSheet(page: WorksheetPage): boolean {
  return page.domain === LOGISTIQUE_PQ_DOMAIN && page.blocks.length > 0 &&
    page.blocks.every(block => Boolean(block.document) && block.items.length === 0)
}

function hasRegularCorrection(page: WorksheetPage): boolean {
  return !isPqReferenceSheet(page) && !isOralOnlyWorksheet(page)
}

export function ResultPanel({
  editCoordinates,
  settingsTarget,
  settingsBlockIndex,
  correctionsToReview,
  printIssue,
  isTcf,
  isGrammaireExercise,
  isTcmCfr,
  isTcmCsc,
  cscAudioBusy,
  cscAudioError,
  downloadActiveTcmCscAudios,
  isSoutienFr,
  isAlphabetisation,
  isSoutienMots,
  isSoutienCompleter,
  isSoutienEcouter,
  soutienKind,
  downloadActiveTcfAudios,
  downloadActiveTcmCfrAudios,
  downloadActiveSoutienCompleterAudio,
  downloadActiveSoutienEcouterAudio,
  downloadActiveSoutienMotsAudio,
  downloadActiveSoutienPhrases,
  preparePrint,
  printName,
  pageOverflow,
  printCorrections,
  correctionFontScale,
  documentActionsTarget,
  documentMode,
  pdfFeedbackTarget,
  onSaveFiche,
  onOpenBook,
  isCalliDomain,
  isJeuxDomain,
  previewFrameRef,
  seed,
  previewWorksheets,
  printWorksheets,
  a5Pairs,
  printA5Pairs,
  repaginateMathForPrint,
  sheetProps,
  chromeProps,
  previewSheet,
  previewSheetIndex: activePreviewIndex,
  pageExerciseBlocks,
  activeBlock,
  toggleDraftGrid,
  cycleOralAnswerMode,
  selectTcfForm,
  selectTcfFormForExercise,
  toggleFormulaireLetterGrid,
  toggleTcfPageBreak,
  isComposer,
  coordTool,
  selectedCoordShape,
  placeCoordMark,
  placeOrigin,
  removeCoordMark,
}: ResultPanelProps) {
  const physicalSheets = useMemo(() => a5Pairs
    ? a5Pairs.map(({ left, right }) => [left, right].filter((sheet) => sheet !== undefined))
    : previewWorksheets.map((sheet) => [sheet]), [a5Pairs, previewWorksheets])
  const renderedSheets = useMemo(() => physicalSheets.flat(), [physicalSheets])
  const transcriptionPacks = useMemo(
    () => paginateTranscriptions(collectWorksheetTranscriptions(renderedSheets)),
    [renderedSheets],
  )
  const hasDomainAudio = renderedSheets.some((sheet) =>
    (sheet.domain === 'santé' || sheet.domain === 'société' || sheet.domain === 'vie-scolaire') && sheet.blocks.some((block) => block.corrigeAudios?.length),
  )
  const showTcfAudioDownload = isTcf || Boolean(isGrammaireExercise) || hasDomainAudio
  const unavailableLogistique = renderedSheets.some((sheet) =>
    isLogistiqueDomain(sheet.domain) && sheet.blocks.some((block) => block.bankQuestionCap === 0 && !block.items.length),
  )
  const unavailableActivity = Boolean(previewSheet?.blocks.length && previewSheet.blocks.every(
    (block) => block.items.length === 0 && !block.document,
  ))
  const unavailableDocument = unavailableLogistique || renderedSheets.every((sheet) =>
    sheet.blocks.every((block) => block.items.length === 0 && !block.document),
  )
  const logisticsReferenceOnly = renderedSheets.length > 0 && renderedSheets.every((sheet) =>
    isLogistiqueDomain(sheet.domain) && sheet.blocks.every((block) => isLogistiqueReferenceType(block.exerciseType)),
  )
  const physicalPageCount = printA5Pairs?.length ?? printWorksheets.length
  const acmOnly = previewWorksheets.length > 0 && previewWorksheets.every((sheet) => sheet.domain === 'acm')
  const mathStudyOnly = printWorksheets.length > 0 && printWorksheets.every(({ domain, items }) =>
    (domain === 'algèbre' || domain === 'géométrie') && items.length > 0 &&
    items.every(({ mathTheory, layout }) => Boolean(mathTheory) || layout === 'glossary'),
  )
  const grammarReadingOnly = printWorksheets.length > 0 && printWorksheets.every(({ items }) =>
    items.length > 0 && items.every(({ grammarStudy, theoryBlock }) => grammarStudy?.strict && theoryBlock?.kind !== 'practice'),
  )
  const pqReferencesOnly = renderedSheets.length > 0 && renderedSheets.every(isPqReferenceSheet)
  const hasCorrections = !isCalliDomain && !isJeuxDomain && !logisticsReferenceOnly && !acmOnly && !mathStudyOnly && !grammarReadingOnly && !pqReferencesOnly
  const correctionFollow = useMemo(() => {
    const pages = new Map<string, CorrectionAppendix>()
    physicalSheets.forEach((sheets, afterSheet) => {
      for (const sheet of sheets) {
        for (const evaluation of peEvaluationsOf(sheet)) {
          pages.set(`pe:${evaluation.id}:${evaluation.title}`, { kind: 'pe', evaluation, afterSheet })
        }
        for (const { key: activityKey, exercise } of oralInteractionsOf(sheet)) {
          const descriptionKey = `po-description:${activityKey}`
          if (pages.has(descriptionKey)) continue
          const common = { exercise, domain: sheet.domain, afterSheet, activityKey }
          pages.set(descriptionKey, { ...common, kind: 'po-description' })
          const roles = [...new Set(oralRepliesOf(exercise).map(({ locuteur }) => locuteur))]
          for (const speaker of roles) {
            const key = `po:${activityKey}:${speaker}`
            interactionCorrectionPages(exercise, speaker, true, correctionFontScale).forEach((turns, part) =>
              pages.set(`${key}:${part}`, { ...common, kind: 'po', speaker, turns, part }))
          }
        }
      }
    })
    return [...pages.values()]
  }, [physicalSheets, correctionFontScale])
  const previewCorrections = useMemo(() => {
    if (sheetProps.mode !== 'answers') return null
    const groups: PreviewAppendix[][] = physicalSheets.map(() => [])
    const lastPageByExercise = new Map<number, number>()
    physicalSheets.forEach((sheets, index) => {
      for (const sheet of sheets) {
        for (const block of sheet.blocks) lastPageByExercise.set(block.exerciseIndex, index)
      }
    })
    transcriptionPacks.forEach(([entry], index) => {
      if (!entry) return
      const afterSheet = lastPageByExercise.get(entry.exerciseNo)
      if (afterSheet !== undefined) groups[afterSheet]?.push({ kind: 'transcription', index })
    })
    for (const appendix of correctionFollow) {
      groups[appendix.afterSheet]?.push(appendix)
    }
    let pageNumber = 1
    return groups.map((appendices) => {
      const group = { pageNumber, appendices }
      pageNumber += 1 + appendices.length
      return group
    })
  }, [sheetProps.mode, physicalSheets, transcriptionPacks, correctionFollow])
  const corrigeTotalPages = physicalSheets.length + correctionFollow.length + transcriptionPacks.length
  const [printCapture, setPrintCapture] = useState<ReactNode>(null)
  const printRoot = useRef<HTMLDivElement>(null)
  const printTask = useRef<AbortController | null>(null)
  const [pdfProgress, setPdfProgress] = useState<PdfExportProgress | null>(null)
  const [pdfDownloads, setPdfDownloads] = useState<Array<{ name: string; url: string }>>([])
  useEffect(() => () => printTask.current?.abort(), [])
  useEffect(() => () => {
    for (const file of pdfDownloads) URL.revokeObjectURL(file.url)
  }, [pdfDownloads])
  const imageSources = useWorksheetImageSources()
  const includeCorrections = printCorrections && hasCorrections
  const printLabel = includeCorrections ? 'Imprimer la fiche et le corrigé' : 'Imprimer la fiche'
  const activePreview = previewWorksheets[activePreviewIndex]
  const activeConfig = activePreview?.configIndex ?? activePreviewIndex
  /** Feuilles physiques du bouton de page (principale, puis sauts de page). */
  const pageGroup = previewWorksheets
    .map((sheet, index) => ({ sheet, index }))
    .filter(({ sheet, index }) => (sheet.configIndex ?? index) === activeConfig)
  const a5Group = a5Pairs?.map((pair, index) => ({ pair, index }))
    .filter(({ pair }) => pair.configIndex === activeConfig)
  const grammarTheoryItems = pageGroup.flatMap(({ sheet }) => sheet.items.filter(item => item.grammarTheoryFalc))
  const showCardStack = activePreview?.domain === 'jeux' && pageGroup.length > 1 && !a5Pairs
  const showPageStack = a5Group ? a5Group.length > 1 : showCardStack || pageGroup.some(({ sheet }) => sheet.isContinuation)
  const previewScrollRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    previewScrollRef.current?.scrollTo({ top: 0 })
  }, [activeConfig])
  useLayoutEffect(() => {
    const container = previewScrollRef.current
    const frame = previewFrameRef.current
    if (!showCardStack || !container || !frame || container.scrollHeight <= container.clientHeight) return
    const inset = parseFloat(getComputedStyle(container).paddingTop)
    container.scrollTop += frame.getBoundingClientRect().top - container.getBoundingClientRect().top - inset
  }, [showCardStack, activePreviewIndex, previewFrameRef])
  const showAppendices = (a5Group ?? pageGroup).some(({ index }) => Boolean(previewCorrections?.[index]?.appendices.length))
  const previewStackClass = showPageStack || showAppendices ? ' is-page-stack' : ''
  const coordEdit = editCoordinates
      ? {
          selectedKind: selectedCoordShape,
          placingOrigin: isComposer && coordTool === 'origin',
          onPlace: placeCoordMark,
          onPlaceOrigin: placeOrigin,
          onRemove: removeCoordMark,
        }
      : undefined
  const renderEditableSheet = (sheet: WorksheetPage, index: number) => (
    <WorksheetSheet
      page={sheet}
      pageNumber={previewCorrections?.[index]?.pageNumber ?? index + 1}
      sheetIndex={index + 1}
      total={previewCorrections ? corrigeTotalPages : previewWorksheets.length}
      settingsTarget={settingsTarget}
      settingsBlockIndex={settingsBlockIndex}
      interactiveDraftGrids={pageExerciseBlocks.some((block) => isProblemExercise(block.exerciseType))}
      onToggleDraftGrid={toggleDraftGrid}
      interactiveOralModes={isOralComprehensionExercise(activeBlock.exerciseType)}
      onCycleOralAnswerMode={(itemIndex, block) => cycleOralAnswerMode(itemIndex, block, sheet)}
      interactiveTcfOptions={
        isTcf || sheet.domain === 'santé' || sheet.domain === 'société' || sheet.domain === 'vie-scolaire' || (Boolean(isGrammaireExercise) && activeBlock.tcfExercise == null)
      }
      interactiveTcfPageBreaks={
        sheet.domain === 'grammaire' || sheet.domain === 'société' || sheet.domain === 'vie-scolaire' || sheet.domain === 'santé' || isLogistiqueDomain(sheet.domain) || isTcf ||
        pageExerciseBlocks.some(
          (block) =>
            block.grammarPresentation==='document-set' || block.grammarPresentation==='scenario-set' ||
            isGrammarReadingType(block.exerciseType) ||
            isGrammarTheoryType(block.exerciseType) ||
            isGrammaireTheoryType(block.exerciseType) ||
            block.exerciseType === 'tcm-cfr-ex28',
        )
      }
      onSelectTcfForm={selectTcfForm}
      onSelectTcfFormForExercise={selectTcfFormForExercise}
      onToggleFormulaireLetterGrid={toggleFormulaireLetterGrid}
      onToggleTcfPageBreak={(itemIndex, block, question, renderedSheet) =>
        toggleTcfPageBreak(itemIndex, block, index, question, renderedSheet)}
      coordEdit={(sheet.configIndex ?? index) === activeConfig ? coordEdit : undefined}
      {...sheetProps}
    />
  )

  function renderOralAppendix(appendix: OralCorrectionAppendix, pageNumber: number, total: number) {
    const props = { exercise: appendix.exercise, domain: appendix.domain, pageNumber, totalPages: total,
      reference: chromeProps.institutional.reference, hideChrome: chromeProps.hideChrome }
    if (appendix.kind === 'po-description') return <OralDescriptionCorrigeSheet key={`${appendix.activityKey}:description`} {...props} />
    return <InteractionCorrigeSheet
      key={`${appendix.activityKey}:${appendix.speaker}:${appendix.part}`}
      {...props}
      speaker={appendix.speaker}
      turns={appendix.turns}
      continuation={appendix.part > 0}
    />
  }

  function renderPreviewAppendices(index: number) {
    const group = previewCorrections?.[index]
    return group?.appendices.map((appendix, offset) => (
      <A4Frame key={`appendix-${index}-${offset}`}>
        {appendix.kind === 'transcription' ? (
          <TranscriptionAppendixSheet
            entries={transcriptionPacks[appendix.index]!}
            pageNumber={group.pageNumber + offset + 1}
            totalPages={corrigeTotalPages}
            institutional={chromeProps.institutional}
            appendixIndex={appendix.index + 1}
            appendixTotal={transcriptionPacks.length}
          />
        ) : appendix.kind === 'pe' ? (
          <PeEvaluationSheet evaluation={appendix.evaluation} />
        ) : renderOralAppendix(appendix, group.pageNumber + offset + 1, corrigeTotalPages)}
      </A4Frame>
    ))
  }

  function renderPrintSheets(withCorrections: boolean, style?: CSSProperties,
    worksheets = printWorksheets, pairs = printA5Pairs) {
    const total = pairs?.length ?? worksheets.length
    const regularCorrectionCount = pairs
      ? pairs.filter(({ left, right }) => [left, right].some(page => page && hasRegularCorrection(page))).length
      : worksheets.filter(hasRegularCorrection).length
    const correctionTotal = regularCorrectionCount + correctionFollow.length + transcriptionPacks.length
    const correctionByExercise = new Map<string, OralCorrectionAppendix[]>()
    for (const appendix of correctionFollow) {
      if (appendix.kind === 'pe') continue
      const existing = correctionByExercise.get(appendix.activityKey) ?? []
      existing.push(appendix)
      correctionByExercise.set(appendix.activityKey, existing)
    }
    let answerPageNumber = 0
    const printOralAppendices = (sheets: (WorksheetPage | undefined)[]) => sheets.flatMap((sheet) => {
      if (!sheet) return []
      return oralInteractionsOf(sheet).flatMap(({ key }) => {
        const appendices = correctionByExercise.get(key) ?? []
        correctionByExercise.delete(key)
        return appendices.map(appendix => renderOralAppendix(appendix, ++answerPageNumber, correctionTotal))
      })
    })
    return (
      <div ref={printRoot} className="sheet-stage print-only-sheets" style={style} aria-hidden>
        {pairs
          ? pairs.map(({ left, right }, index) => (
              <DualA5Sheet
                key={`print-student-a5-${seed}-${index}`}
                leftPage={left}
                rightPage={right}
                pageNumber={index + 1}
                sheetIndex={index + 1}
                total={total}
                {...chromeProps}
                mode="student"
              />
            ))
          : worksheets.map((page, index) => (
              <WorksheetSheet
                key={`print-student-${page.exerciseType}-${seed}-${index}`}
                page={page}
                pageNumber={index + 1}
                sheetIndex={index + 1}
                total={total}
                {...chromeProps}
                mode="student"
              />
            ))}
        {withCorrections ? (
          <>
            {pairs
              ? pairs.map(({ left, right }, index) => {
                  const regularCorrection = [left, right].some(page => page && hasRegularCorrection(page))
                  const pageNumber = regularCorrection ? ++answerPageNumber : 0
                  return <Fragment key={`print-answers-a5-${seed}-${index}`}>
                    {regularCorrection && <DualA5Sheet leftPage={left} rightPage={right} pageNumber={pageNumber}
                      sheetIndex={style ? pageNumber : total + pageNumber} total={correctionTotal}
                      {...chromeProps} mode="answers" />}
                    {printOralAppendices([left, right])}
                  </Fragment>
                })
              : worksheets.map((page, index) => {
                  const regularCorrection = hasRegularCorrection(page)
                  const pageNumber = regularCorrection ? ++answerPageNumber : 0
                  return <Fragment key={`print-answers-${page.exerciseType}-${seed}-${index}`}>
                    {regularCorrection && <WorksheetSheet page={page} pageNumber={pageNumber}
                      sheetIndex={style ? pageNumber : total + pageNumber} total={correctionTotal}
                      {...chromeProps} mode="answers" />}
                    {printOralAppendices([page])}
                  </Fragment>
                })}
            {correctionFollow.flatMap((page, i) => page.kind === 'pe'
              ? [<PeEvaluationSheet key={`print-pe-${page.evaluation.id}-${i}`} evaluation={page.evaluation} />]
              : [])}
            {transcriptionPacks.map((entries, i) => (
              <TranscriptionAppendixSheet
                key={`print-transcription-${i}`}
                entries={entries}
                pageNumber={regularCorrectionCount + correctionFollow.length + i + 1}
                totalPages={correctionTotal}
                institutional={chromeProps.institutional}
                appendixIndex={i + 1}
                appendixTotal={transcriptionPacks.length}
              />
            ))}
          </>
        ) : null}
      </div>
    )
  }

  const printSheets = useMemo(() =>
    <WorksheetPrintImages sources={imageSources}>
      {renderPrintSheets(includeCorrections && !correctionsToReview)}
    </WorksheetPrintImages>,
  [imageSources, includeCorrections, correctionsToReview, printWorksheets, printA5Pairs,
    correctionFollow, transcriptionPacks, chromeProps, seed])

  async function printCurrentRevision() {
    if (printTask.current) return
    const withCorrections = preparePrint(includeCorrections)
    if (withCorrections === null) return
    const task = new AbortController()
    printTask.current = task
    const hasThematicStudy = printWorksheets.some(({ domain, items }) =>
      (domain === 'algèbre' || domain === 'géométrie') && items.some(({ mathTheory }) => mathTheory) ||
      domain === 'grammaire' && items.some(({ grammarStudy }) => grammarStudy))
    const computed = getComputedStyle((hasThematicStudy ? printRoot.current : null) ?? document.documentElement)
    const style = Object.fromEntries(Array.from(computed).filter((name) => name.startsWith('--')).map((name) =>
      [name, computed.getPropertyValue(name)]))
    if (printRoot.current) style['--tcf-object-background'] = getComputedStyle(printRoot.current).getPropertyValue('--tcf-object-background')
    flushSync(() => {
      setPdfDownloads([])
      setPdfProgress('preparing')
    })
    try {
      const limits: Record<number, number> = {}
      let worksheets = printWorksheets
      let pairs = printA5Pairs
      const capture = () => {
        flushSync(() => setPrintCapture(
          <WorksheetPrintImages sources={imageSources}>
            {renderPrintSheets(withCorrections, style, worksheets, pairs)}
          </WorksheetPrintImages>,
        ))
        const root = printRoot.current
        if (!root) throw new Error('Les pages de la fiche sont indisponibles.')
        return root
      }
      const pdf = await waitForExport(import('./worksheet-pdf').catch(() => undefined), task.signal)
      task.signal.throwIfAborted()
      if (!pdf) {
        const root = capture()
        setPdfProgress('browser-print')
        await waitForExport(Promise.all([
          document.fonts.ready, waitForGrammarPrintImages(root), waitForWorksheetDiagrams(root), waitForTcfPrintImages(root),
        ]), task.signal)
        task.signal.throwIfAborted()
        window.print()
        return
      }
      const { createWorksheetPdfs, MathPdfPagination, worksheetPdfBaseName } = pdf
      const name = worksheetPdfBaseName(printName, chromeProps.institutional.documentTitle, printWorksheets[0]?.title)
      let files: Awaited<ReturnType<typeof createWorksheetPdfs>>
      while (true) {
        task.signal.throwIfAborted()
        const root = capture()
        try {
          files = await createWorksheetPdfs(root, pairs?.length ?? worksheets.length, name, task.signal, (page, total) =>
            setPdfProgress({ page, total }))
          break
        } catch (error) {
          if (!(error instanceof MathPdfPagination)) throw error
          const smaller = Object.entries(error.limits).filter(([index, limit]) => limit < (limits[Number(index)] ?? Infinity))
          if (!smaller.length) throw error
          Object.assign(limits, Object.fromEntries(smaller))
          const next = repaginateMathForPrint(limits)
          worksheets = next.worksheets
          pairs = next.pairs
        }
      }
      task.signal.throwIfAborted()
      const downloads = files.map(file => ({ name: file.name, url: URL.createObjectURL(file.blob) }))
      setPdfDownloads(downloads)
      for (const file of downloads) {
        const link = document.createElement('a')
        link.href = file.url
        link.download = file.name
        document.body.appendChild(link)
        link.click()
        link.remove()
      }
    } catch (error) {
      if (!task.signal.aborted) {
        window.alert(error instanceof Error ? error.message : 'Les PDF de la fiche n’ont pas pu être préparés.')
      }
    } finally {
      printTask.current = null
      setPrintCapture(null)
      setPdfProgress(null)
    }
  }

  return (
          <section className="result-panel" id="activity-preview" aria-labelledby="activity-preview-title" tabIndex={-1}>
            {createPortal(
              <OperationProgressDialog title="Export PDF" progressLabel="Progression de l’export PDF"
                progress={typeof pdfProgress === 'object' && pdfProgress ? {
                  label: `Préparation des PDF… ${pdfProgress.page} sur ${pdfProgress.total} pages`,
                  value: pdfProgress.page, max: pdfProgress.total,
                } : pdfProgress ? {
                  label: pdfProgress === 'browser-print' ? 'Ouverture de l’impression du navigateur…' : 'Préparation des PDF…',
                } : null}
                onCancel={() => printTask.current?.abort()} />,
              document.body,
            )}
            {documentActionsTarget && createPortal(
              <>
                <button
                  className="print-chip is-icon"
                  type="button"
                  onClick={onSaveFiche}
                  disabled={unavailableDocument}
                  aria-label="Enregistrer"
                  title="Enregistrer"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                    <path
                      fill="currentColor"
                      d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7l-4-4zm-5 16a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM15 5v4H7V5h8z"
                    />
                  </svg>
                </button>
                <button
                  className="print-chip is-icon is-generate"
                  type="button"
                  onClick={printCurrentRevision}
                  disabled={unavailableDocument || pdfProgress !== null}
                  aria-busy={pdfProgress !== null}
                  aria-label={printLabel}
                  data-mobile-label={includeCorrections ? 'PDF fiche et corrigé' : 'PDF de la fiche'}
                  title={printLabel}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                    <path
                      fill="currentColor"
                    d="M18 3H6v4h12V3zm1 6H5a3 3 0 0 0-3 3v5h4v4h12v-4h4v-5a3 3 0 0 0-3-3zm-3 11H8v-5h8v5zm3-7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"
                  />
                </svg>
                </button>
                {showTcfAudioDownload ||
                isTcmCfr ||
                isTcmCsc ||
                ((isSoutienFr || isAlphabetisation) &&
                  (isSoutienMots || isSoutienCompleter || isSoutienEcouter)) ? (
                  <button
                    className="print-chip is-icon is-generate"
                    type="button"
                    onClick={() =>
                      void (showTcfAudioDownload
                        ? downloadActiveTcfAudios()
                        : isTcmCsc
                          ? downloadActiveTcmCscAudios()
                        : isTcmCfr
                          ? downloadActiveTcmCfrAudios()
                          : isSoutienCompleter
                            ? downloadActiveSoutienCompleterAudio()
                            : isSoutienEcouter
                              ? downloadActiveSoutienEcouterAudio()
                              : downloadActiveSoutienMotsAudio())
                    }
                    aria-label="Télécharger tous les audios de la fiche"
                    disabled={!!isTcmCsc && cscAudioBusy}
                    aria-busy={!!isTcmCsc && cscAudioBusy}
                    title={
                      showTcfAudioDownload
                        ? 'Télécharger les pistes groupées (consignes + audios)'
                        : isTcmCsc
                          ? 'Télécharger les audios CSC : nombres, calculs et nombres à entourer'
                        : isTcmCfr
                          ? 'Télécharger les audios (nombres et multiplications)'
                          : isSoutienCompleter
                            ? 'Télécharger l’audio (Écoutez et complétez + mots, 6 s)'
                            : isSoutienEcouter
                              ? soutienKind === 'syllabe-son' ||
                                soutienKind === 'syllabe-son-qr'
                                ? 'Télécharger l’audio (syllabe du son + Numéro + mots, 6 s)'
                                : soutienKind === 'lettres-phrase'
                                  ? 'Télécharger l’audio (phrases + Numéro, 6 s)'
                                  : 'Télécharger l’audio (consigne + Numéro + mots, 6 s)'
                              : 'Télécharger l’audio (consigne + mots, 6 s)'
                    }
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                      <path
                        fill="currentColor"
                        d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 6 0v-4a3 3 0 0 0-4-2.83V12a7 7 0 0 1 14 0v-.83A3 3 0 0 0 15 14v4a3 3 0 0 0 6 0v-6a9 9 0 0 0-9-9zM5 14a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0zm12 0a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0z"
                      />
                    </svg>
                  </button>
                ) : null}
                {isSoutienFr &&
                (soutienKind === 'lettres-phrase' ||
                  soutienKind === 'determinants' ||
                  soutienKind === 'compter' ||
                  soutienKind === 'lire') ? (
                  <button
                    className="print-chip is-icon is-generate"
                    type="button"
                    onClick={downloadActiveSoutienPhrases}
                    aria-label="Télécharger les phrases (JSON)"
                    title={
                      soutienKind === 'lettres-phrase'
                        ? 'Télécharger les phrases type 9 (JSON à corriger)'
                        : soutienKind === 'determinants'
                          ? 'Télécharger les phrases type 10 (JSON à corriger)'
                          : soutienKind === 'compter'
                            ? 'Télécharger les phrases type 12 (JSON à corriger)'
                            : 'Télécharger les phrases type 14 (JSON à corriger)'
                    }
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                      <path
                        fill="currentColor"
                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L18.5 9H15zM8 13h8v2H8v-2zm0 4h8v2H8v-2z"
                      />
                    </svg>
                  </button>
                ) : null}
                {isAlphabetisation || isSoutienFr ? (
                  <button
                    className="print-chip is-icon is-generate"
                    type="button"
                    onClick={onOpenBook}
                    aria-label={isAlphabetisation ? 'Générer le livre alphabétisation' : 'Générer le livre soutien'}
                    title={isAlphabetisation ? 'Générer le livre alphabétisation' : 'Générer le livre soutien'}
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                      <path
                        fill="currentColor"
                        d="M5 4.5A2.5 2.5 0 0 1 7.5 2H12v18H7.5A2.5 2.5 0 0 0 5 22.5v-18zM19 4.5A2.5 2.5 0 0 0 16.5 2H12v18h4.5a2.5 2.5 0 0 1 2.5 2.5v-18z"
                      />
                    </svg>
                  </button>
                ) : null}
              </>,
              documentActionsTarget,
            )}
            {pdfFeedbackTarget && pdfDownloads.length > 0 && createPortal(
              <p className="no-print">
                {pdfDownloads.map((file, index) => (
                  <Fragment key={file.name}>
                    {index > 0 && ' · '}
                    <a className="text-link" href={file.url} download={file.name}>{file.name}</a>
                  </Fragment>
                ))}
              </p>,
              pdfFeedbackTarget,
            )}
            <div className="result-head workspace-panel-head">
              <h2 id="activity-preview-title">Aperçu de la fiche</h2>
              {documentMode}
            </div>
            <div className="result-panel-meta no-print">
              <div className="result-panel-status">
                {unavailableLogistique ? <h3>Contenu à compléter.</h3>
                  : unavailableActivity ? <h3>Aucun contenu disponible pour cette activité.</h3>
                  : printIssue ? <h3>La fiche est incomplète.</h3> : null}
                {printIssue ? <p role="status">{printIssue}</p>
                  : correctionsToReview && <p role="status">Corrigé à vérifier</p>}
                {pageOverflow && <p role="status">
                  Le contenu dépasse de la feuille. Réduisez le nombre de questions ou ajoutez une page.
                </p>}
                {isTcmCsc && cscAudioBusy && <p role="status">Préparation des audios CSC…</p>}
                {isTcmCsc && cscAudioError && <p role="alert">{cscAudioError}</p>}
              </div>
            </div>
            {grammarTheoryItems.length > 0 && <GrammarTheoryReading key={activeConfig} items={grammarTheoryItems} mode={sheetProps.mode} />}
            <div ref={previewScrollRef} className="sheet-preview-wrap no-print-nav"
              role="region" aria-label="Défilement de l’aperçu" tabIndex={0}>
              <div className="sheet-preview-cluster">
                <div className={`sheet-preview-row${previewStackClass}`}>
                  <div className={`sheet-stage${a5Pairs ? ' is-a5-double' : ''}${previewStackClass}`}>
                    {a5Group ? a5Group.map(({ pair: { left, right }, index }, stackIndex) => {
                      const domain = (left ?? right)?.domain
                      return (
                        <Fragment key={`a5-${activeConfig}-${seed}-${stackIndex}`}>
                          <A4Frame
                            ref={stackIndex === 0 ? previewFrameRef : undefined}
                            className="is-landscape">
                            <DualA5Sheet
                              leftPage={left}
                              rightPage={right}
                              pageNumber={previewCorrections?.[index]?.pageNumber ?? index + 1}
                              sheetIndex={index + 1}
                              total={previewCorrections ? corrigeTotalPages : a5Pairs?.length ?? physicalPageCount}
                              settingsTarget={settingsTarget}
                              settingsBlockIndex={settingsBlockIndex}
                              interactiveDraftGrids={pageExerciseBlocks.some((block) => isProblemExercise(block.exerciseType))}
                              onToggleDraftGrid={toggleDraftGrid}
                              interactiveOralModes={isOralComprehensionExercise(activeBlock.exerciseType)}
                              onCycleOralAnswerMode={cycleOralAnswerMode}
                              interactiveTcfOptions={isTcf || left?.domain === 'santé' || right?.domain === 'santé' ||
                                left?.domain === 'société' || right?.domain === 'société' ||
                                left?.domain === 'vie-scolaire' || right?.domain === 'vie-scolaire' ||
                                (Boolean(isGrammaireExercise) && activeBlock.tcfExercise == null)}
                              interactiveTcfPageBreaks={domain === 'grammaire' || domain === 'société' || domain === 'vie-scolaire' || domain === 'santé' || (domain != null && isLogistiqueDomain(domain)) ||
                                isTcf || pageExerciseBlocks.some((block) => block.grammarPresentation === 'document-set' ||
                                  block.grammarPresentation === 'scenario-set' || isGrammarReadingType(block.exerciseType) ||
                                  block.exerciseType === 'tcm-cfr-ex28')}
                              onSelectTcfForm={selectTcfForm}
                              onSelectTcfFormForExercise={selectTcfFormForExercise}
                              onToggleFormulaireLetterGrid={toggleFormulaireLetterGrid}
                              onToggleTcfPageBreak={(itemIndex, block, question, sheet) =>
                                toggleTcfPageBreak(itemIndex, block, undefined, question, sheet)}
                              {...sheetProps}
                            />
                          </A4Frame>
                          {renderPreviewAppendices(index)}
                        </Fragment>
                      )
                    }) : showPageStack ? (
                      pageGroup.map(({ sheet, index }, stackIdx) => (
                        <Fragment key={`page-stack-${activeConfig}-${sheet.exerciseType}-${seed}-${stackIdx}`}>
                          <A4Frame
                            ref={(showCardStack ? index === activePreviewIndex : stackIdx === 0) ? previewFrameRef : undefined}
                            className={sheet.cePosterLandscape ? 'is-landscape' : undefined}
                          >
                            {renderEditableSheet(sheet, index)}
                          </A4Frame>
                          {renderPreviewAppendices(index)}
                        </Fragment>
                      ))
                    ) : (
                      <>
                        <A4Frame
                          ref={previewFrameRef}
                          className={previewSheet?.cePosterLandscape ? 'is-landscape' : undefined}
                          key={`${previewSheet?.exerciseType}-${seed}-${activeConfig}-${pageExerciseBlocks.length}`}
                        >
                          {previewSheet ? renderEditableSheet(previewSheet, activePreviewIndex) : null}
                        </A4Frame>
                        {renderPreviewAppendices(activePreviewIndex)}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            {printCapture ?? (printIssue ? <div className="sheet-stage print-only-sheets" aria-hidden>
              <section className="worksheet-sheet sheet-odd"><p>{printIssue}</p></section>
            </div> : printSheets)}
          </section>

  )
}
