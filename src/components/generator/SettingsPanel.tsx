import { QuestionEditorPanel } from '@/fle/comprehension/forms'
import { CorrectionSettings } from './CorrectionSettings'
import { ActivityResetButton } from './ActivityResetButton'
import { logistiquePqStandaloneDocuments } from '@/logistique-pq/catalog'
import { ActivitySections, LayoutFieldsProvider, type ActivitySection } from './ActivitySections'
import { ActivityLayoutSettings } from './ActivityLayoutSettings'
import { previewField, type PreviewEdit } from './preview-edit'
import './activity-panel.css'
import { MathValuesSettings, type ApplyMathValues, type WorksheetSettingsScope } from './FreeNumberControls'
import { worksheetValueKind } from '@/math/worksheet-values'
import { ILLUSTRATED_DIVISION } from '@/math/illustrated-division'
import { PhraseSettings } from './PhraseSettings'
import type { ApplyPhraseSettings } from './phrase-settings'
import { WorkshopEditor } from './LogistiqueWorkshopSettings'
import { logistiqueType, type LogistiqueDiploma } from '@/logistique/catalog'
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from 'react'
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
import { blockItemsForConfig, worksheetSheetsAtConfig } from '@/components/generator/sheet-items'
import { RefreshIcon } from './WorksheetSheet'
import { isSchoolKind } from '@/vie-scolaire/catalog'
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
  compactColumns: boolean
  applyActivityLayout: (patch: Partial<ExerciseBlock>, scope: WorksheetSettingsScope) => void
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
  settings, section, onSection, previewEdit, header, pdfFeedbackRef, optionsMenu, optionsSeparator, onOptionsMenu, questionScope, sheetLayout, sheetChrome, activityActions, presentation, movement, mobileStructureTarget, children,
}: {
  settings: SettingsPanelProps
  section: ActivitySection
  onSection: (section: ActivitySection) => void
  previewEdit?: PreviewEdit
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
  movement?: ReactNode
  children?: ReactNode
}) {
  const body = useRef<HTMLDivElement>(null)
  const [questionEditor, setQuestionEditor] = useState<HTMLDivElement | null>(null)
  const [fieldsTarget, setFieldsTarget] = useState<HTMLDivElement | null>(null)
  const [instructionTarget, setInstructionTarget] = useState<HTMLDivElement | null>(null)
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
  const limit = currentBlock?.fleQuestionLimit
  const audioItems = currentBlock && blockItemsForConfig(settings.worksheets, settings.pageIndex, settings.safeBlockIndex)?.items
  const mathAudioBlock = currentBlock && audioItems && hasMathAudioPrompts(currentBlock.exerciseType)
    ? { ...currentBlock, items: audioItems } : undefined
  const activityRecordings = currentBlock && !mathAudioBlock ? [...new Set([
    ...(currentBlock.corrigeAudios ?? []),
    ...(currentBlock.document?.audioSrc ? [currentBlock.document.audioSrc] : []),
    ...(audioItems ?? currentBlock.items).flatMap(itemRecordings),
  ])] : []
  const math = activeAsPage.domain === 'algèbre' || activeAsPage.domain === 'géométrie'
  const logistics = logistiqueType(activeBlock.exerciseType)
  const valueKind = math ? worksheetValueKind(activeBlock) : undefined

  function openQuestion(key: string) {
    setSelection({ scope: questionScope, keys: new Set([key]) })
    onOptionsMenu('questions')
  }

  const handledEdit = useRef<PreviewEdit>(undefined)
  useLayoutEffect(() => {
    if (section !== 'layout') body.current?.scrollTo({ top: 0 })
  }, [section, settings.pageIndex, settings.safeBlockIndex])

  useLayoutEffect(() => {
    if (!previewEdit || handledEdit.current === previewEdit || !body.current) return
    handledEdit.current = previewEdit
    const panel = body.current.querySelector<HTMLElement>('[role="tabpanel"]:not([hidden])')
    if (!panel) return
    const field = previewField(panel, previewEdit)
    if (field?.dataset.questionKey) {
      // Attendre que le groupe de l’ancien exercice ait libéré sa sélection.
      const key = field.dataset.questionKey
      queueMicrotask(() => {
        if (handledEdit.current === previewEdit && field.isConnected && !panel.hidden) openQuestion(key)
      })
    }
    if (field) {
      field.focus({ preventScroll: true })
      field.scrollIntoView({ block: 'nearest' })
    } else {
      body.current.scrollTop = 0
      panel.focus({ preventScroll: true })
    }
  })

  const panelProps = (id: ActivitySection) => ({
    role: 'tabpanel', id: `activity-${id}`, 'aria-labelledby': `tab-${id}`, hidden: section !== id, tabIndex: 0,
  })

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
        <ActivitySections current={section} onSelect={id => {
          if (menu) onOptionsMenu(null)
          onSection(id)
          body.current?.scrollTo({ top: 0 })
        }} />
        <div className="side-tool-panel-body" ref={body}>
          <div className="activity-navigation">
            <PageStructureTabs
              worksheets={settings.worksheets}
              pages={settings.pages}
              safeSheetIndex={settings.safeSheetIndex}
              setSheetIndex={settings.setSheetIndex}
              setBlockIndex={settings.setBlockIndex}
              pageIndex={settings.pageIndex}
              pageExerciseBlocks={settings.pageExerciseBlocks}
              safeBlockIndex={settings.safeBlockIndex}
              activeSheet={settings.activeSheet}
              firstExerciseNo={settings.firstExerciseNo}
              isTpmLike={settings.isTpmLike}
              fixedAssessmentStructure={Boolean(settings.frenchAssessment)}
              libreMode={settings.libreMode}
              addPage={settings.addPage}
              addExerciseOnPage={settings.addExerciseOnPage}
              removePage={settings.removePage}
              removeExercise={settings.removeExerciseOnPage}
              mobileStructureTarget={mobileStructureTarget}
            />
          </div>
          {limit && <p role="status" className="questions-overflow-hint">
            {limit.requested-limit.shown===1
              ? 'La dernière question dépasse la limite de la feuille. Elle n’est pas affichée.'
              : 'Les dernières questions dépassent la limite de la feuille. Elles ne sont pas affichées.'}
            {' '}La feuille contient {limit.shown} question{limit.shown>1?'s':''} sur {limit.requested}.
          </p>}
          <QuestionEditorPanel.Provider value={{
            detail: activeAsPage.domain.startsWith('fle-') ? {
              target, selected, shown:limit?.shown,
              open:key=>{onSection('content'); openQuestion(key)},
              close:()=>onOptionsMenu(null),
            } : undefined,
            target: questionEditor, current: section === 'content', scope: questionScope,
            show: next => { if (menu) onOptionsMenu(null); onSection(next) },
          }}>
            <LayoutFieldsProvider target={fieldsTarget}>
              <div {...panelProps('exercise')} className="activity-pane">
                <div className="activity-settings">
                  <ActivitySettings {...settings} actions={activityActions} />
                </div>
                {valueKind && <MathValuesSettings
                  key={activeBlock.exerciseType === ILLUSTRATED_DIVISION ? `${questionScope}:${activeBlock.numeracyVariant ?? ''}` : questionScope}
                  block={activeBlock} onApply={settings.applyMathValues}
                  onGridColumnsChange={additionColumnDigits => updatePage({ additionColumnDigits })} />}
                <p className="activity-tip">Dans l’aperçu, cliquez sur un titre, une consigne ou une question pour accéder à son contenu.</p>
                {settings.recovery}
              </div>
              <div {...panelProps('content')} className="activity-pane">
                <section className="activity-sheet-content" aria-label="Contenu de la fiche">
                  {logistics?.kind === 'atelier' ? <WorkshopEditor type={logistics} block={activeBlock} update={updatePage} /> : <>
                  <div ref={setQuestionEditor} className="fq-editor-target" />
                  <ActivityContentSettings settings={settings} />
                  <ActivityQuestionsContext.Provider value={{ target, instructionTarget, selected, toggle: toggleQuestion, open: openQuestion, keepQuestions, block: mathAudioBlock }}>
                    <ContentTools {...settings} presentation={presentation} />
                    {children}
                  </ActivityQuestionsContext.Provider>
                  </>}
                  <div className="activity-instructions" ref={setInstructionTarget} />
                  {settings.evalMode && currentBlock && !settings.isJeuxDomain && (
                    <CorrectionSettings block={currentBlock} points={settings.pointsPerQuestion} update={updatePage} />
                  )}
                </section>
                {mathAudioBlock ? <details className="activity-recordings">
                  <summary>Audio de l’exercice complet</summary>
                  <MathExerciseAudio block={mathAudioBlock} fullOnly />
                </details> : <ActivityRecordings sources={activityRecordings} label="Audios de l’activité" />}
              </div>
              <div {...panelProps('layout')} className="activity-pane">
                <ActivityLayoutSettings settings={settings} movement={movement}
                  visible={section === 'layout'} fieldsTarget={setFieldsTarget}
                  showInstructionColors={math && !/(?:theorie|glossaire)/.test(activeBlock.exerciseType)} />
                <section className="activity-sheet-shortcuts">
                  <h4>Toute la fiche</h4>
                  <div className="activity-move-controls">
                    {activityOptionsIcons.map(({ menu: key }) => <button type="button" className="button small secondary"
                      key={key} aria-expanded={menu === key} aria-controls="activity-options-panel"
                      onClick={() => onOptionsMenu(menu === key ? null : key)}>
                      {key === 'layout' ? 'Format, marges, police et couleurs' : 'Modifier l’en-tête et le pied de page'}
                    </button>)}
                  </div>
                </section>
              </div>
            </LayoutFieldsProvider>
          </QuestionEditorPanel.Provider>
        </div>
      </aside>
      {menu && optionsSeparator}
      <ActivityOptionsPanel settings={settings} menu={menu} onClose={() => onOptionsMenu(null)}
        sheetLayout={sheetLayout} sheetChrome={sheetChrome} questionTarget={setTarget} focusQuestions={Boolean(mobileStructureTarget)} />
    </>
  )
}

