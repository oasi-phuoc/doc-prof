import { flePadding } from '@/fle/layout'
import { fleSourceDomain, isFleDomain } from '@/fle/domains'
import { ActivityResetButton } from './ActivityResetButton'
import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { worksheetColumnCapacity } from '@/math/worksheet-columns'
import { exerciseTypeById } from '@/math/catalog'
import { MATH_THEORY_PREFIX } from '@/math/theory-lessons'
import type { ExerciseBlock, PerimeterOutlineColor } from '@/math/types'
import { ETRE_THEORY_TYPE } from '@/grammaire/theory/etre-layout'
import { ACTIVITY_MAX_SPACE, ACTIVITY_MIN_WIDTH, ANSWER_LINE_HEIGHT_PX_MAX, ANSWER_LINE_HEIGHT_PX_MIN,
  ANSWER_LINE_WIDTH_PX_DEFAULT, ANSWER_LINE_WIDTH_PX_MAX, ANSWER_LINE_WIDTH_PX_MIN, COLUMN_GAP_PX_MAX, COLUMN_GRID_GAP, COLUMN_PADDING_PX_MAX,
  minimumColumnGap, QUESTION_GAP_PX_DEFAULT, QUESTION_GAP_PX_MAX, QUESTION_GAP_PX_MIN, QUESTION_PADDING_PX_MAX,
  type ActivityLayout } from '@/math/activity-spacing'
import { hasAdjustableColumnGrid } from '@/math/column-arith'
import { POWER_SIMPLIFY } from '@/math/power-templates'
import { ROOT_SIMPLIFY } from '@/math/root-practice'
import { INLINE_BLANK_PX_DEFAULT, INLINE_BLANK_PX_MAX, INLINE_BLANK_PX_MIN } from '@/tcf/inline-blank'
import { RangeSetting } from './RangeSetting'
import { EtreTheorySettings } from './EtreTheorySettings'
import { StudyTheoryTableSettings, studyTheoryTables } from './StudyTheoryTableSettings'
import { DraftGridControls } from './DraftGridControls'
import { blockItemsForConfig, worksheetBlockColumns, worksheetSheetsAtConfig } from './sheet-items'
import { pageBlocks } from '@/math/page-model'
import type { WorksheetSettingsScope } from './FreeNumberControls'
import type { SettingsPanelProps } from './SettingsPanel'

const answerSelector = ':is(.answer-line-field, .inline-answer-line, .inline-blank, .write-line, .phrase-write-line, .dictee-write-line, .figure-properties-line, .numeracy-blank, .illustrated-blank, .sequence-term.blank, .real-map-answer, .problem-response-line):not(.is-attached)'
const tableRows = ':is(.syllable-match-table, .read-phrases-table, .audio-match-table, .determinant-fill-table, .dictee-grid-table, .phrase-scramble-table, .classify-angles-table, .grammar-co-true-false, .tcf-assoc-people, .glossary-table) tr + tr, .coord-transform-col li + li'

