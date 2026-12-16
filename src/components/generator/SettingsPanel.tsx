import { exerciseTypeById } from '@/math/catalog'
import { MATH_THEORY_PREFIX } from '@/math/theory-lessons'
import type { PerimeterOutlineColor } from '@/math/types'
import { MathValuesSettings, type ApplyMathValues } from './FreeNumberControls'
import { worksheetValueKind } from '@/math/worksheet-values'
import { ILLUSTRATED_DIVISION } from '@/math/illustrated-division'
import { PhraseSettings } from './PhraseSettings'
import type { ApplyPhraseSettings } from './phrase-settings'
import type { LogistiqueDiploma } from '@/logistique/catalog'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from 'react'
import { ActivityQuestionsContext } from './ActivityQuestions'
import { ActivityRecordings, itemRecordings } from './ActivityRecordings'
import { MathExerciseAudio } from '@/components/math/MathExerciseAudio'
import { hasMathAudioPrompts } from '@/math/audio-prompts'
import { GeneratorActionsMenu } from './GeneratorMobileToolbar'
import { PageStructureTabs } from '@/components/generator/PageStructureTabs'
import {
  DomainThemeTypeFields,
  type DomainThemeTypeFieldsProps,
} from '@/components/generator/DomainThemeTypeFields'
import { CalliSettingsPanel } from '@/components/generator/CalliSettingsPanel'
import { SoutienVocabFields } from '@/components/generator/SoutienVocabFields'
import { QuestionsColumnsFields } from '@/components/generator/QuestionsColumnsFields'
import { CoordLibreSettings } from '@/components/generator/CoordLibreSettings'
import { DraftGridControls } from '@/components/generator/DraftGridControls'
import { blockItemsForConfig, worksheetBlockColumns, worksheetSheetsAtConfig } from '@/components/generator/sheet-items'
import { rememberSpacingPreferences, rememberSpacingSection, spacingSectionOpen } from '@/components/generator/libre/preferences'
import { RangeSetting } from './RangeSetting'
import { EtreTheorySettings } from './EtreTheorySettings'
import { StudyTheoryTableSettings, studyTheoryTables } from './StudyTheoryTableSettings'
import { ETRE_THEORY_TYPE } from '@/grammaire/theory/etre-layout'
import { RefreshIcon } from './WorksheetSheet'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { ANSWER_LINE_HEIGHT_PX_MAX, ANSWER_LINE_HEIGHT_PX_MIN, ANSWER_LINE_WIDTH_PX_DEFAULT, ANSWER_LINE_WIDTH_PX_MAX,
  ANSWER_LINE_WIDTH_PX_MIN, COLUMN_GAP_PX_MAX, COLUMN_GRID_GAP, minimumColumnGap, QUESTION_GAP_PX_DEFAULT,
  QUESTION_GAP_PX_MAX, QUESTION_GAP_PX_MIN, QUESTION_PADDING_PX_MAX } from '@/math/activity-spacing'
import { hasAdjustableColumnGrid } from '@/math/column-arith'
import { POWER_SIMPLIFY } from '@/math/power-templates'
import { ROOT_SIMPLIFY } from '@/math/root-practice'
import { INLINE_BLANK_PX_DEFAULT, INLINE_BLANK_PX_MAX, INLINE_BLANK_PX_MIN } from '@/tcf/inline-blank'
import type { CoordTool } from '@/components/generator/useCoordEditing'
import type { VocabWordEntry } from '@/francais/vocab-learn'
import type { SoutienComplete } from '@/francais/soutien/banks'
import type { TcfNiveau } from '@/tcf/types'
import type { resolveAxesGrid } from '@/math/coord-reperage'
import type {
  CoordShape,
  Difficulty,
  Domain,
  ExerciseBlock,
  Figure,
  PageConfig,
  PreviewMode,
  WorksheetPage,
} from '@/math/types'

const ACTIVITY_OPTIONS = {
  layout: 'Mise en page de la fiche',
  chrome: 'En-tête et pied de page',
  questions: 'Questions sélectionnées',
} as const
export type ActivityOptionsMenu = keyof typeof ACTIVITY_OPTIONS

const activityOptionsIcons: readonly { menu: Exclude<ActivityOptionsMenu, 'questions'>; path: string }[] = [
  { menu: 'layout', path: 'M3 5h18v14H3zM7 5v14M17 5v14M10 9h4m-4 3h4m-4 3h4' },
  { menu: 'chrome', path: 'M5 3h14v18H5zM5 8h14M5 16h14m-11-5h8m-8 2h5' },
]

