import { studentFolios, isFleGuide } from '@/fle/folio'
import { fleSourceDomain, isFleDomain } from '@/fle/domains'
import type { WorksheetSheetProps } from './WorksheetSheet'
import { isLogistiqueDomain, isLogistiqueReferenceType } from '@/logistique/catalog'
import { Fragment, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefCallback, type RefObject } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { OperationProgressDialog } from '@/components/OperationProgressDialog'
import { waitForProgressPaint } from './progress-paint'
import { waitForExport } from './abortable-export'
import { useWorksheetImageSources } from '@/components/WorksheetImage'
import { waitForGrammarPrintImages } from '@/components/grammar/print-media'
import { waitForTcfPrintImages } from '@/tcf/object-transparency'
import { waitForWorksheetDiagrams } from '@/components/math/diagram-print'
import { PeEvaluationSheet } from '@/components/tcf/PeEvaluationSheet'
import { isGrammarReadingType } from '@/grammaire/exercises/reading-types'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { A4Frame } from '@/components/generator/A4Frame'
import { GrammarTheoryReading } from '@/components/generator/GrammarTheoryReading'
import { a5PairsAtConfig, type A5WorksheetPair } from '@/components/generator/sheet-format'
import { worksheetSheetsAtConfig } from './sheet-items'
import { DualA5Sheet, WorksheetSheet } from '@/components/generator/WorksheetSheet'
import { TranscriptionAppendixSheet } from '@/components/tcf/TranscriptionAppendixSheet'
import {
  isPqReferenceSheet,
  renderCorrectionAppendix,
  worksheetCorrectionAppendices,
  WorksheetPrintDocument,
  type CorrectionAppendix,
  type WorksheetPrintChrome,
  type WorksheetPrintRevision,
} from './WorksheetPrintDocument'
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

type PreviewAppendix = CorrectionAppendix | { kind: 'transcription'; index: number }

