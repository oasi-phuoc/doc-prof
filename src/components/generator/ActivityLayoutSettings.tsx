import { useEffect, useId, useState } from 'react'
import { exerciseTypeById } from '@/math/catalog'
import { MATH_THEORY_PREFIX } from '@/math/theory-lessons'
import type { ExerciseBlock, PerimeterOutlineColor, WorksheetPage } from '@/math/types'
import { worksheetBlockColumns } from '@/math/worksheet-columns'
import type { WorksheetSettingsScope } from './FreeNumberControls'
import type { SettingsPanelProps } from './SettingsPanel'
import { RangeSetting } from './RangeSetting'
import { ANSWER_LINE_HEIGHT_PX_MAX, ANSWER_LINE_HEIGHT_PX_MIN, ANSWER_LINE_WIDTH_PX_DEFAULT, ANSWER_LINE_WIDTH_PX_MAX,
  ANSWER_LINE_WIDTH_PX_MIN, COLUMN_GAP_PX_MAX, COLUMN_GRID_GAP, COLUMN_PADDING_PX_MAX, minimumColumnGap, QUESTION_GAP_PX_DEFAULT,
  QUESTION_GAP_PX_MAX, QUESTION_GAP_PX_MIN, QUESTION_PADDING_PX_MAX } from '@/math/activity-spacing'
import { hasAdjustableColumnGrid } from '@/math/column-arith'
import { POWER_SIMPLIFY } from '@/math/power-templates'
import { ROOT_SIMPLIFY } from '@/math/root-practice'
import { INLINE_BLANK_PX_DEFAULT, INLINE_BLANK_PX_MAX, INLINE_BLANK_PX_MIN } from '@/tcf/inline-blank'

export function ActivityLayoutSettings({ settings: p, showInstructionColors }: { settings: SettingsPanelProps; showInstructionColors: boolean }) {
  const libre = p.libreMode
  const { activeBlock } = p
  const [scope, setScope] = useState<WorksheetSettingsScope>('exercise')
  const scopeId = useId()
  const updatePage = (patch: Partial<ExerciseBlock>) => p.applyActivityLayout(patch, scope)
  const isActiveBlock = (block: WorksheetPage['blocks'][number], index: number) =>
    (block.sourceBlockIndex ?? index) === p.safeBlockIndex
  const rendered = p.activeSheet?.blocks.find(isActiveBlock) ?? p.previewWorksheets
    .filter((sheet, index) => (sheet.configIndex ?? index) === p.pageIndex)
    .flatMap((sheet) => sheet.blocks.filter(isActiveBlock))[0]
  const items = rendered?.items ?? []
  const columns = rendered ? worksheetBlockColumns({ ...rendered, compactColumns: p.compactColumns }) : 1
  const columnGrid = hasAdjustableColumnGrid(p.activeBlock.exerciseType)
  const gridGap = columnGrid ? COLUMN_GRID_GAP : 0
  const columnGapOffset = gridGap || minimumColumnGap(columns, items)
  const alignSimplifications = activeBlock.exerciseType === POWER_SIMPLIFY || activeBlock.exerciseType === ROOT_SIMPLIFY
  const columnGapMinimum = Math.max(columnGapOffset, alignSimplifications ? 25 : 0)
  const questionCount = rendered?.sourceQuestionCount ?? items.length
  const hasRowSpacing = questionCount > columns || items.some(({ layout }) => layout !== 'inline')
  const hasColumnSpacing = columns > 1 && questionCount > 1
  const standard = p.mathAssessment === 'standard' || p.frenchAssessment === 'standard'
  const [inlineBlankWidth, setInlineBlankWidth] = useState<number>()
  const [answerLineWidth, setAnswerLineWidth] = useState<number>()
  const [answerLineHeight, setAnswerLineHeight] = useState<number>()
  const [columnGapDefault, setColumnGapDefault] = useState<number>()
  useEffect(() => {
    const frame = p.previewFrameRef.current
    const selector = `[data-worksheet-config="${p.pageIndex}"] [data-source-block-index="${p.safeBlockIndex}"]`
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
    p.previewFrameRef, p.pageIndex, p.previewWorksheets, p.previewMode, p.safeSheetIndex, p.safeBlockIndex])

  return (
    <section className="activity-special-options" aria-labelledby={`${scopeId}-title`}>
      <h4 id={`${scopeId}-title`}>Présentation de l’exercice</h4>
      <label className="select-shell">
        <span>Appliquer les réglages à</span>
        <select id={scopeId} className="pill-input" value={scope}
          onChange={event => setScope(event.currentTarget.value as WorksheetSettingsScope)}>
          <option value="exercise">Cet exercice</option>
          <option value="page">Cette page · exercices du même type</option>
          <option value="document">Toute la fiche · exercices du même type</option>
        </select>
      </label>
      {p.moveActivity && <div className="page-structure-actions" role="group" aria-label="Ordre des exercices">
        <button type="button" className="button small secondary" disabled={p.safeBlockIndex === 0}
          onClick={() => p.moveActivity?.(-1)}>Monter l’exercice</button>
        <button type="button" className="button small secondary" disabled={p.safeBlockIndex >= p.pageExerciseBlocks.length - 1}
          onClick={() => p.moveActivity?.(1)}>Descendre l’exercice</button>
      </div>}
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
        <RangeSetting label="Espace supplémentaire sous les questions" min={0} max={QUESTION_PADDING_PX_MAX}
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
          onChange={value => updatePage({ questionGapPx: value - gridGap })}
          onReset={activeBlock.questionGapPx == null ? undefined : () => updatePage({ questionGapPx: undefined })} />
      </div>}
      {hasColumnSpacing && <div className="settings-section">
        <RangeSetting label="Entre les colonnes" min={columnGapMinimum} max={columnGapOffset + COLUMN_GAP_PX_MAX}
          value={Math.max(columnGapMinimum, activeBlock.columnGapPx == null
            ? columnGapDefault ?? (columnGapMinimum || 15) : columnGapOffset + activeBlock.columnGapPx)}
          onChange={value => updatePage({ columnGapPx: value - columnGapOffset })}
          onReset={activeBlock.columnGapPx == null ? undefined : () => updatePage({ columnGapPx: undefined })} />
      </div>}
      {hasColumnSpacing && <div className="settings-section">
        <RangeSetting label="Espace intérieur des colonnes" min={0} max={COLUMN_PADDING_PX_MAX}
          value={activeBlock.columnPaddingPx ?? 0}
          onChange={columnPaddingPx => updatePage({ columnPaddingPx: columnPaddingPx || undefined })}
          onReset={activeBlock.columnPaddingPx == null ? undefined : () => updatePage({ columnPaddingPx: undefined })} />
      </div>}
    </section>
  )
}