export type SettingsPanelProps = {
  recovery?: ReactNode
  previewFrameRef: RefObject<HTMLDivElement | null>
  previewWorksheets: WorksheetPage[]
  previewMode: PreviewMode
  onWorksheetSettingsTarget: (target: HTMLDivElement | null) => void
  spacingPreferenceKey?: string
  liveCoordQuestions?: boolean
  editCoordinates: boolean
  worksheets: WorksheetPage[]
  pages: PageConfig[]
  safeSheetIndex: number
  setSheetIndex: (index: number) => void
  setBlockIndex: Dispatch<SetStateAction<number>>
  pageIndex: number
  pageExerciseBlocks: readonly ExerciseBlock[]
  safeBlockIndex: number
  activeSheet: WorksheetPage | undefined
  firstExerciseNo: number
  isTpmLike: boolean
  mathAssessment: 'standard' | 'custom' | null
  frenchAssessment: 'standard' | 'custom' | null
  onCopyAssessment?: () => void
  onChooseAssessmentActivity?: (patch: Partial<ExerciseBlock>) => void
  addPage: () => void
  addExerciseOnPage: () => void
  removePage: (configIdx: number) => void
  removeExerciseOnPage: (blockIndex: number) => void

  isJeuxDomain: boolean
  isCalliDomain: boolean
  evalMode: boolean
  showModeSwitch: boolean
  pointsPerQuestion: number
  setPointsPerQuestion: Dispatch<SetStateAction<number>>
  sheetTotalPoints: number
  activePage: PageConfig
  changeDomain: (next: Domain, diploma?: LogistiqueDiploma) => void
  allowedDomains: Domain[]
  accessAccount: string | null
  isTcf: boolean
  tcfNiveau: TcfNiveau
  soutienSelection: DomainThemeTypeFieldsProps['soutienSelection']
  activeBlock: ExerciseBlock
  changeTopic: (topic: string) => void
  available: Array<{ id: string; label: string }>
  isSoutienFr: boolean
  isAlphabetisation: boolean
  changeSoutienLetter: (letterId: string) => void
  changeSoutienSound: (soundId: string) => void
  isGrammaireDomain: boolean
  isGrammaireExercise: boolean
  isLogique: boolean
  gramSubthemes: Array<{ id: string; label: string }>
  gramSubtheme: { id: string; label: string } | undefined
  changeGramSubtheme: (subId: string) => void
  isPhraseDomain: boolean
  isPhraseChart: boolean
  libreMode: boolean
  applyPhraseSettings: ApplyPhraseSettings
  updatePage: (patch: Partial<ExerciseBlock>) => void
  applyMathValues: ApplyMathValues
  typeChoices: Array<{ id: string; label: string }>
  activeAsPage: PageConfig
  isReperage: boolean
  isVocabLearn: boolean
  isGramTheory: boolean
  isNumberLibreDomain: boolean
  isQuadType: boolean
  quadPool: Figure[]

  calliIsPhrases: boolean
  calliIsLibre: boolean
  calliFields: string[]
  vocabDifficultyOptions: Array<{ value: Difficulty; label: string }>
  vocabSubgroups: Array<{ id: string; label: string }>
  activeVocabSubgroup: string | undefined

  isSoutienMots: boolean
  isSoutienCompleter: boolean
  isVocabPool: boolean
  isVocabProd: boolean
  soutienType1Words: string[]
  soutienType1WordPool: string[]
  soutienBankSound: string | undefined
  soutienCompletes: readonly SoutienComplete[]
  soutienBankWords: readonly string[]
  vocabLearnWords: VocabWordEntry[]
  vocabSelectedIds: string[]
  vocabCustomWords: VocabWordEntry[]

  isTransform: boolean
  isSoutienLignes: boolean
  isSoutienMotsCount: boolean
  isSoutienRelier: boolean
  isSoutienCols123: boolean
  isSoutienCols345: boolean
  isAlphaMotsCols: boolean
  isAlphaSyllabeTableCols: boolean
  isAlphaPrononcerCols: boolean
  hideColumnsOption: boolean
  soutienKind: string | undefined
  questionsInputOverflow: boolean
  bankOverflow: boolean
  bankQuestionCap: number | undefined
  questionsOverflow: boolean
  changeQuestionCount: (count: number) => void
  applyQuestionIncrease: (patch: Partial<ExerciseBlock>) => boolean
  questionCountAtLimit: boolean
  maxQuestions: number
  isTpmInfoPage: boolean
  isSoutienMotsMeles: boolean

  isFormes: boolean
  isCadrans: boolean
  isComposer: boolean
  isDroites: boolean
  isConstruire: boolean
  axesGrid: ReturnType<typeof resolveAxesGrid>
  updateAxesGrid: (patch: Partial<ExerciseBlock>) => void
  coordTool: CoordTool
  setCoordTool: Dispatch<SetStateAction<CoordTool>>
  placeCoordMark: (x: number, y: number, kind: CoordShape) => void
  placeOrigin: (col: number, row: number) => void
  removeCoordMark: (x: number, y: number) => void

  setAllTpmDraftGrids: (value: boolean) => void
  setAllDraftGrids: (value: boolean) => void
}

