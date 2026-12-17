import { ActivityQuestions } from './ActivityQuestions'
import { LayoutFields } from './ActivitySections'
import { CIRCULAR_GRID, resolveCircularGrid } from '@/math/spatial-reasoning'
import { geometryPractice, quadrantSettings } from '@/math/geometry-curriculum-practice'
import { reperageExercises } from '@/math/reperage-practice'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { CoordGrid } from '@/components/math/CoordGrid'
import { SelectBox } from '@/components/generator/SelectBox'
import { ReperageAxesFields } from '@/components/generator/FormesPalette'
import { defaultCoordQuestionReply } from '@/components/generator/WorksheetSheet'
import {
  CoordQuestionsLibreEditor,
  resizeCoordQuestionsLibre,
} from '@/math/CoordQuestionsLibreEditor'
import {
  CASE_BOARD_SHAPES,
  CELL_MM_OPTIONS,
  DEFAULT_COORD_BOARD_LAYOUT,
  READING_GRID_CELL_MM,
  FORMES_CELL_MM_OPTIONS,
  clampFormesCellMm,
  composerGivenCount,
  composerPointCapacity,
  isReperageFormes,
  resolveCaseBoardGrid,
  resolveAxesGrid,
  sceneFromAxesLibre,
} from '@/math/coord-reperage'
import type { CoordMark, CoordAxis, ExerciseBlock, PageConfig, WorksheetPage } from '@/math/types'
import type { CoordTool } from '@/components/generator/useCoordEditing'
import { useState, type Dispatch, type SetStateAction } from 'react'

export type CoordLibreSettingsProps = {
  liveCoordQuestions?: boolean
  activeBlock: ExerciseBlock
  activeAsPage: PageConfig
  updatePage: (patch: Partial<ExerciseBlock>) => void
  isFormes: boolean
  isCadrans: boolean
  isComposer: boolean
  isDroites: boolean
  isConstruire: boolean
  axesGrid: ReturnType<typeof resolveAxesGrid>
  updateAxesGrid: (patch: Partial<ExerciseBlock>) => void
  coordTool: CoordTool
  setCoordTool: Dispatch<SetStateAction<CoordTool>>
  placeCoordMark: (x: number, y: number, kind: import('@/math/types').CoordShape) => void
  placeOrigin: (col: number, row: number) => void
  removeCoordMark: (x: number, y: number) => void
  activeSheet: WorksheetPage | undefined
  safeBlockIndex: number
}

function PointFields({ mark, marks, grid, save }: {
  mark: CoordMark
  marks: CoordMark[]
  grid: ReturnType<typeof resolveAxesGrid>
  save: (next: CoordMark[]) => void
}) {
  const [x, setX] = useState(String(mark.x))
  const [y, setY] = useState(String(mark.y))
  const occupied = marks.some(other => other !== mark && other.x === Number(x) && other.y === Number(y))
  return <form className="libre-item-card" onSubmit={event => {
    event.preventDefault()
    if (!occupied) save(marks.map(other => other === mark ? { ...mark, x: Number(x), y: Number(y) } : other))
  }}>
    <b>Point {mark.label}</b>
    <div className="coord-size-row">
      <label>Abscisse<input type="number" className="pill-input" required min={-grid.rangeX} max={grid.rangeX}
        step={1 / grid.unitSquares} value={x} onChange={event => setX(event.target.value)} /></label>
      <label>Ordonnée<input type="number" className="pill-input" required min={-grid.rangeY} max={grid.rangeY}
        step={1 / grid.unitSquares} value={y} onChange={event => setY(event.target.value)} /></label>
    </div>
    {occupied && <span className="libre-field-error" role="alert">Un autre point occupe déjà cette position.</span>}
    <button className="button small secondary" disabled={occupied} type="submit">Valider le point</button>
  </form>
}

