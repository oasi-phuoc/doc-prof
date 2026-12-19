import { FrameNumber } from './math-frame-number'
import { ShapeIllustration } from './illustrated/shape-summary'
import { shapeStudyById } from '@/math/shape-properties'
import { DraftCorrection } from './draft-correction'
import type { CSSProperties } from 'react'
import { CASE_BOARD_COLORS, DEFAULT_COORD_BOARD_LAYOUT } from '@/math/coord-reperage'
import { renderMathInstruction, renderActivityPrompt } from '@/components/sheet-copy'
import type { CoordShape, MathItem, PreviewMode } from '@/math/types'
import { resolvePromptPlaceholders } from '@/tpm/libre-recalc'
import { NamingFigure } from './naming-figure'
import { CompositeFigure } from '../math/CompositeFigure'
import { CoordGrid, CoordShapeButton } from '../math/CoordGrid'
import { CoordinateResponse } from '../math/CoordinateResponse'
import { GeometryFigure } from '../math/GeometryFigure'
import { MeasuredPlaneFigure } from '../math/MeasuredPlaneFigure'

/** Libellés des réponses empilées (périmètre, aire, côté). */
function stackAnswerLabel(label: string): string {
  if (/^périmètre$/i.test(label.trim())) return 'Quel est son périmètre ?'
  if (/^aire$/i.test(label.trim())) return 'Quelle est son aire ?'
  if (/^côté$/i.test(label.trim())) return 'Réponse :'
  return label
}