export function SettingsPanel({
  settings, header, pdfFeedbackRef, optionsMenu, optionsSeparator, onOptionsMenu, questionScope, sheetLayout, sheetChrome, activityActions, presentation, mobileStructureTarget, children,
}: {
  settings: SettingsPanelProps
  header?: ReactNode
  pdfFeedbackRef?: (target: HTMLDivElement | null) => void
  mobileStructureTarget?: HTMLDivElement | null
  optionsMenu: ActivityOptionsMenu | null
  optionsSeparator?: ReactNode
  onOptionsMenu: (menu: ActivityOptionsMenu | null) => void
  questionScope: string
  sheetLayout: ReactNode
  sheetChrome: ReactNode
  activityActions?: ReactNode
  presentation?: ReactNode
  children?: ReactNode
}) {
  const [target, setTarget] = useState<HTMLDivElement | null>(null)
  const [selection, setSelection] = useState<{ scope: string; keys: Set<string> }>()
  const selected = optionsMenu === 'questions' && selection?.scope === questionScope ? selection.keys : new Set<string>()
  const menu = optionsMenu === 'questions' && !selected.size ? null : optionsMenu
  useEffect(() => {
    if (menu !== optionsMenu) onOptionsMenu(menu)
  }, [menu, optionsMenu, onOptionsMenu])

  const keepQuestions = useCallback((group: string, keys: readonly string[]) => {
    setSelection((current) => {
      if (!current || ![...current.keys].some((key) => key.startsWith(group) && !keys.includes(key))) return current
      return { ...current, keys: new Set([...current.keys].filter((key) => !key.startsWith(group) || keys.includes(key))) }
    })
  }, [])

  function toggleQuestion(key: string) {
    const keys = new Set(selected)
    if (keys.has(key)) keys.delete(key)
    else keys.add(key)
    setSelection({ scope: questionScope, keys })
    onOptionsMenu(keys.size ? 'questions' : null)
  }

  const { activeBlock, activeAsPage, updatePage } = settings
  const currentBlock = settings.activeSheet?.blocks.find((block, index) => (block.sourceBlockIndex ?? index) === settings.safeBlockIndex)
  const audioItems = currentBlock && blockItemsForConfig(settings.worksheets, settings.pageIndex, settings.safeBlockIndex)?.items
  const mathAudioBlock = currentBlock && audioItems && hasMathAudioPrompts(currentBlock.exerciseType)
    ? { ...currentBlock, items: audioItems } : undefined
  const activityRecordings = currentBlock && !mathAudioBlock ? [...new Set([
    ...(currentBlock.corrigeAudios ?? []),
    ...(currentBlock.document?.audioSrc ? [currentBlock.document.audioSrc] : []),
    ...(audioItems ?? currentBlock.items).flatMap(itemRecordings),
  ])] : []
  const math = activeAsPage.domain === 'algèbre' || activeAsPage.domain === 'géométrie'
  const valueKind = math ? worksheetValueKind(activeBlock) : undefined

  function openQuestion(key: string) {
    setSelection({ scope: questionScope, keys: new Set([key]) })
    onOptionsMenu('questions')
  }

  return (
    <>
      <aside
        className="side-tool-panel is-libre no-print"
        id="activity-editor"
        aria-label="Paramètres de l’activité"
        tabIndex={-1}
      >
        {header}
        {pdfFeedbackRef && <div className="worksheet-pdf-feedback" ref={pdfFeedbackRef} />}
        <div className="side-tool-panel-body">
          <div className="activity-settings">
            <ActivitySettings {...settings} activityActions={activityActions} presentation={presentation} mobileStructureTarget={mobileStructureTarget} />
          </div>
          {valueKind && <MathValuesSettings
            key={activeBlock.exerciseType === ILLUSTRATED_DIVISION ? `${questionScope}:${activeBlock.numeracyVariant ?? ''}` : questionScope}
            block={activeBlock} onApply={settings.applyMathValues}
            onGridColumnsChange={additionColumnDigits => updatePage({ additionColumnDigits })} />}
          <section className="activity-sheet-content" aria-label="Contenu de la fiche">
            <b>Contenu de la fiche</b>
            <ActivityContentSettings settings={settings} />
            <ActivityQuestionsContext.Provider value={{ target, selected, toggle: toggleQuestion, open: openQuestion, keepQuestions, block: mathAudioBlock }}>
              {children}
            </ActivityQuestionsContext.Provider>
          </section>
          {mathAudioBlock ? <details className="activity-recordings">
            <summary>Audio de l’exercice complet</summary>
            <MathExerciseAudio block={mathAudioBlock} fullOnly />
          </details> : <ActivityRecordings sources={activityRecordings} label="Audios de l’activité" />}
          <ActivitySpecialOptions key={settings.spacingPreferenceKey} settings={settings}
            showInstructionColors={math && !/(?:theorie|glossaire)/.test(activeBlock.exerciseType)} />
        </div>
      </aside>
      {menu && optionsSeparator}
      <ActivityOptionsPanel settings={settings} menu={menu} onClose={() => onOptionsMenu(null)}
        sheetLayout={sheetLayout} sheetChrome={sheetChrome} questionTarget={setTarget} focusQuestions={Boolean(mobileStructureTarget)} />
    </>
  )
}

