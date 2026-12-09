import { Fragment, type CSSProperties } from 'react'
import { integerTrackLabels, PRIORITY_SUMS, type PracticeGrid, type PracticeTrack, type WorksheetPractice } from '@/math/worksheet-practice'
import './worksheet-practice.css'

export function PracticeNumberTrack({ track, show, compact = false }: { track: PracticeTrack; show: boolean; compact?: boolean }) {
  const width = 610
  const from = 30
  const to = width - from
  const step = track.step ?? 1
  const axis = compact ? 39 : 55
  const x = (at: number) => from + (at - track.start) * (to - from) / (track.end - track.start)
  const ticks = Array.from({ length: (track.end - track.start) / step + 1 }, (_, i) => track.start + i * step)
  const points = track.points.filter(({ given }) => given || show).slice().sort((a, b) => a.at - b.at)
  const labels = compact && track.labels.length <= 2 && step > 0
    ? integerTrackLabels(track.start, track.end, step) : track.labels
  const ticksWithLabels = new Set(labels.filter(({ solution }) => show || !solution).map(({ at }) => at))
  return <svg className="practice-track practice-number-track" viewBox={`0 0 ${width} ${compact ? 68 : 100}`}
    role="img" aria-label="Droite graduée">
    <path d={`M8 ${axis}H${width - 8}l-7 -4m7 4-7 4`} />
    {ticks.map(at => {
      const major = ticksWithLabels.has(at) || (at - track.start) % track.labelEvery === 0
      const half = major ? 9 : 4
      return <path key={at} className={major ? undefined : 'practice-other-tick'} d={`M${x(at)} ${axis - half}v${2 * half}`} />
    })}
    {labels.map(({ at, text, solution }) => (show || !solution) && <text key={at}
      x={x(at)} y={axis + 25}
      textAnchor={text.length > 6 && at === track.start ? 'start' : text.length > 6 && at === track.end ? 'end' : 'middle'}>{text}</text>)}
    {points.map(({ at, label, given }, i) => {
      const tip = i > 0 && x(at) - x(points[i - 1]!.at) < 45 ? axis - 26 : axis - 17
      return <g key={label} className={given ? undefined : 'practice-solution-mark'}>
        <path d={`M${x(at)} ${tip}V${axis - 8}m-3-4 3 4 3-4`} />
        <text x={x(at)} y={tip - 4} textAnchor="middle">{label}</text>
      </g>
    })}
  </svg>
}

function UnitGrid({ model, show }: { model: PracticeGrid; show: boolean }) {
  const square = model.parts === 100 || model.parts === 10
  const height = square ? 60 : 23
  const width = square ? 60 : 96
  const columns = square ? 10 : model.parts
  const rows = model.parts === 100 ? 10 : 1
  const shapeClass = model.secondColor ? 'practice-fill-second' : 'practice-fill'
  return <div className="practice-unit-grid">
    {Array.from({ length: model.units }, (_, unit) =>
      <svg key={unit} width={width + 2} height={height + 2} viewBox={`-1 -1 ${width + 2} ${height + 2}`} role="img"
        aria-label={`Unité ${unit + 1} partagée en ${model.parts} parts égales`}>
        {Array.from({ length: model.parts }, (_, part) => {
          const filled = unit * model.parts + part < model.bands + (model.removed ?? 0)
          const crossed = show && model.removed && unit * model.parts + part >= model.bands && filled
          const x = Math.floor(part / rows) * width / columns
          const y = (part % rows) * height / rows
          return <g key={part}>
            <rect x={x} y={y} width={width / columns} height={height / rows}
              className={filled && (model.given || show) ? shapeClass : 'practice-empty'} />
            {crossed ? <path className="practice-solution-mark" d={`M${x} ${y}l${width / columns} ${height / rows}m${-width / columns} 0l${width / columns} ${-height / rows}`} /> : null}
          </g>
        })}
      </svg>)}
  </div>
}

