import { clipLineToRange, STROKE_DASH, STROKE_LABEL } from '@/math/coord-droites'
import { COORD_SHAPE_LABEL, axisTickLabel, columnLetter, formatAxesCoord, formatAxesNum } from '@/math/coord-reperage'
import type { CoordLine, CoordScene, CoordShape } from '@/math/types'
import { RasterDiagram } from './RasterDiagram'

type Pt = { x: number; y: number; label?: string }

const SIZE = 140
const PAD = 18
const RANGE = 5

function toSvg(x: number, y: number): { cx: number; cy: number } {
  const scale = (SIZE - 2 * PAD) / (2 * RANGE)
  return {
    cx: PAD + (x + RANGE) * scale,
    cy: PAD + (RANGE - y) * scale,
  }
}

export function CoordShapeGlyph({
  kind,
  x,
  y,
  size = 10,
}: {
  kind: CoordShape
  x: number
  y: number
  size?: number
}) {
  const r = size
  switch (kind) {
    case 'point':
      return <circle cx={x} cy={y} r={r * 0.38} />
    case 'circle':
      return <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke="currentColor" strokeWidth={1.4} />
    case 'triangle':
      return (
        <polygon
          points={`${x},${y - r * 0.7} ${x + r * 0.68},${y + r * 0.52} ${x - r * 0.68},${y + r * 0.52}`}
        />
      )
    case 'square':
      return <rect x={x - r * 0.5} y={y - r * 0.5} width={r} height={r} />
    case 'diamond':
      return <polygon points={`${x},${y - r * 0.7} ${x + r * 0.55},${y} ${x},${y + r * 0.7} ${x - r * 0.55},${y}`} />
    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 5
        const rad = i % 2 === 0 ? r * 0.74 : r * 0.32
        return `${x + Math.cos(a) * rad},${y + Math.sin(a) * rad}`
      })
      return <polygon points={pts.join(' ')} />
    }
    case 'plus':
      return (
        <path
          d={`M${x - r * 0.18} ${y - r * 0.7} h${r * 0.36} v${r * 0.52} h${r * 0.52} v${r * 0.36} h${-r * 0.52} v${r * 0.52} h${-r * 0.36} v${-r * 0.52} h${-r * 0.52} v${-r * 0.36} h${r * 0.52} z`}
        />
      )
    case 'heart':
      return (
        <path
          d={`M${x} ${y + r * 0.62} C${x - r} ${y - r * 0.05}, ${x - r * 0.15} ${y - r * 0.85}, ${x} ${y - r * 0.28} C${x + r * 0.15} ${y - r * 0.85}, ${x + r} ${y - r * 0.05}, ${x} ${y + r * 0.62}z`}
        />
      )
    case 'pentagon': {
      const pts = Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
        return `${x + Math.cos(a) * r * 0.68},${y + Math.sin(a) * r * 0.68}`
      })
      return <polygon points={pts.join(' ')} />
    }
    case 'hexagon': {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 3
        return `${x + Math.cos(a) * r * 0.7},${y + Math.sin(a) * r * 0.7}`
      })
      return <polygon points={pts.join(' ')} />
    }
    case 'oval':
      return <ellipse cx={x} cy={y} rx={r * 0.42} ry={r * 0.68} />
    case 'crescent':
      return (
        <path
          d={`M${x + r * 0.12} ${y - r * 0.62} A ${r * 0.64} ${r * 0.64} 0 1 0 ${x + r * 0.12} ${y + r * 0.62} A ${r * 0.46} ${r * 0.46} 0 1 1 ${x + r * 0.12} ${y - r * 0.62}z`}
        />
      )
    case 'arrow':
      return (
        <polygon
          points={`${x},${y - r * 0.74} ${x + r * 0.54},${y - r * 0.06} ${x + r * 0.18},${y - r * 0.06} ${x + r * 0.18},${y + r * 0.7} ${x - r * 0.18},${y + r * 0.7} ${x - r * 0.18},${y - r * 0.06} ${x - r * 0.54},${y - r * 0.06}`}
        />
      )
    case 'cross':
      return (
        <polygon
          points={`${x - r * 0.55},${y - r * 0.7} ${x - r * 0.28},${y - r * 0.7} ${x},${y - r * 0.18} ${x + r * 0.28},${y - r * 0.7} ${x + r * 0.55},${y - r * 0.7} ${x + r * 0.22},${y} ${x + r * 0.55},${y + r * 0.7} ${x + r * 0.28},${y + r * 0.7} ${x},${y + r * 0.18} ${x - r * 0.28},${y + r * 0.7} ${x - r * 0.55},${y + r * 0.7} ${x - r * 0.22},${y}`}
        />
      )
    case 'trapezoid':
      return (
        <polygon
          points={`${x - r * 0.32},${y - r * 0.48} ${x + r * 0.32},${y - r * 0.48} ${x + r * 0.7},${y + r * 0.52} ${x - r * 0.7},${y + r * 0.52}`}
        />
      )
    case 'house':
      return (
        <polygon
          points={`${x},${y - r * 0.74} ${x + r * 0.68},${y - r * 0.1} ${x + r * 0.68},${y + r * 0.64} ${x - r * 0.68},${y + r * 0.64} ${x - r * 0.68},${y - r * 0.1}`}
        />
      )
    default:
      return <circle cx={x} cy={y} r={r * 0.4} />
  }
}