function ActivityContentSettings({ settings: p }: { settings: SettingsPanelProps }) {
  const blockIndex = p.safeBlockIndex
  const items = blockItemsForConfig(p.worksheets, p.pageIndex, blockIndex)?.items ?? []
  const standard = p.mathAssessment === 'standard' || p.frenchAssessment === 'standard'
  let title: string | undefined
  if (p.libreMode && !standard && !p.isJeuxDomain && !p.isTpmInfoPage) {
    for (const { sheet } of worksheetSheetsAtConfig(p.worksheets, p.pageIndex)) {
      const block = sheet.blocks.find((entry, index) => (entry.sourceBlockIndex ?? index) === blockIndex)
      if (block?.title && !block.realMapPart && block.items.length &&
          !block.items.every(item => item.countingCase?.id === 'moutons') &&
          !block.items.some(({ layout, acm, logistiqueGlossaryEntry }) => layout === 'theory' || acm || logistiqueGlossaryEntry)) {
        title = block.title
        break
      }
    }
  }
  const showEtreTheorySettings = p.activeBlock.exerciseType === ETRE_THEORY_TYPE && items.some(item => item.grammarStudy?.spacing)
  const studyTables = showEtreTheorySettings ? [] : studyTheoryTables(items, ['algèbre', 'géométrie', 'santé'].includes(p.activeAsPage.domain))
  return <>
    {title && <div className="activity-title-setting">
      <label className="libre-field">
        <span>Titre</span>
        <input className="pill-input" type="text" maxLength={120} value={p.activeBlock.sheetTitle ?? title}
          onChange={(event) => p.updatePage({ sheetTitle: event.currentTarget.value })} />
      </label>
      {p.activeBlock.sheetTitle !== undefined && <button type="button" className="button small secondary"
        onClick={() => p.updatePage({ sheetTitle: undefined })}>Rétablir le titre d’origine</button>}
    </div>}
    {showEtreTheorySettings && <EtreTheorySettings layout={p.activeBlock.etreTheoryLayout}
      onChange={etreTheoryLayout => p.updatePage({ etreTheoryLayout })} />}
    {studyTables.length > 0 && <StudyTheoryTableSettings tables={studyTables} widths={p.activeBlock.studyTableWidths}
      onChange={studyTableWidths => p.updatePage({ studyTableWidths })} />}
    <details className="worksheet-settings libre-theory-block">
      <summary>Réglages du contenu</summary>
      <div className="worksheet-settings-list" ref={p.onWorksheetSettingsTarget} />
    </details>
  </>
}

