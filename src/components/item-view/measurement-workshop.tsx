import { FrameNumber } from './math-frame-number'
import { balanceKilograms, type DrawingMark, type MeasurementWorkshop } from '@/math/measurement-workshop'
import { twoUnitReferences } from '@/math/geometry-curriculum-practice'
import { MEASURED_SEGMENT_ANSWER_PADDING, MEASURED_SEGMENT_DIFFERENCE_PROMPT, SEGMENT_ANSWER_HEIGHT, SEGMENT_ANSWER_WIDTH, segmentColors } from '@/math/measured-segments'
import { Fragment, type CSSProperties } from 'react'
import { traceSegmentExample, traceSegmentNames } from '@/math/trace-segments'
import { renderMathInstruction, renderActivityPrompt, renderSheetCopy } from '@/components/sheet-copy'
import { PictureAnswer } from './picture-elements'
import { AngleDrawing } from './classify-angles'
import cloud1 from '@/math/media/perimeter-clouds/nuage-01.webp?inline'
import cloud2 from '@/math/media/perimeter-clouds/nuage-02.webp?inline'
import cloud3 from '@/math/media/perimeter-clouds/nuage-03.webp?inline'
import './worksheet-practice.css'

const perimeterClouds = [cloud1, cloud2, cloud3]

function Mark({ mark }: { mark: DrawingMark }) {
  const className = mark.solution ? 'measurement-solution'
    : 'emphasis' in mark && mark.emphasis ? 'measurement-emphasis'
      : 'outline' in mark && mark.outline ? 'measurement-outline' : undefined
  if (mark.kind === 'text') return <text className={className} x={mark.at[0]} y={mark.at[1]} textAnchor={mark.align ?? 'middle'}
    style={mark.fill ? { fill: mark.fill } : undefined}>{mark.text}</text>
  if (mark.kind === 'circle') return <circle className={className} cx={mark.at[0]} cy={mark.at[1]} r={mark.radius} fill={mark.fill} />
  if (mark.kind === 'path') return <path className={className} d={mark.d} transform={`translate(${mark.at.join(' ')})`} fill="none" />
  if (mark.kind === 'perimeter-cloud') return <image href={perimeterClouds[mark.variant] ?? cloud1}
    x={mark.at[0]} y={mark.at[1]} width="73" height="45" aria-hidden="true" />
  const points = mark.points.map(([x, y]) => `${x},${y}`).join(' ')
  if (mark.kind === 'polygon') return <polygon className={className} points={points} fill={mark.fill}
    style={mark.stroke ? { stroke: mark.stroke } : undefined} />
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
      style={activity.floorboardPuzzle ? { width: '100%' }
        : activity.physical ? { width: width + 'mm', height: height + 'mm' }
        : splitProducts ? { width: `min(100%, ${width * 8}px)` } : undefined}
      viewBox={`0 0 ${width} ${height}`} role="img" aria-label={alt}>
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
  const { descending, order, unit } = activity.measuredSegments!
  const [, ranking, difference] = activity.questions
  const differenceUnit = unit === 'cm' ? 'mm' : 'cm'
  return <div className="worksheet-practice measured-segments-practice">
    <p>Mesures en <strong>{unit}</strong></p>
    <MeasurementDrawing activity={activity} show={show} alt="Segments A, B, C et D avec leurs cases de réponse" />
    <div className="practice-row measured-segments-order">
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
    <div className="practice-row measured-segments-difference" style={{ paddingBlockEnd: MEASURED_SEGMENT_ANSWER_PADDING }}>
      <p>{renderActivityPrompt(MEASURED_SEGMENT_DIFFERENCE_PROMPT)}</p>
      <span className="practice-measure-response">
        <span className="practice-answer">{show && <b className="practice-correct">{difference!.solution.split(' ')[0]}</b>}</span>
        {differenceUnit}
      </span>
    </div>
  </div>
}

export function TraceSegmentExample() {
  return <figure className="trace-segment-example">
    <figcaption>
      <strong>Exemple · XY = 4 cm</strong>
      <p>{renderSheetCopy("Placez le 0 de la règle sur X. Marquez Y à 4 cm, puis reliez les deux points.", true)}</p>
    </figcaption>
    <MeasurementDrawing activity={traceSegmentExample} show alt="Le point X est sur le zéro de la règle et le point Y est sur 4 cm." />
  </figure>
}

