import { RasterDiagram } from '@/components/math/RasterDiagram'
import { fmt } from '@/math/column-arith'
import {
  conversionTableColumns, conversionTableDigits, formatClock, timelineHour,
  type ConversionShape, type ConversionTableData, type ConversionTimeline,
} from '@/math/conversion-practice'
import type { MathItem, PreviewMode } from '@/math/types'
import { ConvertRow } from './problems'

export function ConversionTable({ practice, item, mode }: {
  practice: ConversionTableData; item: MathItem; mode: PreviewMode
}) {
  const { family, from, to, value } = practice
  const columns = conversionTableColumns(practice)
  const unitStarts = new Set(columns.map(({ last, width }) => last - width + 1))
  const { cells, commaSlot } = conversionTableDigits(practice)
  const show = mode === 'answers'
  return <>
    <table className="math-conversion-table" aria-label={`Tableau de conversion de ${from} vers ${to}.`}>
      {columns.map(({ unit, width }) => <colgroup key={unit} span={width} />)}
      <thead>
        <tr>
          {columns.map(({ unit, width }) => <th key={unit} colSpan={width} scope={width > 1 ? 'colgroup' : 'col'}
            aria-label={unit === from ? `Unité de départ, ${unit}` : unit === to ? `Unité d’arrivée, ${unit}` : undefined}
            data-conversion-source={unit === from || undefined}
            data-conversion-target={unit === to || undefined}>{unit}</th>)}
        </tr>
      </thead>
      <tbody>
        <tr>
          {cells.map((cell, i) => <td key={i} data-unit-start={unitStarts.has(i) || undefined}>
            {show ? cell : ' '}
            {show && commaSlot === i && <span className="math-conversion-comma">,</span>}
          </td>)}
        </tr>
      </tbody>
    </table>
    <ConvertRow item={{ ...item, convert: { value: fmt(value), from, to, family } }} mode={mode} aligned />
  </>
}

const gridTicks = Array.from({ length: 9 }, (_, i) => (i + 1) / 10)

export function ConversionShapeDiagram({ shape }: { shape: ConversionShape }) {
  const { kind, unit, sides: [length, width, height] } = shape
  const volume = kind === 'volume'
  const subdivided = length === 1 && width === 1 && (!volume || height === 1)
  const count = volume ? 3 : 2
  const labels = shape.sides.slice(0, count).map(side => `${side} ${unit}`)
  const grid = !subdivided ? '' : volume ? ' Chaque arête visible est partagée en dix segments égaux.'
    : ' Chaque côté est partagé en dix segments égaux.'
  const longest = Math.max(...shape.sides.slice(0, count))
  const scale = (size: number, maximum: number, minimum: number) =>
    Math.max(minimum, Math.round(size / longest * maximum))
  const frontWidth = scale(length, 91, 28), frontHeight = scale(height, 65, 26)
  const depthX = scale(width, 34, 15), depthY = scale(width, 27, 12)
  const left = 46, right = left + frontWidth, top = 24 + depthY, bottom = top + frontHeight
  const rectWidth = scale(length, 100, 24), rectHeight = scale(width, 100, 24)
  const rectX = 110 - rectWidth / 2, rectY = 65 - rectHeight / 2
  return (
    <RasterDiagram className="math-conversion-shape" viewBox="0 0 220 155" role="img"
      aria-label={`${volume ? 'Pavé droit' : 'Rectangle'} de dimensions ${labels.join(' sur ')}.${grid}`}>
      {volume ? <>
        <path className="math-conversion-outline"
          d={`M${left} ${top}H${right}l${depthX} ${-depthY}H${left + depthX}Z M${right} ${top}V${bottom}l${depthX} ${-depthY}V24 M${left} ${top}V${bottom}H${right}`} />
        {subdivided && gridTicks.map(t => <path key={t} className="math-conversion-grid"
          d={`M${left + frontWidth * t} ${bottom}V${top}l${depthX} ${-depthY} M${left + depthX * t} ${top - depthY * t}h${frontWidth}v${frontHeight} M${left} ${top + frontHeight * t}h${frontWidth}l${depthX} ${-depthY}`} />)}
        <text x={(left + right) / 2} y={bottom + 16} textAnchor="middle">{labels[0]}</text>
        <text x={right + depthX + 4} y={top - depthY / 2}>{labels[1]}</text>
        <text x={left - 7} y={(top + bottom) / 2} textAnchor="end">{labels[2]}</text>
      </> : <>
        <rect className="math-conversion-outline" x={rectX} y={rectY} width={rectWidth} height={rectHeight} />
        {subdivided && gridTicks.map(t => <path key={t} className="math-conversion-grid"
          d={`M${rectX + rectWidth * t} ${rectY}v${rectHeight} M${rectX} ${rectY + rectHeight * t}h${rectWidth}`} />)}
        <text x="110" y={rectY + rectHeight + 16} textAnchor="middle">{labels[0]}</text>
        <text x={rectX - 7} y="69" textAnchor="end">{labels[1]}</text>
      </>}
    </RasterDiagram>
  )
}

export function ConversionTimelineDiagram({ practice, showJumps = false }: {
  practice: ConversionTimeline; showJumps?: boolean
}) {
  const end = practice.start + practice.duration
  const middle = timelineHour(practice)
  const offset = middle == null ? undefined : (middle - practice.start) / practice.duration * 100
  const startLabel = formatClock(practice.start)
  const endLabel = formatClock(end) + (end >= 1440 ? ' (lendemain)' : '')
  return (
    <div className="math-conversion-timeline" role="img"
      aria-label={`Départ à ${startLabel}. ${middle == null ? '' : `Repère à ${formatClock(middle)}. `}Arrivée à ${endLabel}.${showJumps ? ` Durée ${practice.duration} minutes.` : ''}`}>
      <span className="math-conversion-time-edge">{startLabel}</span>
      <span className="math-conversion-time-middle" style={offset != null ? { left: `${offset}%` } : undefined}>
        {middle != null ? formatClock(middle) : ''}
      </span>
      <span className="math-conversion-time-edge">{endLabel}</span>
      {showJumps && <span className="math-conversion-time-total">{practice.duration} min</span>}
    </div>
  )
}

export function ConversionPracticeVisual({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const practice = item.conversionPractice
  if (practice?.kind === 'table') return <ConversionTable practice={practice} item={item} mode={mode} />
  if (practice?.kind === 'area' || practice?.kind === 'volume') return <ConversionShapeDiagram shape={practice} />
  if (practice?.kind === 'timeline') return <ConversionTimelineDiagram practice={practice} showJumps={mode === 'answers'} />
  return null
}