function ActivitySettings(p: SettingsPanelProps & { activityActions?: ReactNode; presentation?: ReactNode; mobileStructureTarget?: HTMLDivElement | null }) {
  const libre = p.libreMode
  return (
    <>
      {p.recovery}
      {(p.mathAssessment || p.frenchAssessment) && <p className="muted" role="status">
        {(p.mathAssessment ?? p.frenchAssessment) === 'custom' ? `Évaluation personnalisée · ${p.sheetTotalPoints.toLocaleString('fr-CH')} pts` : 'Évaluation standard'}
      </p>}
      {p.onCopyAssessment && <button type="button" className="button small secondary" onClick={p.onCopyAssessment}>
        Créer une copie personnalisée
      </button>}
      {p.onChooseAssessmentActivity && <small className="muted">
        Choisir un autre support ouvre une copie personnalisée.
      </small>}
      <PageStructureTabs
        worksheets={p.worksheets}
        pages={p.pages}
        safeSheetIndex={p.safeSheetIndex}
        setSheetIndex={p.setSheetIndex}
        setBlockIndex={p.setBlockIndex}
        pageIndex={p.pageIndex}
        pageExerciseBlocks={p.pageExerciseBlocks}
        safeBlockIndex={p.safeBlockIndex}
        activeSheet={p.activeSheet}
        firstExerciseNo={p.firstExerciseNo}
        isTpmLike={p.isTpmLike}
        fixedAssessmentStructure={Boolean(p.frenchAssessment)}
        libreMode={libre}
        addPage={p.addPage}
        addExerciseOnPage={p.addExerciseOnPage}
        removePage={p.removePage}
        removeExercise={p.removeExerciseOnPage}
        mobileStructureTarget={p.mobileStructureTarget}
      />
      <div className="field-group">
        {p.activityActions}
        <DomainThemeTypeFields
          isJeuxDomain={p.isJeuxDomain}
          isCalliDomain={p.isCalliDomain}
          evalMode={p.evalMode}
          showModeSwitch={p.showModeSwitch}
          pointsPerQuestion={p.pointsPerQuestion}
          setPointsPerQuestion={p.setPointsPerQuestion}
          sheetTotalPoints={p.sheetTotalPoints}
          worksheets={p.worksheets}
          pageIndex={p.pageIndex}
          isTpmLike={p.isTpmLike}
          frenchAssessment={p.frenchAssessment}
          onChooseAssessmentActivity={p.onChooseAssessmentActivity}
          activePage={p.activePage}
          changeDomain={p.changeDomain}
          allowedDomains={p.allowedDomains}
          accessAccount={p.accessAccount}
          isTcf={p.isTcf}
          tcfNiveau={p.tcfNiveau}
          soutienSelection={p.soutienSelection}
          activeBlock={p.activeBlock}
          changeTopic={p.changeTopic}
          available={p.available}
          isSoutienFr={p.isSoutienFr}
          isAlphabetisation={p.isAlphabetisation}
          changeSoutienLetter={p.changeSoutienLetter}
          changeSoutienSound={p.changeSoutienSound}
          isGrammaireDomain={p.isGrammaireDomain}
          isLogique={p.isLogique}
          gramSubthemes={p.gramSubthemes}
          gramSubtheme={p.gramSubtheme}
          changeGramSubtheme={p.changeGramSubtheme}
          isPhraseDomain={p.isPhraseDomain}
          libreMode={p.libreMode}
          safeBlockIndex={p.safeBlockIndex}
          updatePage={p.updatePage}
          applyQuestionIncrease={p.applyQuestionIncrease}
          typeChoices={p.typeChoices}
          activeAsPage={p.activeAsPage}
          isReperage={p.isReperage}
          isVocabLearn={p.isVocabLearn}
          isGramTheory={p.isGramTheory}
          isNumberLibreDomain={p.isNumberLibreDomain}
          isQuadType={p.isQuadType}
          quadPool={p.quadPool}
        >
          <QuestionsColumnsFields
            libreMode={p.libreMode}
            activeBlock={p.activeBlock}
            updatePage={p.updatePage}
            isTransform={p.isTransform}
            isReperage={p.isReperage}
            isSoutienLignes={p.isSoutienLignes}
            isSoutienMotsCount={p.isSoutienMotsCount}
            isSoutienRelier={p.isSoutienRelier}
            isSoutienCompleter={p.isSoutienCompleter}
            isSoutienCols123={p.isSoutienCols123}
            isSoutienCols345={p.isSoutienCols345}
            isAlphaMotsCols={p.isAlphaMotsCols}
            isAlphaSyllabeTableCols={p.isAlphaSyllabeTableCols}
            isAlphaPrononcerCols={p.isAlphaPrononcerCols}
            hideColumnsOption={p.hideColumnsOption}
            isAlphabetisation={p.isAlphabetisation}
            soutienKind={p.soutienKind}
            questionsInputOverflow={p.questionsInputOverflow}
            bankOverflow={p.bankOverflow}
            bankQuestionCap={p.bankQuestionCap}
            questionsOverflow={p.questionsOverflow}
            changeQuestionCount={p.changeQuestionCount}
            questionCountAtLimit={p.questionCountAtLimit}
            maxQuestions={p.maxQuestions}
            isPhraseDomain={p.isPhraseDomain}
            isPhraseChart={p.isPhraseChart}
            isVocabLearn={p.isVocabLearn}
            isVocabPool={p.isVocabPool}
            isGramTheory={p.isGramTheory}
            isGrammaireDomain={p.isGrammaireDomain}
            isGrammaireExercise={p.isGrammaireExercise}
            isLogique={p.isLogique}
            isJeuxDomain={p.isJeuxDomain}
            isCalliDomain={p.isCalliDomain}
            isSoutienFr={p.isSoutienFr}
            isTcf={p.isTcf}
            isTpmInfoPage={p.isTpmInfoPage}
            isSoutienMots={p.isSoutienMots}
            isSoutienMotsMeles={p.isSoutienMotsMeles}
            isTpmLike={p.isTpmLike}
            mathAssessment={p.mathAssessment}
            frenchAssessment={Boolean(p.frenchAssessment)}
            evalMode={p.evalMode}
            activeSheet={p.activeSheet}
            safeBlockIndex={p.safeBlockIndex}
            firstExerciseNo={p.firstExerciseNo}
            sheetTotalPoints={p.sheetTotalPoints}
          />
        </DomainThemeTypeFields>
        <CalliSettingsPanel
          isCalliDomain={p.isCalliDomain}
          libreMode={p.libreMode}
          activeBlock={p.activeBlock}
          updatePage={p.updatePage}
          calliIsPhrases={p.calliIsPhrases}
          calliIsLibre={p.calliIsLibre}
          calliFields={p.calliFields}
          vocabDifficultyOptions={p.vocabDifficultyOptions}
          vocabSubgroups={p.vocabSubgroups}
          activeVocabSubgroup={p.activeVocabSubgroup}
        />
        <SoutienVocabFields
          isVocabPool={p.isVocabPool}
          isVocabLearn={p.isVocabLearn}
          isVocabProd={p.isVocabProd}
          activeBlock={p.activeBlock}
          updatePage={p.updatePage}
          vocabSubgroups={p.vocabSubgroups}
          activeVocabSubgroup={p.activeVocabSubgroup}
          vocabLearnWords={p.vocabLearnWords}
          vocabSelectedIds={p.vocabSelectedIds}
          vocabCustomWords={p.vocabCustomWords}
        />
        <PhraseSettings key={`${p.activeAsPage.domain}:${p.pageIndex}:${p.safeBlockIndex}:${p.activeBlock.exerciseType}`}
          domain={p.activeAsPage.domain} activeBlock={p.activeBlock} onApply={p.applyPhraseSettings} />
        <CoordLibreSettings
          liveCoordQuestions={p.liveCoordQuestions}
          activeBlock={p.activeBlock}
          activeAsPage={p.activeAsPage}
          updatePage={p.updatePage}
          isFormes={p.editCoordinates && p.isFormes}
          isCadrans={p.editCoordinates && p.isCadrans}
          isComposer={p.isComposer}
          isDroites={Boolean(p.liveCoordQuestions) && p.isDroites}
          isConstruire={Boolean(p.liveCoordQuestions) && p.isConstruire}
          axesGrid={p.axesGrid}
          updateAxesGrid={p.updateAxesGrid}
          coordTool={p.coordTool}
          setCoordTool={p.setCoordTool}
          placeCoordMark={p.placeCoordMark}
          placeOrigin={p.placeOrigin}
          removeCoordMark={p.removeCoordMark}
          activeSheet={p.activeSheet}
          safeBlockIndex={p.safeBlockIndex}
        />
        <DraftGridControls
          isTpmLike={p.isTpmLike}
          pages={p.pages}
          activeBlock={p.activeBlock}
          setAllTpmDraftGrids={p.setAllTpmDraftGrids}
          setAllDraftGrids={p.setAllDraftGrids}
        />
      </div>
      {libre && (
        <div className="libre-sheet-settings">
          {p.presentation}
        </div>
      )}
    </>
  )
}

