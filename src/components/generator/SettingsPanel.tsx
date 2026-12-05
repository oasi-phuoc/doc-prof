import type { LogistiqueDiploma } from '@/logistique/catalog'
import { useEffect, useState, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from 'react'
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
import { worksheetBlockColumns } from '@/components/generator/sheet-items'
import { rememberSpacingPreferences, rememberSpacingSection, spacingSectionOpen } from '@/components/generator/libre/preferences'
import { RangeSetting } from './RangeSetting'
import { ANSWER_LINE_HEIGHT_PX_MAX, ANSWER_LINE_HEIGHT_PX_MIN, COLUMN_GAP_PX_MAX, QUESTION_GAP_PX_DEFAULT, QUESTION_GAP_PX_MAX, QUESTION_GAP_PX_MIN } from '@/math/activity-spacing'
import { INLINE_BLANK_PX_DEFAULT, INLINE_BLANK_PX_MAX, INLINE_BLANK_PX_MIN } from '@/tcf/inline-blank'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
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
  PhraseVerbGroup,
  PreviewMode,
  WorksheetPage,
} from '@/math/types'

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
  setSheetIndex: Dispatch<SetStateAction<number>>
  setBlockIndex: Dispatch<SetStateAction<number>>
  setPages: Dispatch<SetStateAction<PageConfig[]>>
  pageIndex: number
  pageExerciseBlocks: ExerciseBlock[]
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

  isJeuxDomain: boolean
  isCalliDomain: boolean
  evalMode: boolean
  setEvalMode: Dispatch<SetStateAction<boolean>>
  institutional: InstitutionalHeader
  setInstitutional: Dispatch<SetStateAction<InstitutionalHeader>>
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
  setVerbGroup: (next: PhraseVerbGroup) => void
  updatePage: (patch: Partial<ExerciseBlock>) => void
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

export function SettingsPanel({ settings, header, documentActions, presentation, children }: {
  settings: SettingsPanelProps
  header?: ReactNode
  documentActions: ReactNode
  presentation?: ReactNode
  children?: ReactNode
}) {
  return (
    <aside
      className="side-tool-panel is-libre no-print"
      id="activity-editor"
      aria-label="Paramètres de l’activité"
      tabIndex={-1}
    >
      {header}
      <div className="side-tool-panel-body">
        <div className="activity-settings">
          <ActivitySettings {...settings} documentActions={documentActions} presentation={presentation} />
        </div>
        {children}
      </div>
    </aside>
  )
}