function CrossedNumbers({ grid, show }: { grid: NonNullable<WorksheetPractice['arithmeticGrid']>; show: boolean }) {
  const numbers = grid.values.flat().sort((a, b) => a - b)
  const cardRows = Array.from({ length: 3 }, (_, row) =>
    numbers.slice(Math.ceil(row * numbers.length / 3), Math.ceil((row + 1) * numbers.length / 3)))
  return <div className="practice-crossed-frame">
    <div className="practice-crossed-values" role="group" aria-label="Nombres à placer"
      style={{ '--crossed-card-columns': Math.ceil(numbers.length / 3) } as CSSProperties}>
      {cardRows.map((row, index) => <div key={index} className="practice-crossed-card-row">
        {row.map((value, column) => <span key={column}>{value}</span>)}
      </div>)}
    </div>
    <table className="practice-crossed" aria-label="Produits en lignes et en colonnes">
    <tbody>
      {grid.values.map((line, y) => <Fragment key={y}>
        {y > 0 && <tr>{line.map((_, x) => <td colSpan={2} key={x}>×</td>)}</tr>}
        <tr>{line.map((value, x) => <Fragment key={x}>
          <td className="practice-crossed-cell"><span className="practice-correct">{show && value}</span></td>
          <td className="practice-crossed-row-total">{x < line.length - 1 ? '×' : '='}</td>
        </Fragment>)}<td className="practice-crossed-row-total">{grid.rowTotals[y]}</td></tr>
      </Fragment>)}
      <tr>{grid.columnTotals.map((_, x) => <td key={x} colSpan={2}>=</td>)}</tr>
      <tr>{grid.columnTotals.map((value, x) => <td key={x} colSpan={2}>{value}</td>)}</tr>
    </tbody>
    </table>
  </div>
}

function HexagonPyramid({ pyramid, show }: { pyramid: NonNullable<WorksheetPractice['pyramid']>; show: boolean }) {
  return <svg className="practice-pyramid" viewBox="0 0 212 175" role="img" aria-label="Pyramide d’alvéoles">
    {pyramid.values.map((line, y) => line.map((value, x) => {
      const printed = pyramid.visible.some(([row, col]) => row === y && col === x)
      return <g key={`${y}-${x}`} transform={`translate(${106 + (x - (line.length - 1) / 2) * 51} ${145 - y * 37.5})`}>
        <polygon points="0,-25 25.5,-12.5 25.5,12.5 0,25 -25.5,12.5 -25.5,-12.5" />
        {(printed || show) && <text x="0" y="1" textAnchor="middle" dominantBaseline="central" className={printed ? undefined : 'practice-correct'}>{value}</text>}
      </g>
    }))}
  </svg>
}

function PrioritySquare({ puzzle, show }: { puzzle: NonNullable<WorksheetPractice['priority']>; show: boolean }) {
  const coordinates = [
    [25, 16], [110, 16], [195, 16], [66, 58], [154, 58], [25, 100], [110, 100],
    [195, 100], [66, 142], [154, 142], [25, 184], [110, 184], [195, 184],
  ] as const
  const arrows = PRIORITY_SUMS.flatMap(([to, ...inputs]) => inputs.map(from => [from, to] as const))
  return <svg className="practice-priority" viewBox="0 0 220 200" role="img" aria-label="Grille de nombres et de flèches">
    {arrows.map(([from, to]) => {
      const [x, y] = coordinates[from]
      const [a, b] = coordinates[to]
      const dist = Math.hypot(a - x, b - y)
      const u = (a - x) / dist, v = (b - y) / dist
      const offset = v === 0 ? 24 : 15
      const tipX = a - offset * u, tipY = b - offset * v
      return <path key={`${from}-${to}`} d={`M${x + offset * u} ${y + offset * v}L${tipX} ${tipY}
        m${-5 * u + 2.5 * v} ${-5 * v - 2.5 * u}l${5 * u - 2.5 * v} ${5 * v + 2.5 * u}l${-5 * u - 2.5 * v} ${-5 * v + 2.5 * u}`} />
    })}
    {coordinates.map(([x, y], index) => {
      const given = puzzle.printed.includes(index)
      const value = puzzle.values[index]!
      return <g key={index}>
        <rect x={x - 20} y={y - 11} width="40" height="22" rx="3" />
        {(given || show) && <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle"
          className={given ? undefined : 'practice-correct'}>{puzzle.decimals ? String(value / 100).replace('.', ',') : value}</text>}
      </g>
    })}
  </svg>
}