function measureBlock(stage: Element, pageIndex: number, blockIndex: number) {
  const scope = stage.querySelector('[data-worksheet-config]') ? `[data-worksheet-config="${pageIndex}"] ` : ''
  const blocks = Array.from(stage.querySelectorAll<HTMLElement>(`${scope}[data-source-block-index="${blockIndex}"]`))
  const find = (selector: string) => {
    for (const block of blocks) {
      const element = block.querySelector<HTMLElement>(selector)
      if (element) return element
    }
  }
  const first = blocks[0]
  const title = find(':scope > .exercise-heading')
  const heading = title && getComputedStyle(title).display !== 'none' ? title : undefined
  const line = find('.tcf-lignes > .tcf-ligne, .tcf-lignes > li > .tcf-ligne, .grammar-production-lines > .answer-line-field')
  const fle = stage.querySelector(`${scope}.fle-sheet-content`)
  const answer = find(answerSelector) ?? fle?.querySelector<HTMLElement>(
    '.va-write, .fle-line, .fle-blank, .fd-write, .ft-line .ft-key, .phrase-write-line, .fq-write, .fv-blank, .reg-line strong, .reg-cloze strong, .fle-label-line span, .health-gap span, .va-review div'
  )
  const blank = find('.inline-answer-line:not(.is-attached)')
  const grid = find('.exercise-grid:has(> .exercise-item)') ?? find('.exercise-grid')
  const style = grid && getComputedStyle(grid)
  // Sur téléphone l’aperçu est masqué pendant l’édition. Les pistes peuvent encore être en repeat().
  const tracks = style?.gridTemplateColumns ?? ''
  const multipleColumns = style?.display === 'grid' && (tracks.startsWith('repeat(')
    ? parseInt(tracks.slice(7), 10) > 1 : tracks.split(' ').length > 1)
  const pixels = (value?: string) => value && Number.isFinite(parseFloat(value)) ? Math.round(parseFloat(value)) : undefined
  return {
    before: first && pixels(getComputedStyle(first).paddingTop),
    afterHeading: heading && pixels(getComputedStyle(heading).marginBottom),
    grid: Boolean(grid),
    multipleColumns,
    rowGap: pixels(style?.rowGap),
    columnGap: pixels(style?.columnGap),
    multipleRows: Boolean(find('.coord-questions > * + *, .mental-closest-question + .mental-closest-question')),
    table: Boolean(find(tableRows)),
    answer: answer ? answer.offsetWidth || ANSWER_LINE_WIDTH_PX_DEFAULT : undefined,
    line: line ? line.offsetHeight || pixels(getComputedStyle(line).height) || ANSWER_LINE_HEIGHT_PX_MIN : undefined,
    blank: blank ? blank.offsetWidth || INLINE_BLANK_PX_DEFAULT : undefined,
    colored: Boolean(find('[data-instruction-color]')),
  }
}

function useBlockMetrics(visible: boolean, previewFrameRef: SettingsPanelProps['previewFrameRef'],
  pageIndex: number, safeBlockIndex: number, previewWorksheets: SettingsPanelProps['previewWorksheets'],
  previewMode: SettingsPanelProps['previewMode'], safeSheetIndex: number) {
  const [metrics, setMetrics] = useState<ReturnType<typeof measureBlock>>()
  useLayoutEffect(() => {
    if (!visible) return
    const frame = previewFrameRef.current
    const stage = frame?.closest('.sheet-stage') ?? frame
    const measured = stage ? measureBlock(stage, pageIndex, safeBlockIndex) : undefined
    setMetrics(current => {
      if (!current || !measured) return measured
      const keys = Object.keys(measured) as (keyof typeof measured)[]
      return keys.every(key => current[key] === measured[key]) ? current : measured
    })
  }, [visible, previewFrameRef, previewWorksheets, previewMode, safeSheetIndex, safeBlockIndex, pageIndex])

  return metrics
}

function ActivitySize({ block, update, metrics, allowWidth, children }: {
  children?: ReactNode
  block: ExerciseBlock
  update: SettingsPanelProps['updatePage']
  metrics?: ReturnType<typeof measureBlock>
  allowWidth: boolean
}) {
  const layout = block.activityLayout ?? {}
  function change(patch: ActivityLayout) {
    update({ activityLayout: patch })
  }

  return <section className="activity-layout-group">
    <div className="activity-layout-heading">
      <h4>Dimensions et position</h4>
      <ActivityResetButton label="Rétablir la position et la taille" disabled={!block.activityLayout}
        onReset={() => update({ activityLayout: undefined })} />
    </div>
    <div className="activity-layout-grid">
      {allowWidth && <>
        <div className="settings-section">
          <RangeSetting label="Largeur de l’exercice" min={ACTIVITY_MIN_WIDTH} max={100} unit="%"
            value={layout.width ?? 100} onChange={width => change({ width })}
            onReset={layout.width == null ? undefined : () => change({ width: undefined })} />
        </div>
        <div className="settings-section">
          <b>Alignement de l’exercice</b>
          <div className="mode-toggle is-3" role="group" aria-label="Alignement de l’exercice">
            {([['left', 'À gauche'], ['center', 'Au centre'], ['right', 'À droite']] as const).map(([id, label]) =>
              <button type="button" key={id} aria-pressed={(layout.align ?? 'center') === id}
                className={(layout.align ?? 'center') === id ? 'active' : ''} disabled={!layout.width}
                onClick={() => change({ align: id })}>{label}</button>)}
          </div>
          <small className="muted">Réduisez la largeur pour déplacer l’exercice.</small>
        </div>
      </>}
      <div className="settings-section">
        <RangeSetting label="Espace avant l’exercice" min={0} max={ACTIVITY_MAX_SPACE}
          value={layout.before ?? metrics?.before ?? 15} onChange={before => change({ before })}
          onReset={layout.before == null ? undefined : () => change({ before: undefined })} />
      </div>
      {children}
      {(metrics?.afterHeading != null || layout.afterHeading != null) && <div className="settings-section">
        <RangeSetting label="Espace après la consigne" min={0} max={ACTIVITY_MAX_SPACE}
          value={layout.afterHeading ?? metrics?.afterHeading ?? 15} onChange={afterHeading => change({ afterHeading })}
          onReset={layout.afterHeading == null ? undefined : () => change({ afterHeading: undefined })} />
      </div>}
    </div>
  </section>
}