function ActivitySettings(p: SettingsPanelProps & { documentActions: ReactNode; presentation?: ReactNode }) {
  const libre = p.libreMode
  const isActiveBlock = (block: WorksheetPage['blocks'][number], index: number) =>
    (block.sourceBlockIndex ?? index) === p.safeBlockIndex
  const rendered = p.activeSheet?.blocks.find(isActiveBlock) ?? p.previewWorksheets
    .filter((sheet, index) => (sheet.configIndex ?? index) === p.pageIndex)
    .flatMap((sheet) => sheet.blocks.filter(isActiveBlock))[0]
  const items = rendered?.items ?? []
  const columns = rendered ? worksheetBlockColumns(rendered) : 1
  const hasRowSpacing = items.length > columns || items.some(({ layout }) => layout !== 'inline')
  const hasColumnSpacing = columns > 1 && items.length > 1
  const standard = p.mathAssessment === 'standard' || p.frenchAssessment === 'standard'
  const heading = libre && !standard && !p.isJeuxDomain
    ? p.worksheets.filter((sheet, index) => (sheet.configIndex ?? index) === p.pageIndex)
      .flatMap((sheet) => sheet.blocks.filter(isActiveBlock))
      .find((block) => block.exerciseIndex > 0 && block.title && block.items.length > 0 &&
        !block.items.some(({ layout, acm, logistiqueGlossaryEntry }) => layout === 'theory' || acm || logistiqueGlossaryEntry))
    : undefined
  const [inlineBlankWidth, setInlineBlankWidth] = useState<number>()
  const [answerLineHeight, setAnswerLineHeight] = useState<number>()
  useEffect(() => {
    const stage = p.previewFrameRef.current?.closest('.sheet-stage')
    const active = `[data-source-block-index="${p.safeBlockIndex}"]`
    const blank = libre ? stage?.querySelector<HTMLElement>(
      `${active} .inline-answer-line`,
    ) : undefined
    const line = libre && !standard ? stage?.querySelector<HTMLElement>(
      `${active} :is(.tcf-lignes > .tcf-ligne, .tcf-lignes > li > .tcf-ligne, .grammar-production-lines > .answer-line-field)`,
    ) : undefined
    setInlineBlankWidth(blank ? blank.offsetWidth || INLINE_BLANK_PX_DEFAULT : undefined)
    // Sur téléphone, la feuille est masquée pendant l’édition.
    setAnswerLineHeight(line ? line.offsetHeight || Number.parseFloat(getComputedStyle(line).height) || undefined : undefined)
  }, [libre, standard, p.previewFrameRef, p.previewWorksheets, p.previewMode, p.safeSheetIndex, p.safeBlockIndex])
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
        setPages={p.setPages}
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
      />
      <div className="field-group">
        {p.documentActions}
        <DomainThemeTypeFields
          isJeuxDomain={p.isJeuxDomain}
          isCalliDomain={p.isCalliDomain}
          evalMode={p.evalMode}
          setEvalMode={p.setEvalMode}
          institutional={p.institutional}
          setInstitutional={p.setInstitutional}
          pointsPerQuestion={p.pointsPerQuestion}
          setPointsPerQuestion={p.setPointsPerQuestion}
          sheetTotalPoints={p.sheetTotalPoints}
          worksheets={p.worksheets}
          pageIndex={p.pageIndex}
          isTpmLike={p.isTpmLike}
          mathAssessment={p.mathAssessment}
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
          isPhraseChart={p.isPhraseChart}
          libreMode={p.libreMode}
          setVerbGroup={p.setVerbGroup}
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
        />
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
          {(hasRowSpacing || hasColumnSpacing || inlineBlankWidth != null || answerLineHeight != null) && (
            <details className="libre-theory-block" key={p.spacingPreferenceKey}
              open={spacingSectionOpen(p.spacingPreferenceKey)}
              onToggle={(event) => rememberSpacingSection(p.spacingPreferenceKey, event.currentTarget.open)}>
              <summary>Espacement de l’activité</summary>
              {inlineBlankWidth != null && <div className="settings-section">
                <RangeSetting label="Longueur du trait dans le texte" min={INLINE_BLANK_PX_MIN} max={INLINE_BLANK_PX_MAX}
                  value={p.activeBlock.inlineBlankPx ?? inlineBlankWidth}
                  onChange={(inlineBlankPx) => p.updatePage({ inlineBlankPx })}
                  onReset={p.activeBlock.inlineBlankPx == null ? undefined : () => p.updatePage({ inlineBlankPx: undefined })} />
              </div>}
              {answerLineHeight != null && <div className="settings-section">
                <RangeSetting label="Hauteur des lignes de réponse" min={ANSWER_LINE_HEIGHT_PX_MIN} max={ANSWER_LINE_HEIGHT_PX_MAX}
                  value={p.activeBlock.answerLineHeightPx ?? answerLineHeight}
                  onChange={(answerLineHeightPx) => p.updatePage({ answerLineHeightPx })}
                  onReset={p.activeBlock.answerLineHeightPx == null ? undefined : () => p.updatePage({ answerLineHeightPx: undefined })} />
              </div>}
              {hasRowSpacing && <div className="settings-section">
                <RangeSetting label="Entre les lignes de questions" min={QUESTION_GAP_PX_MIN} max={QUESTION_GAP_PX_MAX}
                  value={p.activeBlock.questionGapPx ?? QUESTION_GAP_PX_DEFAULT}
                  onChange={updateQuestionGap}
                  onReset={p.activeBlock.questionGapPx == null ? undefined : () => updateQuestionGap(undefined)} />
              </div>}
              {hasColumnSpacing && <SpacingField name="Entre les colonnes" value={p.activeBlock.columnGapPx}
                onChange={(columnGapPx) => {
                  p.updatePage({ columnGapPx })
                  rememberSpacingPreferences(p.spacingPreferenceKey, { columnGapPx })
                }} />}
            </details>
          )}
          <details className="libre-theory-block worksheet-settings">
            <summary>Présentation du contenu</summary>
            {heading && <div className="settings-section activity-title-setting">
              <label className="libre-field">
                <span>Titre de l’activité</span>
                <input className="pill-input" type="text" maxLength={120} value={p.activeBlock.sheetTitle ?? ''}
                  placeholder={heading.title}
                  onChange={(event) => p.updatePage({ sheetTitle: event.currentTarget.value || undefined })} />
              </label>
              {p.activeBlock.sheetTitle && <button type="button" className="button small secondary"
                onClick={() => p.updatePage({ sheetTitle: undefined })}>Rétablir le titre d’origine</button>}
            </div>}
            <div className="worksheet-settings-list" ref={p.onWorksheetSettingsTarget} />
          </details>
          {p.presentation}
        </div>
      )}
    </>
  )

  function updateQuestionGap(questionGapPx: number | undefined) {
    p.updatePage({ questionGapPx })
    rememberSpacingPreferences(p.spacingPreferenceKey, { questionGapPx })
  }
}

function SpacingField({ name, value, onChange }: {
  name: string
  value?: number
  onChange: (value: number | undefined) => void
}) {
  const values = Array.from({ length: COLUMN_GAP_PX_MAX + 1 }, (_, pixels) => pixels)
  return (
    <label className="libre-field is-line">
      <span>{name}</span>
      <select className="libre-line-input" value={value ?? ''} onChange={(event) => {
        const selected = event.target.value
        onChange(selected === '' ? undefined : Number(selected))
      }}>
        <option value="">Par défaut</option>
        {values.map((distance) => <option key={distance} value={distance}>{distance} px</option>)}
      </select>
    </label>
  )
}
