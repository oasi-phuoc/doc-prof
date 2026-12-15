import { useId } from 'react'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { renderMathInstruction } from '@/components/sheet-copy'
import { isometryDrawing, projectGridPoint, type FigurePath, type GridPanel, type IsometryPractice } from '@/math/isometry'
import './isometry.css'

const accent = 'var(--purple)'
const cell = 18
const corners = ({ columns, rows }: GridPanel) => [[0, 0], [columns, 0], [columns, rows], [0, rows]] as const
const diagramStyle = { display: 'block', width: '100%', height: 'auto', maxHeight: '94mm', marginInline: 'auto', objectFit: 'contain' } as const
const copyDiagramStyle = { ...diagramStyle, maxHeight: 'var(--isometry-copy-height, 160mm)' }
const pathD = (paths: readonly (readonly (readonly [number, number])[])[]) => paths.map(points =>
  `M${points.map(point => point.join(' ')).join('L')}`).join('')

function Grid({ panel, dots, axes }: { panel: GridPanel; dots: boolean; axes: boolean }) {
  const { columns, rows, label } = panel
  const line = (a: readonly [number, number], b: readonly [number, number]) =>
    pathD([[projectGridPoint(panel, a), projectGridPoint(panel, b)]])
  const grid = Array.from({ length: columns + 1 }, (_, x) => line([x, 0], [x, rows])).join('') +
    Array.from({ length: rows + 1 }, (_, y) => line([0, y], [columns, y])).join('')
  const outline = corners(panel).map(point => projectGridPoint(panel, point))
  const labelX = outline.reduce((sum, [x]) => sum + x, 0) / 4
  const labelY = Math.min(...outline.map(([, y]) => y)) - 0.4
  const tickStep = Math.max(1, Math.ceil(Math.max(columns, rows) / 14))
  return (
    <g>
      {label && <text x={labelX} y={labelY} textAnchor="middle" fontSize=".76" fontWeight="600" fill="var(--ink)">{label}</text>}
      {dots
        ? <path fill="none" stroke="#8e8b97" strokeWidth=".095" strokeLinecap="round" d={
          Array.from({ length: columns + 1 }, (_, x) => Array.from({ length: rows + 1 }, (_, y) => {
            const [px, py] = projectGridPoint(panel, [x, y])
            return `M${px} ${py}h.003`
          }).join('')).join('')
        } />
        : <path d={grid} fill="none" stroke="#a6a3af" strokeWidth=".036" />}
      <polygon points={outline.map(point => point.join(',')).join(' ')} fill="none" stroke="#8e8b97" strokeWidth=".055" />
      {axes && <g transform={`translate(${panel.x} ${panel.y})`}>
        <path d={`M0 0V${rows}H${columns}`} stroke="var(--ink)" strokeWidth=".08" fill="none" />
        <g fill="var(--ink)" fontSize=".55">
          {Array.from({ length: 1 + Math.floor(columns / tickStep) }, (_, index) => {
            const value = index * tickStep
            return <text key={value} x={value} y={rows + .72} textAnchor="middle">{value}</text>
          })}
          {Array.from({ length: Math.floor(rows / tickStep) }, (_, index) => {
            const value = (index + 1) * tickStep
            return <text key={value} x={-.22} y={rows - value + .18} textAnchor="end">{value}</text>
          })}
        </g>
      </g>}
    </g>
  )
}

function Tracing({ paths, correction }: { paths: readonly FigurePath[]; correction?: boolean }) {
  return <g data-isometry-tracing={correction ? 'answer' : 'model'}>
    {paths.map(({ points, holes, fill, stroke }, index) => (
      <path key={index} d={pathD([points, ...(holes ?? [])])} fillRule="evenodd"
        stroke={stroke === false ? 'none' : correction ? accent : 'var(--ink)'} strokeWidth=".095"
        strokeLinejoin="round" strokeLinecap="round"
        fill={fill == null ? 'none' : correction ? accent : `rgb(${Math.round(fill * 255)} ${Math.round(fill * 255)} ${Math.round(fill * 255)})`}
        fillOpacity={correction && fill != null ? stroke === false && fill < .2 ? 1 : Math.max(.28, 1 - fill) : undefined} />
    ))}
  </g>
}

export function IsometryBlock({ practice, showAnswer }: { practice: IsometryPractice; showAnswer: boolean }) {
  const arrowId = useId()
  const drawing = isometryDrawing(practice)
  if (!drawing) return null
  const { label, panels, original, solution, axis, center, slide, starter, dots, axes } = drawing
  const outline = panels.flatMap(panel => corners(panel).map(point => projectGridPoint(panel, point)))
  const x = Math.min(...outline.map(point => point[0])) - (axes ? 1.2 : .5)
  const y = Math.min(...outline.map(point => point[1])) - (panels.length > 1 ? 1.4 : .5)
  const width = Math.max(...outline.map(point => point[0])) - x + .5
  const height = Math.max(...outline.map(point => point[1])) - y + (axes ? 1.1 : .5)
  return (
    <div style={{ width: '100%' }} className={practice.operation === 'copy' ? 'isometry-copy' : undefined}>
      {practice.operation === 'rotate' && <div className="exercise-prompt">
        {renderMathInstruction(practice.reverse ? 'Tournez dans le sens inverse des aiguilles d’une montre.'
          : 'Tournez dans le sens des aiguilles d’une montre.')}
      </div>}
      <RasterDiagram
        viewBox={[x, y, width, height].map(value => value * cell).join(' ')}
        style={practice.operation === 'copy' ? copyDiagramStyle : diagramStyle} role="img" aria-label={`${label} sur quadrillage`}>
        <g transform={`scale(${cell})`}>
          {panels.map((panel, index) => <Grid panel={panel} dots={dots} axes={axes} key={index} />)}
          {axis && <path d={pathD([axis])} fill="none" stroke={accent} strokeWidth=".105" strokeDasharray=".36 .22" />}
          {center && <g fill={accent}>
            <circle cx={center[0]} cy={center[1]} r=".14" />
            <text x={center[0] + .26} y={center[1] + .65} fontSize=".72" fontWeight="600">O</text>
          </g>}
          {slide && <g>
            <defs><marker id={arrowId} markerWidth="5" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M0 0L5 3L0 6Z" fill={accent} />
            </marker></defs>
            <path d={pathD([slide])} fill="none" stroke={accent} strokeWidth=".14" markerEnd={`url(#${arrowId})`} />
          </g>}
          <Tracing paths={original} />
          {showAnswer ? <Tracing paths={solution} correction /> : starter && <path data-isometry-starter
            d={pathD([[starter.start, starter.end]])} fill="none" stroke={accent} strokeWidth=".11" strokeLinecap="round" />}
        </g>
      </RasterDiagram>
    </div>
  )
}
