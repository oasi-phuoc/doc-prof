import type { DrawingMark, MeasurementWorkshop } from '@/math/measurement-workshop'
import { twoUnitReferences } from '@/math/geometry-curriculum-practice'
import { SEGMENT_ANSWER_HEIGHT, SEGMENT_ANSWER_WIDTH } from '@/math/measured-segments'
import { renderMathInstruction } from '@/components/sheet-copy'
import './worksheet-practice.css'

function Mark({ mark }: { mark: DrawingMark }) {
  const className = mark.solution ? 'measurement-solution'
    : 'emphasis' in mark && mark.emphasis ? 'measurement-emphasis'
      : 'outline' in mark && mark.outline ? 'measurement-outline' : undefined
  if (mark.kind === 'text') return <text className={className} x={mark.at[0]} y={mark.at[1]} textAnchor={mark.align ?? 'middle'}>{mark.text}</text>
  if (mark.kind === 'circle') return <circle className={className} cx={mark.at[0]} cy={mark.at[1]} r={mark.radius} fill={mark.fill} />
  if (mark.kind === 'path') return <path className={className} d={mark.d} transform={`translate(${mark.at.join(' ')})`} fill="none" />
  const points = mark.points.map(([x, y]) => `${x},${y}`).join(' ')
  if (mark.kind === 'polygon') return <polygon className={className} points={points} fill={mark.fill} />
  const ends = mark.endMarks ? [0, mark.points.length - 1] : []
  const stroke = mark.stroke ? { stroke: mark.stroke } : undefined
  return <g className={className}>
    <polyline points={points} fill="none" style={stroke} strokeDasharray={mark.dashed ? '1.5 1.5' : undefined} />
    {ends.map(i => {
      const [x, y] = mark.points[i]!
      const [a, b] = mark.points[i === 0 ? 1 : i - 1]!
      const factor = 1.2 / Math.hypot(x - a, y - b)
      const u = (y - b) * factor, v = (a - x) * factor
      return <line key={i} x1={x - u} y1={y - v} x2={x + u} y2={y + v} style={stroke} />
    })}
  </g>
}

export function MeasurementDrawing({ activity, show, alt }: {
  activity: MeasurementWorkshop
  show: boolean
  alt: string
}) {
  const { width, height, grid, splitProducts, measuredSegments } = activity
  const axis = (origin: number, limit: number, step: number) =>
    Array.from({ length: Math.floor((limit - origin) / step) + 1 }, (_, i) => origin + i * step)
  return <svg className={`measurement-drawing${activity.physical ? ' is-physical' : ''}${grid ? ' has-grid' : ''}${splitProducts ? ' is-split-products' : ''}`}
      style={activity.physical ? { width: width + 'mm', height: height + 'mm' }
        : splitProducts ? { width: `min(100%, ${width * 8}px)` } : undefined}
      viewBox={`0 0 ${width} ${height}`} role="img" aria-label={alt}>
      {measuredSegments && <rect className="measured-segments-frame" x=".25" y=".25" width={width - .5} height={height - .5} rx="1.5" />}
      {grid && <g className="measurement-grid">
        {axis(grid.x, width, grid.step).map(x => <line key={'x' + x} x1={x} y1="0" x2={x} y2={height} />)}
        {axis(grid.y, height, grid.step).map(y => <line key={'y' + y} x1="0" y1={y} x2={width} y2={y} />)}
      </g>}
      {activity.marks.map((mark, i) => (show || !mark.solution) && <Mark key={i} mark={mark} />)}
      {measuredSegments?.answers.map(({ at: [x, y], label, color, value }) => (
        <g key={label}>
          <rect className="measured-segment-answer" x={x - SEGMENT_ANSWER_WIDTH / 2} y={y - SEGMENT_ANSWER_HEIGHT / 2}
            width={SEGMENT_ANSWER_WIDTH} height={SEGMENT_ANSWER_HEIGHT} rx=".6" stroke={color} />
          {show && <text className="measured-segment-result" x={x} y={y + 1} textAnchor="middle" style={{ fill: color }}>{value}</text>}
        </g>
      ))}
  </svg>
}