function ActivitySpecialOptions({ settings: p, showInstructionColors }: { settings: SettingsPanelProps; showInstructionColors: boolean }) {
  const libre = p.libreMode
  const { activeBlock, spacingPreferenceKey, updatePage } = p
  const isActiveBlock = (block: WorksheetPage['blocks'][number], index: number) =>
    (block.sourceBlockIndex ?? index) === p.safeBlockIndex
  const rendered = p.activeSheet?.blocks.find(isActiveBlock) ?? p.previewWorksheets
    .filter((sheet, index) => (sheet.configIndex ?? index) === p.pageIndex)
    .flatMap((sheet) => sheet.blocks.filter(isActiveBlock))[0]
  const items = rendered?.items ?? []
  const columns = rendered ? worksheetBlockColumns(rendered) : 1
  const columnGrid = hasAdjustableColumnGrid(p.activeBlock.exerciseType)
  const gridGap = columnGrid ? COLUMN_GRID_GAP : 0
  const columnGapOffset = gridGap || minimumColumnGap(columns, items)
  const alignSimplifications = activeBlock.exerciseType === POWER_SIMPLIFY || activeBlock.exerciseType === ROOT_SIMPLIFY
  const columnGapMinimum = Math.max(columnGapOffset, alignSimplifications ? 25 : 0)
  const questionCount = rendered?.sourceQuestionCount ?? items.length
  const hasRowSpacing = questionCount > columns || items.some(({ layout }) => layout !== 'inline')
  const hasColumnSpacing = columns > 1 && questionCount > 1
  const standard = p.mathAssessment === 'standard' || p.frenchAssessment === 'standard'
  const [open, setOpen] = useState(() => spacingSectionOpen(spacingPreferenceKey))
  const [inlineBlankWidth, setInlineBlankWidth] = useState<number>()
  const [answerLineWidth, setAnswerLineWidth] = useState<number>()
  const [answerLineHeight, setAnswerLineHeight] = useState<number>()
  const [columnGapDefault, setColumnGapDefault] = useState<number>()
  useEffect(() => {
    const frame = p.previewFrameRef.current
    const selector = `[data-source-block-index="${p.safeBlockIndex}"]`
    const active = frame?.querySelector(selector) ?? frame?.closest('.sheet-stage')?.querySelector(selector)
    const blank = libre ? active?.querySelector<HTMLElement>('.inline-answer-line') : undefined
    const line = libre && !standard ? active?.querySelector<HTMLElement>(
      '.tcf-lignes > .tcf-ligne, .tcf-lignes > li > .tcf-ligne, .grammar-production-lines > .answer-line-field',
    ) : undefined
    const firstAnswer = active?.querySelector<HTMLElement>('.exercise-item :is(.answer-line-field, .write-line, .inline-answer-line)') ?? line
    if (!activeBlock.answerLineAutoWidth && activeBlock.answerLineWidthPx == null) {
      setAnswerLineWidth(firstAnswer?.offsetWidth ? Math.min(ANSWER_LINE_WIDTH_PX_MAX,
        Math.max(ANSWER_LINE_WIDTH_PX_MIN, firstAnswer.offsetWidth)) : undefined)
    }
    setInlineBlankWidth(blank ? blank.offsetWidth || INLINE_BLANK_PX_DEFAULT : undefined)
    // Sur téléphone, la feuille est masquée pendant l’édition.
    setAnswerLineHeight(line ? line.offsetHeight || Number.parseFloat(getComputedStyle(line).height) || undefined : undefined)
    if (activeBlock.columnGapPx == null) {
      const grid = active?.querySelector('.exercise-grid')
      const gap = grid ? Number.parseFloat(getComputedStyle(grid).columnGap) : NaN
      setColumnGapDefault(Number.isFinite(gap) ? gap : undefined)
    }
  }, [libre, standard, activeBlock.answerLineAutoWidth, activeBlock.answerLineWidthPx, activeBlock.columnGapPx,
    p.previewFrameRef, p.previewWorksheets, p.previewMode, p.safeSheetIndex, p.safeBlockIndex])

  function updateQuestionGap(questionGapPx: number | undefined) {
    updatePage({ questionGapPx })
    rememberSpacingPreferences(spacingPreferenceKey, { questionGapPx })
  }

  function updateColumnGap(columnGapPx: number | undefined) {
    updatePage({ columnGapPx })
    rememberSpacingPreferences(spacingPreferenceKey, { columnGapPx })
  }

  return (
    <details className="phrase-settings activity-special-options" open={open} onToggle={event => {
      const next = event.currentTarget.open
      setOpen(next)
      rememberSpacingSection(spacingPreferenceKey, next)
    }}>
      <summary>Options spéciales</summary>
      {exerciseTypeById[activeBlock.exerciseType]?.topic === 'perimetres' && !activeBlock.exerciseType.startsWith(MATH_THEORY_PREFIX) &&
        <label className="libre-field is-line">
          <span>Couleur des contours</span>
          <select className="libre-line-input" value={activeBlock.perimeterOutlineColor ?? ''}
            onChange={event => updatePage({ perimeterOutlineColor: (event.currentTarget.value || undefined) as PerimeterOutlineColor | undefined })}>
            <option value="">Par défaut</option>
            <option value="black">Noir</option>
            <option value="blue">Bleu</option>
            <option value="green">Vert</option>
            <option value="purple">Violet</option>
            <option value="varied">Couleurs variées</option>
          </select>
        </label>}
      {showInstructionColors && <label className="activity-option-check">
        <input type="checkbox" checked={!activeBlock.plainInstructionColors}
          onChange={event => updatePage({ plainInstructionColors: !event.currentTarget.checked })} />
        <span>Couleurs dans la consigne</span>
      </label>}
      <div className="settings-section">
        <RangeSetting label="Espacement vertical supplémentaire" min={0} max={QUESTION_PADDING_PX_MAX}
          value={activeBlock.questionPaddingPx ?? 0}
          onChange={questionPaddingPx => updatePage({ questionPaddingPx: questionPaddingPx || undefined })}
          onReset={activeBlock.questionPaddingPx ? () => updatePage({ questionPaddingPx: undefined }) : undefined} />
      </div>
      <div className="settings-section">
        <label className="activity-option-check">
          <input type="checkbox" checked={Boolean(activeBlock.answerLineAutoWidth)}
            onChange={event => updatePage({ answerLineAutoWidth: event.currentTarget.checked || undefined })} />
          <span>Traits de réponse sur la largeur disponible</span>
        </label>
        {!activeBlock.answerLineAutoWidth && <RangeSetting label="Longueur des traits de réponse"
          min={ANSWER_LINE_WIDTH_PX_MIN} max={ANSWER_LINE_WIDTH_PX_MAX}
          value={activeBlock.answerLineWidthPx ?? answerLineWidth ?? ANSWER_LINE_WIDTH_PX_DEFAULT}
          onChange={answerLineWidthPx => updatePage({ answerLineWidthPx })}
          onReset={activeBlock.answerLineWidthPx == null ? undefined : () => updatePage({ answerLineWidthPx: undefined })} />}
      </div>
      {!activeBlock.answerLineAutoWidth && activeBlock.answerLineWidthPx == null && inlineBlankWidth != null && <div className="settings-section">
        <RangeSetting label="Longueur du trait dans le texte" min={INLINE_BLANK_PX_MIN} max={INLINE_BLANK_PX_MAX}
          value={activeBlock.inlineBlankPx ?? inlineBlankWidth}
          onChange={inlineBlankPx => updatePage({ inlineBlankPx })}
          onReset={activeBlock.inlineBlankPx == null ? undefined : () => updatePage({ inlineBlankPx: undefined })} />
      </div>}
      {(answerLineHeight != null || activeBlock.answerLineHeightPx != null) && <div className="settings-section">
        <RangeSetting label="Hauteur des lignes de réponse" min={ANSWER_LINE_HEIGHT_PX_MIN} max={ANSWER_LINE_HEIGHT_PX_MAX}
          value={activeBlock.answerLineHeightPx ?? answerLineHeight ?? ANSWER_LINE_HEIGHT_PX_MIN}
          onChange={answerLineHeightPx => updatePage({ answerLineHeightPx })}
          onReset={activeBlock.answerLineHeightPx == null ? undefined : () => updatePage({ answerLineHeightPx: undefined })} />
      </div>}
      {hasRowSpacing && <div className="settings-section">
        <RangeSetting label="Entre les lignes de questions" min={gridGap || QUESTION_GAP_PX_MIN} max={QUESTION_GAP_PX_MAX + gridGap}
          value={gridGap + (activeBlock.questionGapPx ?? (columnGrid ? 0 : QUESTION_GAP_PX_DEFAULT))}
          onChange={value => updateQuestionGap(value - gridGap)}
          onReset={activeBlock.questionGapPx == null ? undefined : () => updateQuestionGap(undefined)} />
      </div>}
      {hasColumnSpacing && <div className="settings-section">
        <RangeSetting label="Entre les colonnes" min={columnGapMinimum} max={columnGapOffset + COLUMN_GAP_PX_MAX}
          value={Math.max(columnGapMinimum, activeBlock.columnGapPx == null
            ? columnGapDefault ?? (columnGapMinimum || 15) : columnGapOffset + activeBlock.columnGapPx)}
          onChange={value => updateColumnGap(value - columnGapOffset)}
          onReset={activeBlock.columnGapPx == null ? undefined : () => updateColumnGap(undefined)} />
      </div>}
    </details>
  )
}