export function WorksheetPracticeView({ activity, show }: { activity: WorksheetPractice; show: boolean }) {
  return <div className="worksheet-practice">
    {!activity.arithmeticGrid && activity.rows?.map(({ question, answer }, index) => {
      const entries = activity.track?.points.length ? question.replace(/^Place /, '').replace(/\.$/, '').split(' · ') : []
      const boxed = entries.length > 0 && entries.every(entry => /^[A-Z]\s*=/.test(entry))
      return <div className="practice-row" key={index}>
        {boxed ? <div className="practice-track-entries">{entries.map((entry, entryIndex) => <span key={entryIndex}>{entry}</span>)}</div> : <p>{question}</p>}
        {activity.grids?.[index] && <UnitGrid model={activity.grids[index]} show={show} />}
        <span className="practice-answer">{show && <b className="practice-correct">{answer}</b>}</span>
      </div>
    })}
    {activity.track && <PracticeNumberTrack track={activity.track} show={show} compact={activity.compactTrack} />}
    {activity.tracks?.map((track, index) => <PracticeNumberTrack key={index} track={track} show={show} />)}
    {activity.partitions && <div className="practice-partitions">
      {activity.partitions.map(({ widths, correct, label, shade }) => <div key={label}>
        <strong className={show && correct ? 'practice-correct' : undefined}>{label}</strong>
        <div className="practice-partition" aria-label={`Bande ${label}`}>
          {widths.map((width, i) => <span key={i} style={{ flex: width }}
            className={show && i < shade ? 'practice-fill' : undefined} />)}
        </div>
      </div>)}
    </div>}
    {activity.arithmeticGrid && <CrossedNumbers grid={activity.arithmeticGrid} show={show} />}
    {activity.pyramid && <HexagonPyramid pyramid={activity.pyramid} show={show} />}
    {activity.priority && <PrioritySquare puzzle={activity.priority} show={show} />}
    {activity.mosaic && <Mosaic mosaic={activity.mosaic} show={show} />}
  </div>
}

function Mosaic({ mosaic, show }: { mosaic: NonNullable<WorksheetPractice['mosaic']>; show: boolean }) {
  if ('legend' in mosaic) {
    return <div className="practice-mosaic-activity">
      <ul className="practice-mosaic-legend" aria-label="Couleurs à utiliser">
        {mosaic.legend.map(({ name, color, rule }) => <li key={name}>
          <span className="practice-mosaic-swatch" style={{ backgroundColor: color }} aria-hidden />
          <span><strong>{name}</strong> · {rule}</span>
        </li>)}
      </ul>
      <table className="practice-mosaic is-three-color" aria-label={show ? mosaic.name : 'Motif à colorier'}><tbody>
        {mosaic.values.map((line, y) => <tr key={y}>{line.map(({ category, text }, x) =>
          <td key={x} style={show ? { backgroundColor: mosaic.legend[mosaic.middle === undefined ? category : category - 1]?.color } : undefined}>{text}</td>)}</tr>)}
      </tbody></table>
    </div>
  }
  return <table className="practice-mosaic" aria-label="Motif à colorier"><tbody>
    {mosaic.values.map((line, y) => <tr key={y}>{line.map(({ filled, text }, x) =>
      <td key={x} className={filled && show ? 'practice-fill' : undefined}>{text}</td>)}</tr>)}
  </tbody></table>
}