export function GeoBlock({
  item,
  mode,
  draftGrid = true,
  stack = false,
  showFigure = true,
  readableGeo = false,
  mathInstructions = false,
}: {
  item: MathItem
  mode: PreviewMode
  draftGrid?: boolean
  /** Forme centrée, puis la grille de calcul pleine largeur. */
  stack?: boolean
  showFigure?: boolean
  readableGeo?: boolean
  mathInstructions?: boolean
}) {
  const show = mode === 'answers'
  if (item.geoDualPads) {
    const lines = item.propertyLines ?? []
    const promptText = resolvePromptPlaceholders(item)
    const questionStart = readableGeo ? promptText.search(/(?:Quelle|Quel|Combien)\b[^?]*\?\s*$/u) : -1
    const statement = questionStart < 0 ? promptText : promptText.slice(0, questionStart).trim()
    const question = questionStart < 0 ? null : promptText.slice(questionStart)
    const padCorrection =
      show && (item.calcAnswer || item.calcAnswerSecondary)
        ? [item.calcAnswer, item.calcAnswerSecondary].filter(Boolean).join('\n')
        : null
    return (
      <div className={`geo-block geo-dual${item.geoDualTight ? ' is-tight' : ''}${stack ? ' is-cfr-stack' : ''}${readableGeo ? ' has-readable-geo' : ''}`} aria-label="Figure et calcul">
        {promptText ? (
          readableGeo ? <p className="geo-problem-prompt">{statement}{question && <>{'\n\n'}<strong>{renderActivityPrompt(question)}</strong></>}</p>
            : <p className="column-prompt">{mathInstructions ? renderMathInstruction(promptText) : promptText}</p>
        ) : null}
        <div className="geo-dual-top">
          {showFigure ? (
            <div className="geo-dual-figure">
              {item.compositeScene ? (
                <CompositeFigure scene={item.compositeScene} />
              ) : (
                readableGeo ? <MeasuredPlaneFigure type={item.figure} dims={item.dims} /> : <GeometryFigure type={item.figure} dims={item.dims} />
              )}
            </div>
          ) : null}
          <div className="geo-dual-pad">
            {stack ? <span className="field-label">Calcul</span> : null}
            <div
              className={`draft-pad ${stack ? '' : 'draft-pad-geo '}${draftGrid ? 'with-grid' : 'plain'}`}
              aria-label="Zone de brouillon"
            >
              <FrameNumber />
              {padCorrection ? (
                <DraftCorrection><strong className="filled-answer draft-pad-answer">{padCorrection}</strong></DraftCorrection>
              ) : null}
            </div>
          </div>
        </div>
        <div className={`geo-dual-answers${stack && lines.length > 1 ? ' is-stacked' : ''}${lines.length === 1 ? ' is-single' : ''}`}>
          {lines.map((line, index) => {
            const shown = stack ? stackAnswerLabel(line.label) : line.label
            return (
              <div className="geo-dual-answer" key={line.label}>
                {stack && lines.length > 1 ? <span className="geo-dual-question-number">{index + 1}.</span> : null}
                {(!readableGeo || lines.length > 1) && (
                  <span className="property-label">{shown}{shown.endsWith('?') || shown.endsWith(':') ? '' : ' ='}</span>
                )}
                {readableGeo ? (
                  <span className="geo-phrase-answer">
                    {lines.length === 1 && <strong className="geo-answer-label">Phrase réponse :</strong>}
                    {show ? <strong className="filled-answer property-answer">{line.answer}</strong>
                      : <span className="answer-line-field property-blank">{'\u00a0'}</span>}
                  </span>
                ) : show ? (
                  <strong className="filled-answer property-answer">{line.answer}</strong>
                ) : (
                  <span className="answer-line-field property-blank">{'\u00a0'}</span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
  if (item.figure && item.figureAppearance && !item.propertyLines) return <NamingFigure item={item} mode={mode} />
  const geometry = item.propertyShape ? <ShapeIllustration id={item.propertyShape} />
    : <GeometryFigure type={item.figure} dims={item.dims} />
  const figure = item.figureAppearance ? <div style={{
    transform: `rotate(${item.figureAppearance.angle}deg) scale(${item.figureAppearance.scale})`,
  }}>{geometry}</div> : geometry
  if (item.geoNameCard) {
    const lines = item.propertyLines ?? []
    return (
      <div className="geo-block geo-name-card" aria-label="Forme et réponses">
        <div className="geo-name-card-inner">
          <div className="geo-name-card-figure">
            {item.compositeScene ? (
              <CompositeFigure scene={item.compositeScene} />
            ) : (
              figure
            )}
          </div>
          <div className="geo-name-card-answers">
            {lines.map((line) => (
              <div className="property-line" key={line.label}>
                <span className="property-label">{line.label} :</span>
                {show ? (
                  <strong className="filled-answer property-answer">{line.answer}</strong>
                ) : (
                  <span className="answer-line-field property-blank">{'\u00a0'}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="geo-block" data-property-shape={item.propertyShape}>
      {item.compositeScene && item.prompt && <p className="column-prompt">{renderMathInstruction(item.prompt)}</p>}
      {item.compositeScene ? (
        <CompositeFigure scene={item.compositeScene} />
      ) : item.propertyShape ? (
        <div className="property-observation">
          <strong>{shapeStudyById.get(item.propertyShape)?.name}</strong>
          {figure}
        </div>
      ) : (
        figure
      )}
      {(item.calcAnswer || item.responseAnswer) && !item.propertyLines ? (
        <div className={`draft-pad draft-pad-geo ${draftGrid ? 'with-grid' : 'plain'}`} aria-label="Zone de calcul">
          <FrameNumber />
          {show && item.calcAnswer ? (
            <DraftCorrection><strong className="filled-answer draft-pad-answer">{item.calcAnswer}</strong></DraftCorrection>
          ) : null}
        </div>
      ) : null}
      <div className="geo-side">
        {!item.compositeScene && item.prompt && <p className="column-prompt">{mathInstructions ? renderMathInstruction(item.prompt) : item.prompt}</p>}
        {item.propertyLines ? (
          <div className="property-lines">
            {item.propertyLines.map((line) => (
              <div className="property-line" key={line.label}>
                <span className="property-label">{item.propertyShape ? line.label.replace(/ (?:de ce(?:tte)? [^ ]+|sur ce dessin)$/, '') : line.label}{'\u00a0:'}</span>
                {show ? (
                  <strong className="filled-answer property-answer">{line.answer}</strong>
                ) : (
                  <span className="answer-line-field property-blank">{'\u00a0'}</span>
                )}
              </div>
            ))}
          </div>
        ) : null}
        {(item.calcAnswer || item.responseAnswer) && !item.propertyLines ? (
          <div className="problem-response-line">
            <span className="response-label">Réponse :</span>
            {show ? (
              <strong className="filled-answer response-value">{item.responseAnswer ?? item.answer}</strong>
            ) : (
              <span className="answer-line-field">{'\u00a0'}</span>
            )}
          </div>
        ) : null}
        {!item.calcAnswer && !item.propertyLines && (
          <div className="problem-field">
            {show ? (
              <strong className="filled-answer">{item.answer}</strong>
            ) : (
              <span className="answer-line-field">{'\u00a0'}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function CoordBlock({
  item,
  mode,
  coordEdit,
  questionPadding = 0,
}: {
  item: MathItem
  mode: PreviewMode
  questionPadding?: number
  coordEdit?: {
    selectedKind: CoordShape | null
    placingOrigin?: boolean
    onPlace: (x: number, y: number, kind: CoordShape) => void
    onPlaceOrigin?: (col: number, row: number) => void
    onRemove: (x: number, y: number) => void
  }
}) {
  const show = mode === 'answers'
  const isPlace = item.coordTask === 'place'
  const isConstruct = item.coordTask === 'construct'
  const questions = item.coordQuestions ?? []
  const pointStyle = (label: string) => ({ '--coord-card-hue': (label.charCodeAt(0) * 137.5 + 215) % 360 }) as CSSProperties
  const columns = item.coordColumns
  const scene = item.coordScene
  if (scene && questions.some(question => question.choices?.length)) {
    const rows = Math.ceil(questions.length / 2)
    return <div className="coord-point-qcm" data-rows={rows} style={{ '--coord-question-interspaces': rows - 1 } as CSSProperties}>
      <CoordGrid scene={scene} />
      <ul className="coord-point-questions">
        {questions.map(({ prompt, answer, choices }) => <li key={prompt}>
          <strong>{prompt}</strong>
          <div className="coord-point-options">
            {choices?.map(choice => <span key={choice} className={`coord-choice${show && choice === answer ? ' selected' : ''}`}>{choice}</span>)}
          </div>
        </li>)}
      </ul>
    </div>
  }
  const csc = item.cscTask?.kind === 'coordinates-left'
  const caseLayout = !csc && scene?.variant === 'cells' ? scene.boardLayout ?? DEFAULT_COORD_BOARD_LAYOUT : undefined
  const hasColoredShapes = csc || Boolean(caseLayout)
  const cellMm = scene?.cellMm ?? 8
  const questionRows = Math.ceil(questions.length / 2)
  // Réserver de la place aux graduations et aux lignes de questions.
  const availableMm = 168 - 14 - (25 + (4 + questionPadding) * Math.max(0, questionRows - 1)) * 25.4 / 96
  const shapeCellMm = caseLayout && scene
    ? Math.max(3, Math.min(2 * cellMm, availableMm / (scene.rows + questionRows * 0.32 * 1.8), (availableMm - 7 * questionRows) / scene.rows))
    : csc ? 2 * cellMm : undefined
  const shapeColors = hasColoredShapes ? Object.fromEntries((scene?.marks ?? []).map((mark, index) =>
    [mark.kind, CASE_BOARD_COLORS[index % (csc ? 6 : CASE_BOARD_COLORS.length)]])) : undefined
  const hasLines = Boolean(scene?.lines?.length)
  const numbered = hasLines || (isConstruct && questions.length > 0)
  const displayScene = !scene
    ? scene
    : isConstruct && !show
      ? {
          ...scene,
          marks: scene.marks.filter((mark) => mark.reveal !== 'answer'),
          // Seulement les traits explicitement « always » (figures de transformations).
          // Les tracés de « Construire » restent au corrigé.
          paths: (scene.paths ?? []).filter((path) => path.reveal === 'always'),
          lines: [],
        }
      : (isPlace || hasLines) && !show
        ? { ...scene, marks: [] as typeof scene.marks }
        : scene.hideAxes
          ? {
              ...scene,
              showOrigin: show && scene.showOrigin !== false,
              marks: scene.marks.map((mark) => ({
                ...mark,
                showCoord: mark.showCoord ?? Boolean(mark.given || show),
              })),
            }
          : {
              ...scene,
              // Corrigé : montrer les graduations même si l’élève doit les tracer.
              hideAxisLabels: show ? false : scene.hideAxisLabels,
              showOrigin: Boolean(scene.showOrigin || (show && scene.originZeroInNegCell)),
              marks: scene.marks.filter((mark) => show || mark.reveal !== 'answer'),
            }
  const promptAbove = Boolean(scene?.variant === 'axes' && item.prompt && scene.hideAxisLabels)
  const placeList = questions.filter((q) => /Placez|placez/.test(q.prompt))
  const readList = questions.filter((q) => /Écrivez|coordonnées/.test(q.prompt) && !/Placez|placez/.test(q.prompt))
  const useCfrPlan = promptAbove && (placeList.length > 0 || readList.length > 0)
  return (
    <div
      data-symmetry-points={columns?.right.length}
      className={`coord-block${scene ? ' has-scene' : ''}${hasLines || isConstruct ? ' has-lines' : ''}${
        (hasLines || isConstruct) && questions.length >= 7 ? ' is-dense' : ''
      }${scene ? ' is-centered' : ''}${useCfrPlan ? ' is-cfr-plan' : ''}${csc ? ' is-csc-left' : ''}${caseLayout ? ' is-case-board' : ''}`}
    >
      {useCfrPlan ? (
        <div className="coord-cfr-briefing">
          <p className="column-prompt">
            <span className="coord-cfr-step-num">1.</span> <strong>Graduez</strong> et <strong>nommez</strong> les axes du plan.
          </p>
          <p className="column-prompt">
            <span className="coord-cfr-step-num">2.</span> <strong>Placez</strong> les points suivants sur le plan.
          </p>
          <div className="coord-cfr-place-boxes">
            {placeList.map((q, i) => {
              const m = q.prompt.match(/([A-Z])\s*\(([^)]+)\)/i)
              const label = m?.[1] ?? String.fromCharCode(65 + i)
              const coords = m?.[2] ?? q.answer.replace(/[()]/g, '')
              return (
                <span className="coord-cfr-place-box" key={`place-${label}-${i}`}>
                  <span className="coord-cfr-letter">{label}</span>({coords.trim()})
                </span>
              )
            })}
          </div>
          <p className="column-prompt">
            <span className="coord-cfr-step-num">3.</span> <strong>Écrivez</strong> les coordonnées des points suivants.
          </p>
          <div className="coord-cfr-read-boxes">
            {readList.map((q, i) => {
              const m = q.prompt.match(/point\s+([A-Z])/i)
              const label = m?.[1] ?? q.prompt.trim().slice(-1)
              return (
                <span className="coord-cfr-read-box" key={`read-${label}-${i}`}>
                  <span className="coord-cfr-letter">{label}</span>({' '}
                  {show ? (
                    <strong className="filled-answer">{q.answer.replace(/[()]/g, '').split(';')[0]?.trim()}</strong>
                  ) : (
                    <span className="answer-line-field compact">{'\u00a0'}</span>
                  )}
                  {' ; '}
                  {show ? (
                    <strong className="filled-answer">{q.answer.replace(/[()]/g, '').split(';')[1]?.trim()}</strong>
                  ) : (
                    <span className="answer-line-field compact">{'\u00a0'}</span>
                  )}
                  {' )'}
                </span>
              )
            })}
          </div>
        </div>
      ) : null}
      {isConstruct && scene?.hideAxes && item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
      <CoordGrid
        cellScale={shapeCellMm ? shapeCellMm / cellMm : 1}
        paddedLabels={hasColoredShapes}
        rowLabelsRight={csc || caseLayout?.rowLabels === 'right'}
        columnLabelsTop={caseLayout?.columnLabels === 'top'}
        reverseColumns={csc&&(item.cscTask?.kind==='coordinates-left'&&item.cscTask.xDirection?item.cscTask.xDirection==='right-to-left':isPlace)}
        reverseRows={csc&&(item.cscTask?.kind==='coordinates-left'&&item.cscTask.yDirection?item.cscTask.yDirection==='top-to-bottom':isPlace)}
        shapeColors={shapeColors}
        point={item.point}
        pointImage={item.pointImage}
        showImage={show && Boolean(item.pointImage)}
        scene={displayScene}
        editable={Boolean(coordEdit && (scene?.variant === 'cells' || scene?.variant === 'axes') && !hasLines)}
        placingOrigin={coordEdit?.placingOrigin}
        onPlace={
          coordEdit
            ? (x, y) => {
                if (scene?.variant === 'axes') {
                  coordEdit.onPlace(x, y, 'point')
                  return
                }
                const kind = coordEdit.selectedKind
                if (kind) coordEdit.onPlace(x, y, kind)
              }
            : undefined
        }
        onPlaceOrigin={coordEdit?.onPlaceOrigin}
        onRemove={coordEdit?.onRemove}
      />
      {useCfrPlan ? null : columns || questions.length > 0 || (!isConstruct && Boolean(item.prompt || item.answer)) ? (
      <div className="coord-side">
        {columns ? (
          <div className="coord-transform-cols">
            <div className="coord-transform-col">
              <b>{columns.leftTitle.replace(/^Colonne [12] — /, '')}</b>
              <ul>
                {columns.left.map((row) => (
                  <li key={row.label} data-edit-point={row.label} style={pointStyle(row.label)}>{row.text}</li>
                ))}
              </ul>
            </div>
            <div className="coord-transform-col">
              <b>{columns.rightTitle.replace(/^Colonne [12] — /, '')}</b>
              <ul>
                {columns.right.map((row) => (
                  <li key={row.label} data-edit-point={row.label.replace(/′$/, '')} style={pointStyle(row.label)}>
                    <span className="coord-transform-label">{row.label}</span>
                    {show ? (
                      <strong className="filled-answer">{row.answer}</strong>
                    ) : (
                      <span className="coord-pair">
                        (
                        <span className="answer-line-field compact">{'\u00a0'}</span>
                        <span className="coord-pair-sep">;</span>
                        <span className="answer-line-field compact">{'\u00a0'}</span>
                        )
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
        {item.prompt && questions.length === 0 && !columns && !isConstruct ? (
          <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>
        ) : null}
        {questions.length > 0 ? (
          <div
            className={`coord-questions${numbered ? ' is-lines' : ''}${
              scene?.variant === 'cells' ? ' is-shapes' : ''
            }`}
          >
            {questions.map((question, index) => {
              const isAxesPoint = scene?.variant === 'axes' && !hasLines && !isConstruct
              const isDraw = question.reply === 'draw'
              const isPair =
                question.reply === 'pair' ||
                (isAxesPoint && question.reply !== 'text' && !isDraw) ||
                (!isPlace &&
                  !isConstruct &&
                  !hasLines &&
                  !isDraw &&
                  question.reply !== 'text' &&
                  (scene?.variant === 'cells' || scene?.variant === 'polygon' || scene?.variant === 'polar'))
              const showShape = Boolean(question.kind && (caseLayout || question.kind !== 'point'))
              return (
                <div
                  className={`coord-question${isDraw ? ' is-draw' : ''}`}
                  key={`${question.prompt}-${index}`}
                  data-edit-question={index}
                  data-edit-question-id={isAxesPoint ? question.prompt : question.libreId}
                  style={isAxesPoint ? pointStyle(question.prompt) : undefined}
                >
                  {numbered || caseLayout ? <span className="coord-question-num">{index + 1}.</span> : null}
                  {showShape ? (
                    <span className="coord-question-icon" data-coord-shape={hasColoredShapes ? question.kind : undefined}
                      role={hasColoredShapes ? 'img' : undefined} aria-label={hasColoredShapes ? question.prompt : undefined}
                      style={{ color: shapeColors?.[question.kind!] }}>
                      <CoordShapeButton kind={question.kind!} size={16} cellMm={shapeCellMm} />
                    </span>
                  ) : null}
                  {!csc && (!caseLayout || !showShape) && <span className="coord-question-label">
                    {isAxesPoint ? `${question.prompt} est en` : question.prompt}
                  </span>}
                  {isDraw ? null : isPlace || (isPair && show) ? (
                    <strong className={isPlace ? 'coord-given' : 'filled-answer'}>{question.answer}</strong>
                  ) : isPair ? <CoordinateResponse /> : show ? (
                    <strong className="filled-answer">{question.answer}</strong>
                  ) : (
                    <span className={`answer-line-field${question.reply === 'text' ? ' compact' : ''}`}>
                      {'\u00a0'}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        ) : !columns && !isConstruct ? (
          <div className="problem-field">
            <span className="field-label">Réponse</span>
            {show ? (
              <strong className="filled-answer">{item.answer}</strong>
            ) : (
              <span className="answer-line-field">{'\u00a0'}</span>
            )}
          </div>
        ) : null}
      </div>
      ) : null}
    </div>
  )
}