function ActivityOptionsPanel({ settings: p, menu, onClose, sheetLayout, sheetChrome, questionTarget, focusQuestions }: {
  settings: SettingsPanelProps
  menu: ActivityOptionsMenu | null
  onClose: () => void
  sheetLayout: ReactNode
  sheetChrome: ReactNode
  questionTarget: (target: HTMLDivElement | null) => void
  focusQuestions: boolean
}) {
  const panel = useRef<HTMLElement>(null)
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!menu) return
    body.current?.scrollTo({ top: 0 })
    if (menu !== 'questions' || focusQuestions) panel.current?.focus({ preventScroll: true })
  }, [menu, focusQuestions])

  function closeMenu() {
    onClose()
    document.querySelector<HTMLButtonElement>('#activity-editor [aria-controls="activity-options-panel"][aria-expanded="true"]')
      ?.focus({ preventScroll: true })
  }

  const vocabulary = isSchoolKind(p.activeBlock.exerciseType, 'lexique')
  return (
    <aside className="side-tool-panel activity-options-panel no-print" id="activity-options-panel"
      ref={panel} hidden={!menu} tabIndex={-1} aria-labelledby="activity-options-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.defaultPrevented) {
          event.stopPropagation()
          closeMenu()
        }
      }}
    >
      <div className="side-tool-panel-head workspace-panel-head">
        <h3 id="activity-options-title">{menu === 'questions' && vocabulary ? 'Mot et illustration' : menu && ACTIVITY_OPTIONS[menu]}</h3>
        <button type="button" className="side-tool-close" onClick={closeMenu}
          aria-label={menu === 'questions' ? vocabulary ? 'Fermer le mot sélectionné' : 'Fermer les questions' : 'Fermer les réglages'}>×</button>
      </div>
      <div className="side-tool-panel-body" ref={body}>
        <div hidden={menu !== 'layout'} className="activity-layout-settings">
          <div className="libre-page-controls">{sheetLayout}</div>
        </div>
        <div hidden={menu !== 'chrome'} className="activity-chrome-settings">{sheetChrome}</div>
        <div hidden={menu !== 'questions'} className="activity-question-editors" ref={questionTarget} />
      </div>
    </aside>
  )

}

