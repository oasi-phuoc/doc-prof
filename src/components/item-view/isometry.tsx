import { useId } from 'react'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { renderMathInstruction } from '@/components/sheet-copy'
import { isometryDrawing, projectGridPoint, type FigurePath, type GridPanel, type IsometryPractice } from '@/math/isometry'
import './isometry.css'

const accent = 'var(--purple)'
const guideStroke = .065
const cell = 18
const betweenLines = (value: number) => Math.abs(value - Math.round(value)) > 1e-6
const corners = ({ columns, rows }: GridPanel) => [[0, 0], [columns, 0], [columns, rows], [0, rows]] as const
const pathD = (paths: readonly (readonly (readonly [number, number])[])[]) => paths.map(points =>
  `M${points.map(point => point.join(' ')).join('L')}`).join('')

function Grid({ panel, dots, axes, halves, resizing }: {
  panel: GridPanel; dots: boolean; axes: boolean; halves: boolean; resizing: boolean
}) {
  const { columns, rows, label } = panel
  const line = (a: readonly [number, number], b: readonly [number, number]) =>
    pathD([[projectGridPoint(panel, a), projectGridPoint(panel, b)]])
  const grid = Array.from({ length: columns + 1 }, (_, x) => line([x, 0], [x, rows])).join('') +
    Array.from({ length: rows + 1 }, (_, y) => line([0, y], [columns, y])).join('')
  const outline = corners(panel).map(point => projectGridPoint(panel, point))
  const labelX = outline.reduce((sum, [x]) => sum + x, 0) / 4
  const labelY = Math.min(...outline.map(([, y]) => y)) - (resizing ? .7 : .4)
  const columnTicks = Array.from({ length: columns + 1 }, (_, index) => index)
  const rowTicks = Array.from({ length: rows + 1 }, (_, index) => index)
  const originX = Math.floor(columns / 2), originY = Math.floor(rows / 2)
  const signed = (n: number) => n < 0 ? `−${-n}` : n
  return (
    <g data-grid-columns={columns} data-grid-rows={rows}>
      {label && <text x={labelX} y={labelY} textAnchor="middle" fontSize={resizing ? 1.15 : .76}
        fontWeight={resizing ? 400 : 600} fill="var(--ink)">{label}</text>}
      {dots
        ? <path fill="none" stroke="#8e8b97" strokeWidth=".095" strokeLinecap="round" d={
          Array.from({ length: columns + 1 }, (_, x) => Array.from({ length: rows + 1 }, (_, y) => {
            const [px, py] = projectGridPoint(panel, [x, y])
            return `M${px} ${py}h.003`
          }).join('')).join('')
        } />
        : <path d={grid} fill="none" stroke={resizing ? '#9aa5b8' : '#a6a3af'} strokeWidth=".036" />}
      {halves && !dots && <path fill="none" stroke="#ceccd4" strokeWidth=".023" d={
        Array.from({ length: columns }, (_, i) => line([i + .5, 0], [i + .5, rows])).join('') +
        Array.from({ length: rows }, (_, i) => line([0, i + .5], [columns, i + .5])).join('')
      } />}
      {halves && dots && <path fill="none" stroke="#aaa7b0" strokeWidth=".06" strokeLinecap="round" d={
        Array.from({ length: 2 * columns + 1 }, (_, i) => Array.from({ length: 2 * rows + 1 }, (_, j) => {
          const [px, py] = projectGridPoint(panel, [i / 2, j / 2])
          return i % 2 || j % 2 ? `M${px} ${py}h.002` : ''
        }).join('')).join('')
      } />}
      <polygon points={outline.map(point => point.join(',')).join(' ')} fill="none" stroke="#8e8b97" strokeWidth=".055" />
      {axes && <g>
        <path d={line([originX, 0], [originX, rows]) + line([0, originY], [columns, originY])}
          stroke="var(--ink)" strokeWidth=".055" fill="none" />
        <g fill="var(--ink)" fontSize={resizing ? .75 : label ? .64 : .4}>
          {columnTicks.map(i => {
            const [x, y] = projectGridPoint(panel, [i, rows])
            return <text key={i} x={x} y={y + .8} textAnchor="middle">{signed(i - originX)}</text>
          })}
          {rowTicks.map(i => {
            const [x, y] = projectGridPoint(panel, [0, i])
            return <text key={i} x={x - .2} y={y} dominantBaseline="middle" textAnchor="end">{signed(originY - i)}</text>
          })}
        </g>
      </g>}
    </g>
  )
}

