import { renderSheetCopy } from '@/components/sheet-copy'
import type { CSSProperties, ReactNode } from 'react'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { CoordShapeGlyph } from '@/components/math/CoordGrid'
import { CoordinateResponse } from '@/components/math/CoordinateResponse'
import { CASE_BOARD_COLORS } from '@/math/coord-reperage'
import './spatial-reasoning.css'
import {
  cameraBoard, cameraCorner, choiceLetter, cubeCount, cubeView, gridCode, heightOf, plansShareView, sideView, solidViewNames, solidViews, symbolNames, topView,
  type Board, type CubeColor, type FlatView, type GridPractice, type GridSymbol,
  type SolidView, type SpatialReasoning, type ViewingSide,
} from '@/math/spatial-reasoning'
import type { PreviewMode } from '@/math/types'

const colors: Record<CubeColor, readonly [string, string, string, string]> = {
  red: ['#d84035', '#ee6b5b', '#aa2c27', 'rouge'], green: ['#65a549', '#86c464', '#467935', 'vert'],
  blue: ['#1598be', '#51bad3', '#087194', 'bleu'], yellow: ['#fac632', '#ffdd65', '#c49110', 'jaune'],
  orange: ['#e7762a', '#f2a46a', '#bd531c', 'orange'], cream: ['#f2eee3', '#fffdf3', '#c9c2b3', 'crème'],
}

type Point = readonly [number, number]
const polygon = (points: Point[]) => points.map(point => point.join(',')).join(' ')

function Arrow({ start, end }: { start: Point; end: Point }) {
  const dx = end[0] - start[0], dy = end[1] - start[1]
  const length = Math.hypot(dx, dy)
  const ux = dx / length, uy = dy / length
  const base: Point = [end[0] - ux * 8, end[1] - uy * 8]
  return <g stroke="#222a38" fill="#222a38">
    <line x1={start[0]} y1={start[1]} x2={base[0]} y2={base[1]} strokeWidth="2.3" />
    <polygon points={polygon([end, [base[0] - uy * 4, base[1] + ux * 4], [base[0] + uy * 4, base[1] - ux * 4]])} stroke="none" />
  </g>
}