function ActivityToolbarGroup({ label, caption, children, buttonsRef }: {
  label: string
  caption: string
  children?: ReactNode
  buttonsRef?: (target: HTMLDivElement | null) => void
}) {
  return (
    <div className="activity-toolbar-group" role="group" aria-label={label}>
      <div className="activity-toolbar-buttons" ref={buttonsRef}>{children}</div>
      <small>{caption}</small>
    </div>
  )
}

// Reserve room for the heading and all action groups, including optional exports.
const INLINE_ACTIONS_MIN_EM = 44

export function LibrePanelHeader({ children }: { children?: ReactNode }) {
  const header = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)
  const hasActions = Boolean(children)

  useLayoutEffect(() => {
    const element = header.current
    if (!hasActions || !element) return
    const measure = () => {
      const fontSize = parseFloat(getComputedStyle(element).fontSize)
      setCompact(element.clientWidth < INLINE_ACTIONS_MIN_EM * fontSize)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    measure()
    return () => observer.disconnect()
  }, [hasActions])

  return <div ref={header} className="side-tool-panel-head workspace-panel-head">
    <h3>Paramètres de l’activité</h3>
    {hasActions && (compact ? <GeneratorActionsMenu>{children}</GeneratorActionsMenu> : children)}
  </div>
}

export function WorksheetActions({ history, onGenerate, onRefresh, documentActionsRef, previewActions, optionsMenu, onOptionsMenu }: {
  history: { canUndo: boolean; canRedo: boolean; undo: () => void; redo: () => void }
  onGenerate: () => void
  onRefresh: () => void
  documentActionsRef: (target: HTMLDivElement | null) => void
  previewActions?: ReactNode
  optionsMenu: ActivityOptionsMenu | null
  onOptionsMenu: (menu: ActivityOptionsMenu) => void
}) {
  return (
    <div className="activity-panel-actions" role="group" aria-label="Actions de la fiche">
      <ActivityToolbarGroup label="Historique" caption="Annuler · Rétablir">
        <button type="button" className="print-chip is-icon" title="Annuler" aria-label="Annuler" disabled={!history.canUndo} onClick={history.undo}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 5 3 10l5 5M3 10h12a5 5 0 0 1 0 10" />
          </svg>
        </button>
        <button type="button" className="print-chip is-icon" title="Rétablir" aria-label="Rétablir" disabled={!history.canRedo} onClick={history.redo}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m16 5 5 5-5 5m5-5H9a5 5 0 0 0 0 10" />
          </svg>
        </button>
      </ActivityToolbarGroup>
      <ActivityToolbarGroup label="Tirage" caption="Générer · Actualiser">
        <button type="button" className="print-chip is-icon" title="Générer une fiche complète" aria-label="Générer" onClick={onGenerate}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10zm0 0v7h7M12 12v6m-3-3h6" />
          </svg>
        </button>
        <button type="button" className="print-chip is-icon" title="Actualiser le tirage des exercices de la fiche" aria-label="Actualiser" onClick={onRefresh}>
          <RefreshIcon />
        </button>
      </ActivityToolbarGroup>
      <ActivityToolbarGroup label="Fichiers" caption="Enregistrer · Exporter" buttonsRef={documentActionsRef} />
      {previewActions && <ActivityToolbarGroup label="Affichage" caption="Corrigé">
        {previewActions}
      </ActivityToolbarGroup>}
      <ActivityToolbarGroup label="Réglages" caption="Présentation de la fiche">
        {activityOptionsIcons.map(({ menu, path }) => (
          <button key={menu} type="button" className="print-chip is-icon activity-options-button"
            title={ACTIVITY_OPTIONS[menu]} aria-label={ACTIVITY_OPTIONS[menu]}
            data-mobile-label={menu === 'layout' ? 'Mise en page' : ACTIVITY_OPTIONS[menu]}
            aria-expanded={menu === optionsMenu} aria-controls="activity-options-panel"
            onClick={() => onOptionsMenu(menu)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={path} />
            </svg>
          </button>
        ))}
      </ActivityToolbarGroup>
    </div>
  )
}