function Tracing({ paths, correction, weight, monochrome }: {
  paths: readonly FigurePath[]; correction?: boolean; weight: number; monochrome?: boolean
}) {
  const ink = monochrome ? '#000' : correction ? accent : 'var(--ink)'
  return <g data-isometry-tracing={correction ? 'answer' : 'model'}>
    {paths.map(({ points, holes, radius, fill, stroke }, index) => {
      const paint = {
        stroke: stroke === false ? 'none' : ink,
        strokeWidth: weight,
        fill: fill == null ? 'none' : correction && !monochrome ? accent : `rgb(${Math.round(fill * 255)} ${Math.round(fill * 255)} ${Math.round(fill * 255)})`,
        fillOpacity: correction && !monochrome && fill != null ? stroke === false && fill < .2 ? 1 : Math.max(.28, 1 - fill) : undefined,
      }
      return radius
        ? <circle key={index} cx={points[0]![0]} cy={points[0]![1]} r={radius} {...paint} />
        : <path key={index} d={pathD([points, ...(holes ?? [])])} fillRule="evenodd"
            strokeLinejoin="round" strokeLinecap="round" {...paint} />
    })}
  </g>
}

export function IsometryBlock({ practice, showAnswer }: { practice: IsometryPractice; showAnswer: boolean }) {
  const arrowId = useId()
  const drawing = isometryDrawing(practice)
  if (!drawing) return null
  const { label, panels, original, solution, axis, center, slide, guide, starter, dots, axes } = drawing
  const paired = panels.length === 2
  const resizing = practice.operation === 'enlarge' || practice.operation === 'reduce'
  const reflectionAxis = axis && (axis[0][1] === axis[1][1] ? 'horizontal' : 'vertical')
  const mm = resizing ? 3.4 : paired ? 5 : 10
  const weight = paired ? .083 : .054
  const outline = panels.flatMap(panel => corners(panel).map(point => projectGridPoint(panel, point)))
  const x = Math.min(...outline.map(point => point[0])) - (axes ? 1.3 : .28)
  const y = Math.min(...outline.map(point => point[1])) - (resizing ? 1.9 : paired ? 1.4 : .45)
  const width = Math.max(...outline.map(point => point[0])) - x + (axes ? .45 : .28)
  const height = Math.max(...outline.map(point => point[1])) - y + (axes ? 1.1 : .5)
  return (
    <div className={paired ? 'isometry-drawing isometry-pair' : 'isometry-drawing'} data-reflection-axis={reflectionAxis}>
      {practice.operation === 'rotate' && <div className="exercise-prompt">
        {renderMathInstruction(practice.reverse ? 'Tournez dans le sens inverse des aiguilles d’une montre.'
          : 'Tournez dans le sens des aiguilles d’une montre.')}
      </div>}
      <RasterDiagram
        viewBox={[x, y, width, height].map(value => value * cell).join(' ')}
        fit className="isometry-grid" width={`${width * mm}mm`} height={`${height * mm}mm`}
        style={resizing ? { height: 'auto' } : undefined} role="img" aria-label={`${label} sur quadrillage`}>
        <g transform={`scale(${cell})`}>
          {panels.map((panel, index) => {
            const paths = !paired ? [...original, ...solution] : index ? solution : original
            const step = panel.basis[0][0]
            const halves = paths.some(path => path.points.some(([x, y]) =>
              betweenLines((x - panel.x) / step) || betweenLines((y - panel.y) / step)))
            return <Grid panel={panel} dots={dots} axes={axes} halves={halves} resizing={resizing} key={index} />
          })}
          {axis && <path d={pathD([axis])} fill="none" stroke={accent} strokeWidth=".105" strokeDasharray=".36 .22" />}
          {(slide || guide?.arc) && <defs>
            <marker id={arrowId} markerWidth="5" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0 0L5 3L0 6Z" fill={accent} />
            </marker>
          </defs>}
          {guide && <path data-isometry-guide={guide.arc ? 'rotation' : 'central-symmetry'}
            d={guide.arc
              ? `M${guide.start.join(' ')} A${guide.arc.radius} ${guide.arc.radius} 0 0 ${guide.arc.clockwise ? 1 : 0} ${guide.end.join(' ')}`
              : pathD([[guide.start, guide.end]])}
            fill="none" stroke={accent} strokeWidth={guideStroke} markerEnd={guide.arc ? `url(#${arrowId})` : undefined} />}
          {center && <g fill={accent}>
            <circle cx={center[0]} cy={center[1]} r=".14" />
            <text x={center[0] + .26} y={center[1] + .65} fontSize=".48" fontWeight="600">O</text>
          </g>}
          {slide && <g>
            <circle cx={slide[0][0]} cy={slide[0][1]} r=".085" fill={accent} />
            <path d={pathD([slide])} fill="none" stroke={accent} strokeWidth={guideStroke} markerEnd={`url(#${arrowId})`} />
          </g>}
          <Tracing paths={original} weight={weight} monochrome={resizing} />
          {showAnswer ? <Tracing paths={solution} correction monochrome={resizing} weight={weight} /> : starter && <path data-isometry-starter
            d={pathD([[starter.start, starter.end]])} fill="none" stroke={resizing ? '#000' : accent} strokeWidth=".11" strokeLinecap="round" />}
          {guide && <g fill={accent}>
            <circle cx={guide.start[0]} cy={guide.start[1]} r=".085" />
            <circle cx={guide.end[0]} cy={guide.end[1]} r=".13" />
          </g>}
        </g>
      </RasterDiagram>
    </div>
  )
}