function CubeScene({ board, arrow, corner = false, oriented = false, compact = false, elevated = false, cameras = false }: {
  board: Board; arrow?: ViewingSide; corner?: boolean; oriented?: boolean; compact?: boolean
  elevated?: boolean; cameras?: boolean
}) {
  const cols = board[0]!.length, rows = board.length, height = heightOf(board)
  const depth = elevated || cameras ? 17 : 10
  const p = (x: number, y: number, z = 0): Point => corner
    ? [62 + x * 21 + (rows - y) * 15, 26 + (height - z) * 23 + x * 2.8 + y * 4.8]
    : [62 + x * 24 + (rows - y) * 13, 54 + (height - z) * 22 + y * depth]
  const sides = {
    2: [p(cols / 2, -3.5), p(cols / 2, -.5)], 4: [p(cols + 2, rows / 2), p(cols + .22, rows / 2)],
    6: [p(cols / 2, rows + 3.5), p(cols / 2, rows + .45)], 8: [p(-2, rows / 2), p(-.22, rows / 2)],
  } as const
  const width = 125 + cols * 24 + rows * 13
  const heightBox = 96 + height * 22 + rows * depth
  const box = cameras ? `0 0 ${width} ${heightBox + 20}`
    : corner ? '57 20 179 119'
    : compact && oriented ? `36 46 ${width - 47} ${heightBox - 50}`
    : compact && arrow ? `18 42 ${width - 27} ${heightBox - 49}`
    : compact ? `51 43 ${width - 101} ${heightBox - 77}` : `0 0 ${width} ${heightBox}`
  const boardAlt = board.flatMap((row, y) => row.flatMap((pile, x) => pile.length
    ? [`${gridCode({ x, y })}, ${pile.length} ${pile.length === 1 ? 'cube' : 'cubes'} ${colors[pile[0]!][3]}`] : [])).join('. ')
  const description = elevated ? 'Même plateau, vu de plus haut.' : 'Plateau de cubes.'
  const title = cameras ? 'Plateau de cubes en trois dimensions, entouré de huit flèches numérotées.'
    : corner ? 'Vue depuis un coin.'
      : `${description} ${arrow ? `La flèche part ${({ 2: 'du fond', 4: 'de la droite', 6: 'du bas', 8: 'de la gauche' })[arrow]}. ` : ''}${boardAlt}.`
  const cameraSites = [
    [0, 0, height, -1, -1], [cols / 2, 0, height, 0, -1], [cols, 0, height, 1, -1],
    [cols, rows / 2, 0, 1, 0], [cols, rows, 0, 1, 1], [cols / 2, rows, 0, 0, 1],
    [0, rows, 0, -1, 1], [0, rows / 2, height, -1, 0],
  ] as const
  return <RasterDiagram className={cameras ? 'spatial-camera-plan' : corner ? 'spatial-corner' : 'spatial-cube-scene'}
    viewBox={box}
    crop={cameras || elevated}
    role="img" aria-label={title}>
    {!corner && <g stroke="#586474" strokeWidth=".9">
      <polygon points={polygon([p(0, rows), p(cols, rows), p(cols, rows, -.25), p(0, rows, -.25)])} fill="#c6cfd9" />
      <polygon points={polygon([p(cols, 0), p(cols, rows), p(cols, rows, -.25), p(cols, 0, -.25)])} fill="#d5dde5" />
      {board.map((row, y) => row.map((_, x) => <polygon key={`${x}-${y}`}
        points={polygon([p(x, y), p(x + 1, y), p(x + 1, y + 1), p(x, y + 1)])} fill={(x + y) % 2 ? '#edf0f4' : '#fafbfc'} />))}
    </g>}
    <g stroke="#fff" strokeWidth={corner ? '1' : '.9'} strokeLinejoin="round">
      {board.map((row, y) => row.map((pile, x) => pile.map((color, z) => {
        const [front, top, right] = colors[color]
        return <g key={`${x}-${y}-${z}`}>
          {(!board[y + 1]?.[x]?.[z]) && <polygon points={polygon([p(x, y + 1, z + 1), p(x+1, y+1, z+1), p(x+1, y+1, z), p(x, y+1, z)])} fill={front} />}
          {(!row[x + 1]?.[z]) && <polygon points={polygon([p(x+1, y+1, z+1), p(x+1, y, z+1), p(x+1, y, z), p(x+1, y+1, z)])} fill={right} />}
          {z === pile.length - 1 && <polygon className="spatial-cube-top" points={polygon([p(x, y, z+1), p(x+1, y, z+1), p(x+1, y+1, z+1), p(x, y+1, z+1)])} fill={top} />}
        </g>
      })))}
    </g>
    {arrow && <Arrow start={sides[arrow][0]} end={sides[arrow][1]} />}
    {cameras && <g fill="#222a38" fontSize="14" fontWeight="700" textAnchor="middle" dominantBaseline="central">
      {cameraSites.map(([x, y, z, dx, dy], index) => {
        const anchor = p(x, y, z)
        const outside = p(x + dx, y + dy, z)
        const length = Math.hypot(outside[0] - anchor[0], outside[1] - anchor[1])
        const at = (distance: number): Point => [
          anchor[0] + (outside[0] - anchor[0]) * distance / length,
          anchor[1] + (outside[1] - anchor[1]) * distance / length,
        ]
        const [labelX, labelY] = at(45)
        return <g key={index}>
          <Arrow start={at(33)} end={at(6)} />
          <text x={labelX} y={labelY}>{index + 1}</text>
        </g>
      })}
    </g>}
    {oriented && <g fill="#222a38" fontSize="11" fontWeight="700" textAnchor="middle">
      <Arrow start={p(cols / 2, rows + 1.8)} end={p(cols / 2, rows + .22)} />
      <text x={p(cols / 2, rows + 2.7)[0]} y={p(cols / 2, rows + 2.7)[1] + 3}>Face</text>
      <Arrow start={p(cols + 1.2, rows / 2)} end={p(cols + .22, rows / 2)} />
      <text x={p(cols + 1.33, rows / 2)[0]} y={p(cols + 1.33, rows / 2)[1] - 6}>Droite</text>
    </g>}
  </RasterDiagram>
}