function ActivityContentSettings({ settings: p }: { settings: SettingsPanelProps }) {
  const titleId = useId()
  const instructionId = useId()
  const blockIndex = p.safeBlockIndex
  const standard = p.mathAssessment === 'standard' || p.frenchAssessment === 'standard'
  const workTask = logistiquePqStandaloneDocuments.has(p.activeBlock.exerciseType)
  let title: string | undefined
  let workInstruction: string | undefined
  if (p.libreMode && !standard && !p.isJeuxDomain && !p.isTpmInfoPage) {
    for (const { sheet } of worksheetSheetsAtConfig(p.worksheets, p.pageIndex)) {
      const block = sheet.blocks.find((entry, index) => (entry.sourceBlockIndex ?? index) === blockIndex)
      if (workTask && block?.document) {
        title = block.title
        workInstruction = block.instruction
        break
      }
      if (block?.title && !block.realMapPart && block.items.length &&
          !block.items.every(item => item.countingCase?.id === 'moutons') &&
          !block.items.some(({ layout, acm, logistiqueGlossaryEntry }) => layout === 'theory' || acm || logistiqueGlossaryEntry)) {
        title = block.title
        break
      }
    }
  }
  return <>
    {title && <div className="activity-title-setting libre-field">
      <label htmlFor={titleId}>Titre</label>
      <div className="activity-text-field">
        <input id={titleId} className="pill-input" type="text" maxLength={120} value={p.activeBlock.sheetTitle ?? title}
          onChange={(event) => p.updatePage({ sheetTitle: event.currentTarget.value })} />
        {p.activeBlock.sheetTitle !== undefined && <ActivityResetButton inline label="Rétablir le titre d’origine"
          onReset={() => p.updatePage({ sheetTitle: undefined })} />}
      </div>
    </div>}
    {workInstruction != null && <div className="libre-field is-line">
      <label htmlFor={instructionId}>Consigne</label>
      <div className="activity-text-field">
        <textarea id={instructionId} aria-label="Consigne" className="libre-line-input is-textarea" rows={3}
          value={p.activeBlock.libreInstruction ?? workInstruction}
          onChange={event => p.updatePage({ libreInstruction: event.currentTarget.value })} />
        {p.activeBlock.libreInstruction !== undefined && <ActivityResetButton inline label="Rétablir la consigne d’origine"
          onReset={() => p.updatePage({ libreInstruction: undefined })} />}
      </div>
    </div>}
  </>
}