export function TwoUnitReferences({ lengths }: { lengths: [number, number] }) {
  return <div className="measurement-unit-references">
    <MeasurementDrawing activity={twoUnitReferences(lengths)} show={false} alt="Bandes de référence A et B" />
  </div>
}

function MeasuredSegmentsView({ activity, show }: { activity: MeasurementWorkshop; show: boolean }) {
  const { descending, order } = activity.measuredSegments!
  const [measure, ranking, difference] = activity.questions
  return <div className="worksheet-practice measured-segments-practice">
    <p>{renderMathInstruction(measure!.prompt)}</p>
    <MeasurementDrawing activity={activity} show={show} alt="Segments A, B, C et D avec leurs cases de réponse" />
    <div className="practice-row">
      <p>{renderMathInstruction(ranking!.prompt)}</p>
      <div className="measured-segment-ranking">
        {order.map((label, index) => (
          <span key={label}>
            {index > 0 && <span>{descending ? '>' : '<'}</span>}
            <span className="measured-segment-rank">{show && label}</span>
          </span>
        ))}
      </div>
    </div>
    <div className="practice-row">
      <p>{difference!.prompt}</p>
      <span className="practice-answer">{show && <b className="practice-correct">{difference!.solution}</b>}</span>
    </div>
  </div>
}

export function MeasurementWorkshopView({ activity, show, draftGrid }: {
  activity: MeasurementWorkshop
  show: boolean
  draftGrid: boolean
}) {
  if (activity.measuredSegments) return <MeasuredSegmentsView activity={activity} show={show} />
  const { splitProducts, unitStrip, twoUnits } = activity
  const letterTables = activity.questions.some(({ choiceTable }) => choiceTable)
  const stripExercise = unitStrip || twoUnits
  return <div className={`worksheet-practice${letterTables ? ' contour-practice' : ''}${stripExercise ? ' unit-strip-practice' : ''}`}>
    {unitStrip && <p className="unit-strip-instruction">{renderMathInstruction(
      `Reportez la longueur de la bande colorée sur les segments ${unitStrip.labels[0]} et ${unitStrip.labels[1]}.`,
    )}</p>}
    <MeasurementDrawing activity={activity} show={show} alt={twoUnits ? 'Bande à mesurer' : unitStrip
      ? `Bande unité et segments ${unitStrip.labels.join(' et ')}` : 'Figure de l’exercice'} />
    {activity.calculationDraft && <div className={`draft-pad draft-pad-short ${draftGrid ? 'with-grid' : 'plain'}`} aria-label="Zone de calcul" />}
    {activity.questions.map(({ prompt, solution, choices, choiceTable }, index) => <div className="practice-row" key={prompt}>
      <p>{splitProducts && <b className="practice-question-number">{index + 1}. </b>}{renderMathInstruction(prompt)}</p>
      {splitProducts && index === 0 ? <table className="practice-split-product-table">
        <thead><tr>{splitProducts.colors.map(({ name, fill }) => <th scope="col" key={name} style={{ backgroundColor: fill }}>{name}</th>)}</tr></thead>
        <tbody><tr>{splitProducts.expressions.map((expression, i) => <td key={splitProducts.colors[i]!.name}>
          {show && <b className="practice-correct">{expression}</b>}
        </td>)}</tr></tbody>
      </table> : choiceTable ? <table className="practice-letter-table" aria-label={prompt}>
        <thead><tr>{choiceTable.letters.map(letter => <th scope="col" key={letter}>{letter}</th>)}</tr></thead>
        <tbody><tr>{choiceTable.letters.map(letter => {
          const checked = show && choiceTable.checked.includes(letter)
          return <td key={letter}>
            <span className="practice-place-check" data-worksheet-checked={checked || undefined}
              role="img" aria-label={checked ? 'Case cochée' : 'Case vide'} />
          </td>
        })}</tr></tbody>
      </table> : choices ? <ul className="practice-place-options">
        {choices.map(choice => <li key={choice}>
          <span className="practice-place-check" data-worksheet-checked={show && choice === solution || undefined} aria-hidden="true" />
          {choice}
        </li>)}
      </ul> : <span className="practice-answer">{show && <b className="practice-correct">{solution}</b>}</span>}
    </div>)}
  </div>
}