function FlatDiagram({ cells, top = false, drawing, heights }: {
  cells: FlatView; top?: boolean; drawing?: 'blank' | 'filled'; heights?: number[][]
}) {
  const columns = cells[0]!.length
  const unit = 19, w = columns * unit, h = cells.length * unit
  const pad = 2
  const grid = top || Boolean(drawing)
  const inset = top && !drawing ? 2.9 : 0.7
  const descriptors = top ? cells.map((row, y) => row.flatMap((color, x) => {
    if (!color) return []
    const height = heights?.[y]?.[x]
    return [`${gridCode({ x, y })} ${colors[color][3]}${height ? `, ${height} cube${height > 1 ? 's' : ''}` : ''}`]
  }).join(', ')).filter(Boolean)
    : cells[0]!.map((_, x) => [...cells].reverse().flatMap(row => row[x] ? [colors[row[x]!][3]] : []).join(', ') || 'vide')
  return <RasterDiagram className={drawing ? 'spatial-drawing-grid' : 'spatial-flat-view'} viewBox={`${-pad} ${-pad} ${w + 2 * pad} ${h + 2 * pad + (grid ? 0 : 5)}`}
    style={drawing ? { '--spatial-drawing-columns': columns } as CSSProperties : undefined}
    role="img" aria-label={drawing === 'blank' ? `Quadrillage vide de ${columns} colonnes et ${cells.length} lignes.`
      : `${top ? 'Vue de dessus' : 'Vue de gauche à droite, cubes du bas vers le haut'}. ${descriptors.join(' · ')}.`}>
    {!grid && <rect x="0" y={h} width={w} height="5" fill="#d5dde4" stroke="#596374" strokeWidth=".8" />}
    {cells.map((row, y) => row.map((color, x) => <g key={`${x}-${y}`}>
      {grid && <rect x={x * unit} y={y * unit} width={unit} height={unit} fill="none" stroke="#5d6573" strokeWidth=".8" />}
      {drawing !== 'blank' && color && <rect x={x * unit + inset} y={y * unit + inset} width={unit - 2 * inset} height={unit - 2 * inset}
        fill={colors[color][0]} stroke={colors[color][2]} strokeWidth=".65" />}
      {Boolean(heights?.[y]?.[x]) && <text x={(x + .5) * unit} y={(y + .5) * unit} textAnchor="middle"
        dominantBaseline="central" fill="#141925" fontSize="10" fontWeight="700">{heights?.[y]?.[x]}</text>}
    </g>))}
    {drawing && !top && <line x1="0" y1={h} x2={w} y2={h} stroke="#454f5a" strokeWidth="1.6" />}
  </RasterDiagram>
}

export function CameraViewsExample() {
  const board = cameraBoard(['yellow', 'green', 'blue', 'red'])
  return <div className="spatial-camera-example">
    <figure><CubeScene board={board} cameras /><figcaption>Le solide et les flèches</figcaption></figure>
    <figure><FlatDiagram cells={sideView(board, 6)} /><figcaption>Vue depuis la flèche 6</figcaption></figure>
  </div>
}

function GridIcon({ symbol, x, y, color }: { symbol: GridSymbol; x: number; y: number; color?: string }) {
  if (color) return <g style={{ color }} fill="currentColor">
    {symbol === 'dot' ? <circle cx={x} cy={y} r="5.5" /> : <CoordShapeGlyph kind={symbol} x={x} y={y} size={10} />}
  </g>
  const forms: Partial<Record<GridSymbol, ReactNode>> = {
    star: <path d="M0 -7L2 -2L7 -2L3 1.5L4.5 6.5L0 3.5L-4.5 6.5L-3 1.5L-7 -2L-2 -2Z" />,
    triangle: <path d="M0 -7L7 6H-7Z" />, cross: <path d="M-2 -7H2V-2H7V2H2V7H-2V2H-7V-2H-2Z" />,
    diamond: <path d="M0 -7L7 0L0 7L-7 0Z" />, dot: <circle cx="0" cy="0" r="5.7" />,
  }
  return <g transform={`translate(${x} ${y})`} fill="#e98020" stroke="#7a3811" strokeWidth=".8">{forms[symbol]}</g>
}

function gridShapeColor(index: number) {
  return CASE_BOARD_COLORS[index % CASE_BOARD_COLORS.length]
}