function DrawnSegmentsView({ activity, show }: { activity: MeasurementWorkshop; show: boolean }) {
  const points = activity.drawnSegments!.segments.map(({ startsAtSecond }, i) => traceSegmentNames[i]![Number(startsAtSecond)])
  return <div className="worksheet-practice drawn-segments-practice">
    <ul className="drawn-segments-lengths">
      {activity.questions.map(({ prompt }, i) => <li key={i} data-edit-object={i} style={{ '--segment-color': segmentColors[i] } as CSSProperties}>{renderActivityPrompt(prompt)}</li>)}
    </ul>
    <MeasurementDrawing activity={activity} show={show}
      alt={show ? 'Exemple de tracé des quatre segments' : `Points de départ ${points.join(', ')}`} />
  </div>
}

function PointsOnLinesView({ activity, show }: { activity: MeasurementWorkshop; show: boolean }) {
  const [first, second, distance] = activity.questions
  const { crossing, lines } = activity.pointDistances!
  return <div className="worksheet-practice points-on-lines-practice" data-crossing={crossing || undefined}>
    {[first, second].map(task => <p key={task!.prompt}>{renderMathInstruction(task!.prompt)}</p>)}
    <MeasurementDrawing activity={activity} show={show}
      alt={crossing ? `Les droites ${lines[0]} et ${lines[1]} se croisent en O.` : `La droite ${lines[0]} passe par O.`} />
    <div className="practice-row">
      <p>{renderActivityPrompt(distance!.prompt)}</p>
      <span className="practice-answer">{show && <b className="practice-correct">{distance!.solution}</b>}</span>
    </div>
  </div>
}

function BrokenLinesView({ activity, show }: { activity: MeasurementWorkshop; show: boolean }) {
  const { unit, counts } = activity.brokenLines!
  return <div className="worksheet-practice broken-lines-practice">
    <MeasurementDrawing activity={activity} show={show}
      alt={`Deux lignes brisées. La ligne A a ${counts[0]} segments et la ligne B en a ${counts[1]}.`} />
    <div className="broken-lines-answers">
      {activity.questions.map(({ prompt, solution }, i) => <div className="broken-lines-answer" key={prompt}>
        <span className="broken-lines-response">
          <PictureAnswer value={show ? solution : undefined} label={i < 2 ? `Longueur de la ligne ${'AB'[i]}` : prompt}
            className={i === 2 ? undefined : 'is-measure'} />
          {i !== 2 && <span>{unit}</span>}
        </span>
        <p>{renderActivityPrompt(prompt)}</p>
      </div>)}
    </div>
  </div>
}

const balanceObjectRoot = '/lib/images/maths/collections/comprendre-probleme/'
const balanceObjects = ['pomme', 'orange', 'muffin', 'tomate', 'tasse', 'gomme']
const singleBalanceObjects = ['livre', 'ballon', 'cahier']

function BalanceWeightsView({ activity, show }: { activity: MeasurementWorkshop; show: boolean }) {
  const { weights, objectOnLeft, missing, appearance } = activity.balanceMasses!
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const group = weights.map((weight, index) => ({ weight, index, image: balanceObjects[(appearance + index) % balanceObjects.length]! }))
  const alone = [{ weight: total, index: 3, image: singleBalanceObjects[appearance % singleBalanceObjects.length]! }]
  const [left, right] = objectOnLeft ? [alone, group] : [group, alone]
  const task = activity.questions[0]!
  return <div className="worksheet-practice balance-weights-card">
    <div className="balance-weights-scene">
      <img className="balance-weights-photo" src="/lib/images/vocabulaire/objets/balance.webp" alt="Balance à deux plateaux en équilibre" />
      {[left, right].map((objects, side) => <div className="balance-weights-plate" key={side} role="group" aria-label={side ? 'Plateau de droite' : 'Plateau de gauche'}>
        {objects.map(({ weight, index, image }) => <div className="balance-weights-object" key={index}>
          <img src={`${balanceObjectRoot}${image}.webp`} alt="" />
          <span>{show || index !== missing ? balanceKilograms(weight) : '?'}</span>
        </div>)}
      </div>)}
    </div>
    <div className="practice-row">
      <p>{renderActivityPrompt(task.prompt)}</p>
      <span className="practice-answer">{show && <b className="practice-correct">{task.solution}</b>}</span>
    </div>
  </div>
}