function isCurriculumSheet(sheet?: WorksheetPage) {
  return sheet && ['santé', 'société', 'vie-scolaire'].includes(
    fleSourceDomain(sheet.domain, sheet.blocks[0]?.exerciseType ?? sheet.exerciseType),
  )
}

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
  preparePrint: (includesCorrections: boolean, correctionsOnly: boolean) => boolean | null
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
  observePreview: RefCallback<HTMLDivElement>
  seed: number
  previewWorksheets: WorksheetPage[]
  printWorksheets: WorksheetPage[]
  sheetProps: Pick<WorksheetSheetProps, 'onOpenExerciseLayout' | 'onMoveExercise' | 'exerciseMoveOptions'> & {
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
  chromeProps: WorksheetPrintChrome
  a5Pairs: A5WorksheetPair[] | null
  printA5Pairs: A5WorksheetPair[] | null
  repaginateMathForPrint: (limits: Readonly<Record<number, number>>) => {
    worksheets: WorksheetPage[]
    pairs: A5WorksheetPair[] | null
  }
  previewSheet: WorksheetPage | undefined
  previewSheetIndex: number
  pageExerciseBlocks: readonly ExerciseBlock[]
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
  observePreview,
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
  const folios = useMemo(()=>studentFolios(physicalSheets),[physicalSheets])
  const renderedSheets = useMemo(() => physicalSheets.flat(), [physicalSheets])
  const hasDomainAudio = useMemo(() => renderedSheets.some((sheet) =>
    isCurriculumSheet(sheet) && sheet.blocks.some((block) => block.corrigeAudios?.length),
  ), [renderedSheets])
  const showTcfAudioDownload = isTcf || Boolean(isGrammaireExercise) || hasDomainAudio
  const unavailableActivity = Boolean(previewSheet?.blocks.length && previewSheet.blocks.every(
    (block) => block.items.length === 0 && !block.document,
  ))
  const { unavailableLogistique, unavailableDocument } = useMemo(() => {
    const unavailableLogistique = renderedSheets.some(sheet => isLogistiqueDomain(sheet.domain) &&
      sheet.blocks.some(block => block.bankQuestionCap === 0 && !block.items.length))
    return {
      unavailableLogistique,
      unavailableDocument: unavailableLogistique ||
        renderedSheets.every(sheet => sheet.blocks.every(block => block.items.length === 0 && !block.document)),
    }
  }, [renderedSheets])
  const physicalPageCount = printA5Pairs?.length ?? printWorksheets.length
  const documentHasCorrections = useMemo(() => {
    const onlyReferences = renderedSheets.length > 0 && (renderedSheets.every(isPqReferenceSheet) ||
      renderedSheets.every(sheet => isLogistiqueDomain(sheet.domain) &&
        sheet.blocks.every(block => isLogistiqueReferenceType(block.exerciseType) && !block.items[0]?.logistiqueWorkshopPage)))
    const acmOnly = previewWorksheets.length > 0 && previewWorksheets.every(sheet => sheet.domain === 'acm')
    const mathStudyOnly = printWorksheets.length > 0 && printWorksheets.every(({ domain, items }) =>
      (domain === 'algèbre' || domain === 'géométrie') && items.length > 0 &&
      items.every(({ mathTheory, layout }) => Boolean(mathTheory) || layout === 'glossary'))
    const grammarReadingOnly = printWorksheets.length > 0 && printWorksheets.every(({ items }) =>
      items.length > 0 && items.every(({ grammarStudy, theoryBlock }) => grammarStudy?.strict && theoryBlock?.kind !== 'practice'))
    return !onlyReferences && !acmOnly && !mathStudyOnly && !grammarReadingOnly
  }, [renderedSheets, previewWorksheets, printWorksheets])
  const hasCorrections = !isCalliDomain && !isJeuxDomain && documentHasCorrections
  const previewAppendices = sheetProps.mode === 'answers'
    ? worksheetCorrectionAppendices(previewWorksheets, a5Pairs, correctionFontScale) : undefined
  const previewCorrections = useMemo(() => {
    if (!previewAppendices) return null
    const { correctionFollow, transcriptionPacks } = previewAppendices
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
  }, [physicalSheets, previewAppendices])
  const corrigeTotalPages = physicalSheets.length +
    (previewAppendices ? previewAppendices.correctionFollow.length + previewAppendices.transcriptionPacks.length : 0)
  const [printCapture, setPrintCapture] = useState<{ revision: WorksheetPrintRevision; style: CSSProperties } | null>(null)
  const [nativePrinting, setNativePrinting] = useState(false)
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
  const printRevision = useMemo<WorksheetPrintRevision>(() => ({
    worksheets: printWorksheets, pairs: printA5Pairs, chromeProps, imageSources, fontScale: correctionFontScale,
    withCorrections: includeCorrections && !correctionsToReview, seed, issue: printIssue,
  }), [printWorksheets, printA5Pairs, chromeProps, imageSources, correctionFontScale, includeCorrections,
    correctionsToReview, seed, printIssue])
  const deferredPrintRevision = useDeferredValue<WorksheetPrintRevision | null>(printRevision, null)
  const renderedPrintRevision = printCapture?.revision ?? (nativePrinting ? printRevision : deferredPrintRevision)

  useLayoutEffect(() => {
    const media = window.matchMedia('print')
    const syncMedia = () => setNativePrinting(media.matches)
    const beforePrint = () => {
      // The browser can start pagination before a pending background render commits.
      flushSync(() => setNativePrinting(true))
    }
    syncMedia()
    window.addEventListener('beforeprint', beforePrint)
    window.addEventListener('afterprint', syncMedia)
    media.addEventListener('change', syncMedia)
    return () => {
      window.removeEventListener('beforeprint', beforePrint)
      window.removeEventListener('afterprint', syncMedia)
      media.removeEventListener('change', syncMedia)
    }
  }, [])

  const exportDialog = useRef<HTMLDialogElement>(null)
  const canChoosePdf = hasCorrections && !correctionsToReview && !printIssue && printWorksheets.some(page => !isFleGuide(page))
  const activePreview = previewWorksheets[activePreviewIndex]
  const activeConfig = activePreview?.configIndex ?? activePreviewIndex
  /** Feuilles physiques du bouton de page (principale, puis sauts de page). */
  const pageGroup = worksheetSheetsAtConfig(previewWorksheets, activeConfig)
  const a5Group = a5Pairs ? a5PairsAtConfig(a5Pairs, activeConfig) : undefined
  const grammarTheoryItems = pageGroup.flatMap(({ sheet }) => sheet.items.filter(item => item.grammarTheoryFalc))
  const showCardStack = activePreview?.domain === 'jeux' && pageGroup.length > 1 && !a5Pairs
  const showPageStack = a5Group ? a5Group.length > 1 : showCardStack || pageGroup.some(({ sheet }) => sheet.isContinuation)
  const a4Pages = showPageStack ? pageGroup : [{ sheet: previewSheet, index: activePreviewIndex }]
  const firstA4Index = pageGroup[0]?.index ?? activePreviewIndex
  const previewContentKey = `${activeConfig}-${seed}`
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
  const callbacks = { toggleDraftGrid, cycleOralAnswerMode, selectTcfForm, selectTcfFormForExercise,
    toggleFormulaireLetterGrid, toggleTcfPageBreak, regenerateBlock: sheetProps.onRegenerateBlock }
  const committedCallbacks = useRef(callbacks)
  useLayoutEffect(() => { committedCallbacks.current = callbacks })
  const hasFormSelection = Boolean(selectTcfForm)
  const hasExerciseFormSelection = Boolean(selectTcfFormForExercise)
  const previewActions = useMemo(() => ({
    onToggleDraftGrid: (...args: Parameters<ResultPanelProps['toggleDraftGrid']>) => committedCallbacks.current.toggleDraftGrid(...args),
    onCycleOralAnswerMode: (...args: Parameters<ResultPanelProps['cycleOralAnswerMode']>) => committedCallbacks.current.cycleOralAnswerMode(...args),
    onSelectTcfForm: hasFormSelection ? (...args: Parameters<NonNullable<ResultPanelProps['selectTcfForm']>>) =>
      committedCallbacks.current.selectTcfForm?.(...args) : undefined,
    onSelectTcfFormForExercise: hasExerciseFormSelection ? (...args: Parameters<NonNullable<ResultPanelProps['selectTcfFormForExercise']>>) =>
      committedCallbacks.current.selectTcfFormForExercise?.(...args) : undefined,
    onToggleFormulaireLetterGrid: (block: number) => committedCallbacks.current.toggleFormulaireLetterGrid(block),
    onToggleTcfPageBreak: (item: number, block: number, question: number | undefined, sheet: WorksheetPage) =>
      committedCallbacks.current.toggleTcfPageBreak(item, block, undefined, question, sheet),
    onRegenerateBlock: (...args: Parameters<ResultPanelProps['sheetProps']['onRegenerateBlock']>) =>
      committedCallbacks.current.regenerateBlock(...args),
  }), [hasFormSelection, hasExerciseFormSelection])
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
      pageNumber={(previewCorrections?.[index]?.pageNumber ?? index + 1) - (folios.offsets[index] ?? 0)}
      sheetIndex={index + 1}
      total={(previewCorrections ? corrigeTotalPages : previewWorksheets.length) - folios.count}
      settingsTarget={settingsTarget}
      settingsBlockIndex={settingsBlockIndex}
      interactiveDraftGrids={pageExerciseBlocks.some((block) => isProblemExercise(block.exerciseType))}
      interactiveOralModes={isOralComprehensionExercise(activeBlock.exerciseType)}
      interactiveTcfOptions={
        isTcf || isFleDomain(sheet.domain) || isCurriculumSheet(sheet) || (Boolean(isGrammaireExercise) && activeBlock.tcfExercise == null)
      }
      interactiveTcfPageBreaks={
        isFleDomain(sheet.domain) || sheet.domain === 'grammaire' || sheet.domain === 'société' || sheet.domain === 'vie-scolaire' || sheet.domain === 'santé' || isLogistiqueDomain(sheet.domain) || isTcf ||
        pageExerciseBlocks.some(
          (block) =>
            block.grammarPresentation==='document-set' || block.grammarPresentation==='scenario-set' ||
            isGrammarReadingType(block.exerciseType) ||
            isGrammarTheoryType(block.exerciseType) ||
            isGrammaireTheoryType(block.exerciseType),
        )
      }
      coordEdit={(sheet.configIndex ?? index) === activeConfig ? coordEdit : undefined}
      {...sheetProps}
      {...previewActions}
    />
  )

  function renderPreviewAppendices(index: number) {
    const group = previewCorrections?.[index]
    if (!group || !previewAppendices) return null
    const { transcriptionPacks } = previewAppendices
    return group.appendices.map((appendix, offset) => (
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
        ) : renderCorrectionAppendix(appendix, group.pageNumber + offset + 1, corrigeTotalPages, chromeProps)}
      </A4Frame>
    ))
  }

  function requestPdf() {
    if (!canChoosePdf) {
      void printCurrentRevision(includeCorrections ? 'both' : 'student')
      return
    }
    const dialog = exportDialog.current!
    dialog.querySelector('form')?.reset()
    dialog.showModal()
    dialog.querySelector<HTMLInputElement>('input:checked')?.focus()
  }

  async function printCurrentRevision(selection: 'student' | 'answers' | 'both') {
    if (printTask.current) return
    const correctionsOnly = selection === 'answers'
    const withCorrections = preparePrint(selection !== 'student', correctionsOnly)
    if (withCorrections === null || (correctionsOnly && !withCorrections)) return
    const task = new AbortController()
    printTask.current = task
    const hasThematicStudy = printWorksheets.some(({ domain, items }) =>
      (domain === 'algèbre' || domain === 'géométrie') && items.some(({ mathTheory }) => mathTheory) ||
      domain === 'grammaire' && items.some(({ grammarStudy }) => grammarStudy))
    const computed = getComputedStyle((hasThematicStudy || printWorksheets.some(p=>isFleDomain(p.domain)) ? printRoot.current : null) ?? document.documentElement)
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
        flushSync(() => setPrintCapture({
          style,
          revision: { ...printRevision, worksheets, pairs, withCorrections, correctionsOnly, issue: undefined },
        }))
        const root = printRoot.current
        if (!root) throw new Error('Les pages de la fiche sont indisponibles.')
        return root
      }
      // Le dialogue apparaît avant de construire les feuilles d’impression,
      // même lorsque le module d’export est déjà en mémoire.
      const [pdf] = await waitForExport(Promise.all([
        import('./worksheet-pdf').catch(() => undefined), waitForProgressPaint(),
      ]), task.signal)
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
      const firstStudent = printWorksheets.find(p=>!isFleGuide(p))
      const firstItem = firstStudent?.items[0]
      const name = worksheetPdfBaseName(printName, chromeProps.institutional.documentTitle,
        firstItem?.flePage?.dossier ? firstItem.prompt : firstStudent?.title)
      let files: Awaited<ReturnType<typeof createWorksheetPdfs>>
      while (true) {
        task.signal.throwIfAborted()
        const root = capture()
        try {
          const students = pairs?.length ?? worksheets.filter(p=>!isFleGuide(p)).length
          files = await createWorksheetPdfs(root, correctionsOnly ? 0 : students || worksheets.length, students ? name : name + '_GUIDE', task.signal, (page, total) =>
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
              <dialog ref={exportDialog} className="operation-progress-dialog export-choice no-print" aria-label="Exporter en PDF">
                <form onSubmit={event => {
                  event.preventDefault()
                  const selection = new FormData(event.currentTarget).get('document')
                  if (selection === 'student' || selection === 'answers' || selection === 'both') {
                    exportDialog.current?.close()
                    void printCurrentRevision(selection)
                  }
                }}>
                  <h2>Exporter en PDF</h2>
                  <fieldset>
                    <legend>Quels documents veux-tu télécharger ?</legend>
                    <label><input type="radio" name="document" value="student" defaultChecked={!includeCorrections}/>Fiche élève seule</label>
                    <label><input type="radio" name="document" value="answers"/>Corrigé seul</label>
                    <label><input type="radio" name="document" value="both" defaultChecked={includeCorrections}/>Les deux (2 PDF séparés)</label>
                  </fieldset>
                  <div className="export-actions">
                    <button type="button" className="button" onClick={() => exportDialog.current?.close()}>Annuler</button>
                    <button type="submit" className="button primary">Exporter</button>
                  </div>
                </form>
              </dialog>,
              document.body,
            )}
            {createPortal(
              <OperationProgressDialog animated title="Export PDF" progressLabel="Progression de l’export PDF"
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
                  onClick={requestPdf}
                  aria-haspopup={canChoosePdf ? 'dialog' : undefined}
                  disabled={unavailableDocument || pdfProgress !== null}
                  aria-busy={pdfProgress !== null}
                  aria-label="Exporter en PDF"
                  data-mobile-label="Exporter en PDF"
                  title="Exporter en PDF"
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
                  <div ref={observePreview} className={`sheet-stage${a5Pairs ? ' is-a5-double' : ''}${previewStackClass}`}>
                    {a5Group ? a5Group.map(({ pair: { left, right }, index }, stackIndex) => {
                      const domain = (left ?? right)?.domain
                      return (
                        <Fragment key={`a5-${stackIndex}`}>
                          <A4Frame
                            ref={stackIndex === 0 ? previewFrameRef : undefined}
                            className="is-landscape">
                            <DualA5Sheet
                              key={previewContentKey}
                              leftPage={left}
                              rightPage={right}
                              pageNumber={(previewCorrections?.[index]?.pageNumber ?? index + 1) - (folios.offsets[index] ?? 0)}
                              sheetIndex={index + 1}
                              total={(previewCorrections ? corrigeTotalPages : a5Pairs?.length ?? physicalPageCount) - folios.count}
                              settingsTarget={settingsTarget}
                              settingsBlockIndex={settingsBlockIndex}
                              interactiveDraftGrids={pageExerciseBlocks.some((block) => isProblemExercise(block.exerciseType))}
                              interactiveOralModes={isOralComprehensionExercise(activeBlock.exerciseType)}
                              interactiveTcfOptions={isTcf || isFleDomain(left?.domain) || isFleDomain(right?.domain) || isCurriculumSheet(left) || isCurriculumSheet(right) ||
                                (Boolean(isGrammaireExercise) && activeBlock.tcfExercise == null)}
                              interactiveTcfPageBreaks={isFleDomain(domain) || domain === 'grammaire' || domain === 'société' || domain === 'vie-scolaire' || domain === 'santé' || (domain != null && isLogistiqueDomain(domain)) ||
                                isTcf || pageExerciseBlocks.some((block) => block.grammarPresentation === 'document-set' ||
                                  block.grammarPresentation === 'scenario-set' || isGrammarReadingType(block.exerciseType))}
                              {...sheetProps}
                              {...previewActions}
                            />
                          </A4Frame>
                          {renderPreviewAppendices(index)}
                        </Fragment>
                      )
                    }) : a4Pages.map(({ sheet, index }, stackIndex) => (
                      <Fragment key={`a4-${index - firstA4Index}`}>
                        <A4Frame
                          ref={(showCardStack ? index === activePreviewIndex : stackIndex === 0) ? previewFrameRef : undefined}
                          className={sheet?.cePosterLandscape ? 'is-landscape' : undefined}
                        >
                          {sheet ? <Fragment key={previewContentKey}>{renderEditableSheet(sheet, index)}</Fragment> : null}
                        </A4Frame>
                        {renderPreviewAppendices(index)}
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div ref={printRoot} className="sheet-stage print-only-sheets" style={printCapture?.style} aria-hidden>
              {renderedPrintRevision && <WorksheetPrintDocument revision={renderedPrintRevision} exporting={Boolean(printCapture)} />}
            </div>
          </section>

  )
}