function cellGlyphSize(cellMm: number) {
  return Math.max(1.4, cellMm * 0.32)
}

export function CoordShapeButton({ kind, size = 22, cellMm }: { kind: CoordShape; size?: number; cellMm?: number }) {
  const glyph = cellMm === undefined ? 8 : cellGlyphSize(cellMm)
  const extent=cellMm===undefined?22:glyph*1.8
  return (
    <svg viewBox={`0 0 ${extent} ${extent}`} width={cellMm===undefined?size:`${extent}mm`} height={cellMm===undefined?size:`${extent}mm`} aria-hidden>
      <g fill="currentColor" stroke="currentColor" strokeWidth={cellMm===undefined?0.6:0.22} strokeLinejoin="round">
        <CoordShapeGlyph kind={kind} x={extent/2} y={extent/2} size={glyph} />
      </g>
    </svg>
  )
}

function mmPads(kind: 'cells' | 'axes' = 'cells') {
  if (kind === 'axes') return { padL: 5, padR: 6, padT: 5, padB: 5 }
  return { padL: 6, padR: 6, padT: 4, padB: 6 }
}

function cellCenterMm(rows: number, x: number, y: number, padL: number, padT: number, cellMm: number) {
  return {
    cx: padL + (x - 0.5) * cellMm,
    cy: padT + (rows - y + 0.5) * cellMm,
  }
}

function CellsScene({
  scene,
  editable,
  onPlace,
  onRemove,
  cellScale = 1,
  shapeColors,
  paddedLabels = false,
  rowLabelsRight = false,
  columnLabelsTop = false,
  reverseColumns = false,
  reverseRows = false,
}: {
  scene: CoordScene
  editable?: boolean
  onPlace?: (x: number, y: number) => void
  onRemove?: (x: number, y: number) => void
  cellScale?: number
  shapeColors?: Partial<Record<CoordShape,string>>
  paddedLabels?: boolean
  rowLabelsRight?: boolean
  columnLabelsTop?: boolean
  reverseColumns?: boolean
  reverseRows?: boolean
}) {
  const cellMm = (scene.cellMm ?? 8) * cellScale
  const { padL, padR, padT, padB } = paddedLabels
    ? { padL: rowLabelsRight ? 2 : 10, padR: rowLabelsRight ? 10 : 2,
      padT: columnLabelsTop ? 10 : 4, padB: columnLabelsTop ? 4 : 10 } : mmPads('cells')
  const gridW = scene.cols * cellMm
  const gridH = scene.rows * cellMm
  const svgW = padL + gridW + padR
  const svgH = padT + gridH + padB
  const markAt = (x: number, y: number) => scene.marks.find((m) => m.x === x && m.y === y)
  const glyph = cellGlyphSize(cellMm)
  const Diagram = editable ? 'svg' : RasterDiagram

  return (
    <Diagram
      {...(editable ? {} : { fit: true })}
      className="coord-grid scene-cells is-fixed-mm"
      data-column-direction={reverseColumns?'rtl':'ltr'}
      data-row-direction={reverseRows?'top-down':'bottom-up'}
      width={`${svgW}mm`}
      height={`${svgH}mm`}
      viewBox={`0 0 ${svgW} ${svgH}`}
      role="img"
      aria-label="Tableau de repérage"
    >
      {Array.from({ length: scene.rows }, (_, i) => {
        const y = reverseRows ? i+1 : scene.rows-i
        const gy = padT + i * cellMm
        return (
          <g key={`h-${y}`}>
            <line x1={padL} y1={gy} x2={padL + gridW} y2={gy} className="grid-line" />
            <text data-axis="y" data-coordinate={y} x={rowLabelsRight?padL+gridW+3:padL-(paddedLabels?3:1.2)} y={gy + cellMm / 2 + (paddedLabels?0:1.1)} dominantBaseline={paddedLabels?'middle':undefined} className="axis-label" textAnchor={rowLabelsRight?'start':'end'} fontSize={3.4}>
              {axisTickLabel(y, scene.axis, 'y')}
            </text>
          </g>
        )
      })}
      <line x1={padL} y1={padT + gridH} x2={padL + gridW} y2={padT + gridH} className="grid-line" />
      {Array.from({ length: scene.cols }, (_, i) => {
        const x = reverseColumns ? scene.cols-i : i+1
        const gx = padL + i * cellMm
        return (
          <g key={`v-${x}`}>
            <line x1={gx} y1={padT} x2={gx} y2={padT + gridH} className="grid-line" />
            <text
              data-axis="x"
              data-coordinate={x}
              x={paddedLabels || x !== scene.cols ? gx + cellMm / 2 : gx + cellMm - 0.2}
              y={columnLabelsTop ? padT - 5.5 : padT + gridH + (paddedLabels ? 5.5 : 3.6)}
              dominantBaseline={paddedLabels?'middle':undefined}
              className="axis-label"
              textAnchor={!paddedLabels && x === scene.cols ? 'end' : 'middle'}
              fontSize={3.4}
            >
              {axisTickLabel(x, scene.axis, 'x')}
            </text>
          </g>
        )
      })}
      <line x1={padL + gridW} y1={padT} x2={padL + gridW} y2={padT + gridH} className="grid-line" />
      {Array.from({ length: scene.rows }, (_, i) =>
        Array.from({ length: scene.cols }, (_, j) => {
          const x = reverseColumns ? scene.cols-j : j+1
          const y = reverseRows ? i+1 : scene.rows-i
          const { cx, cy } = cellCenterMm(scene.rows, j+1, scene.rows-i, padL, padT, cellMm)
          const mark = markAt(x, y)
          return (
            <g key={`c-${x}-${y}`} data-coord-cell={`${x};${y}`}>
              {editable ? (
                <rect
                  x={padL + j * cellMm}
                  y={padT + i * cellMm}
                  width={cellMm}
                  height={cellMm}
                  className="coord-hit"
                  onClick={() => (mark ? onRemove?.(x, y) : onPlace?.(x, y))}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault()
                    onPlace?.(x, y)
                  }}
                />
              ) : null}
              {mark ? (
                <g data-coord-shape={mark.kind} pointerEvents={editable ? 'none' : undefined} style={{color:shapeColors?.[mark.kind]}} fill="currentColor" stroke="currentColor" strokeWidth={0.22} strokeLinejoin="round">
                  <CoordShapeGlyph kind={mark.kind} x={cx} y={cy} size={glyph} />
                  {mark.label ? (
                    <text x={cx + 1.8} y={cy - 1.6} className="point-label" fontSize={3.4}>
                      {mark.label}
                    </text>
                  ) : null}
                </g>
              ) : null}
            </g>
          )
        }),
      )}
    </Diagram>
  )
}