export function MeasurementWorkshopView({ activity, show, draftGrid }: {
  activity: MeasurementWorkshop
  show: boolean
  draftGrid: boolean
}) {
  if (activity.angleComparison) {
    const { figures, order, descending } = activity.angleComparison
    const first = descending ? 'Plus grand' : 'Plus petit'
    const last = descending ? 'Plus petit' : 'Plus grand'
    return <div className="angle-comparison">
      <div className="angle-comparison-figures" style={{ '--angle-columns': Math.ceil(figures.length / 2) } as CSSProperties}>
        {figures.map(figure => <figure key={figure.label}>
          <figcaption style={{ color: figure.color }}>{figure.label}</figcaption>
          <AngleDrawing drawing={figure} />
        </figure>)}
      </div>
      <p>{renderMathInstruction(activity.questions[0]!.prompt)}</p>
      <div className="angle-comparison-ranking" aria-label={`${first} à gauche, ${last.toLowerCase()} à droite`}>
        <div className="angle-comparison-extremes"><strong>{first}</strong><strong>{last}</strong></div>
        <div className="angle-comparison-sequence" style={{ '--angle-ranking-signs': order.length - 1 } as CSSProperties}>
          {order.map((letter, index) => <Fragment key={letter}>
            {index > 0 && <span aria-hidden="true">{descending ? '>' : '<'}</span>}
            <span className="angle-ranking-box" aria-label={`Lettre ${index + 1}`}>{show && letter}</span>
          </Fragment>)}
        </div>
      </div>
    </div>
  }
  if (activity.measuredSegments) return <MeasuredSegmentsView activity={activity} show={show} />
  if (activity.drawnSegments) return <DrawnSegmentsView activity={activity} show={show} />
  if (activity.pointDistances) return <PointsOnLinesView activity={activity} show={show} />
  if (activity.brokenLines) return <BrokenLinesView activity={activity} show={show} />
  if (activity.balanceMasses) return <BalanceWeightsView activity={activity} show={show} />
  if (activity.floorboardPuzzle) return <div className="floorboard-practice">
    <MeasurementDrawing activity={activity} show={show} alt={show
      ? `Plancher avec une ouverture noire. ${activity.questions[0]?.solution}`
      : 'Plancher avec une ouverture noire. Les planches proposées sont en dessous, dans différentes orientations.'} />
  </div>
  const { splitProducts, unitStrip, twoUnits, hiddenPerimeter } = activity
  const letterTables = activity.questions.some(({ choiceTable }) => choiceTable)
  const stripExercise = unitStrip || twoUnits
  const questions = activity.questions.map(({ prompt, solution, choices, choiceTable }, index) => <div className="practice-row" key={prompt}>
      <p>{(splitProducts || hiddenPerimeter) && <b className="practice-question-number">{index + 1}. </b>}{renderMathInstruction(prompt)}</p>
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
    </div>)
  if (activity.protractor) return <div className="protractor-practice-card">
    <MeasurementDrawing activity={activity} show={show} alt="Rapporteur avec deux graduations et un angle à mesurer" />
    <div className="protractor-practice-questions">{questions}</div>
  </div>
  const draft = activity.calculationDraft && <div className={`draft-pad draft-pad-short ${draftGrid ? 'with-grid' : 'plain'}`} aria-label="Zone de calcul"><FrameNumber /></div>
  return <div className={`worksheet-practice${letterTables ? ' contour-practice' : ''}${stripExercise ? ' unit-strip-practice' : ''}`}
    data-two-units={Boolean(twoUnits) || undefined} data-hidden-perimeter={Boolean(hiddenPerimeter) || undefined}>
    {unitStrip && <p className="unit-strip-instruction">{renderMathInstruction(
      `Reportez la longueur de la bande colorée sur les segments ${unitStrip.labels[0]} et ${unitStrip.labels[1]}.`,
    )}</p>}
    <MeasurementDrawing activity={activity} show={show} alt={twoUnits ? 'Bande à mesurer' : unitStrip
      ? `Bande unité et segments ${unitStrip.labels.join(' et ')}` : 'Figure de l’exercice'} />
    {hiddenPerimeter && draft ? <div className="measurement-draft">{draft}</div> : draft}
    {stripExercise ? <div className="unit-strip-questions">{questions}</div> : questions}
  </div>
}