function gridGeometry(practice: GridPractice) {
  const { grid, columns, rows, boardLayout } = practice
  const circular = grid === 'circle'
  const oblique = grid === 'oblique'
  const pitch = 23
  const shear = oblique ? (boardLayout?.slant === 'left' ? -8 : 8) : 0
  const originX = 23 + Math.max(0, -shear) * rows
  const labelsOnRight = boardLayout?.rowLabels === 'right'
  const labelsOnBottom = boardLayout?.columnLabels === 'bottom'
  const maximum = rows * pitch, center = maximum + 30
  const point = (x: number, y: number): Point => {
    const angle = 2 * Math.PI * x / columns - Math.PI / 2
    return circular ? [center + Math.cos(angle) * y, center + Math.sin(angle) * y]
      : [originX + x * pitch + y * shear / pitch, (labelsOnBottom ? 8 : 21) + y]
  }
  const width = circular ? 2 * center : (labelsOnRight ? 46 : 33) + columns * pitch + rows * Math.abs(shear)
  const h = circular ? width : (labelsOnBottom ? 31 : 30) + rows * pitch
  return { width, h, pitch, labelsOnBottom, labelsOnRight, maximum, center, point, circular, oblique }
}

// La grille et les symboles des questions partagent la même échelle sur la feuille.
function coordinateGridStyle(practice: GridPractice): CSSProperties {
  const { width, h, pitch } = gridGeometry(practice)
  const rows = Math.ceil(practice.read.length / 2) + Math.ceil(practice.place.length / 2)
  // Réserver la place des deux consignes et des lignes de réponses sur la première page.
  const heightMm = Math.min(142 - 10 * rows, 142 * h / (h + 18 * rows))
  const unitMm = Math.min(heightMm / h, practice.caseMm ? practice.caseMm / pitch : Infinity)
  return {
    '--grid-unit': `min(${unitMm}mm, 100cqi / ${width})`,
    '--grid-width': width,
  } as CSSProperties
}

function GridFigure({ practice, answers }: { practice: GridPractice; answers: boolean }) {
  const { columns, rows, read, place, boardLayout, caseMm } = practice
  const { width, h, pitch, labelsOnBottom, labelsOnRight, maximum, center, point, circular, oblique } = gridGeometry(practice)
  const marks = answers ? [...read, ...place] : read
  const seed = Array.from({ length: columns }, (_, i) => i)
  const bands = Array.from({ length: rows }, (_, i) => i)
  const line = (from: Point, to: Point, key: string) => <line key={key} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />
  const tag = ([x, y]: Point, value: string | number, key: string) => <text key={key} x={x} y={y + 4} textAnchor="middle">{value}</text>
  return <RasterDiagram className={`spatial-grid-figure${boardLayout ? ' is-adjustable' : ''}${circular ? ' is-circular' : ''}`}
    width={caseMm ? `${width * caseMm / pitch}mm` : undefined} height={caseMm ? `${h * caseMm / pitch}mm` : undefined}
    viewBox={`0 0 ${width} ${h}`} role="img"
    aria-label={`${circular ? `${columns} lignes et ${rows} cercles` : `${columns} colonnes et ${rows} lignes`}. ${marks.map(mark => `${symbolNames[mark.symbol]} est en ${gridCode(mark)}`).join('. ')}.`}>
    <g fill="none" stroke={oblique || circular ? '#ccc' : '#454f5a'}
      strokeWidth={oblique ? .18 * pitch / (caseMm ?? 16) : circular ? .55 : 1.25}>
      {circular ? <>
        {bands.map(i => <circle key={i} cx={center} cy={center} r={(i + 1) * pitch} />)}
        {seed.map(i => line(point(i, 11), point(i, maximum + 8), `ray-${i}`))}
      </> : <>
        {[...seed, columns].map(i => line(point(i, 0), point(i, rows * pitch), `col-${i}`))}
        {[...bands, rows].map(i => line(point(0, i * pitch), point(columns, i * pitch), `row-${i}`))}
      </>}
    </g>
    <g fill={oblique || circular ? 'var(--purple)' : '#222a38'} stroke="#fff" strokeWidth="3" paintOrder="stroke" fontWeight="700" fontSize="12">
      {seed.map(i => tag(circular ? point(i, maximum + 18) :
        [point(i + .5, labelsOnBottom ? maximum : 0)[0], labelsOnBottom ? maximum + 20 : 9], choiceLetter(i), `letter-${i}`))}
      {bands.map(i => {
        const at = point(labelsOnRight ? columns : 0, (i + .5) * pitch)
        return tag(circular ? point(-.5, (i + 1) * pitch) : [at[0] + (labelsOnRight ? 12 : -11), at[1]], i + 1, `number-${i}`)
      })}
    </g>
    {marks.map((mark, index) => {
      const [x, y] = circular ? point(mark.x, (mark.y + 1) * pitch) : point(mark.x + .5, (mark.y + .5) * pitch)
      return <GridIcon key={mark.symbol} symbol={mark.symbol} x={x} y={y} color={oblique || circular ? gridShapeColor(index) : undefined} />
    })}
  </RasterDiagram>
}