export function CoordLibreSettings({
  liveCoordQuestions,
  activeBlock,
  activeAsPage,
  updatePage,
  isFormes,
  isCadrans,
  isComposer,
  isDroites,
  isConstruire,
  axesGrid,
  updateAxesGrid,
  coordTool,
  setCoordTool,
  placeCoordMark,
  placeOrigin,
  removeCoordMark,
  activeSheet,
  safeBlockIndex,
}: CoordLibreSettingsProps) {
  const cfrScene = activeSheet?.blocks?.find((block, index) => (block.sourceBlockIndex ?? index) === safeBlockIndex)
    ?.items[0]?.coordScene
  const composed = Boolean(activeBlock.coordLibre && !activeBlock.libreItems?.length)
  const oblique = activeBlock.exerciseType === 'reperage-grille-oblique'
  const recognition = activeBlock.exerciseType === reperageExercises.quadrants
  const quadrant = activeBlock.exerciseType === geometryPractice.coordinates || recognition ? quadrantSettings(activeBlock) : undefined
  const givenCapacity = composerPointCapacity(axesGrid)
  const circular = resolveCircularGrid(activeAsPage)
  const formConfig = { ...activeAsPage, worksheetPaper: activeSheet?.worksheetPaper }
  const formGrid = resolveCaseBoardGrid(formConfig)
  const boardLayout = activeBlock.coordBoardLayout ?? (oblique
    ? { ...DEFAULT_COORD_BOARD_LAYOUT, columnLabels: 'top' as const, rowLabels: 'left' as const }
    : DEFAULT_COORD_BOARD_LAYOUT)
  const formAxis = cfrScene?.variant === 'cells' ? cfrScene.axis : activeBlock.coordAxis ?? 'letters'
  function updateFormesGrid(patch: Partial<ExerciseBlock>) {
    const next = resolveCaseBoardGrid({ ...formConfig, ...patch })
    const marks = composed ? activeBlock.coordMarks : activeBlock.libreItems?.length && cfrScene?.variant === 'cells' ? cfrScene.marks : undefined
    if (marks?.some(({ x, y }) => x > next.cols || y > next.rows)) {
      window.alert('Le tableau doit contenir toutes les formes déjà placées.')
      return
    }
    updatePage({
      ...patch, coordCols: next.cols, coordRows: next.rows, coordCellMm: next.cellMm,
      ...(marks ? { coordLibre: true, coordMarks: marks } : {}),
    })
  }
  function resetComposition() {
    if (!activeBlock.coordLibre) return
    if (activeBlock.coordMarks?.length && !window.confirm('Revenir à la composition automatique du repère ?')) return
    updatePage({ coordLibre: false, coordMarks: undefined })
  }
  const cfrUnit = activeBlock.coordUnitSquares ?? cfrScene?.unitSquares ?? 1
  const cfrMax = activeBlock.coordRange ?? cfrScene?.rangeX ?? 22 / cfrUnit
  return (
    <>
      <LayoutFields>
      {activeBlock.exerciseType === 'tcm-cfr-ex27' && (
        <div className="coord-libre-panel">
          <b>Graduation du repère</b>
          <SelectBox label="Graduation des axes" value={String(cfrUnit)} onChange={value => updatePage({ coordUnitSquares: Number(value) as 1 | 2, coordRange: cfrMax, libreItems: undefined, libreInstruction: undefined })}>
            <option value="1">1 carré = 1 unité</option>
            <option value="2">2 carrés = 1 unité</option>
          </SelectBox>
          <label className="coord-param-label">Valeur maximale des axes
            <NumberEntry min={3} max={30} step={1} value={cfrMax}
              onChange={event => { const value = event.currentTarget.valueAsNumber; if (Number.isFinite(value)) updatePage({ coordRange: Math.max(3, Math.min(30, Math.round(value))), coordUnitSquares: cfrUnit, libreItems: undefined, libreInstruction: undefined }) }} />
          </label>
        </div>
      )}
      {activeBlock.exerciseType === CIRCULAR_GRID && (
        <div className="coord-size-row">
          <label>Branches <NumberEntry className="pill-input" min={3} max={12} value={circular.branches}
            onChange={event => { if (event.currentTarget.value) updatePage({ coordCols: Math.min(12, Math.max(3, event.currentTarget.valueAsNumber)) }) }} /></label>
          <label>Cercles <NumberEntry className="pill-input" min={2} max={10} value={circular.circles}
            onChange={event => { if (event.currentTarget.value) updatePage({ coordRows: Math.min(10, Math.max(2, event.currentTarget.valueAsNumber)) }) }} /></label>
        </div>
      )}
      {quadrant && <div className="coord-libre-panel">
        <div className="coord-size-row">
          <label>Colonnes <NumberEntry className="pill-input" min={recognition ? 6 : 4} step={recognition ? 2 : 1} max={quadrant.max} value={quadrant.cols}
            onChange={event => { if (event.currentTarget.value) updatePage({ coordCols: event.currentTarget.valueAsNumber }) }} /></label>
          <label>Lignes <NumberEntry className="pill-input" min={recognition ? 6 : 4} step={recognition ? 2 : 1} max={quadrant.max} value={quadrant.rows}
            onChange={event => { if (event.currentTarget.value) updatePage({ coordRows: event.currentTarget.valueAsNumber }) }} /></label>
        </div>
      </div>}
      {quadrant && <SelectBox label="Côté du carré" value={String(quadrant.cellMm)}
        onChange={value => updatePage({ coordCellMm: CELL_MM_OPTIONS.find(size => String(size) === value) ?? READING_GRID_CELL_MM })}>
        {CELL_MM_OPTIONS.map(size => <option key={size} value={size}>{size} mm</option>)}
      </SelectBox>}
      {(isReperageFormes(activeBlock.exerciseType) || oblique) && (
        <div className="coord-libre-panel">
          {oblique && <SelectBox label="Inclinaison du quadrillage" value={boardLayout.slant ?? 'right'} onChange={value =>
            updatePage({ coordBoardLayout: { ...boardLayout, slant: value === 'left' ? 'left' : 'right' } })}>
            <option value="right">Du haut à gauche vers le bas à droite</option>
            <option value="left">Du haut à droite vers le bas à gauche</option>
          </SelectBox>}
          {!oblique && <SelectBox label="Type de codes" value={formAxis}
            onChange={value => updateFormesGrid({ coordAxis: value as CoordAxis })}>
            <option value="letters">Lettres pour les colonnes</option>
            <option value="letters-y">Lettres pour les lignes</option>
            <option value="numeric">Nombres seulement</option>
          </SelectBox>}
          <div className="coord-size-row">
            <label>Colonnes <NumberEntry className="pill-input" min={3} max={formGrid.maxCols} value={formGrid.cols}
              onChange={event => { if (event.currentTarget.value) updateFormesGrid({ coordCols: event.currentTarget.valueAsNumber }) }} /></label>
            <label>Lignes <NumberEntry className="pill-input" min={3} max={formGrid.maxRows} value={formGrid.rows}
              onChange={event => { if (event.currentTarget.value) updateFormesGrid({ coordRows: event.currentTarget.valueAsNumber }) }} /></label>
          </div>
          <SelectBox label="Côté de la case" value={String(formGrid.cellMm)}
            onChange={value => updateFormesGrid({ coordCellMm: clampFormesCellMm(Number(value)) })}>
            {FORMES_CELL_MM_OPTIONS.map(mm => <option key={mm} value={mm}>{mm * 2} mm</option>)}
          </SelectBox>
          <SelectBox label="Graduations des colonnes" value={boardLayout.columnLabels} onChange={value =>
            updatePage({ coordBoardLayout: { ...boardLayout, columnLabels: value === 'top' ? 'top' : 'bottom' } })}>
            <option value="top">En haut</option><option value="bottom">En bas</option>
          </SelectBox>
          <SelectBox label="Graduations des lignes" value={boardLayout.rowLabels} onChange={value =>
            updatePage({ coordBoardLayout: { ...boardLayout, rowLabels: value === 'right' ? 'right' : 'left' } })}>
            <option value="left">À gauche</option><option value="right">À droite</option>
          </SelectBox>
        </div>
      )}
      </LayoutFields>
              {isFormes ? (
                <div className="coord-libre-panel">
                  <b>Composition du tableau</b>
                  <div className="mode-toggle" role="group" aria-label="Mode du tableau">
                    <button
                      type="button"
                      className={!composed ? 'active' : ''}
                      onClick={resetComposition}
                    >
                      Automatique
                    </button>
                    <button
                      type="button"
                      className={composed ? 'active' : ''}
                      onClick={() => {
                        if (composed) return
                        const scene = cfrScene?.variant === 'cells' ? cfrScene : undefined
                        updatePage({
                          coordLibre: true,
                          coordCols: scene?.cols ?? formGrid.cols,
                          coordRows: scene?.rows ?? formGrid.rows,
                          coordCellMm: scene?.cellMm ?? formGrid.cellMm,
                          coordAxis: formAxis,
                          coordMarks: scene?.marks ?? [],
                        })
                      }}
                    >
                      Libre
                    </button>
                    </div>
                  {composed ? (
                    <>
                      <p className="type-hint muted">
                        Choisissez une forme puis cliquez sur une case du tableau, ou faites-la glisser sur cette case.
                        Chaque forme n’apparaît qu’une fois.
                      </p>
                      <p className="type-hint muted">
                        {(activeBlock.coordMarks?.length ?? 0)} / {CASE_BOARD_SHAPES} formes.
                      </p>
                      {(activeBlock.coordMarks?.length ?? 0) > 0 ? (
                        <button
                          type="button"
                          className="button secondary"
                          onClick={() => updatePage({ coordMarks: [] })}
                        >
                          Vider le tableau
                        </button>
                      ) : null}
                    </>
                  ) : (
                    <p className="type-hint muted">
                      Une seule grille centrée. Chaque forme n’apparaît qu’une fois. Le champ Questions ajoute des
                      formes. Maximum : 16 × 12 à 10 mm, 21 × 15 à 8 mm, 26 × 20 à 6 mm. Les colonnes 1 / 2 / 3
                      séparent les questions, pas le tableau.
                    </p>
                  )}
                </div>
              ) : isCadrans ? (
                <div className="coord-libre-panel">
                  <b>{isComposer ? 'Composer les points' : 'Repère (4 cadrans)'}</b>
                  <div className="mode-toggle" role="group" aria-label="Mode du repère">
                    <button
                      type="button"
                      className={!composed ? 'active' : ''}
                      onClick={resetComposition}
                    >
                      Automatique
                    </button>
                    <button
                      type="button"
                      className={composed ? 'active' : ''}
                      onClick={() => {
                        if (composed) return
                        const scene = cfrScene?.variant === 'axes' ? cfrScene : undefined
                        updatePage({
                          coordLibre: true,
                          coordCols: scene?.cols ?? axesGrid.cols,
                          coordRows: scene?.rows ?? axesGrid.rows,
                          coordCellMm: scene?.cellMm ?? axesGrid.cellMm,
                          coordUnitSquares: scene?.unitSquares ?? axesGrid.unitSquares,
                          coordMarks: scene?.marks ?? [],
                          coordOriginCol: scene?.originCol ?? activeBlock.coordOriginCol ?? Math.round(axesGrid.cols / 2),
                          coordOriginRow: scene?.originRow ?? activeBlock.coordOriginRow ?? Math.round(axesGrid.rows / 2),
                        })
                      }}
                    >
                      Libre
                    </button>
                  </div>
                  <ReperageAxesFields
                    cols={axesGrid.cols}
                    rows={axesGrid.rows}
                    cellMm={axesGrid.cellMm}
                    unitSquares={axesGrid.unitSquares}
                    onChange={updateAxesGrid}
                  />
                  {!isComposer && cfrScene?.variant === 'axes' && <ActivityQuestions as="div" items={cfrScene.marks}
                    objects={{ label: 'Point', title: 'Points' }} question={mark => ({ id: mark.label, number: mark.label })}>
                    {mark => <PointFields key={`${mark.label}-${mark.x}-${mark.y}`} mark={mark} marks={cfrScene.marks}
                      grid={axesGrid} save={coordMarks => updatePage({ coordMarks, coordLibre: true, libreItems: undefined })} />}
                  </ActivityQuestions>}
                  {isComposer && !composed && <label className="coord-param-label">
                    Points donnés
                    <NumberEntry className="pill-input" min={1} max={Math.max(1, givenCapacity - activeBlock.count)}
                      value={composerGivenCount(activeBlock, givenCapacity)} onChange={event => {
                        const value = event.currentTarget.valueAsNumber
                        if (Number.isFinite(value)) updatePage({ coordGivenCount: Math.min(Math.max(1, givenCapacity - activeBlock.count), Math.max(1, Math.round(value))) })
                      }} />
                  </label>}
                  {composed ? (
                    <>
                      {isComposer ? (
                        <div className="mode-toggle is-3" role="group" aria-label="Outil de placement">
                          <button
                            type="button"
                            className={coordTool === 'origin' ? 'active' : ''}
                            onClick={() => setCoordTool('origin')}
                          >
                            Origine
                          </button>
                          <button
                            type="button"
                            className={coordTool === 'given' ? 'active' : ''}
                            onClick={() => setCoordTool('given')}
                          >
                            Points donnés
                          </button>
                          <button
                            type="button"
                            className={coordTool === 'points' ? 'active' : ''}
                            onClick={() => setCoordTool('points')}
                          >
                            Autres points
                          </button>
                        </div>
                      ) : null}
                      <div className="coord-axes-editor">
                        <CoordGrid
                          scene={sceneFromAxesLibre(activeAsPage, activeBlock.difficulty)}
                          editable
                          placingOrigin={isComposer && coordTool === 'origin'}
                          onPlace={(x, y) => placeCoordMark(x, y, 'point')}
                          onPlaceOrigin={placeOrigin}
                          onRemove={removeCoordMark}
                        />
                      </div>
                      <p className="type-hint muted">
                        {isComposer
                          ? 'Placez l’origine, les points donnés et les points à trouver. Les coordonnées des points donnés apparaissent sur la fiche.'
                          : 'Cliquez une intersection pour poser A, B, C… Le champ Questions limite le nombre de points. Cliquez un point pour le retirer. Colonnes et lignes restent paires.'}
                      </p>
                      <p className="type-hint muted">
                        {isComposer
                          ? `${(activeBlock.coordMarks ?? []).filter((mark) => mark.given).length} avec coordonnées · ${(activeBlock.coordMarks ?? []).filter((mark) => !mark.given).length} à trouver`
                          : `${activeBlock.coordMarks?.length ?? 0} / ${activeBlock.count} point${activeBlock.count > 1 ? 's' : ''}`}
                      </p>
                      {(activeBlock.coordMarks?.length ?? 0) > 0 ? (
                        <button
                          type="button"
                          className="button secondary"
                          onClick={() => updatePage({ coordMarks: [] })}
                        >
                          Vider le repère
                        </button>
                      ) : null}
                    </>
                  ) : (
                    <p className="type-hint muted">
                      {isComposer
                        ? 'L’origine est placée au hasard. Les points à trouver sont sous le repère.'
                        : 'Le nombre de colonnes et de lignes du quadrillage doit être pair.'}
                    </p>
                  )}
                </div>
              ) : isDroites || isConstruire ? (
                <div className="coord-libre-panel">
                  <b>{isDroites ? 'Repère (droites)' : 'Repère (construction)'}</b>
                  <div className="mode-toggle" role="group" aria-label="Mode des questions">
                    <button
                      type="button"
                      className={!activeBlock.coordLibre ? 'active' : ''}
                      onClick={() => {
                        if (activeBlock.coordQuestionsLibre?.some((question) => question.libreId) &&
                          !window.confirm('Revenir aux questions automatiques et remplacer les modifications de cette activité ?')) return
                        updatePage({ coordLibre: false, coordQuestionsLibre: undefined })
                      }}
                    >
                      Automatique
                    </button>
                    <button
                      type="button"
                      className={activeBlock.coordLibre ? 'active' : ''}
                      onClick={() => {
                        const fromSheet = activeSheet?.blocks[safeBlockIndex]?.items[0]?.coordQuestions
                        updatePage({
                          coordLibre: true,
                          coordQuestionsLibre: resizeCoordQuestionsLibre(
                            activeBlock.coordQuestionsLibre?.length ? activeBlock.coordQuestionsLibre : fromSheet,
                            activeBlock.count,
                            defaultCoordQuestionReply(activeBlock.exerciseType),
                          ),
                        })
                      }}
                    >
                      Libre
                    </button>
                  </div>
                  <ReperageAxesFields
                    cols={axesGrid.cols}
                    rows={axesGrid.rows}
                    cellMm={axesGrid.cellMm}
                    unitSquares={axesGrid.unitSquares}
                    onChange={updateAxesGrid}
                    onLiveCols={(n) => updatePage({ coordCols: n })}
                    onLiveRows={(n) => updatePage({ coordRows: n })}
                  />
                  {activeBlock.coordLibre || liveCoordQuestions ? (
                    <CoordQuestionsLibreEditor
                      questions={
                        activeBlock.coordQuestionsLibre ??
                        resizeCoordQuestionsLibre(
                          activeSheet?.blocks.find((block, index) => (block.sourceBlockIndex ?? index) === safeBlockIndex)
                            ?.items[0]?.coordQuestions,
                          activeBlock.count,
                          defaultCoordQuestionReply(activeBlock.exerciseType),
                        )
                      }
                      defaultReply={defaultCoordQuestionReply(activeBlock.exerciseType)}
                      maxCount={isConstruire ? 8 : 10}
                      onChange={(next) => {
                        const capped = next.slice(0, isConstruire ? 8 : 10)
                        updatePage({
                          coordLibre: true,
                          coordQuestionsLibre: capped,
                          count: Math.max(1, capped.length),
                        })
                      }}
                    />
                  ) : null}
                  <p className="type-hint muted">
                    {isDroites
                      ? activeBlock.coordLibre
                        ? 'Mode libre : le repère (droites) reste généré ; vous rédigez ou modifiez les questions et les réponses du corrigé.'
                        : 'Chaque droite a une couleur et un tracé distinct, lisible en noir et blanc.'
                      : activeBlock.coordLibre
                          ? 'Mode libre : la figure du repère reste générée ; vous rédigez ou modifiez les questions et les réponses du corrigé.'
                          : 'Le corrigé montre les tracés.'}
                  </p>
                </div>
              ) : null}

    </>
  )
}