function PolygonScene({ scene }: { scene: CoordScene }) {
  const size = 240
  const pad = 28
  const inner = size - 2 * pad
  const to = (x: number, y: number) => ({
    cx: pad + (x / scene.cols) * inner,
    cy: pad + ((scene.rows - y) / scene.rows) * inner,
  })
  const vertices = scene.vertices ?? []
  const path = vertices.map((v, i) => {
    const p = to(v.x, v.y)
    return `${i === 0 ? 'M' : 'L'}${p.cx} ${p.cy}`
  }).join(' ')

  return (
    <RasterDiagram className="coord-grid scene-polygon" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Figure sur quadrillage">
      {Array.from({ length: scene.rows + 1 }, (_, i) => {
        const y = scene.rows - i
        const gy = pad + (i / scene.rows) * inner
        return (
          <g key={`h-${y}`}>
            <line x1={pad} y1={gy} x2={size - pad} y2={gy} className="grid-line" />
            <text x={pad - 6} y={gy + 3} className="axis-label" textAnchor="end">
              {y}
            </text>
          </g>
        )
      })}
      {Array.from({ length: scene.cols + 1 }, (_, i) => {
        const gx = pad + (i / scene.cols) * inner
        return (
          <g key={`v-${i}`}>
            <line x1={gx} y1={pad} x2={gx} y2={size - pad} className="grid-line" />
            <text x={gx} y={size - pad + 14} className="axis-label" textAnchor="middle">
              {i}
            </text>
          </g>
        )
      })}
      {path ? <path d={`${path} Z`} className="coord-poly" /> : null}
      {vertices.map((v) => {
        const p = to(v.x, v.y)
        return (
          <g key={v.label}>
            <circle cx={p.cx} cy={p.cy} r={3} className="grid-point" />
            <text x={p.cx + 5} y={p.cy - 5} className="point-label">
              {v.label}
            </text>
          </g>
        )
      })}
    </RasterDiagram>
  )
}

function PolarScene({ scene }: { scene: CoordScene }) {
  const size = 240
  const cx = 120
  const cy = 120
  const maxR = 88
  const rays = scene.cols
  const rings = scene.rows

  const pos = (ray: number, ring: number) => {
    const a = -Math.PI / 2 + ((ray - 1) * 2 * Math.PI) / rays
    const r = (ring / rings) * maxR
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
  }

  return (
    <RasterDiagram className="coord-grid scene-polar" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Repère polaire">
      {Array.from({ length: rings }, (_, i) => (
        <circle key={i} cx={cx} cy={cy} r={((i + 1) / rings) * maxR} className="grid-line" fill="none" />
      ))}
      {Array.from({ length: rays }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / rays
        const ex = cx + Math.cos(a) * (maxR + 16)
        const ey = cy + Math.sin(a) * (maxR + 16)
        return (
          <g key={`r-${i}`}>
            <line x1={cx} y1={cy} x2={cx + Math.cos(a) * maxR} y2={cy + Math.sin(a) * maxR} className="axis-line" />
            <text x={ex} y={ey + 4} className="axis-label" textAnchor="middle">
              {columnLetter(i + 1)}
            </text>
          </g>
        )
      })}
      {scene.marks.map((mark, i) => {
        const p = pos(mark.x, mark.y)
        return (
          <g key={`${mark.kind}-${i}`} fill="currentColor" stroke="currentColor" strokeWidth={0.7}>
            <CoordShapeGlyph kind={mark.kind} x={p.x} y={p.y} size={9} />
          </g>
        )
      })}
    </RasterDiagram>
  )
}