function GridQuestionSymbol({ symbol, index }: { symbol: GridSymbol; index: number }) {
  return <svg className="spatial-question-symbol" viewBox="0 0 18 18" role="img" aria-label={symbolNames[symbol]}>
    <GridIcon symbol={symbol} x={9} y={9} color={gridShapeColor(index)} />
  </svg>
}

function ShortAnswer({ children }: { children?: ReactNode }) {
  return <span className={`spatial-short-answer${children ? ' is-filled' : ''}`}>{children || '\u00a0'}</span>
}

function HeightPlan({ board, show }: { board: Board; show: boolean }) {
  return <FlatDiagram cells={topView(board)} top heights={show ? board.map(row => row.map(pile => pile.length)) : undefined} />
}

export function SolidHeightPlan({ board, show }: { board: Board; show: boolean }) {
  return <div className="spatial-solid-plans">
    <figure><figcaption>Le solide</figcaption><CubeScene board={board} compact oriented /></figure>
    <figure><figcaption>Plan vu de dessus</figcaption><HeightPlan board={board} show={show} /><small>Face en bas</small></figure>
  </div>
}

export function SolidPlanComparison({ boards, show, reference = false }: { boards: [Board, Board]; show: boolean; reference?: boolean }) {
  return <div className="spatial-reasoning">
    <div className="spatial-solid-plans">
      {boards.map((board, index) => <figure key={index}>
        <figcaption>Plan {choiceLetter(index)}</figcaption><HeightPlan board={board} show /><small>Face en bas</small>
      </figure>)}
    </div>
    {!reference && <div className="spatial-view-answers">
      {solidViews.map(view => <span key={view}><strong>{solidViewNames[view]}</strong>
        <ShortAnswer>{show ? plansShareView(boards, view) ? 'Même vue' : 'Vue différente' : undefined}</ShortAnswer>
      </span>)}
    </div>}
    {!reference && <div className="spatial-view-answers">
      {boards.map((board, index) => <span key={index}>
        <strong>Cubes dans {choiceLetter(index)}</strong> <ShortAnswer>{show ? cubeCount(board) : undefined}</ShortAnswer>
      </span>)}
    </div>}
    {show && <div className="spatial-solid-plans spatial-compared-projections">
      {boards.map((board, index) => <section key={index} aria-label={`Vues du solide ${choiceLetter(index)}`}>
        <strong>Solide {choiceLetter(index)}</strong>
        <div className="spatial-three-options">{solidViews.map(view => <figure key={view}>
          <FlatDiagram cells={cubeView(board, view)} top={view === 'top'} />
          <figcaption>{solidViewNames[view]}</figcaption>
        </figure>)}</div>
      </section>)}
    </div>}
  </div>
}

const workedDrawingBoard: Board = [[['yellow'], ['blue', 'blue']], [['green'], ['red']]]
const drawingSteps: Record<SolidView, string> = {
  face: 'Le rouge cache le bleu du bas.',
  right: 'Le rouge cache le vert.',
  top: 'Je vois aussi le jaune.',
}

function SolidDrawingExample() {
  return <aside className="spatial-drawing-example">
    <h4>Exemple</h4>
    <div>
      <figure><figcaption>Le modèle</figcaption><CubeScene board={workedDrawingBoard} oriented compact /></figure>
      {solidViews.map(view => <figure key={view}>
        <figcaption>{solidViewNames[view]}</figcaption>
        <FlatDiagram cells={cubeView(workedDrawingBoard, view)} top={view === 'top'} drawing="filled" />
        <p>{drawingSteps[view]}</p>
      </figure>)}
    </div>
  </aside>
}

