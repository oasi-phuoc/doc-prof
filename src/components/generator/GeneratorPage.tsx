import { LoadingScreen } from '@/components/LoadingScreen'
import { isFleGuide } from '@/fle/folio'
import { selectionFor } from './fle-selection'
import { stepId } from '@/fle/dossier/worksheet'
import { fleSourceDomain, isFleDomain } from '@/fle/domains'
import { mergeActivityLayout } from '@/math/activity-spacing'
import { WorksheetMarginsFields } from './WorksheetMarginsFields'
import type { WorksheetSettingsScope } from './FreeNumberControls'
import { GeneratorMobileToolbar, useGeneratorMobile } from './GeneratorMobileToolbar'
import { moveActivity } from './activity-order'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import { previewTarget, type PreviewEdit } from './preview-edit'
import type { ActivitySection } from './ActivitySections'
import { PlayCurrentContext, sessionKey, openCurrent } from '@/interactive/figaro/current'
import { GeneratorWorkspace } from './GeneratorWorkspace'
import { LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { isLogistiqueDomain, logistiqueType } from '@/logistique/catalog'
import { logistiqueDocumentTitle } from '@/logistique/generate'
import { worksheetOutputStatus } from './worksheet-output-status'
import { OperationProgressDialog } from '@/components/OperationProgressDialog'
import { matchesGeneration, useWorksheetGeneration } from './useWorksheetGeneration'
import { GrammarCurriculumError } from '@/grammaire/curriculum/types'
import { linkedGrammarTheoryIds } from '@/grammaire/exercises/catalog-exercises'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { WorksheetImageProvider } from '@/components/WorksheetImage'
import {
  lazy, startTransition, Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { flushSync } from 'react-dom'
import {
  ACCESS_DOMAIN_OPTIONS,
  initialGeneratorDomain,
  domainsForAccount,
  readAccessAccount,
} from '@/access'
import { SheetChromeSettings, SheetSettings, TopbarTools, WorksheetCorrectionButton, type SheetSettingsProps } from '@/components/generator/TopbarTools'
import { FooterFields } from '@/components/generator/FooterSidePanel'
import { Header } from '@/components/generator/Header'
import { LibreActivityEditor } from '@/components/generator/LibreActivityEditor'
import { LibrePanelHeader, SettingsPanel, WorksheetActions, type ActivityOptionsMenu } from '@/components/generator/SettingsPanel'
import { ResultPanel } from '@/components/generator/ResultPanel'
import { FormesPalette } from '@/components/generator/FormesPalette'
import { contrastOnTheme, DEFAULT_TCF_OBJECT_BACKGROUND, readThemeColor, theorySectionColors } from '@/components/generator/theme'
import { applyBaseFontSize, DEFAULT_BASE_FONT_SIZE, readBaseFontSize } from '@/components/generator/typography'
import {
  applySheetChrome,
  isTestSheetDomain,
  readPageBorder,
  readSheetMargin,
  storePageBorder,
  storeSheetMargin,
} from '@/components/generator/page-border'
import { applySheetFont, readSheetFont } from '@/components/generator/sheet-font'
import {
  isA5DoubleFormat,
  pageForA5Half,
  pairA5Worksheets,
  type SheetFormat,
} from '@/components/generator/sheet-format'
import { blockItemsForConfig, tcfExerciseOnConfig, worksheetIndexAt, worksheetLocationAt, type WorksheetLocation } from '@/components/generator/sheet-items'
import {
  ALPHA_SOUTIEN_REFERENCE,
  isAlphaSoutienDomain,
} from '@/components/math/PrintDocumentChrome'
import {
  sheetTotalPoints as computeSheetTotalPoints,
  typeMenuChoicesForBlock,
} from '@/components/generator/generator-derived'
import { deriveBlockContext } from '@/components/generator/generator-block-context'
import { fleMeasure } from '@/fle/entrainement/pagination'
import { useQuestionsOverflow } from '@/components/generator/useQuestionsOverflow'
import { usesWorksheetPageLimit, worksheetExceedsPageLimit } from '@/components/generator/worksheet-overflow'
import { santeReadingBank } from '@/sante/reading'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { schoolPageBreaks } from '@/vie-scolaire/generate'
import { useGeneratorAudio } from '@/components/generator/useGeneratorAudio'
import { useGenerateActions } from '@/components/generator/useGenerateActions'
import { useCoordEditing } from '@/components/generator/useCoordEditing'
import { TransformationEditor } from '@/components/generator/libre/TransformationEditor'
import { arithmeticActivityId, worksheetActivityIds } from '@/components/generator/libre/flat-items'
import { isCalculationProfile, isFigureMeasureProfile, isTcfLiveProfile, isWordListProfile, liveEditorProfile, usesIndependentHalves } from '@/components/generator/libre/profiles'
import { readSpacingPreferences, spacingPreferenceKey } from '@/components/generator/libre/preferences'
import { canRerollGrammarSelection, generateGrammarSelection } from '@/grammaire/curriculum/generate'
import { DraftRecovery } from '@/components/generator/libre/DraftRecovery'
import { useLibreDraft } from '@/components/generator/libre/useLibreDraft'
import { useLibreHistory } from '@/components/generator/libre/useLibreHistory'
import type { LibreRevision } from '@/components/generator/libre/history'
import { usePageConfig } from '@/components/generator/usePageConfig'
import { usePageNavigation, type WorksheetPlan } from '@/components/generator/usePageNavigation'
import { readingSeries } from '@/components/generator/reading-series'
import {
  DEFAULT_INSTITUTIONAL,
  currentSheetDate,
  type InstitutionalHeader,
} from '@/components/math/PrintDocumentChrome'
import { defaultPage, exerciseTypeById, topicsForDomain } from '@/math/catalog'
import { isAdditionActivity } from '@/fiches/full-access'
import { joinCalliLines } from '@/calligraphie/defaults'
import type { VocabWordEntry } from '@/francais/vocab-learn'
import { createFiche, updateFiche } from '@/fiches/api'
import { readSessionUser } from '@/fiches/session'
import { buildFicheRecipe, readStagedFiche, rememberFicheOnHistory, stageFicheNavigation, UNAVAILABLE_GRAMMAR_NOTICE } from '@/fiches/recipe'
import { markMathAssessmentCopy, mathAssessmentBlockGroups, mathAssessmentFormat, moveAssessmentPages, moveMathAssessmentBlock, moveMathAssessmentPage } from '@/tpm/assessment'
import { frenchAssessmentFormat, markFrenchAssessmentCopy } from '@/tcf/assessment'
import { resolveTcfExercise, withEditableTcfPoints } from '@/tcf/generate'
import type { BookRequest } from '@/livres/BookStudio'
import { worksheetActivityCanContinue, buildWorksheets } from '@/math/generate'
import { sameActivityInput, sameMathPaginationInputs, sameWorksheetData, worksheetBuildCache } from '@/math/worksheet-build-cache'
import { usesMathAutoPagination, type AlgebraPageMetrics } from '@/math/worksheet-math-pagination'
import {
  blockFromPage,
  exerciseStartIndex,
  pageAsConfig,
  pageBlocks,
  replacePageBlock,
  setPageBlock,
} from '@/math/page-model'
import { createRng, randomSeed } from '@/math/rng'
import type {
  CoordShape,
  ExerciseBlock,
  PageConfig,
  WorksheetPage,
  WorksheetMargins,
  PreviewMode,
} from '@/math/types'

const BookStudio = lazy(() => import('@/livres/BookStudio').then(m => ({ default: m.BookStudio })))
const FleExerciseDialog = lazy(() => import('./FleExerciseDialog').then(m => ({ default: m.FleExerciseDialog })))
const WorksheetExerciseDialog = lazy(() => import('./WorksheetExerciseDialog').then(m => ({ default: m.WorksheetExerciseDialog })))
const SaveFicheDialog = lazy(() => import('@/components/generator/SaveFicheDialog').then(m => ({ default: m.SaveFicheDialog })))

export function GeneratorPage({
  onLogout,
}: {
  onLogout: () => void
}) {
  const accessAccount = readAccessAccount()
  const draftOwner = readSessionUser()?.id
  const allowedDomains = useMemo(() => domainsForAccount(accessAccount), [accessAccount])
  const [stagedFiche] = useState(readStagedFiche)
  const openedFiche = stagedFiche === 'unavailable-grammar' ? null : stagedFiche
  const [initial] = useState(() => defaultPage(initialGeneratorDomain(allowedDomains)))
  const [initialSeries] = useState(() => openedFiche ? null : readingSeries(initial.domain))
  const [pages, setPages] = useState<PageConfig[]>(() => openedFiche?.recipe.pages ?? initialSeries?.pages ?? [{
    ...initial, ...readSpacingPreferences(spacingPreferenceKey(draftOwner, initial.domain, initial.exerciseType, 'a4-portrait')),
  }])
  const initialDomain = openedFiche?.recipe.pages[0]?.domain ?? initial.domain
  const [sheetSelection, setSheetSelection] = useState<WorksheetLocation | number>(() => ({
    configIndex: openedFiche?.activity?.pageIndex ?? 0,
    offset: 0,
  }))
  const [blockIndex, setBlockIndex] = useState(() => openedFiche?.activity?.blockIndex ?? 0)
  const [editableHalf, setEditableHalf] = useState<'left' | 'right'>('left')
  const [mode, setMode] = useState<PreviewMode>('student')
  const [institutional, setInstitutional] = useState<InstitutionalHeader>(() => {
    const domain = pages[0]?.domain ?? initialDomain
    const defaults = { ...DEFAULT_INSTITUTIONAL, sheetDate: currentSheetDate(),
      ...(isFleDomain(domain) ? { course: 'Français' } : {}),
      ...(isLogistiqueDomain(domain) || domain === LOGISTIQUE_PQ_DOMAIN ? { course: 'Logistique' } : {}) }
    if (openedFiche) return { ...defaults, ...openedFiche.recipe.institutional }
    if (initialSeries) return { ...defaults, course: 'Français', documentTitle: initialSeries.title }
    return defaults
  })
  const [evalMode, setEvalMode] = useState(() => openedFiche?.recipe.evalMode ?? (initialDomain === LOGISTIQUE_EVALUATION_DOMAIN))
  const mathAssessment = useMemo(() => mathAssessmentFormat(pages, evalMode), [pages, evalMode])
  const fixedMathAssessment = mathAssessment?.custom === false
  const frenchAssessment = useMemo(() => frenchAssessmentFormat(pages, evalMode), [pages, evalMode])
  const assessment = mathAssessment ?? frenchAssessment
  const frenchAssessmentStatus: 'custom' | 'standard' | null = frenchAssessment ? frenchAssessment.custom ? 'custom' : 'standard' : null
  const [pointsPerQuestion, setPointsPerQuestion] = useState(
    () => openedFiche?.recipe.pointsPerQuestion ?? 1,
  )
  const [seed, setSeed] = useState(() => openedFiche?.recipe.seed ?? randomSeed())
  const [selectedCoordShape, setSelectedCoordShape] = useState<CoordShape | null>('triangle')
  const [themeColor, setThemeColor] = useState(readThemeColor)
  const [tcfObjectBackground, setTcfObjectBackground] = useState<string>(() => openedFiche?.recipe.tcfObjectBackground ?? DEFAULT_TCF_OBJECT_BACKGROUND)
  const [fontSizes, setFontSizes] = useState(() => ({default:readBaseFontSize(),csc:readBaseFontSize('tcm-csc'),cfr:readBaseFontSize('tcm-cfr')}))
  const [sheetFont, setSheetFont] = useState(() => openedFiche?.recipe.sheetFont ?? readSheetFont())
  useEffect(() => { applySheetFont(sheetFont, false) }, [sheetFont])
  const [preferredSheetFormat, setSheetFormat] = useState<SheetFormat>(
    () => openedFiche?.recipe.sheetFormat ?? 'a4-portrait',
  )
  const portraitOnly = pages.some(({ domain }) => domain === LOGISTIQUE_PQ_DOMAIN || isFleDomain(domain))
  const sheetFormat = portraitOnly ? 'a4-portrait' : preferredSheetFormat
  const independentLogistique = pages[0]?.domain === LOGISTIQUE_EVALUATION_DOMAIN
  const doubleA5 = isA5DoubleFormat(sheetFormat)
  const [hideChrome, setHideChrome] = useState(
    () => openedFiche?.recipe.hideChrome ?? false,
  )
  const [printCorrections, setPrintCorrections] = useState(
    () => openedFiche?.recipe.printCorrections ?? true,
  )
  const [pageBorder, setPageBorder] = useState(() => readPageBorder(initialDomain))
  const [sheetMargin, setSheetMargin] = useState(() => readSheetMargin(initialDomain))
  useLayoutEffect(() => {
    applySheetChrome(pageBorder, sheetMargin)
    return () => {
      document.documentElement.classList.remove('has-page-border', 'is-margin-facing', 'is-margin-symmetric')
    }
  }, [pageBorder, sheetMargin])
  const [imageOverrides, setImageOverrides] = useState<Record<string, string>>(() => openedFiche?.recipe.imageOverrides ?? {})
  const theoryColors = theorySectionColors(themeColor)
  const isMobile = useGeneratorMobile()
  const [mobileStructureTarget, setMobileStructureTarget] = useState<HTMLDivElement | null>(null)
  const [libreView, setLibreView] = useState<'editor' | 'preview'>('editor')
  const [worksheetSettingsTarget, setWorksheetSettingsTarget] = useState<HTMLDivElement | null>(null)
  const [documentActionsTarget, setDocumentActionsTarget] = useState<HTMLDivElement | null>(null)
  const [pdfFeedbackTarget, setPdfFeedbackTarget] = useState<HTMLDivElement | null>(null)
  const [activitySection, setActivitySection] = useState<ActivitySection>('exercise')
  const [previewEdit, setPreviewEdit] = useState<PreviewEdit>()
  const [choice, setChoice] = useState<WorksheetPlan | { kind: 'fle', menu: NonNullable<ReturnType<typeof selectionFor>> }>()
  const [activityOptionsMenu, setActivityOptionsMenu] = useState<ActivityOptionsMenu | null>(null)
  const layoutTriggerRef = useRef<HTMLElement | null>(null)
  const [exerciseNotice, setExerciseNotice] = useState('')
  const editorFocusRef = useRef<HTMLElement | null>(null)
  const changeLibreView = (view: 'editor' | 'preview') => {
    if (view === libreView && !activityOptionsMenu) return
    layoutTriggerRef.current = null
    setActivityOptionsMenu(null)
    setLibreView(view)
    requestAnimationFrame(() => {
      const panel = document.getElementById(view === 'editor' ? 'activity-editor' : 'activity-preview')
      const lastField = editorFocusRef.current
      if (view === 'editor' && lastField && panel?.contains(lastField) && lastField.getClientRects().length) {
        lastField.focus({ preventScroll: true })
      } else {
        panel?.focus({ preventScroll: true })
      }
    })
  }
  function changeActivityOptions(next: ActivityOptionsMenu | null) {
    if (isMobile && next) setLibreView('editor')
    setActivityOptionsMenu(next)
    if (next === null && layoutTriggerRef.current) {
      const trigger = layoutTriggerRef.current
      layoutTriggerRef.current = null
      if (isMobile) setLibreView('preview')
      requestAnimationFrame(() => { if (trigger.isConnected) trigger.focus({ preventScroll: true }) })
      return
    }
    if (isMobile && next === null && activityOptionsMenu) {
      requestAnimationFrame(() => {
        const field = editorFocusRef.current
        if (field?.getClientRects().length) field.focus({ preventScroll: true })
        else document.querySelector<HTMLElement>('.generator-mobile-menu-button')?.focus({ preventScroll: true })
      })
    }
  }
  const [ficheRef, setFicheRef] = useState<{ id: string; name: string } | null>(() =>
    openedFiche?.id ? { id: openedFiche.id, name: openedFiche.name } : null,
  )
  const [saveOpen, setSaveOpen] = useState(false)
  const copyingAssessment = useRef(false)
  const [transientFields, setTransientFields] = useState<Record<string, string>>({})
  function writeTransientField(key: string, text: string | null) {
    setTransientFields((current) => {
      if (text === null) {
        if (!Object.hasOwn(current, key)) return current
        const next = { ...current }
        delete next[key]
        return next
      }
      return current[key] === text ? current : { ...current, [key]: text }
    })
  }
  const [bookRequest, setBookRequest] = useState<BookRequest | null>(null)
  const previewFrameRef = useRef<HTMLDivElement>(null)

  const applyThemeColor = (color: string) => {
    setThemeColor(color)
  }

  const changeFontSize = (size: number) => {
    const value=applyBaseFontSize(size,true,activePage.domain)
    setFontSizes(current=>({...current,[activePage.domain==='tcm-csc'?'csc':activePage.domain==='tcm-cfr'?'cfr':'default']:value}))
  }
  const mathLayoutKey = useMemo(() => ({}), [
    seed, sheetFormat, hideChrome, fontSizes, sheetFont, sheetMargin, pageBorder, institutional, mode, evalMode,
  ])
  const editedConfig = typeof sheetSelection === 'number' ? undefined : sheetSelection.configIndex
  type Measured<T> = { key: object; pages: Record<number, { config: PageConfig; value: T }> }
  const [mathPageLimits, setMathPageLimits] = useState<Measured<number>>()
  const [algebraLayout, setAlgebraLayout] = useState<Measured<AlgebraPageMetrics>>()
  const metricsFor = <T,>(measured: Measured<T> | undefined) => {
    if (measured?.key !== mathLayoutKey) return undefined
    const entries = Object.entries(measured.pages).filter(([index, entry]) => {
      const position = Number(index)
      const config = pages[position]
      return config && (config === entry.config || position === editedConfig && sameMathPaginationInputs(entry.config, config))
    })
    return entries.length ? Object.fromEntries(entries.map(([index, entry]) => [index, entry.value])) : undefined
  }
  const mathMaxItemsByConfig = useMemo(() => metricsFor(mathPageLimits), [mathPageLimits, mathLayoutKey, pages, editedConfig])
  const algebraMetricsByConfig = useMemo(() => metricsFor(algebraLayout), [algebraLayout, mathLayoutKey, pages, editedConfig])
  const recordMathOverflow = useCallback((index: number, limit: number) => {
    const config = pages[index]
    if (!config) return
    setMathPageLimits(current => {
      const entries = current?.key === mathLayoutKey ? current.pages : {}
      const previous = entries[index]
      if (previous?.config === config && previous.value <= limit) return current
      return { key: mathLayoutKey, pages: { ...entries, [index]: { config, value: limit } } }
    })
  }, [mathLayoutKey, pages])
  const confirmMathPageLimit = useCallback((index: number, fitsLikeBefore: boolean) => {
    const config = pages[index]
    if (!config) return
    setMathPageLimits(current => {
      const previous = current?.pages[index]
      if (current?.key !== mathLayoutKey || !previous || previous.config === config ||
          !sameMathPaginationInputs(previous.config, config)) return current
      const entries = { ...current.pages }
      if (fitsLikeBefore) entries[index] = { config, value: previous.value }
      else delete entries[index]
      return { key: mathLayoutKey, pages: entries }
    })
  }, [mathLayoutKey, pages])
  const recordAlgebraMetrics = useCallback((index: number, measured: AlgebraPageMetrics) => {
    const config = pages[index]
    if (!config) return
    setAlgebraLayout(current => {
      const entries = current?.key === mathLayoutKey ? current.pages : {}
      const entry = entries[index]
      const previous = entry && (entry.config === config || sameMathPaginationInputs(entry.config, config)) ? entry.value : undefined
      // Préserver les rangées déjà mesurées quand elles passent sur une autre feuille.
      const blocks = { ...previous?.blocks }
      for (const [id, block] of Object.entries(measured.blocks)) {
        const index = Number(id)
        const prior = blocks[index]
        blocks[index] = { ...prior, ...block, rows: { ...prior?.rows, ...block.rows } }
      }
      const value = { ...previous, ...measured, blocks }
      return entry?.config === config && sameWorksheetData(previous, value) ? current
        : { key: mathLayoutKey, pages: { ...entries, [index]: { config, value } } }
    })
  }, [mathLayoutKey, pages])
  const logisticsLayout = useMemo(() => ({
    measureFle: fleMeasure(institutional,evalMode,hideChrome,isA5DoubleFormat(sheetFormat)),
    a5: isA5DoubleFormat(sheetFormat),
    hideChrome,
    fontScale: fontSizes.default / DEFAULT_BASE_FONT_SIZE,
    evaluation: evalMode,
    mathMaxItemsByConfig,
    algebraMetricsByConfig,
  }), [sheetFormat, institutional, hideChrome, fontSizes.default, evalMode, mathMaxItemsByConfig, algebraMetricsByConfig])
  const [buildCaches] = useState(() => ({
    main: worksheetBuildCache(), preview: worksheetBuildCache(), left: worksheetBuildCache(), right: worksheetBuildCache(),
  }))
  const generation = useWorksheetGeneration(preferredSheetFormat, logisticsLayout, pointsPerQuestion, buildCaches)
  const prepared = matchesGeneration(generation.prepared, pages, seed, pointsPerQuestion, logisticsLayout) ? generation.prepared : undefined
  const worksheets = useMemo(() => prepared?.sheets ??
    buildWorksheets(pages, seed, pointsPerQuestion, logisticsLayout, buildCaches.main),
  [prepared, pages, seed, pointsPerQuestion, logisticsLayout, buildCaches])
  const sheetLocation = useMemo(() => typeof sheetSelection === 'number'
    ? worksheetLocationAt(worksheets, sheetSelection) : sheetSelection, [worksheets, sheetSelection])
  const safeSheetIndex = worksheetIndexAt(worksheets, sheetLocation)
  const activeSheet = worksheets[safeSheetIndex]
  const pageIndex = activeSheet?.configIndex ?? Math.min(safeSheetIndex, Math.max(0, pages.length - 1))
  const activePage = pages[pageIndex] ?? pages[0]!
  const currentWorksheets = useRef(worksheets)
  useLayoutEffect(() => { currentWorksheets.current = worksheets }, [worksheets])
  const setSheetIndex = useCallback((index: number) => {
    setSheetSelection(worksheetLocationAt(currentWorksheets.current, index))
  }, [])
  const selectConfigPage = (configIndex: number) => setSheetSelection({ configIndex, offset: 0 })
  useLayoutEffect(() => {
    if (typeof sheetSelection === 'number') setSheetSelection(sheetLocation)
  }, [sheetSelection, sheetLocation])
  const [libreSnapshot, setLibreSnapshot] = useState<PageConfig[] | null>(
    () => openedFiche?.recipe.libreMode ? openedFiche.recipe.libreSnapshot : null,
  )
  const revision = useMemo<LibreRevision>(() => ({
    pages, seed, institutional, evalMode, pointsPerQuestion, libreSnapshot,
    sheetFormat, sheetFont, hideChrome, printCorrections, imageOverrides, tcfObjectBackground,
  }), [
    pages, seed, institutional, evalMode, pointsPerQuestion, libreSnapshot,
    sheetFormat, sheetFont, hideChrome, printCorrections, imageOverrides, tcfObjectBackground,
  ])
  function restoreRevision(previous: LibreRevision) {
    setPages(previous.pages)
    setSeed(previous.seed)
    setInstitutional(previous.institutional)
    setEvalMode(previous.evalMode)
    setPointsPerQuestion(previous.pointsPerQuestion)
    setLibreSnapshot(previous.libreSnapshot)
    if (previous.sheetFormat) setSheetFormat(previous.sheetFormat)
    if (previous.sheetFont) setSheetFont(previous.sheetFont)
    setTcfObjectBackground(previous.tcfObjectBackground ?? DEFAULT_TCF_OBJECT_BACKGROUND)
    setHideChrome(previous.hideChrome ?? false)
    setPrintCorrections(previous.printCorrections ?? true)
    setImageOverrides(previous.imageOverrides ?? {})
  }
  const libreHistory = useLibreHistory(revision, true, restoreRevision)
  const draftSnapshot = useMemo(() => ({
    revision, libreMode: true, previewMode: mode, sheetIndex: safeSheetIndex, sheetLocation, blockIndex, fields: transientFields, fiche: ficheRef,
  }), [revision, mode, safeSheetIndex, sheetLocation, blockIndex, transientFields, ficheRef])
  const libreDraft = useLibreDraft({
    owner: draftOwner,
    savedId: ficheRef?.id,
    allowedDomains,
    snapshot: draftSnapshot,
    restore: (next) => {
      libreHistory.clearHistory()
      restoreRevision(next.revision)
      setLibreView('editor')
      if (next.previewMode !== undefined) setMode(next.previewMode)
      setSheetSelection(next.sheetLocation ?? next.sheetIndex)
      setBlockIndex(next.blockIndex)
      setTransientFields(next.fields)
      setFicheRef(next.fiche ?? null)
    },
  })
  const chromeFamily = isTestSheetDomain(activePage.domain) ? 'test' : 'other'
  useLayoutEffect(() => {
    setPageBorder(readPageBorder(activePage.domain))
    setSheetMargin(readSheetMargin(activePage.domain))
  }, [chromeFamily, activePage.domain])
  const fontSize = activePage.domain === 'tcm-csc' ? fontSizes.csc : activePage.domain === 'tcm-cfr' ? fontSizes.cfr : fontSizes.default
  const referenceLocked = isAlphaSoutienDomain(activePage.domain)
  useEffect(() => {
    if (!referenceLocked) return
    setInstitutional((current) =>
      current.reference === ALPHA_SOUTIEN_REFERENCE
        ? current
        : { ...current, reference: ALPHA_SOUTIEN_REFERENCE },
    )
  }, [referenceLocked])
  const pageExerciseBlocks = pageBlocks(activePage)
  const safeBlockIndex = Math.min(blockIndex, Math.max(0, pageExerciseBlocks.length - 1))
  const activeBlock = pageExerciseBlocks[safeBlockIndex] ?? blockFromPage(activePage)
  const relatedTheories = activePage.domain === 'grammaire' && !isGrammaireTheoryType(activeBlock.exerciseType)
    ? linkedGrammarTheoryIds(activeBlock.topic, activeBlock.exerciseType) : []
  const canInsertTheory = relatedTheories.length > 0 &&
    !relatedTheories.includes(pageExerciseBlocks[safeBlockIndex - 1]?.exerciseType ?? '')
  const activeProfile = liveEditorProfile(activePage.domain, activeBlock.exerciseType, sheetFormat, activeBlock.grammarPresentation)
  const canEditContent = !doubleA5 || activeProfile != null
  const editCoordinates = activeProfile === 'points-de-reperage' || activeProfile === 'symetrie'
  const placeCoordinates = activeProfile === 'symetrie' ||
    (activeProfile === 'points-de-reperage' && Boolean(activeBlock.coordLibre) && !activeBlock.libreItems?.length)
  const spacingForType = (type: string, domain = activePage.domain) =>
    readSpacingPreferences(spacingPreferenceKey(draftOwner, domain, type, sheetFormat))
  const arithmetic = isCalculationProfile(activeProfile)
  const liveTcf = isTcfLiveProfile(activeProfile)

  /** Les exercices encore ouverts avec validation conservent leur dernière version appliquée. */
  const previewSource = useMemo(() => {
    if (!libreSnapshot || libreSnapshot.length !== pages.length || isA5DoubleFormat(sheetFormat)) return null
    const merged = libreSnapshot.map((page, index) => {
      const live = pages[index] ?? page
      if (live === page || live.domain !== page.domain) return live
      const liveBlocks = pageBlocks(live)
      const oldBlocks = pageBlocks(page)
      if (oldBlocks.length !== liveBlocks.length) return live
      const liveEditor = ({ exerciseType, grammarPresentation }: typeof activeBlock) =>
        Boolean(liveEditorProfile(live.domain, exerciseType, sheetFormat, grammarPresentation))
      return liveBlocks.reduce<PageConfig>((applied, block, index) => {
        const previous = oldBlocks[index]!
        if (block === previous || block.exerciseType === 'tcm-csc-ex18' || block.coordLibre ||
            previous.exerciseType !== block.exerciseType || liveEditor(block) || liveEditor(previous)) return applied
        if ((live.domain === 'algèbre' || live.domain === 'géométrie') && previous.difficulty !== block.difficulty) {
          return applied
        }
        const { columns, inlineBlankPx, questionGapPx, columnGapPx, questionPaddingPx, columnPaddingPx, activityLayout, plainInstructionColors, perimeterOutlineColor,
          answerLineHeightPx, answerLineWidthPx, answerLineAutoWidth, santePainFormat, santePainComprehensionFormat,
          tcfFormModes, tcfPageBreakAfter, tcfQuestionPageBreakBefore, grammarPageBreakAfterQuestionIds } = block
        const displayed = { ...previous,
          columns, inlineBlankPx, questionGapPx, columnGapPx, questionPaddingPx, columnPaddingPx, activityLayout, plainInstructionColors, perimeterOutlineColor,
          answerLineHeightPx, answerLineWidthPx, answerLineAutoWidth, santePainFormat, santePainComprehensionFormat,
          tcfFormModes, tcfPageBreakAfter, tcfQuestionPageBreakBefore, grammarPageBreakAfterQuestionIds }
        if (sameActivityInput(pageAsConfig(live, block), pageAsConfig(live, displayed))) return applied
        return replacePageBlock(applied, index, displayed)
      }, live)
    })
    return merged.every((page, index) => page === pages[index]) ? null : merged
  }, [libreSnapshot, pages, sheetFormat])
  const previewWorksheets = useMemo(
    () => {
      if (!previewSource) {
        buildCaches.preview = { ...buildCaches.main }
        return worksheets
      }
      return buildWorksheets(previewSource, seed, pointsPerQuestion, logisticsLayout, buildCaches.preview)
    },
    [previewSource, seed, worksheets, pointsPerQuestion, logisticsLayout, buildCaches],
  )
  const a5SourcePages = previewSource ?? pages
  const a5LeftWorksheets = useMemo(() => {
    if (!isA5DoubleFormat(sheetFormat)) return null
    if (prepared?.pages === a5SourcePages && prepared.left) return prepared.left
    return buildWorksheets(
      a5SourcePages.map((page) => pageForA5Half(page, 'left')),
      seed,
      pointsPerQuestion,
      logisticsLayout,
      buildCaches.left,
    )
  }, [sheetFormat, a5SourcePages, seed, pointsPerQuestion, logisticsLayout, prepared, buildCaches])
  const a5RightWorksheets = useMemo(() => {
    if (!isA5DoubleFormat(sheetFormat)) return null
    if (prepared?.pages === a5SourcePages && prepared.right) return prepared.right
    return buildWorksheets(
      a5SourcePages.map((page) => pageForA5Half(page, 'right')),
      seed,
      pointsPerQuestion,
      logisticsLayout,
      buildCaches.right,
      buildCaches.left,
    )
  }, [sheetFormat, a5SourcePages, seed, pointsPerQuestion, logisticsLayout, prepared, buildCaches, a5LeftWorksheets])
  const previewSheetIndex = worksheetIndexAt(previewWorksheets, sheetLocation)
  const previewSheet = previewWorksheets[previewSheetIndex]
  const a5Pairs = useMemo(() => a5LeftWorksheets && a5RightWorksheets
    ? pairA5Worksheets(a5LeftWorksheets, a5RightWorksheets) : null, [a5LeftWorksheets, a5RightWorksheets])
  const halfSheets = editableHalf === 'left' ? a5LeftWorksheets : a5RightWorksheets
  const twinHalf = editableHalf === 'left' ? 'right' : 'left'
  const twinSheets = twinHalf === 'left' ? a5LeftWorksheets : a5RightWorksheets
  const editLegacyQuantities = arithmetic && Boolean(activeBlock.countingCollectionQuantities)
  const reservedActivityIds = useMemo(() => worksheetActivityIds(pages), [pages])
  const halfEditor = usesIndependentHalves(activeProfile) && halfSheets ? {
    value: editableHalf,
    setValue: setEditableHalf,
    content: blockItemsForConfig(halfSheets, pageIndex, safeBlockIndex),
    id: arithmeticActivityId(activeBlock, seed, pageIndex, safeBlockIndex, reservedActivityIds, editableHalf),
    twin: (editLegacyQuantities || independentLogistique && editableHalf === 'left') && twinSheets ? {
      content: blockItemsForConfig(twinSheets, pageIndex, safeBlockIndex),
      id: arithmeticActivityId(activeBlock, seed, pageIndex, safeBlockIndex, reservedActivityIds, twinHalf),
    } : undefined,
  } : undefined
  const selectedWorksheets = halfEditor && halfSheets ? halfSheets : worksheets
  const logistiqueItemsOnSheet = useMemo(() => selectedWorksheets[0] && isLogistiqueDomain(selectedWorksheets[0].domain)
    ? selectedWorksheets.flatMap((sheet) => sheet.items) : undefined, [selectedWorksheets])
  const available = topicsForDomain(activePage.domain, activeBlock.exerciseType)
    .filter(({ id }) => accessAccount !== 'full' || !isAdditionActivity({ topic: id }))
  const typeChoices = typeMenuChoicesForBlock(activePage.domain, activeBlock)
  const firstExerciseNo = exerciseStartIndex(pages, pageIndex)
  const sheetTotalPoints = useMemo(
    () => computeSheetTotalPoints(previewWorksheets, pointsPerQuestion),
    [previewWorksheets, pointsPerQuestion],
  )

  const previewMathLimit = mathMaxItemsByConfig?.[pageIndex]
  const { questionsOverflow, observePreview } = useQuestionsOverflow({
    activePage, pageIndex, sheetIndex: previewSheetIndex,
    mathLayoutKey,
    previewMathLimit,
    confirmMathPageLimit: previewMathLimit !== undefined && mathPageLimits?.pages[pageIndex]?.config !== activePage
      ? confirmMathPageLimit : undefined,
    onMathOverflow: recordMathOverflow,
    onAlgebraMeasured: recordAlgebraMetrics,
  })
  const [countLimit, setCountLimit] = useState('')
  const countLimitKey = JSON.stringify([
    pageIndex, safeBlockIndex, activeBlock.exerciseType, activeBlock.count,
    activeBlock.activityLayout, activeBlock.questionGapPx, activeBlock.questionPaddingPx, activeBlock.columnGapPx, activeBlock.columnPaddingPx,
    activeBlock.answerLineWidthPx, activeBlock.answerLineAutoWidth, activePage.exerciseGapPx, activePage.worksheetMargins,
    activeBlock.columns, sheetFormat, fontSize, hideChrome,
  ])

  const ctx = useMemo(
    () => deriveBlockContext(activePage, activeBlock, activeSheet, safeBlockIndex, questionsOverflow),
    [activePage, activeBlock, activeSheet, safeBlockIndex, questionsOverflow],
  )


  const {
    applyPhraseSettings,
    applyMathValues,
    updatePage,
    toggleDraftGrid,
    cycleOralAnswerMode,
    selectTcfForm,
    selectTcfFormForExercise,
    toggleFormulaireLetterGrid,
    toggleTcfPageBreak,
    setAllDraftGrids,
    setAllTpmDraftGrids,
  } = usePageConfig({
    selectConfigPage,
    pageIndex,
    safeBlockIndex,
    safeSheetIndex,
    pages,
    setPages,
    activeBlock,
    activeSheet,
    worksheets,
    seed,
    inlineArithmetic: arithmetic,
    doubleA5,
    editorProfile: activeProfile,
    fixedMathAssessment,
    fixedFrenchAssessment: frenchAssessmentStatus === 'standard',
    preserveTcfFormModes: Boolean(frenchAssessment),
    resizeMathAssessment: mathAssessment?.custom === true,
    spacingForType,
  })

  function applyQuestionIncrease(change: Partial<ExerciseBlock>): boolean {
    if (!usesWorksheetPageLimit(activePage.domain) || usesMathAutoPagination(activePage.domain)) {
      updatePage(change)
      return true
    }
    const before = previewFrameRef.current?.closest('.sheet-stage')?.querySelectorAll('.a4-frame').length ?? 0
    flushSync(() => updatePage(change))
    const stage = previewFrameRef.current?.closest('.sheet-stage')
    const allowsContinuation = worksheetActivityCanContinue(activeBlock.exerciseType) || activePage.domain === LOGISTIQUE_PQ_DOMAIN || activeBlock.continueOnNextPage || activeBlock.tcfPageBreakAfter?.some(Boolean) ||
      activeBlock.tcfQuestionPageBreakBefore?.length || activeBlock.grammarPageBreakAfterQuestionIds?.length ||
      Boolean(santeReadingBank(activeBlock.exerciseType)) ||
      (isSchoolKind(activeBlock.exerciseType, 'lexique') &&
        schoolPageBreaks(activeBlock.exerciseType, change.count ?? activeBlock.count, activeBlock.columns, doubleA5)?.some(Boolean))
    const addsPage = stage && before > 0 && stage.querySelectorAll('.a4-frame').length > before
    if (stage && (worksheetExceedsPageLimit(stage) || addsPage && !allowsContinuation)) {
      flushSync(() => setPages(pages))
      return false
    }
    return true
  }

  function changeQuestionCount(count: number) {
    setCountLimit('')
    if (count <= activeBlock.count) updatePage({ count })
    else if (!applyQuestionIncrease({ count })) setCountLimit(countLimitKey)
  }

  const activeAsPage = useMemo(() => pageAsConfig(activePage, activeBlock), [activePage, activeBlock])
  const activitySeed = seed + pageIndex * 7919 + safeBlockIndex * 10007 + (activeBlock.contentSeed ?? 0)
  const isFrenchAssessment = Boolean(frenchAssessment)
  const assessmentExercise = useMemo(
    () => isFrenchAssessment ? resolveTcfExercise(activeAsPage, createRng(activitySeed)) : undefined,
    [isFrenchAssessment, activeAsPage, activitySeed],
  )
  const editableAssessmentExercise = useMemo(() => assessmentExercise && frenchAssessment?.custom
    ? withEditableTcfPoints(assessmentExercise, activeBlock.pointsPerQuestion, pointsPerQuestion)
    : assessmentExercise, [assessmentExercise, frenchAssessment?.custom, activeBlock.pointsPerQuestion, pointsPerQuestion])
  const grammarSelection = useMemo(() => {
    if (activeProfile !== 'grammaire-graduee') return null
    try {
      return generateGrammarSelection(activeAsPage, activitySeed)
    } catch (error) {
      if (!(error instanceof GrammarCurriculumError)) throw error
      return null
    }
  }, [activeProfile, activeAsPage, activitySeed])

  const transformItem = activeProfile === 'symetrie'
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items[0] : undefined
  const {
    coordTool,
    setCoordTool,
    axesGrid,
    updateAxesGrid,
    placeOrigin,
    placeCoordMark,
    removeCoordMark,
  } = useCoordEditing({
    activeBlock,
    activeAsPage,
    updatePage,
    isCadrans: ctx.isCadrans,
    isComposer: ctx.isComposer,
    isTransform: ctx.isTransform,
    transformItem,
    isTransformCentrale: ctx.isTransformCentrale,
  })

  const {
    addPage,
    removePage,
    removeExerciseOnPage,
    addExerciseOnPage,
    addTheoryBeforeExercise,
    changeDomain, domainLoading, domainError, cancelDomain,
    changeTopic,
    changeSoutienLetter,
    changeSoutienSound,
    prepareSheet,
    generateSheet,
    changeGramSubtheme,
  } = usePageNavigation({
    accessAccount,
    allowedDomains,
    pages,
    activePage,
    activeBlock,
    pageIndex,
    pageExerciseBlocks,
    spacingForType,
    worksheets,
    soutienSelection: ctx.soutienSelection,
    updatePage,
    setPages,
    setSheetIndex,
    selectConfigPage,
    setBlockIndex,
    setEvalMode,
    setPointsPerQuestion,
    setMode,
    setInstitutional,
    setSeed,
    setLibreSnapshot,
    generate: generation.generate,
  })

  const audio = useGeneratorAudio({
    activeBlock,
    activeSheet,
    worksheets,
    safeBlockIndex,
    pageIndex,
    firstExerciseNo,
    tcfNiveau: ctx.tcfNiveau,
    domain: activePage.domain,
    soutienType1Words: ctx.soutienType1Words,
  })

  const {
    validateManual,
    refreshSheet,
    regenerateBlock,
    canRegenerateBlock,
    logistiqueDrawUnavailable,
    regenerationNotice,
  } = useGenerateActions({
    pages,
    worksheets,
    previewSource,
    previewWorksheets,
    generate: generation.generate,
    buildValidationActivity: (recipes, index, position) => {
      const cache = { ...buildCaches.main }
      const sheets = buildWorksheets(recipes, seed, pointsPerQuestion, logisticsLayout, cache)
      const recipe = recipes[index]
      return recipe && fleSourceDomain(recipe.domain, pageBlocks(recipe)[position]?.exerciseType ?? '') === 'santé'
        ? cache.pages[index]?.activities[position]?.result ?? null
        : blockItemsForConfig(sheets, index, position)
    },
    a5Worksheets: a5LeftWorksheets && a5RightWorksheets ? { left: a5LeftWorksheets, right: a5RightWorksheets } : undefined,
    setPages,
    setSeed,
    setMode,
    setBlockIndex,
    setLibreSnapshot,
    pageIndex,
    safeBlockIndex,
    seed,
    evalMode,
    libreMode: true,
    activeBlock,
    isPhraseDomain: ctx.isPhraseDomain,
    isCalliDomain: ctx.isCalliDomain,
    isJeuxDomain: ctx.isJeuxDomain,
    isTcf: ctx.isTcf,
    isGrammaireExercise: ctx.isGrammaireExercise,
  })

  function setCalliFieldAt(index: number, value: string) {
    const next = [...ctx.calliFields]
    next[index] = value
    updatePage({ calliText: joinCalliLines(next) })
  }

  function addCalliExtraWord(entry: VocabWordEntry) {
    const word = entry.label.trim()
    if (!word) return
    const base = ctx.calliFields.filter((line) => line.trim().length > 0)
    updatePage({ calliText: joinCalliLines([...base, word]) })
  }

  function removeCalliField(index: number) {
    if (ctx.calliFields.length <= 1) {
      updatePage({ calliText: '' })
      return
    }
    updatePage({ calliText: joinCalliLines(ctx.calliFields.filter((_, i) => i !== index)) })
  }

  function confirmAppliedOutput(action: 'imprimer' | 'enregistrer' | 'copier', includesCorrections = true, correctionsOnly = false) {
    const fields = Array.from(document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      ':is(#activity-editor, #activity-options-panel:not([hidden])) :is(input, textarea)[data-applied-value][aria-invalid="true"]',
    ))
    const field = fields.find((candidate) => candidate === editorFocusRef.current) ??
      fields.find((candidate) => candidate.getClientRects().length) ?? fields[0]
    const hasInvalidInput = Boolean(field) || Object.keys(transientFields).length > 0
    const correctionExcluded = action === 'imprimer' && includesCorrections && correctionsToReview
    if (!hasInvalidInput && !correctionExcluded) return true
    const group = field?.closest('[role="group"]')?.getAttribute('aria-label')
    const fieldName = field?.getAttribute('aria-label') ?? field?.labels?.[0]?.querySelector('span')?.textContent
    const label = [group, fieldName].filter(Boolean).join(' · ')
    const details = field ? `${label || 'Un champ'} contient une saisie invalide. `
      : hasInvalidInput ? 'Une activité contient une saisie invalide. ' : ''
    const correction = correctionsToReview ? 'Un corrigé est à vérifier. ' : ''
    const output = action !== 'imprimer' ? 'la fiche'
      : correctionsOnly ? 'le corrigé seul' : includesCorrections && !correctionsToReview ? 'la fiche et le corrigé' : 'la fiche élève seule'
    const applied = field?.dataset.appliedValue?.replace(/\s+/g, ' ').trim() ?? ''
    const excerpt = applied.length > 120 ? `${applied.slice(0, 120)}…` : applied || 'champ vide'
    const value = field ? ` avec la dernière valeur valide (${excerpt})`
      : hasInvalidInput ? ' avec les dernières valeurs valides' : ''
    if (window.confirm(`${details}${correction}Voulez-vous ${action} ${output}${value} ?`)) return true
    setLibreView('editor')
    const section = field?.closest('[role="tabpanel"]')?.id
    if (section) setActivitySection(section === 'activity-content' ? 'content' : section === 'activity-layout' ? 'layout' : 'exercise')
    for (let disclosure = field?.closest('details:not([open])'); disclosure;
      disclosure = disclosure.parentElement?.closest('details:not([open])') ?? null) {
      disclosure.querySelector<HTMLElement>(':scope > summary')?.click()
    }
    requestAnimationFrame(() => {
      if (field?.getClientRects().length) field.focus()
      else document.getElementById('activity-editor')?.focus()
    })
    return false
  }

  const { correctionsToReview, incompletePrint } = useMemo(
    () => worksheetOutputStatus(pages, worksheets, doubleA5),
    [pages, worksheets, doubleA5],
  )

  function preparePrint(includesCorrections: boolean, correctionsOnly = false): boolean | null {
    if (incompletePrint) {
      window.alert(incompletePrint.message)
      const firstSheet = worksheets.findIndex((sheet, index) => (sheet.configIndex ?? index) === incompletePrint.configIndex)
      if (firstSheet >= 0) {
        setSheetIndex(firstSheet)
        setBlockIndex(incompletePrint.exerciseIndex)
        setActivityOptionsMenu(null)
        setActivitySection('content')
      }
      setLibreView('editor')
      requestAnimationFrame(() => document.getElementById('activity-editor')?.focus())
      return null
    }
    if (!confirmAppliedOutput('imprimer', includesCorrections, correctionsOnly)) return null
    return includesCorrections && !correctionsToReview
  }

  async function persistFiche(input: { name: string; savedBy: string; asNew: boolean }) {
    const recipe = buildFicheRecipe({
      savedBy: input.savedBy,
      pages,
      seed,
      institutional,
      evalMode,
      pointsPerQuestion,
      libreMode: true,
      libreSnapshot,
      sheetFormat,
      sheetFont,
      tcfObjectBackground,
      hideChrome,
      printCorrections,
      imageOverrides,
    })
    const saved =
      !input.asNew && ficheRef
        ? await updateFiche(ficheRef.id, input.name, recipe)
        : await createFiche(input.name, recipe)
    const next = { id: saved.id, name: saved.name }
    setFicheRef(next)
    rememberFicheOnHistory({ ...next, recipe: saved.recipe })
    await libreDraft.finishSave(next, revision)
  }

  async function copyAssessment(activityPatch?: Partial<ExerciseBlock>) {
    if (!assessment || assessment.custom || copyingAssessment.current || !confirmAppliedOutput('copier')) return
    copyingAssessment.current = true
    try {
      const original = buildFicheRecipe({ ...revision, libreMode: true })
      const name = ficheRef?.name ?? openedFiche?.name ?? assessment.title
      await libreDraft.flush()
      if (!readStagedFiche()) rememberFicheOnHistory({ id: null, name, recipe: original })
      const markCopy = mathAssessment ? markMathAssessmentCopy : markFrenchAssessmentCopy
      const copiedPages = markCopy(original.pages)
      if (activityPatch && copiedPages[pageIndex]) {
        copiedPages[pageIndex] = setPageBlock(copiedPages[pageIndex]!, safeBlockIndex, activityPatch)
      }
      const recipe = { ...original, pages: copiedPages,
        libreSnapshot: original.libreSnapshot ? markCopy(original.libreSnapshot) : null }
      stageFicheNavigation({ id: null, name: `${name.slice(0, 56).trimEnd()} — copie personnalisée`, recipe,
        ...(activityPatch && { activity: { pageIndex, blockIndex: safeBlockIndex } }) })
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }))
    } catch (error) {
      copyingAssessment.current = false
      window.alert(error instanceof GrammarCurriculumError ? error.message : 'La copie n’a pas pu être ouverte. Réessayez depuis l’évaluation.')
    }
  }

  function moveAssessmentPage(delta: -1 | 1) {
    const to = pageIndex + delta
    const movePage = mathAssessment ? moveMathAssessmentPage : moveAssessmentPages
    const next = movePage(pages, seed, pageIndex, to)
    if (next === pages) return
    setPages(next)
    setLibreSnapshot(next)
    selectConfigPage(to)
  }

  function moveAssessmentBlock(delta: -1 | 1) {
    const moved = moveMathAssessmentBlock(pages, seed, pageIndex, safeBlockIndex, delta)
    if (!moved) return
    setPages(moved.pages)
    setLibreSnapshot(moved.pages)
    setBlockIndex(moved.blockIndex)
    selectConfigPage(pageIndex)
  }

  function canSwapExercise(configIndex: number, blockIndex: number, delta: -1 | 1) {
    const page = pages[configIndex]
    if (!page || fixedOrder) return false
    const blocks = pageBlocks(page)
    return Boolean(blocks[blockIndex] && blocks[blockIndex + delta])
  }

  function swapExercise(configIndex: number, blockIndex: number, delta: -1 | 1) {
    if (!canSwapExercise(configIndex, blockIndex, delta)) return
    const target = blockIndex + delta
    const swap = (current: PageConfig[]) => moveActivity(current, seed, configIndex, blockIndex, delta)
    setPages(swap)
    setLibreSnapshot(current => current && swap(current))
    if (configIndex !== pageIndex) selectConfigPage(configIndex)
    setBlockIndex(target)
    setExerciseNotice(delta < 0 ? 'Exercice déplacé vers le haut.' : 'Exercice déplacé vers le bas.')
  }

  function applyActivityLayout(patch: Partial<ExerciseBlock>, scope: WorksheetSettingsScope) {
    setPages(current => current.map((page, index) => {
      if (scope !== 'document' && index !== pageIndex) return page
      return pageBlocks(page).reduce<PageConfig>((result, block, position) => {
        if (scope === 'exercise' && position !== safeBlockIndex || block.exerciseType !== activeBlock.exerciseType) return result
        return setPageBlock(result, position, patch.activityLayout
          ? { ...patch, activityLayout: mergeActivityLayout(block.activityLayout, patch.activityLayout) }
          : patch)
      }, page)
    }))
  }

  function changeWorksheetMargins(patch: WorksheetMargins, all: boolean) {
    setPages(current => current.map((page, index) => all || index === pageIndex
      ? { ...page, worksheetMargins: { ...page.worksheetMargins, ...patch } } : page))
  }

  function changeExerciseGap(value: number | undefined, all: boolean) {
    setPages(current => current.map((page, index) => all || index === pageIndex
      ? { ...page, exerciseGapPx: value } : page))
  }

  function openExerciseLayout(index: number, half: 'left' | 'right' | undefined, sheet: WorksheetPage, trigger: HTMLElement) {
    const configIndex = sheet.configIndex ?? pageIndex
    if (configIndex !== pageIndex) selectConfigPage(configIndex)
    setBlockIndex(index)
    if (half) setEditableHalf(half)
    layoutTriggerRef.current = trigger
    setActivityOptionsMenu(null)
    const dossier = sheet.items[0]?.flePage?.dossier
    const section=isFleDomain(sheet.domain) ? 'content' : dossier ? 'exercise' : 'layout'
    setActivitySection(section)
    setLibreView('editor')
    requestAnimationFrame(() => {
      document.querySelector('#activity-editor .side-tool-panel-body')?.scrollTo(0, 0)
      document.getElementById('tab-'+section)?.focus({ preventScroll: true })
    })
  }

  const documentDomain = pages[0]?.domain ?? activePage.domain
  const automaticLogistiqueTitle = useMemo(() => {
    if (!isLogistiqueDomain(documentDomain)) return
    const source = previewSource ?? pages
    const first = source[0]
    if (first && source.length === 1 && !first.extraBlocks?.length && logistiqueType(first.exerciseType)?.kind === 'atelier') return
    return logistiqueDocumentTitle(source, evalMode, evalMode)
  }, [documentDomain, pages, previewSource, evalMode])
  const printInstitutional = useMemo(() => mathAssessment?.custom ? {
    ...institutional, documentTitle: `${institutional.documentTitle.trim() || mathAssessment.title} · Évaluation personnalisée`,
  } : automaticLogistiqueTitle && !institutional.documentTitle.trim()
    ? { ...institutional, documentTitle: automaticLogistiqueTitle }
    : institutional, [automaticLogistiqueTitle, institutional, mathAssessment?.custom, mathAssessment?.title])
  const chromeProps = useMemo(() => ({
    themeColor,
    institutional: printInstitutional,
    evalMode,
    // TPM : total = somme des barèmes de la fiche (plus de plafond fixe à 100).
    documentTotalPoints: sheetTotalPoints,
    pointsPerQuestion,
    hideChrome,
  }), [themeColor, printInstitutional, evalMode, sheetTotalPoints, pointsPerQuestion, hideChrome])

  const sheetProps = {
    mode,
    ...chromeProps,
    hideChrome,
    onOpenExerciseLayout: openExerciseLayout,
    exerciseMoveOptions: (index: number, sheet: WorksheetPage) => {
      const configIndex = sheet.configIndex ?? pageIndex
      return [canSwapExercise(configIndex, index, -1), canSwapExercise(configIndex, index, 1)] as const
    },
    onMoveExercise: (index: number, delta: -1 | 1, sheet: WorksheetPage) =>
      swapExercise(sheet.configIndex ?? pageIndex, index, delta),
    onRegenerateBlock: (index: number, half: 'left' | 'right' | undefined, page: WorksheetPage) =>
      regenerateBlock(index, half, page.items[0]?.flePage?.dossier ? 'fle:' + stepId(page.items[0].flePage.dossier) : undefined,
        true, page.configIndex ?? pageIndex),
    canRegenerateBlock: (index: number, half: 'left' | 'right' | undefined, page: WorksheetPage) =>
      canRegenerateBlock(index, half, page.configIndex ?? pageIndex),
  } as const

  const showModeSwitch = !mathAssessment && !frenchAssessmentStatus && !isLogistiqueDomain(activePage.domain) &&
    activePage.domain !== 'acm' && activePage.domain !== 'société' && !ctx.isJeuxDomain && !ctx.isCalliDomain

  const settingsPanelProps = {
    previewFrameRef,
    previewWorksheets,
    previewMode: mode,
    onWorksheetSettingsTarget: setWorksheetSettingsTarget,
    mathAssessment: mathAssessment ? (mathAssessment.custom ? 'custom' : 'standard') as 'custom' | 'standard' : null,
    frenchAssessment: frenchAssessmentStatus,
    onCopyAssessment: assessment && !assessment.custom ? () => copyAssessment() : undefined,
    onChooseAssessmentActivity: frenchAssessmentStatus === 'standard' ? copyAssessment : undefined,
    liveCoordQuestions: activeProfile === 'questions-de-reperage',
    editCoordinates,
    applyActivityLayout,
    compactColumns: doubleA5,
    recovery: draftOwner ? (
      <DraftRecovery
        drafts={libreDraft.available}
        message={libreDraft.message}
        error={libreDraft.error}
        onResume={libreDraft.choose}
        onDiscard={libreDraft.discard}
      />
    ) : undefined,
    ...ctx,
    worksheets,
    pages,
    safeSheetIndex,
    setSheetIndex,
    setBlockIndex,
    pageIndex,
    pageExerciseBlocks,
    safeBlockIndex,
    activeSheet,
    firstExerciseNo,
    addPage,
    addExerciseOnPage,
    removePage,
    removeExerciseOnPage,
    evalMode,
    showModeSwitch,
    pointsPerQuestion,
    setPointsPerQuestion,
    sheetTotalPoints,
    activePage,
    changeDomain,
    allowedDomains,
    accessAccount,
    activeBlock,
    changeTopic,
    available,
    changeSoutienLetter,
    changeSoutienSound,
    changeGramSubtheme,
    isAlphabetisation: ctx.isAlphabetisation,
    libreMode: true,
    applyPhraseSettings,
    updatePage,
    applyMathValues,
    typeChoices,
    activeAsPage,
    soutienBankSound: ctx.soutienBank?.sound,
    soutienCompletes: ctx.soutienBank?.completes ?? [],
    soutienBankWords: ctx.soutienBank?.words ?? [],
    questionsOverflow,
    changeQuestionCount,
    applyQuestionIncrease,
    questionCountAtLimit: countLimit === countLimitKey,
    axesGrid,
    updateAxesGrid,
    coordTool,
    setCoordTool,
    placeCoordMark,
    placeOrigin,
    removeCoordMark,
    setAllTpmDraftGrids,
    setAllDraftGrids,
  }

  const assessmentGroups = mathAssessment?.custom ? mathAssessmentBlockGroups(activePage) : []
  const assessmentGroup = assessmentGroups.findIndex((group) => group.includes(safeBlockIndex))

  const fixedOrder = ctx.isTpmLike || assessment || activePage.domain === 'tpf' && pages.some(page => tpfPlacementTask(page.exerciseType))
  const canOrderPages = assessment ? assessment.custom && pageIndex > 0 && pages.length > 2 : !fixedOrder && pages.length > 1
  const canOrderBlocks = assessment ? assessment.custom && pageIndex > 0 && assessmentGroups.length > 1
    : !fixedOrder && pageExerciseBlocks.length > 1
  function changeOrder(unit: 'page' | 'exercise', delta: -1 | 1) {
    if (assessment) return unit === 'page' ? moveAssessmentPage(delta) : moveAssessmentBlock(delta)
    if (unit === 'exercise') return swapExercise(pageIndex, safeBlockIndex, delta)
    const reorder = (current: PageConfig[]) => moveActivity(current, seed, pageIndex, null, delta)
    setPages(reorder)
    setLibreSnapshot(current => current?.length === pages.length ? reorder(current) : current)
    selectConfigPage(pageIndex + delta)
  }

  const footerFields = {
    institutional,
    setInstitutional,
    evalMode,
    automaticLogistiqueTitle,
    activeExerciseLabel: typeChoices.find(type => type.id === activeBlock.exerciseType)?.label ?? exerciseTypeById[activeBlock.exerciseType]?.label ?? '',
    referenceLocked,
  }
  const sheetSettings: SheetSettingsProps = {
    themeColor,
    onThemeColor: applyThemeColor,
    tcfObjectBackground,
    onTcfObjectBackgroundChange: setTcfObjectBackground,
    fontSize,
    onFontSizeChange: changeFontSize,
    sheetFont,
    onSheetFontChange: (font) => setSheetFont(applySheetFont(font)),
    sheetFormat,
    onSheetFormatChange: setSheetFormat,
    portraitOnly,
    printCorrections,
    onPrintCorrectionsChange: setPrintCorrections,
    hideChrome,
    onHideChromeChange: setHideChrome,
    pageBorder,
    onPageBorderChange: (on) => {
      setPageBorder(on)
      storePageBorder(on, activePage.domain)
    },
    sheetMargin,
    onSheetMarginChange: (margin) => {
      setSheetMargin(margin)
      storeSheetMargin(margin, activePage.domain)
    },
  }

  const oddPage = (previewSheetIndex + 1 - previewWorksheets.slice(0,previewSheetIndex).filter(isFleGuide).length) % 2 === 1
  const marginDefaults = doubleA5 ? { top: 8, right: 9, bottom: 7, left: 9 }
    : isFleGuide(previewSheet) ? { top: 12, right: 20, bottom: 10, left: 20 }
    : activePage.domain === 'jeux' ? { top: 10, right: 12, bottom: 8, left: 12 }
    : { top: 12, bottom: 10, left: sheetMargin === 'symmetric' ? 20 : oddPage ? 30 : 10,
      right: sheetMargin === 'symmetric' ? 20 : oddPage ? 10 : 30 }

  const showCorrectionToggle = !(ctx.isCalliDomain || ctx.isJeuxDomain || activePage.domain === 'acm')
  const documentMode = showModeSwitch && (
    <div className="mode-toggle worksheet-mode-toggle no-print" role="group" aria-label="Mode de la fiche">
      <button type="button" className={!evalMode ? 'active' : undefined} aria-pressed={!evalMode} onClick={() => setEvalMode(false)}>
        Exercice
      </button>
      <button type="button" className={evalMode ? 'active' : undefined} aria-pressed={evalMode} onClick={() => {
        setEvalMode(true)
        if (!institutional.documentTitle.trim()) {
          setInstitutional((current) => ({ ...current, documentTitle: 'Évaluation' }))
        }
      }}>
        Évaluation
      </button>
    </div>
  )

  const resultPanelProps = {
    ...ctx,
    editCoordinates: placeCoordinates,
    settingsTarget: worksheetSettingsTarget,
    settingsBlockIndex: safeBlockIndex,
    correctionsToReview,
    printIssue: incompletePrint?.message,
    downloadActiveTcfAudios: audio.downloadActiveTcfAudios,
    downloadActiveTcmCfrAudios: audio.downloadActiveTcmCfrAudios,
    downloadActiveTcmCscAudios: audio.downloadActiveTcmCscAudios,
    cscAudioBusy: audio.cscAudioBusy,
    cscAudioError: audio.cscAudioError,
    downloadActiveSoutienCompleterAudio: audio.downloadActiveSoutienCompleterAudio,
    downloadActiveSoutienEcouterAudio: audio.downloadActiveSoutienEcouterAudio,
    downloadActiveSoutienMotsAudio: audio.downloadActiveSoutienMotsAudio,
    downloadActiveSoutienPhrases: audio.downloadActiveSoutienPhrases,
    preparePrint,
    printName: ficheRef?.name ?? openedFiche?.name,
    pageOverflow: usesWorksheetPageLimit(activePage.domain) && questionsOverflow,
    printCorrections,
    correctionFontScale: fontSizes.default / DEFAULT_BASE_FONT_SIZE,
    documentActionsTarget,
    pdfFeedbackTarget,
    onSaveFiche: () => {
      if (confirmAppliedOutput('enregistrer')) setSaveOpen(true)
    },
    onOpenBook: () =>
      setBookRequest({
        kind: activePage.domain === 'alphabetisation' ? 'alpha' : 'soutien',
        institutional,
        evalMode,
        pointsPerQuestion,
        saveCopy: true,
      }),
    previewFrameRef,
    observePreview,
    seed,
    previewWorksheets,
    a5Pairs,
    printWorksheets: previewWorksheets,
    printA5Pairs: a5Pairs,
    repaginateMathForPrint(limits: Readonly<Record<number, number>>) {
      const mathMaxItemsByConfig = { ...logisticsLayout.mathMaxItemsByConfig }
      for (const [key, limit] of Object.entries(limits)) {
        const index = Number(key)
        mathMaxItemsByConfig[index] = Math.min(mathMaxItemsByConfig[index] ?? Infinity, limit)
      }
      const layout = { ...logisticsLayout, mathMaxItemsByConfig }
      const cache = previewSource ? buildCaches.preview : buildCaches.main
      return {
        worksheets: buildWorksheets(a5SourcePages, seed, pointsPerQuestion, layout, { ...cache }),
        pairs: isA5DoubleFormat(sheetFormat) ? pairA5Worksheets(
          buildWorksheets(a5SourcePages.map(page => pageForA5Half(page, 'left')), seed, pointsPerQuestion, layout, { ...buildCaches.left }),
          buildWorksheets(a5SourcePages.map(page => pageForA5Half(page, 'right')), seed, pointsPerQuestion, layout, { ...buildCaches.right }),
        ) : null,
      }
    },
    sheetProps,
    chromeProps,
    previewSheet,
    previewSheetIndex,
    pageExerciseBlocks,
    activeBlock,
    toggleDraftGrid,
    cycleOralAnswerMode,
    selectTcfForm,
    selectTcfFormForExercise: frenchAssessmentStatus === 'standard' ? undefined : selectTcfFormForExercise,
    toggleFormulaireLetterGrid,
    toggleTcfPageBreak,
    coordTool,
    selectedCoordShape,
    placeCoordMark,
    placeOrigin,
    removeCoordMark,

  }

  const worksheetActions = <WorksheetActions history={libreHistory} onGenerate={()=>{
    const menu = selectionFor(activePage.domain,activeBlock)
    setChoice(menu ? { kind: 'fle', menu } : prepareSheet())
  }} onRefresh={refreshSheet}
    documentActionsRef={setDocumentActionsTarget} optionsMenu={activityOptionsMenu}
    previewActions={showCorrectionToggle && <WorksheetCorrectionButton mode={mode}
      onToggle={() => {
        setMode(current => current === 'student' ? 'answers' : 'student')
        if (isMobile) changeLibreView('preview')
      }} />}
    onOptionsMenu={(menu) => changeActivityOptions(activityOptionsMenu === menu ? null : menu)} />
  const transferring = useRef(false)
  const playCurrent = async () => {
    if (transferring.current) return
    if (correctionsToReview) {
      window.alert('Vérifiez le corrigé de la fiche avant de jouer.')
      return
    }
    if (!confirmAppliedOutput('copier')) return
    const scope = sessionKey()
    const origin = window.location.href
    transferring.current = true
    try {
      const recipe = buildFicheRecipe({ ...revision, libreMode: true })
      const name = ficheRef?.name ?? openedFiche?.name ?? 'Ma fiche'
      const { prepareCurrent } = await import('@/interactive/figaro/transfer')
      if (window.location.href !== origin) return
      const copy = prepareCurrent(recipe, name, scope)
      rememberFicheOnHistory({ id: ficheRef?.id ?? null, name, recipe, activity: { pageIndex, blockIndex: safeBlockIndex } })
      openCurrent(copy)
    } catch {
      window.alert('Impossible de préparer cette fiche. Vérifiez les activités sélectionnées et les droits du compte.')
    } finally { transferring.current = false }
  }
  const logout = () => { void libreDraft.flush().finally(onLogout) }

  return (
    <PlayCurrentContext.Provider value={playCurrent}>
    <div
      className={`app-shell generator-shell${isA5DoubleFormat(sheetFormat) ? ' is-a5-double' : ''}`}
      style={
        {
          '--purple': themeColor,
          '--lavender': `color-mix(in srgb, ${themeColor} 14%, #fff)`,
          '--theme-on': contrastOnTheme(themeColor),
          '--tcf-object-background': tcfObjectBackground,
          '--theory-regarder': theoryColors.regarder,
          '--theory-expliquer': theoryColors.expliquer,
          '--theory-retenir': theoryColors.retenir,
        } as CSSProperties
      }
    >
      <OperationProgressDialog animated title="Changement de domaine" progressLabel="Ouverture du domaine"
        progress={domainLoading ? {
          label: (cancelDomain ? 'Chargement' : 'Affichage') + ' · ' + (ACCESS_DOMAIN_OPTIONS.find(d => d.id === domainLoading)?.label ?? domainLoading),
        } : null} onCancel={cancelDomain} />
      <OperationProgressDialog title="Préparation audio" progressLabel="Progression audio"
        progress={audio.audioProgress} onCancel={audio.cancelAudio} />
      <Suspense fallback={<LoadingScreen variant="inline" title="Ouverture des exercices" />} >
      {choice?.kind === 'fle'
        ? <FleExerciseDialog menu={choice.menu} block={activeBlock} onClose={() => setChoice(undefined)}
            onGenerate={(picks, block) => { if (generateSheet({ kind: 'fle', picks, block })) setChoice(undefined) }}/>
        : choice && <WorksheetExerciseDialog plan={choice} onClose={() => setChoice(undefined)}
            onGenerate={plan => { if (generateSheet(plan)) setChoice(undefined) }}/>}
      </Suspense>
      {generation.dialog}
      <Header
        onCreate={() => undefined}
        generator
        afterBrand={isMobile ? false : undefined}
        rightSlot={isMobile ? <></> : <TopbarTools onLogout={logout} />}
      />
      <main className="generator-page" id="top">
        <div className="generator-intro">
          <a className="back-link" href="/">
            ← Retour à l’accueil
          </a>
          <p className="eyebrow">Boîte de génération · Mathématiques</p>
          <h1>
            Créez votre fiche
            <br />
            <em>à votre façon.</em>
          </h1>
          <p className="hero-text">Chaque génération crée une nouvelle série d’exercices aléatoires.</p>
        </div>
        {domainError && <p role="alert" className="no-print access-error">Chargement impossible. Votre fiche reste ouverte. Vérifiez la connexion et réessayez. Si le problème persiste, enregistrez votre fiche avant de recharger la page.</p>}
        {stagedFiche === 'unavailable-grammar' && <p role="alert" className="no-print access-error">{UNAVAILABLE_GRAMMAR_NOTICE}</p>}
        {openedFiche?.notice && <p role="status" className="no-print">{openedFiche.notice}</p>}
        {isLogistiqueDomain(activePage.domain) && logistiqueDrawUnavailable &&
          <p role="status" className="no-print">Le tirage ne peut pas être renouvelé avec les places et les questions disponibles.</p>}
        <span className="visually-hidden no-print" role="status">{exerciseNotice}</span>
        {regenerationNotice && <p className="worksheet-action-feedback no-print" role="status">
          {regenerationNotice.message}
        </p>}
        <WorksheetImageProvider enabled overrides={imageOverrides} onChange={setImageOverrides}>
        <GeneratorWorkspace
          data-libre-view={libreView}
          optionsMenu={activityOptionsMenu}
          onClick={event => {
            const hit = previewTarget(event)
            if (!hit) return
            if (hit.chrome) return changeActivityOptions('chrome')
            const config = Number.isInteger(hit.configIndex) ? hit.configIndex : pageIndex
            if (!pages[config] || !pageBlocks(pages[config])[hit.blockIndex] ||
                (placeCoordinates && config === pageIndex && hit.blockIndex === safeBlockIndex &&
                (event.target as Element).closest('.layout-coord .coord-grid, .layout-symmetry-grid'))) return
            if (config !== pageIndex) selectConfigPage(config)
            layoutTriggerRef.current = null
            if (doubleA5) setEditableHalf(hit.half)
            setBlockIndex(hit.blockIndex)
            setActivityOptionsMenu(null)
            setActivitySection(hit.edit.kind === 'exercise' ? 'exercise' : 'content')
            setLibreView('editor')
            setPreviewEdit(hit.edit)
          }}
          onInputCapture={libreHistory.onInputCapture}
          onBlurCapture={libreHistory.stopInputGroup}
          onPointerDownCapture={libreHistory.stopInputGroup}
          onKeyDown={event => {
            if (event.key === 'Escape' && !event.defaultPrevented && layoutTriggerRef.current && !activityOptionsMenu) {
              event.preventDefault()
              changeActivityOptions(null)
            } else libreHistory.onKeyDown(event)
          }}
          onFocusCapture={(event) => {
            if (event.target.closest('#activity-editor')) editorFocusRef.current = event.target
          }}
          toolbar={isMobile && <GeneratorMobileToolbar view={libreView} onView={changeLibreView}
            worksheets={worksheets} sheetIndex={safeSheetIndex} feedbackRef={setPdfFeedbackTarget}
            onPage={(index) => startTransition(() => {
              setSheetIndex(index)
              setBlockIndex(0)
              setActivityOptionsMenu(null)
            })}>
            {worksheetActions}
            {documentMode}
            <div ref={setMobileStructureTarget} />
            <TopbarTools onLogout={logout} compact />
          </GeneratorMobileToolbar>}
          preview={<ResultPanel {...resultPanelProps} documentMode={isMobile ? undefined : documentMode} />}
        >
          {optionsSeparator => <SettingsPanel
            settings={settingsPanelProps}
            section={activitySection}
            onSection={setActivitySection}
            previewEdit={previewEdit}
            optionsSeparator={optionsSeparator}
            header={<LibrePanelHeader>{!isMobile && worksheetActions}</LibrePanelHeader>}
            pdfFeedbackRef={isMobile ? undefined : setPdfFeedbackTarget}
            optionsMenu={activityOptionsMenu}
            onOptionsMenu={changeActivityOptions}
            mobileStructureTarget={isMobile ? mobileStructureTarget : undefined}
            questionScope={`${activePage.domain}:${pageIndex}:${safeBlockIndex}:${activeBlock.exerciseType}:${editableHalf}`}
            sheetLayout={<>
              <WorksheetMarginsFields values={activePage.worksheetMargins} defaults={marginDefaults}
                gap={activePage.exerciseGapPx} defaultGap={activePage.domain === 'tcm-csc' ? 50 : 0}
                showGap={pageExerciseBlocks.length > 1} onMargins={changeWorksheetMargins} onGap={changeExerciseGap} />
              <SheetSettings {...sheetSettings} showChromeControls={false} />
            </>}
            sheetChrome={<>
              <SheetChromeSettings hideChrome={hideChrome} onChange={setHideChrome} heading={false}
                pqHeader={activePage.domain === LOGISTIQUE_PQ_DOMAIN ? institutional.showPqHeader === true : undefined}
                onPqHeaderChange={showPqHeader => setInstitutional(current => ({ ...current, showPqHeader }))} />
              <FooterFields {...footerFields} />
            </>}
            activityActions={canInsertTheory && (
              <div className="worksheet-draw-actions" role="group" aria-label="Actions de l’activité">
                <button type="button" className="button small secondary" onClick={() => addTheoryBeforeExercise(safeBlockIndex)}>
                  Ajouter la théorie avant l’exercice
                </button>
              </div>
            )}
            movement={(canOrderBlocks || canOrderPages) && <section className="activity-layout-group">
              <h4>Ordre dans la fiche</h4>
              {canOrderBlocks && <div className="activity-move-controls" role="group" aria-label="Ordre des exercices">
                <button type="button" className="button small secondary" disabled={(assessment ? assessmentGroup : safeBlockIndex) <= 0}
                  onClick={() => changeOrder('exercise', -1)}>Monter l’exercice</button>
                <button type="button" className="button small secondary"
                  disabled={assessment ? assessmentGroup >= assessmentGroups.length - 1 : safeBlockIndex >= pageExerciseBlocks.length - 1}
                  onClick={() => changeOrder('exercise', 1)}>Descendre l’exercice</button>
              </div>}
              {canOrderPages && <div className="activity-move-controls" role="group" aria-label="Ordre des pages">
                <button type="button" className="button small secondary" disabled={pageIndex <= (assessment ? 1 : 0)}
                  onClick={() => changeOrder('page', -1)}>Monter la page</button>
                <button type="button" className="button small secondary" disabled={pageIndex >= pages.length - 1}
                  onClick={() => changeOrder('page', 1)}>Descendre la page</button>
              </div>}
            </section>}
            presentation={
              <>
                {ctx.isFormes && placeCoordinates && (
                  <div role="group" aria-label="Formes à placer">
                    <FormesPalette
                      marks={activeBlock.coordMarks ?? []}
                      selectedKind={selectedCoordShape}
                      onSelect={setSelectedCoordShape}
                    />
                  </div>
                )}
                {doubleA5 && questionsOverflow && (
                  <p role="alert" className="libre-field-error">Le contenu dépasse une demi-feuille A5. Répartissez-le sur plusieurs pages ou réduisez le contenu.</p>
                )}
              </>
            }
          >
            {!canEditContent && (
              <p className="muted">Pour modifier le contenu de cette activité, choisissez le format Portrait A4.</p>
            )}
            {transformItem && (
              <TransformationEditor key={`${pageIndex}:${safeBlockIndex}:${activeBlock.exerciseType}`}
                config={activeAsPage} item={transformItem} tool={coordTool} onTool={setCoordTool} update={updatePage}
                id={`${arithmeticActivityId(activeBlock, seed, pageIndex, safeBlockIndex, reservedActivityIds)}:${activeBlock.exerciseType}`}
                fields={transientFields} writeField={writeTransientField} />
            )}
            {canEditContent && !editCoordinates && (
              <LibreActivityEditor
                increaseQuestions={(patch) => {
                  setCountLimit('')
                  if (!applyQuestionIncrease(patch)) setCountLimit(countLimitKey)
                }}
                activeBlock={activeBlock}
                activeSheet={activeSheet}
                genericContent={!activeProfile || activeProfile === 'quantites-collection'
                  ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : undefined}
                logistiqueItemsOnSheet={logistiqueItemsOnSheet}
                logistiqueDefaultPoints={pointsPerQuestion}
                logistiqueActiveItems={logistiqueItemsOnSheet
                  ? blockItemsForConfig(selectedWorksheets, pageIndex, safeBlockIndex)?.items : undefined}
                safeBlockIndex={safeBlockIndex}
                isPhraseDomain={ctx.isPhraseDomain}
                isNumberLibreDomain={ctx.isNumberLibreDomain}
                liveArithmetic={arithmetic}
                arithmeticContent={arithmetic ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                liveTcf={liveTcf}
                evalMode={evalMode}
                livePhrase={activeProfile === 'phrase'}
                liveAcm={activeProfile === 'activite-manuelle'}
                liveSante={activeProfile === 'activite-sante'}
                liveSociete={activeProfile === 'activite-societe'}
                liveTcfInformation={activeProfile === 'informations-tcf'}
                grammarWordVocab={activeProfile === 'vocabulaire-illustre' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                liveGrammarScenario={activeProfile === 'parcours-grammaire'}
                onGrammarStage={(stage) => {
                  const index = worksheets.findIndex((sheet, i) => (sheet.configIndex ?? i) === pageIndex &&
                    sheet.blocks.some((block, position) => (block.sourceBlockIndex ?? position) === safeBlockIndex &&
                      block.items[0]?.grammarScenarioStage === stage))
                  if (index >= 0) setSheetIndex(index)
                }}
                fixedGrammarOral={activeProfile === 'oral-grammaire'}
                theory={activeProfile === 'theorie' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                measuredFigures={isFigureMeasureProfile(activeProfile) ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                textExercise={activeProfile === 'question-simple' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                letterGrid={isWordListProfile(activeProfile) ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                logic={activeProfile === 'logique-visuelle' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                phraseOrder={activeProfile === 'mots-dans-l-ordre' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                alphaQuestions={activeProfile === 'questions-alphabetisation' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                gattegnoContent={activeProfile === 'phrase' || activeProfile === 'syntaxe-gattegno' || activeProfile === 'tableau-gattegno'
                  ? blockItemsForConfig(selectedWorksheets, pageIndex, safeBlockIndex) : null}
                syllableContent={activeProfile === 'syllabes-audio' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                listenContent={activeProfile === 'ecoute-de-mots' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                syllableMatchContent={activeProfile === 'syllabes-a-relier' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                wordSearchContent={activeProfile === 'mots-meles' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                soutienPhrases={activeProfile === 'sons-a-compter' || activeProfile === 'determinants' || activeProfile === 'lettres-dans-phrase'
                  ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                audioOrderContent={activeProfile === 'association-audio' ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex) : null}
                grammarSelection={grammarSelection}
                grammarCanRegenerate={grammarSelection !== null && canRerollGrammarSelection(grammarSelection, activeAsPage)}
                arithmeticId={arithmeticActivityId(activeBlock, seed, pageIndex, safeBlockIndex, reservedActivityIds)}
                halfEditor={halfEditor}
                maxQuestions={ctx.maxQuestions}
                transientFields={transientFields}
                onTransientField={writeTransientField}
                isCalliDomain={ctx.isCalliDomain}
                isJeuxDomain={ctx.isJeuxDomain}
                isTcf={ctx.isTcf}
                isGrammaireExercise={ctx.isGrammaireExercise}
                isTpmLike={ctx.isTpmLike}
                mathAssessment={settingsPanelProps.mathAssessment}
                frenchAssessment={frenchAssessmentStatus}
                assessmentDefaultPoints={mathAssessment?.custom ? pointsPerQuestion : undefined}
                isDroites={ctx.isDroites}
                isConstruire={ctx.isConstruire}
                soutienKind={ctx.soutienKind}
                syllableBank={ctx.soutienBank}
                liveWords={activeProfile === 'mots-illustres' || activeProfile === 'mot-a-trou'}
                alphaWords={ctx.isAlphabetisation}
                soutienType1Words={ctx.soutienType1Words}
                soutienType1WordPool={ctx.soutienType1WordPool}
                soutienCompletes={ctx.soutienBank?.completes ?? []}
                soutienBankWords={ctx.soutienBank?.words ?? []}
                calliIsPhrases={ctx.calliIsPhrases}
                calliFields={ctx.calliFields}
                setCalliFieldAt={setCalliFieldAt}
                removeCalliField={removeCalliField}
                addCalliExtraWord={addCalliExtraWord}
                jeuxTemplate={ctx.jeuxTemplate}
                jeuxText={ctx.jeuxText}
                tcfNiveau={ctx.tcfNiveau}
                renderedExercise={frenchAssessment ? editableAssessmentExercise : tcfExerciseOnConfig(worksheets, pageIndex, safeBlockIndex)}
                updatePage={updatePage}
                onRegenerateBlock={regenerateBlock}
              />
            )}
            {canEditContent && !activeProfile && (
              <button type="button" className="button small secondary" onClick={validateManual}>
                Valider les changements
              </button>
            )}
          </SettingsPanel>}
        </GeneratorWorkspace>
        </WorksheetImageProvider>
      </main>
      <Suspense fallback={<LoadingScreen variant="inline" title="Ouverture des outils" />}>
      {saveOpen ? (
        <SaveFicheDialog
          initialName={ficheRef?.name ?? openedFiche?.name ?? ''}
          canUpdate={ficheRef != null}
          onClose={() => setSaveOpen(false)}
          onSubmit={persistFiche}
          onReconnect={(href) => { void libreDraft.flush().finally(() => window.location.assign(href)) }}
        />
      ) : null}
      {bookRequest && <BookStudio request={bookRequest} onClose={() => setBookRequest(null)} />}
      </Suspense>
    </div>
    </PlayCurrentContext.Provider>
  )
}