function ContentTools(p: SettingsPanelProps & { presentation?: ReactNode }) {
  return <div className="activity-content-tools">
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
    {p.libreMode && p.presentation}
  </div>
}

function ActivitySettings(p: SettingsPanelProps & { actions?: ReactNode }) {
  return (
    <>
      <div className="field-group">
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
          {(p.mathAssessment || p.frenchAssessment) && <p className="muted" role="status">
            {(p.mathAssessment ?? p.frenchAssessment) === 'custom' ? `Évaluation personnalisée · ${p.sheetTotalPoints.toLocaleString('fr-CH')} pts` : 'Évaluation standard'}
          </p>}
          {p.onCopyAssessment && <button type="button" className="button small secondary" onClick={p.onCopyAssessment}>
            Créer une copie personnalisée
          </button>}
          {p.onChooseAssessmentActivity && <small className="muted">
            Choisir un autre support ouvre une copie personnalisée.
          </small>}
          {p.actions}
          <QuestionsColumnsFields compactColumns={p.compactColumns}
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
        <PhraseSettings key={`${p.activeAsPage.domain}:${p.pageIndex}:${p.safeBlockIndex}:${p.activeBlock.exerciseType}`}
          domain={p.activeAsPage.domain} activeBlock={p.activeBlock} onApply={p.applyPhraseSettings} />
      </div>

    </>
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
          <details className="phrase-settings worksheet-page-layout" open>
            <summary>Présentation de la fiche</summary>
            <div className="libre-page-controls">{sheetLayout}</div>
          </details>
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