function IsometricAssembly({ board, show }: { board: Board; show: boolean }) {
  const columns = board[0]!.length, rows = board.length, levels = heightOf(board)
  const halfRise = 9, halfWidth = Math.sqrt(3) * halfRise
  const point = (x: number, y: number, z = 0): Point => [(x - y) * halfWidth, (x + y - 2 * z) * halfRise]
  const left = -(rows + 2) * halfWidth, top = -(2 * levels + 2) * halfRise
  const width = (rows + columns + 4) * halfWidth, height = (rows + columns + 2 * levels + 5) * halfRise
  const reach = rows + columns + 2 * levels + 8
  const parallels = Array.from({ length: 2 * reach + 1 }, (_, index) => index - reach)
  const gridLines = parallels.map(k => {
    const x = k * halfWidth
    const y = k * 2 * halfRise
    const span = reach * halfWidth
    return `M${x} ${top}V${top + height}M${-span} ${y - reach * halfRise}L${span} ${y + reach * halfRise}M${-span} ${y + reach * halfRise}L${span} ${y - reach * halfRise}`
  }).join('')
  const base = polygon([point(0, 0), point(columns, 0), point(columns, rows), point(0, rows)])
  const footprint = [
    ...Array.from({ length: columns - 1 }, (_, i) => [point(i + 1, 0), point(i + 1, rows)]),
    ...Array.from({ length: rows - 1 }, (_, i) => [point(0, i + 1), point(columns, i + 1)]),
  ].map(([start, end]) => `M${start!.join(' ')}L${end!.join(' ')}`).join('')
  const [frontX, frontY] = point(columns / 2, rows)
  const [rightX, rightY] = point(columns, rows / 2)
  const cubes = show ? board.flatMap((row, y) => row.flatMap((pile, x) => pile.map((color, z) => ({ x, y, z, color }))))
    .sort((a, b) => (a.x + a.y + a.z) - (b.x + b.y + b.z)) : []
  const label = show ? board.flatMap((row, y) => row.flatMap((pile, x) => pile.length ? [`${gridCode({ x, y })} : ${pile.length} ${colors[pile[0]!][3]}`] : [])).join('. ') : ''
  return <RasterDiagram className="spatial-isometric-grid" viewBox={`${left} ${top} ${width} ${height}`} role="img"
    aria-label={show ? `Assemblage en couleur. ${label}.` : `Quadrillage isométrique. Le plateau au sol compte ${columns} cases de large et ${rows} de profondeur.`}>
    <path className="spatial-isometric-lines" d={gridLines} fill="none" stroke="#aab9c7" strokeWidth=".75" />
    <polygon points={base} fill="none" stroke="#536b82" strokeWidth="1.5" />
    <path d={footprint} fill="none" stroke="#708496" strokeWidth=".95" />
    {cubes.map(({ x, y, z, color }) => {
      const [front, roof, right] = colors[color]
      return <g key={`${x}-${y}-${z}`} data-isometric-cube stroke="#fff" strokeWidth=".75" strokeLinejoin="round">
        {!board[y + 1]?.[x]?.[z] && <polygon points={polygon([point(x, y+1, z), point(x+1, y+1, z), point(x+1, y+1, z+1), point(x, y+1, z+1)])} fill={front} />}
        {!board[y]?.[x + 1]?.[z] && <polygon points={polygon([point(x+1, y, z), point(x+1, y+1, z), point(x+1, y+1, z+1), point(x+1, y, z+1)])} fill={right} />}
        {!board[y]?.[x]?.[z + 1] && <polygon points={polygon([point(x, y, z+1), point(x+1, y, z+1), point(x+1, y+1, z+1), point(x, y+1, z+1)])} fill={roof} />}
      </g>
    })}
    <g fill="#273747" stroke="#fff" strokeWidth="3" paintOrder="stroke" fontWeight="700" fontSize="9" textAnchor="middle">
      <text x={frontX - 8} y={frontY + 15}>Face</text>
      <text x={rightX + 12} y={rightY + 14}>Droite</text>
    </g>
  </RasterDiagram>
}

function AssemblyViews({ board }: { board: Board }) {
  return <div className="spatial-draw-grids spatial-assembly-views">{solidViews.map(view => <figure key={view}>
    <figcaption>{solidViewNames[view]}</figcaption>
    <FlatDiagram cells={cubeView(board, view)} top={view === 'top'} drawing="filled" />
    {view === 'top' && <small>Face en bas</small>}
  </figure>)}</div>
}

const assemblyExample: Board = [[[], ['blue', 'blue']], [['green'], []]]