function AxesScene({
  scene,
  editable,
  placingOrigin,
  onPlace,
  onPlaceOrigin,
  onRemove,
}: {
  scene: CoordScene
  editable?: boolean
  placingOrigin?: boolean
  onPlace?: (x: number, y: number) => void
  onPlaceOrigin?: (col: number, row: number) => void
  onRemove?: (x: number, y: number) => void
}) {
  const cellMm = scene.gridSizeMm ? scene.gridSizeMm / scene.cols : scene.cellMm ?? 5
  const decorationCellMm = scene.gridSizeMm ? 5 : cellMm
  const unit = scene.unitSquares ?? 1
  const rangeX = scene.rangeX ?? scene.range ?? 5
  const rangeY = scene.rangeY ?? scene.range ?? 5
  const cols = scene.cols || Math.round(2 * rangeX * unit)
  const rows = scene.rows || Math.round(2 * rangeY * unit)
  const visibleCols = Math.min(cols, scene.visibleCols ?? cols)
  const visibleRows = Math.min(rows, scene.visibleRows ?? rows)
  const originCol = scene.originCol ?? cols / 2
  const originRow = scene.originRow ?? rows / 2
  const hideAxes = Boolean(scene.hideAxes)
  const showAxisLabels = !hideAxes && !scene.hideAxisLabels
  const axisArrows = Boolean(scene.axisArrows) && !hideAxes
  const showOrigin = Boolean(scene.showOrigin)
  const step = scene.step ?? 1
  const basePads = mmPads('axes')
  const padL = scene.gridSizeMm ? 9 : basePads.padL
  const padR = basePads.padR + (axisArrows ? 3 : 0)
  const padT = basePads.padT + (axisArrows ? 3 : 0)
  const padB = basePads.padB
  const gridW = cols * cellMm
  const gridH = rows * cellMm
  const svgW = padL + gridW + padR
  const svgH = padT + gridH + padB
  const to = (x: number, y: number) => ({
    cx: padL + (originCol + x * unit) * cellMm,
    cy: padT + (rows - (originRow + y * unit)) * cellMm,
  })
  const colX = (col: number) => padL + col * cellMm
  const rowY = (row: number) => padT + (rows - row) * cellMm
  const mathAtCol = (col: number) => Math.round(((col - originCol) / unit) * 1000) / 1000
  const mathAtRow = (row: number) => Math.round(((row - originRow) / unit) * 1000) / 1000
  const markAt = (x: number, y: number) => scene.marks.find((m) => m.x === x && m.y === y)
  const fineN = scene.fineGrid && !scene.hideGrid ? 5 : 0
  const labelStepX = scene.labelStep ?? (rangeX >= 20 ? 4 : rangeX >= 12 ? 2 : 1)
  const labelStepY = scene.labelStep ?? (rangeY >= 20 ? 4 : rangeY >= 12 ? 2 : 1)
  const dashScale = cellMm / 5
  const tickX = Array.from({ length: cols + 1 }, (_, col) => mathAtCol(col)).filter(
    (v) => Number.isInteger(v) && v !== 0 && v % labelStepX === 0 && Number.isInteger(v / step),
  )
  const tickY = Array.from({ length: rows + 1 }, (_, row) => mathAtRow(row)).filter(
    (v) => Number.isInteger(v) && v !== 0 && v % labelStepY === 0 && Number.isInteger(v / step),
  )
  const visibleTopY = rowY(visibleRows)
  const visibleRightX = colX(visibleCols)
  const originSvg = to(0, 0)
  const arrowLen = Math.max(2.2, decorationCellMm * 0.45)
  const arrowHalf = Math.max(1.1, decorationCellMm * 0.22)
  // Cadran I (marge −1) : flèches un peu au-delà de la dernière case, sans case ni graduation supplémentaires.
  const axisOvershoot = scene.gridSizeMm ? 3 : scene.originZeroInNegCell ? Math.max(arrowLen + 0.4, decorationCellMm * 0.55) : 0
  const axisTipX = colX(cols) + axisOvershoot
  const axisTipY = rowY(rows) - axisOvershoot
  const Diagram = editable || placingOrigin ? 'svg' : RasterDiagram

  return (
    <Diagram
      {...(editable || placingOrigin ? {} : { fit: true })}
      className={`coord-grid scene-axes is-fixed-mm${scene.fineGrid ? ' is-fine' : ''}${placingOrigin ? ' is-placing-origin' : ''}`}
      width={`${svgW}mm`}
      height={`${svgH}mm`}
      viewBox={`0 0 ${svgW} ${svgH}`}
      role="img"
      aria-label={scene.hideGrid ? 'Zone de construction' : hideAxes ? 'Quadrillage sans axes'
        : originCol === 0 && originRow === 0 ? 'Repère à axes positifs' : 'Repère à quatre cadrans'}
    >
      {fineN
        ? Array.from({ length: visibleCols * fineN + 1 }, (_, i) => {
            if (i % fineN === 0) return null
            const cx = padL + (i / fineN) * cellMm
            return (
              <line
                key={`fx-${i}`}
                x1={cx}
                y1={visibleTopY}
                x2={cx}
                y2={rowY(0)}
                className="grid-line-fine"
              />
            )
          })
        : null}
      {fineN
        ? Array.from({ length: visibleRows * fineN + 1 }, (_, i) => {
            if (i % fineN === 0) return null
            const cy = padT + ((rows - visibleRows) * cellMm) + (i / fineN) * cellMm
            return (
              <line
                key={`fy-${i}`}
                x1={padL}
                y1={cy}
                x2={visibleRightX}
                y2={cy}
                className="grid-line-fine"
              />
            )
          })
        : null}
      {Array.from({ length: cols + 1 }, (_, col) => {
        const isAxis = !hideAxes && col === originCol
        if (!isAxis && (col > visibleCols || (scene.hideGrid && col > 0 && col < visibleCols))) return null
        // TCM CFR cadran I : pas de quadrillage en x < 0 (marge −1), axes seuls + graduations.
        if (!isAxis && scene.originZeroInNegCell && mathAtCol(col) < -1e-9) {
          return null
        }
        // Pas de trait de grille au bord extérieur (sous la flèche) : la flèche suffit.
        if (!isAxis && scene.originZeroInNegCell && col === cols) {
          return null
        }
        const yPositiveOnly = Boolean(scene.originZeroInNegCell) && !isAxis
        return (
          <line
            key={`vx-${col}`}
            x1={colX(col)}
            y1={isAxis ? axisTipY : visibleTopY}
            x2={colX(col)}
            y2={yPositiveOnly ? originSvg.cy : rowY(0)}
            className={isAxis ? 'axis-line' : 'grid-line'}
          />
        )
      })}
      {Array.from({ length: rows + 1 }, (_, row) => {
        const isAxis = !hideAxes && row === originRow
        if (!isAxis && (row > visibleRows || (scene.hideGrid && row > 0 && row < visibleRows))) return null
        if (!isAxis && scene.originZeroInNegCell && mathAtRow(row) < -1e-9) {
          return null
        }
        if (!isAxis && scene.originZeroInNegCell && row === rows) {
          return null
        }
        const xPositiveOnly = Boolean(scene.originZeroInNegCell) && !isAxis
        return (
          <line
            key={`hy-${row}`}
            x1={xPositiveOnly ? originSvg.cx : padL}
            y1={rowY(row)}
            x2={isAxis ? axisTipX : visibleRightX}
            y2={rowY(row)}
            className={isAxis ? 'axis-line' : 'grid-line'}
          />
        )
      })}
      {/* Graduations : un trait par pas d’unité d’axe (unitSquares × labelStep cases). */}
      {!hideAxes
        ? (() => {
            const tickEvery = Math.max(1, Math.round(unit * labelStepX))
            return [
              ...Array.from({ length: Math.floor(visibleCols / tickEvery) }, (_, i) => {
                const col = originCol + (i + 1) * tickEvery
                // Inclure la dernière unité (ex. +24) ; exclure tout au-delà du bord.
                if (col <= 0 || col > cols || col === originCol) return null
                if (col > visibleCols) return null
                const cx = colX(col)
                const oy = originSvg.cy
                const tick = Math.max(1.1, decorationCellMm * 0.28)
                return (
                  <line
                    key={`tick-x-${col}`}
                    x1={cx}
                    y1={oy - tick}
                    x2={cx}
                    y2={oy + tick}
                    className="axis-tick"
                  />
                )
              }),
              // Marge −1 : un seul trait au bout des 2 cases négatives (indépendant de unitSquares).
              ...(scene.originZeroInNegCell && originCol > 0
                ? [
                    (() => {
                      const cx = colX(0)
                      const oy = originSvg.cy
                      const tick = Math.max(1.1, decorationCellMm * 0.28)
                      return (
                        <line
                          key="tick-x-neg-1"
                          x1={cx}
                          y1={oy - tick}
                          x2={cx}
                          y2={oy + tick}
                          className="axis-tick"
                        />
                      )
                    })(),
                  ]
                : []),
            ]
          })()
        : null}
      {!hideAxes
        ? (() => {
            const tickEvery = Math.max(1, Math.round(unit * labelStepY))
            return [
              ...Array.from({ length: Math.floor(visibleRows / tickEvery) }, (_, i) => {
                const row = originRow + (i + 1) * tickEvery
                if (row <= 0 || row > rows || row === originRow) return null
                if (row > visibleRows) return null
                const cy = rowY(row)
                const ox = originSvg.cx
                const tick = Math.max(1.1, decorationCellMm * 0.28)
                return (
                  <line
                    key={`tick-y-${row}`}
                    x1={ox - tick}
                    y1={cy}
                    x2={ox + tick}
                    y2={cy}
                    className="axis-tick"
                  />
                )
              }),
              ...(scene.originZeroInNegCell && originRow > 0
                ? [
                    (() => {
                      const cy = rowY(0)
                      const ox = originSvg.cx
                      const tick = Math.max(1.1, decorationCellMm * 0.28)
                      return (
                        <line
                          key="tick-y-neg-1"
                          x1={ox - tick}
                          y1={cy}
                          x2={ox + tick}
                          y2={cy}
                          className="axis-tick"
                        />
                      )
                    })(),
                  ]
                : []),
            ]
          })()
        : null}
      {axisArrows ? (
        <g className="axis-arrows" aria-hidden>
          <polygon
            className="axis-arrow"
            points={`${axisTipX},${originSvg.cy} ${axisTipX - arrowLen},${originSvg.cy - arrowHalf} ${axisTipX - arrowLen},${originSvg.cy + arrowHalf}`}
          />
          <polygon
            className="axis-arrow"
            points={`${originSvg.cx},${axisTipY} ${originSvg.cx - arrowHalf},${axisTipY + arrowLen} ${originSvg.cx + arrowHalf},${axisTipY + arrowLen}`}
          />
        </g>
      ) : null}
      {showAxisLabels
        ? tickX.map((v) => {
            const onX = to(v, 0)
            return (
              <text key={`lx-${v}`} x={onX.cx} y={onX.cy + (!scene.gridSizeMm ? 3.2 : originRow === rows ? -2 : 3.6)} className="axis-label" textAnchor="middle" fontSize={3.4}>
                {formatAxesNum(v)}
              </text>
            )
          })
        : null}
      {showAxisLabels
        ? tickY.map((v) => {
            const onY = to(0, v)
            return (
              <text key={`ly-${v}`} x={onY.cx + (!scene.gridSizeMm ? -1.2 : originCol === cols ? 1.8 : -1.8)} y={onY.cy + (scene.gridSizeMm ? 1.05 : 0.8)}
                className="axis-label" textAnchor={scene.gridSizeMm && originCol === cols ? 'start' : 'end'} fontSize={3.4}>
                {formatAxesNum(v)}
              </text>
            )
          })
        : null}
      {showAxisLabels ? (
        <text x={(scene.gridSizeMm ? axisTipX : padL + gridW) + 0.8} y={to(0, 0).cy - 1.2} className="axis-label" fontSize={3.4}>
          x
        </text>
      ) : null}
      {showAxisLabels ? (
        <text x={to(0, 0).cx + 1.4} y={(scene.gridSizeMm ? axisTipY : padT) - 0.6} className="axis-label" fontSize={3.4}>
          y
        </text>
      ) : null}
      {showOrigin ? (
        <g className="coord-origin">
          {scene.originZeroInNegCell ? (
            <text
              x={colX(originCol / 2)}
              y={rowY(originRow / 2) + 1.1}
              className="origin-label"
              textAnchor="middle"
              fontSize={3.4}
            >
              0
            </text>
          ) : (
            <>
              <line
                x1={to(0, 0).cx - decorationCellMm * 0.45}
                y1={to(0, 0).cy}
                x2={to(0, 0).cx + decorationCellMm * 0.45}
                y2={to(0, 0).cy}
                className="origin-mark"
              />
              <line
                x1={to(0, 0).cx}
                y1={to(0, 0).cy - decorationCellMm * 0.45}
                x2={to(0, 0).cx}
                y2={to(0, 0).cy + decorationCellMm * 0.45}
                className="origin-mark"
              />
              <text x={to(0, 0).cx + (scene.gridSizeMm && originCol === cols ? -5 : 1.5)}
                y={to(0, 0).cy + (scene.gridSizeMm && originRow === rows ? 4 : -1.4)} className="origin-label" fontSize={3.4}>
                O
              </text>
            </>
          )}
        </g>
      ) : null}
      {(scene.lines ?? []).map((line) => {
        const clip = clipLineToRange(line, rangeX, rangeY)
        if (!clip) return null
        const a = to(clip.x1, clip.y1)
        const b = to(clip.x2, clip.y2)
        const dash = STROKE_DASH[line.stroke]
        return (
          <line
            key={line.id}
            x1={a.cx}
            y1={a.cy}
            x2={b.cx}
            y2={b.cy}
            className={`coord-line line-${line.color}`}
            strokeDasharray={dash ? dash.split(' ').map((n) => Number(n) * dashScale * 0.35).join(' ') : undefined}
          />
        )
      })}
      {(scene.paths ?? []).map((path) => {
        if (path.kind === 'line' && path.a != null && path.b != null && path.c != null) {
          const clip = clipLineToRange({ a: path.a, b: path.b, c: path.c }, rangeX, rangeY)
          if (!clip) return null
          const a = to(clip.x1, clip.y1)
          const b = to(clip.x2, clip.y2)
          const colorClass = path.color ? ` line-${path.color}` : ''
          return (
            <line
              key={path.id}
              x1={a.cx}
              y1={a.cy}
              x2={b.cx}
              y2={b.cy}
              className={`coord-path${colorClass}${path.stroke === 'dashed' ? ' is-dashed' : ''}`}
            />
          )
        }
        const pts = path.points ?? []
        if (pts.length < 2) return null
        const d = pts
          .map((pt, i) => {
            const p = to(pt.x, pt.y)
            return `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.cy}`
          })
          .join(' ')
        const closed = path.kind === 'polygon' ? `${d} Z` : d
        const colorClass = path.color ? ` line-${path.color}` : ''
        return (
          <path
            key={path.id}
            d={closed}
            className={`coord-path${colorClass}${path.kind === 'polygon' ? ' is-poly' : ''}${
              path.stroke === 'dashed' ? ' is-dashed' : ''
            }`}
          />
        )
      })}
      {editable
        ? Array.from({ length: cols + 1 }, (_, i) =>
            Array.from({ length: rows + 1 }, (_, j) => {
              const x = Math.round(((i - originCol) / unit) * 1000) / 1000
              const y = Math.round(((j - originRow) / unit) * 1000) / 1000
              const p = to(x, y)
              const found = markAt(x, y)
              return (
                <circle
                  key={`h-${i}-${j}`}
                  cx={p.cx}
                  cy={p.cy}
                  r={Math.max(1.1, cellMm / 2.4)}
                  className="coord-hit"
                  onClick={() => {
                    if (placingOrigin) {
                      onPlaceOrigin?.(i, j)
                      return
                    }
                    if (found) onRemove?.(x, y)
                    else onPlace?.(x, y)
                  }}
                />
              )
            }),
          )
        : null}
      {scene.marks.map((found, i) => {
        const p = to(found.x, found.y)
        const gx = originCol + found.x * unit
        const gy = originRow + found.y * unit
        const flipX = gx >= cols - 1.25
        const flipY = gy >= rows - 0.75
        const caption = found.showCoord
          ? `${found.label ?? ''}${found.label ? ' ' : ''}${formatAxesCoord(found.x, found.y)}`
          : found.label
        return (
          <g key={`m-${found.label ?? i}-${found.x}-${found.y}`} pointerEvents={editable ? 'none' : undefined}>
            <circle cx={p.cx} cy={p.cy} r={Math.max(0.85, decorationCellMm * 0.22)} className="grid-point" />
            {caption ? (
              <text
                x={p.cx + (flipX ? -1.4 : 1.4)}
                y={p.cy + (flipY ? 2.8 : -1.4)}
                className="point-label"
                fontSize={3.4}
                textAnchor={flipX ? 'end' : 'start'}
              >
                {caption}
              </text>
            ) : null}
          </g>
        )
      })}
    </Diagram>
  )
}