export function ActivityLayoutSettings({ settings: p, showInstructionColors, visible, fieldsTarget, movement }: {
  settings: SettingsPanelProps
  showInstructionColors: boolean
  visible: boolean
  fieldsTarget: (target: HTMLDivElement | null) => void
  movement?: ReactNode
}) {
  const { activeBlock, previewFrameRef, pages, pageIndex, safeBlockIndex, compactColumns, onWorksheetSettingsTarget } = p
  const type = activeBlock.exerciseType
  const selectionKey = `${pageIndex}:${safeBlockIndex}:${type}`
  const [selection, setSelection] = useState<{ key: string; value: WorksheetSettingsScope }>()
  const targets = useMemo(() => visible && pages[pageIndex] ? ({
    page: pageBlocks(pages[pageIndex]).some((block, i) => i !== safeBlockIndex && block.exerciseType === type),
    document: pages.some((page, i) => i !== pageIndex && pageBlocks(page).some(block => block.exerciseType === type)),
  }) : { page: false, document: false }, [visible, pages, pageIndex, safeBlockIndex, type])
  const scope = selection?.key === selectionKey && selection.value !== 'exercise' && targets[selection.value]
    ? selection.value : 'exercise'
  const updatePage = (patch: Partial<ExerciseBlock>) => p.applyActivityLayout(patch, scope)
  const sheets = visible ? worksheetSheetsAtConfig(p.previewWorksheets, p.pageIndex) : []
  const blocks = sheets.flatMap(({ sheet }) => sheet.blocks.filter((block, index) =>
    (block.sourceBlockIndex ?? index) === p.safeBlockIndex))
  const rendered = blocks[0]
  const items = rendered?.items ?? []
  const columns = rendered ? worksheetBlockColumns({ ...rendered, compactColumns }) : 1
  const columnGrid = hasAdjustableColumnGrid(activeBlock.exerciseType)
  const gridGap = columnGrid ? COLUMN_GRID_GAP : 0
  const columnGapOffset = gridGap || minimumColumnGap(columns, items)
  const alignSimplifications = activeBlock.exerciseType === POWER_SIMPLIFY || activeBlock.exerciseType === ROOT_SIMPLIFY
  const columnGapMinimum = Math.max(columnGapOffset, alignSimplifications ? 25 : 0)
  const standard = p.mathAssessment === 'standard' || p.frenchAssessment === 'standard'
  const metrics = useBlockMetrics(visible, previewFrameRef, pageIndex, safeBlockIndex,
    p.previewWorksheets, p.previewMode, p.safeSheetIndex)
  const hasRowSpacing = metrics?.multipleRows || metrics?.grid && blocks.some(block => block.items.length > worksheetBlockColumns({ ...block, compactColumns }))
  const hasColumnSpacing = metrics?.multipleColumns && blocks.some(block => worksheetBlockColumns({ ...block, compactColumns }) > 1 && worksheetColumnCapacity(block) > 1)
  const allowPadding = hasRowSpacing || metrics?.table
  const fle = isFleDomain(p.activePage.domain)
  const allowLines = !fle && metrics?.answer != null
  const answerLineWidth = metrics?.answer == null ? undefined : Math.min(ANSWER_LINE_WIDTH_PX_MAX, Math.max(ANSWER_LINE_WIDTH_PX_MIN, metrics.answer))
  const answerWidthControl = <RangeSetting label="Longueur des traits de réponse"
    min={ANSWER_LINE_WIDTH_PX_MIN} max={ANSWER_LINE_WIDTH_PX_MAX}
    value={activeBlock.answerLineWidthPx ?? answerLineWidth ?? ANSWER_LINE_WIDTH_PX_DEFAULT}
    onChange={answerLineWidthPx => updatePage({ answerLineWidthPx, answerLineAutoWidth:undefined })}
    onReset={activeBlock.answerLineWidthPx == null && !activeBlock.answerLineAutoWidth ? undefined : () => updatePage({ answerLineWidthPx:undefined, answerLineAutoWidth:undefined })} />
  const inlineBlankWidth = !fle ? metrics?.blank : undefined
  const answerLineHeight = !standard ? metrics?.line : undefined
  const columnGapDefault = metrics?.columnGap
  const fullItems = visible ? blockItemsForConfig(p.worksheets, p.pageIndex, p.safeBlockIndex)?.items ?? [] : []
  const showEtreTheorySettings = activeBlock.exerciseType === ETRE_THEORY_TYPE && fullItems.some(item => item.grammarStudy?.spacing)
  const studyTables = showEtreTheorySettings ? [] : studyTheoryTables(fullItems, ['algèbre', 'géométrie', 'santé'].includes(fleSourceDomain(p.activeAsPage.domain, type)))
  // Les activités de mesure à l’échelle et les planches de cartes gardent leur largeur d’impression.
  const fixedWidth = p.isJeuxDomain || p.isCalliDomain || p.isReperage || items.some(item =>
    item.layout === 'segment-measure' || item.layout === 'coord' || item.layout === 'card-grid') ||
    (p.activePage.domain === 'géométrie' && activeBlock.topic === 'grandeurs-mesures' && !activeBlock.exerciseType.startsWith(MATH_THEORY_PREFIX))

  function updateQuestionGap(questionGapPx: number | undefined) {
    updatePage({ questionGapPx })
  }

  function updateColumnGap(columnGapPx: number | undefined) {
    updatePage({ columnGapPx })
  }

  return <div className="activity-special-options">
    {(targets.page || targets.document) && <label className="select-shell">
      <span>Appliquer les réglages de présentation à</span>
      <select className="pill-input" value={scope}
        onChange={event => setSelection({ key: selectionKey, value: event.currentTarget.value as WorksheetSettingsScope })}>
        <option value="exercise">Cet exercice</option>
        {targets.page && <option value="page">Cette page · exercices du même type</option>}
        {targets.document && <option value="document">Toute la fiche · exercices du même type</option>}
      </select>
    </label>}
    <ActivitySize block={activeBlock} update={updatePage} metrics={metrics} allowWidth={!fixedWidth}>
      {fle && <div className="settings-section">{answerWidthControl}</div>}
    </ActivitySize>
    {movement}
    {p.questionsOverflow && <p role="status" className="questions-overflow-hint">
      Le contenu dépasse de la page. Réduisez les espaces ou le nombre de questions.
    </p>}
    <section className="activity-layout-group">
      <h4>Disposition et espacements</h4>
      <div className="activity-layout-grid" ref={fieldsTarget} />
      <div className="activity-layout-grid">
          {hasRowSpacing && <div className="settings-section">
            <RangeSetting label="Entre les lignes de questions" min={gridGap || QUESTION_GAP_PX_MIN} max={QUESTION_GAP_PX_MAX + gridGap}
              value={activeBlock.questionGapPx != null ? gridGap + activeBlock.questionGapPx : gridGap || Math.max(QUESTION_GAP_PX_MIN, (metrics?.rowGap ?? QUESTION_GAP_PX_DEFAULT) - (activeBlock.questionPaddingPx ?? 0))}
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
          {hasColumnSpacing && <div className="settings-section">
            <RangeSetting label="Espace intérieur des colonnes" min={0} max={COLUMN_PADDING_PX_MAX}
              value={activeBlock.columnPaddingPx ?? 0}
              onChange={columnPaddingPx => updatePage({ columnPaddingPx: columnPaddingPx || undefined })}
              onReset={activeBlock.columnPaddingPx == null ? undefined : () => updatePage({ columnPaddingPx: undefined })} />
          </div>}
          {fle && <div className="settings-section">
            <RangeSetting label="Espacement après chaque question" min={0} max={QUESTION_PADDING_PX_MAX}
              value={flePadding(activeBlock.questionPaddingPx ?? rendered?.questionPaddingPx,items[0]?.flePage?.dossier)}
              onChange={questionPaddingPx => updatePage({questionPaddingPx})}
              onReset={activeBlock.questionPaddingPx == null ? undefined : () => updatePage({questionPaddingPx:undefined})}/>
          </div>}
          {!fle && allowPadding && <div className="settings-section">
            <RangeSetting label="Espacement vertical supplémentaire" min={0} max={QUESTION_PADDING_PX_MAX}
              value={activeBlock.questionPaddingPx ?? 0}
              onChange={questionPaddingPx => updatePage({ questionPaddingPx: questionPaddingPx || undefined })}
              onReset={activeBlock.questionPaddingPx ? () => updatePage({ questionPaddingPx: undefined }) : undefined} />
          </div>}
      </div>
    </section>
    <section className="activity-layout-group">
      <h4>Réponses</h4>
      <div className="activity-layout-grid">
          {allowLines && <div className="settings-section">
            <label className="activity-option-check">
              <input type="checkbox" checked={Boolean(activeBlock.answerLineAutoWidth)}
                onChange={event => updatePage({ answerLineAutoWidth: event.currentTarget.checked || undefined })} />
              <span>Traits de réponse sur la largeur disponible</span>
            </label>
            {!activeBlock.answerLineAutoWidth && answerWidthControl}
          </div>}
          {!activeBlock.answerLineAutoWidth && activeBlock.answerLineWidthPx == null && inlineBlankWidth != null && <div className="settings-section">
            <RangeSetting label="Longueur du trait dans le texte" min={INLINE_BLANK_PX_MIN} max={INLINE_BLANK_PX_MAX}
              value={activeBlock.inlineBlankPx ?? inlineBlankWidth}
              onChange={inlineBlankPx => updatePage({ inlineBlankPx })}
              onReset={activeBlock.inlineBlankPx == null ? undefined : () => updatePage({ inlineBlankPx: undefined })} />
          </div>}
          {answerLineHeight != null && <div className="settings-section">
            <RangeSetting label="Hauteur des lignes de réponse" min={ANSWER_LINE_HEIGHT_PX_MIN} max={ANSWER_LINE_HEIGHT_PX_MAX}
              value={activeBlock.answerLineHeightPx ?? answerLineHeight ?? ANSWER_LINE_HEIGHT_PX_MIN}
              onChange={answerLineHeightPx => updatePage({ answerLineHeightPx })}
              onReset={activeBlock.answerLineHeightPx == null ? undefined : () => updatePage({ answerLineHeightPx: undefined })} />
          </div>}
      </div>
    </section>
    <section className="activity-layout-group">
      <h4>Présentation et supports</h4>
      <div className="activity-layout-grid">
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
          {showInstructionColors && metrics?.colored && <label className="activity-option-check">
            <input type="checkbox" checked={!activeBlock.plainInstructionColors}
              onChange={event => updatePage({ plainInstructionColors: !event.currentTarget.checked })} />
            <span>Couleurs dans la consigne</span>
          </label>}
          <DraftGridControls isTpmLike={p.isTpmLike} pages={p.pages} activeBlock={activeBlock}
            setAllTpmDraftGrids={p.setAllTpmDraftGrids} setAllDraftGrids={p.setAllDraftGrids} />
      </div>
      {showEtreTheorySettings && <EtreTheorySettings layout={activeBlock.etreTheoryLayout}
        onChange={etreTheoryLayout => updatePage({ etreTheoryLayout })} />}
      {studyTables.length > 0 && <StudyTheoryTableSettings tables={studyTables} widths={activeBlock.studyTableWidths}
        onChange={studyTableWidths => updatePage({ studyTableWidths })} />}
    </section>
    <details className="worksheet-settings libre-theory-block">
      <summary>Options par question ou par section</summary>
      <div className="worksheet-settings-list" ref={onWorksheetSettingsTarget} />
    </details>
  </div>
}