function SolidAssemblyExample() {
  return <aside className="spatial-drawing-example spatial-assembly-example">
    <h4>Exemple</h4>
    <AssemblyViews board={assemblyExample} />
    <IsometricAssembly board={assemblyExample} show />
    <ol>
      <li>Le dessus me montre où placer les piles.</li>
      <li>De face, je compte 2 carreaux bleus et 1 vert.</li>
      <li>Je superpose 2 cubes bleus. Je place 1 cube vert.</li>
    </ol>
  </aside>
}

export function SpatialReasoningView({ practice, mode, showDrawingExample = false, doublePerspective = false }: {
  practice: SpatialReasoning; mode: PreviewMode; showDrawingExample?: boolean; doublePerspective?: boolean
}) {
  const answers = mode === 'answers'
  if (practice.kind === 'complete-plan') return <div className="spatial-reasoning">
    <SolidHeightPlan board={practice.board} show={answers} />
    <p>{renderSheetCopy("Combien de cubes y a-t-il en tout ?", true)} <ShortAnswer>{answers ? cubeCount(practice.board) : undefined}</ShortAnswer></p>
  </div>
  if (practice.kind === 'assemble-plan') return <div className="spatial-reasoning spatial-plan-drawing">
    <figure><figcaption>Plan vu de dessus</figcaption><HeightPlan board={practice.board} show /><small>Face en bas</small></figure>
    <figure>
      <figcaption>{answers ? 'Assemblage corrigé' : 'À vous de dessiner'}</figcaption>
      <IsometricAssembly board={practice.board} show={answers} />
    </figure>
  </div>
  if (practice.kind === 'compare-plans') return <SolidPlanComparison boards={practice.boards} show={answers} />
  if (practice.kind === 'assemble-solid') return <div className="spatial-reasoning spatial-assembly-exercise">
    <div className={`spatial-assembly-layout${showDrawingExample ? ' has-example' : ''}`}>
      {showDrawingExample && <SolidAssemblyExample />}
      <div className="spatial-assembly-task">
        <AssemblyViews board={practice.board} />
        <figure className="spatial-assembly-workspace">
          <figcaption>{answers ? 'Assemblage corrigé' : 'À vous de dessiner'}</figcaption>
          <IsometricAssembly board={practice.board} show={answers} />
        </figure>
      </div>
    </div>
  </div>
  if (practice.kind === 'draw-solid') return <div className="spatial-reasoning spatial-draw-exercise">
    <div className={`spatial-draw-support${showDrawingExample ? ' has-example' : ''}`}>
      {showDrawingExample && <SolidDrawingExample />}
      <figure className="spatial-draw-model">
        {showDrawingExample && <figcaption>Le solide à dessiner</figcaption>}
        <CubeScene board={practice.board} oriented compact />
      </figure>
    </div>
    <div className="spatial-draw-grids">{solidViews.map(view => <figure key={view}>
      <figcaption>{solidViewNames[view]}</figcaption>
      <FlatDiagram cells={cubeView(practice.board, view)} top={view === 'top'} drawing={answers ? 'filled' : 'blank'} />
      {view === 'top' && <small>Face en bas</small>}
    </figure>)}</div>
  </div>
  if (practice.kind === 'grid' && (practice.grid === 'oblique' || practice.grid === 'circle')) return <div className="spatial-reasoning spatial-coordinate-grid" style={coordinateGridStyle(practice)}>
    <GridFigure practice={practice} answers={answers} />
    <ol className="spatial-coordinate-tasks">
      <li>
        <p><strong>Trouvez</strong> où se trouvent les formes suivantes.</p>
        <ul className="spatial-coordinate-shapes">
          {practice.read.map((mark, index) => <li key={mark.symbol}>
            <GridQuestionSymbol symbol={mark.symbol} index={index} />
            <CoordinateResponse value={answers ? [choiceLetter(mark.x), mark.y + 1] : undefined} />
          </li>)}
        </ul>
      </li>
      <li>
        <p><strong>Dessinez</strong> les formes sur le quadrillage.</p>
        <ul className="spatial-coordinate-shapes">
          {practice.place.map((mark, index) => <li key={mark.symbol}>
            <GridQuestionSymbol symbol={mark.symbol} index={practice.read.length + index} />
            <CoordinateResponse value={[choiceLetter(mark.x), mark.y + 1]} />
          </li>)}
        </ul>
      </li>
    </ol>
  </div>
  if (practice.kind === 'grid') return <div className="spatial-reasoning">
    <GridFigure practice={practice} answers={answers} />
    <ol className={`spatial-grid-questions${practice.boardLayout ? ' is-aligned' : ''}`}>
      {practice.read.map(mark => <li key={mark.symbol}><div>
        <span>Où se trouve <strong>{symbolNames[mark.symbol]}</strong> ?</span>{' '}
        <ShortAnswer>{answers ? gridCode(mark) : undefined}</ShortAnswer>
      </div></li>)}
      {practice.place.map(mark => <li key={mark.symbol}><div>
        <span>Dessinez <strong>{symbolNames[mark.symbol]}</strong> en</span>{' '}<strong>{gridCode(mark)}.</strong>
      </div></li>)}
    </ol>
  </div>
  if (practice.kind === 'cameras') return <div className="spatial-reasoning">
    <figure className="spatial-camera-support"><CubeScene board={practice.board} cameras /></figure>
    <div className="spatial-camera-options">{practice.cameras.map((camera, index) => <figure key={camera}>
      <b>{choiceLetter(index)}</b>
      {camera % 2 === 0 ? <FlatDiagram cells={sideView(practice.board, camera as ViewingSide)} />
        : <CubeScene board={cameraCorner(practice.board, camera as 1 | 3 | 5 | 7)} corner />}
      <figcaption>Flèche <ShortAnswer>{answers ? camera : undefined}</ShortAnswer></figcaption>
    </figure>)}</div>
  </div>
  if (practice.kind === 'label-solid') return <div className="spatial-reasoning">
    <CubeScene board={practice.board} oriented />
    <div className="spatial-three-options">{practice.order.map((view, index) => <figure key={view}>
      <FlatDiagram cells={cubeView(practice.board, view)} top={view === 'top'} />
      <figcaption>{choiceLetter(index)}</figcaption>
    </figure>)}</div>
    <div className="spatial-view-answers">{Object.entries(solidViewNames).map(([view, label]) => (
      <span key={view}><strong>{label}</strong> <ShortAnswer>{answers ? choiceLetter(practice.order.indexOf(view as keyof typeof solidViewNames)) : undefined}</ShortAnswer></span>
    ))}</div>
  </div>
  if (practice.kind === 'choose-solid') {
    const model = practice.boards[practice.correct]!
    return <div className="spatial-reasoning">
      <div className="spatial-three-options">{practice.shown.map(view => <figure key={view}>
        <FlatDiagram cells={cubeView(model, view)} top={view === 'top'} />
        <figcaption>{solidViewNames[view]}</figcaption>
      </figure>)}</div>
      <div className="spatial-three-options spatial-solid-options">{practice.boards.map((board, index) => <figure key={index} data-correct-view={answers && index === practice.correct || undefined}>
        <CubeScene board={board} compact />
        <figcaption><span className="spatial-choice-box" aria-hidden="true" data-worksheet-checked={answers && index === practice.correct || undefined} /> {choiceLetter(index)}</figcaption>
      </figure>)}</div>
      {answers && <p className="spatial-answer-note"><strong>Solide {choiceLetter(practice.correct)}</strong>. Comparez la place et la couleur des cubes dans chaque vue.</p>}
    </div>
  }
  const arrow = practice.kind === 'side' ? practice.side : undefined
  return <div className="spatial-reasoning spatial-match-view">
    <div className={`spatial-match-models${doublePerspective ? ' has-two-perspectives' : ''}`}>
      <CubeScene compact board={practice.board} arrow={arrow} />
      {doublePerspective && <CubeScene compact board={practice.board} arrow={arrow} elevated />}
    </div>
    <div className="spatial-view-options">{practice.choices.map((cells, index) => <figure key={index} data-correct-view={answers && index === practice.correct || undefined}>
      <FlatDiagram cells={cells} top={practice.kind === 'top'} />
      <figcaption><span className="spatial-choice-box" aria-hidden="true" data-worksheet-checked={answers && index === practice.correct || undefined} /> {choiceLetter(index)}</figcaption>
    </figure>)}</div>
    {answers && <p className="spatial-answer-note"><strong>Vue {choiceLetter(practice.correct)}</strong>. {practice.kind === 'side'
      ? 'Une pile proche cache le bas de la pile derrière elle.' : 'Une case par pile. On voit le cube du haut.'}</p>}
  </div>
}