function CoordLineLegend({ lines }: { lines: CoordLine[] }) {
  return (
    <ul className="coord-line-legend">
      {lines.map((line) => (
        <li key={line.id}>
          <RasterDiagram className="coord-line-swatch" viewBox="0 0 28 10" aria-hidden>
            <line
              x1="1"
              y1="5"
              x2="27"
              y2="5"
              className={`coord-line line-${line.color}`}
              strokeDasharray={STROKE_DASH[line.stroke]}
            />
          </RasterDiagram>
          <span>
            droite {line.name}
            <small> · {STROKE_LABEL[line.stroke]}</small>
          </span>
        </li>
      ))}
    </ul>
  )
}

export function CoordGrid({
  point,
  pointImage,
  showImage,
  scene,
  editable,
  placingOrigin,
  onPlace,
  onPlaceOrigin,
  onRemove,
  cellScale = 1,
  shapeColors,
  paddedLabels = false,
  rowLabelsRight = false,
  columnLabelsTop = false,
  reverseColumns = false,
  reverseRows = false,
}: {
  point?: Pt
  pointImage?: Pt
  showImage?: boolean
  scene?: CoordScene
  editable?: boolean
  placingOrigin?: boolean
  onPlace?: (x: number, y: number) => void
  onPlaceOrigin?: (col: number, row: number) => void
  onRemove?: (x: number, y: number) => void
  cellScale?: number
  shapeColors?: Partial<Record<CoordShape,string>>
  paddedLabels?: boolean
  rowLabelsRight?: boolean
  columnLabelsTop?: boolean
  reverseColumns?: boolean
  reverseRows?: boolean
}) {
  if (scene?.variant === 'polygon') return <PolygonScene scene={scene} />
  if (scene?.variant === 'polar') return <PolarScene scene={scene} />
  if (scene?.variant === 'axes') {
    const lines = scene.lines ?? []
    const construct = Boolean(scene.paths?.length || scene.fineGrid)
    return (
      <div className={`coord-axes-wrap${lines.length || construct ? ' has-lines' : ''}`}>
        <AxesScene
          scene={scene}
          editable={editable}
          placingOrigin={placingOrigin}
          onPlace={onPlace}
          onPlaceOrigin={onPlaceOrigin}
          onRemove={onRemove}
        />
        {lines.length ? <CoordLineLegend lines={lines} /> : null}
      </div>
    )
  }
  if (scene?.variant === 'cells') {
    return <CellsScene scene={scene} editable={editable} onPlace={onPlace} onRemove={onRemove} cellScale={cellScale}
      shapeColors={shapeColors} paddedLabels={paddedLabels} rowLabelsRight={rowLabelsRight} columnLabelsTop={columnLabelsTop}
      reverseColumns={reverseColumns} reverseRows={reverseRows} />
  }

  const ticks = Array.from({ length: 2 * RANGE + 1 }, (_, i) => i - RANGE)
  return (
    <RasterDiagram className="coord-grid" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Repère orthonormé">
      {ticks.map((t) => {
        const h = toSvg(t, 0)
        const v = toSvg(0, t)
        return (
          <g key={t}>
            <line x1={h.cx} y1={PAD} x2={h.cx} y2={SIZE - PAD} className="grid-line" />
            <line x1={PAD} y1={v.cy} x2={SIZE - PAD} y2={v.cy} className="grid-line" />
          </g>
        )
      })}
      <line x1={PAD} y1={toSvg(0, 0).cy} x2={SIZE - PAD} y2={toSvg(0, 0).cy} className="axis-line" />
      <line x1={toSvg(0, 0).cx} y1={PAD} x2={toSvg(0, 0).cx} y2={SIZE - PAD} className="axis-line" />
      <text x={SIZE - PAD + 2} y={toSvg(0, 0).cy - 4} className="axis-label">
        x
      </text>
      <text x={toSvg(0, 0).cx + 4} y={PAD - 2} className="axis-label">
        y
      </text>
      {point && (
        <g>
          <circle cx={toSvg(point.x, point.y).cx} cy={toSvg(point.x, point.y).cy} r={3.5} className="grid-point" />
          <text x={toSvg(point.x, point.y).cx + 5} y={toSvg(point.x, point.y).cy - 5} className="point-label">
            {point.label ?? 'A'}
          </text>
        </g>
      )}
      {showImage && pointImage && (
        <g>
          <circle
            cx={toSvg(pointImage.x, pointImage.y).cx}
            cy={toSvg(pointImage.x, pointImage.y).cy}
            r={3.5}
            className="grid-point image"
          />
          <text
            x={toSvg(pointImage.x, pointImage.y).cx + 5}
            y={toSvg(pointImage.x, pointImage.y).cy - 5}
            className="point-label"
          >
            {pointImage.label ?? "A'"}
          </text>
        </g>
      )}
    </RasterDiagram>
  )
}

export function CoordEditorBoard({
  scene,
  selectedKind,
  onPlace,
  onRemove,
}: {
  scene: CoordScene
  selectedKind: CoordShape | null
  onPlace: (x: number, y: number, kind: CoordShape) => void
  onRemove: (x: number, y: number) => void
}) {
  const markAt = (x: number, y: number) => scene.marks.find((m) => m.x === x && m.y === y)
  return (
    <div className="coord-editor" aria-label="Tableau à composer">
      <div
        className="coord-editor-grid"
        style={{ gridTemplateColumns: `auto repeat(${scene.cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: scene.rows }, (_, i) => {
          const y = scene.rows - i
          return (
            <div className="coord-editor-row" key={`row-${y}`} style={{ display: 'contents' }}>
              <span className="coord-editor-label">{axisTickLabel(y, scene.axis, 'y')}</span>
              {Array.from({ length: scene.cols }, (_, j) => {
                const x = j + 1
                const mark = markAt(x, y)
                return (
                  <button
                    key={`${x}-${y}`}
                    type="button"
                    className={`coord-editor-cell${mark ? ' filled' : ''}`}
                    aria-label={`Case ${formatAria(x, y, scene.axis)}${mark ? `, ${COORD_SHAPE_LABEL[mark.kind]}` : ''}`}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault()
                      const kind = (event.dataTransfer.getData('coord-kind') || selectedKind) as CoordShape | ''
                      if (kind) onPlace(x, y, kind)
                    }}
                    onClick={() => {
                      if (mark) onRemove(x, y)
                      else if (selectedKind) onPlace(x, y, selectedKind)
                    }}
                  >
                    {mark ? <CoordShapeButton kind={mark.kind} size={16} /> : null}
                  </button>
                )
              })}
            </div>
          )
        })}
        <span className="coord-editor-label" />
        {Array.from({ length: scene.cols }, (_, i) => (
          <span className="coord-editor-label axis" key={`ax-${i}`}>
            {axisTickLabel(i + 1, scene.axis, 'x')}
          </span>
        ))}
      </div>
    </div>
  )
}

function formatAria(x: number, y: number, axis: CoordScene['axis']): string {
  return `${axisTickLabel(x, axis, 'x')} ; ${axisTickLabel(y, axis, 'y')}`
}
