import { useMemo, type CSSProperties } from 'react'
import { GeometryFigure } from '@/components/math/GeometryFigure'
import { schoolNamedPolygons, type FigureAppearance } from '@/math/figures-school'
import type { Figure, FigureDims, MathItem, PreviewMode } from '@/math/types'
import './naming-figure.css'

const solids: ReadonlySet<Figure> = new Set(['cube', 'cuboid', 'cylinder', 'cone', 'sphere'])
const BOX = 420

function rasterFigure(figure: Figure, dims: FigureDims | undefined, style: FigureAppearance) {
  if (typeof document === 'undefined' || solids.has(figure)) return undefined
  const canvas = document.createElement('canvas')
  canvas.width = BOX
  canvas.height = BOX
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  ctx.fillStyle = style.color
  ctx.translate(BOX / 2 + (style.offsetX ?? 0), BOX / 2 + (style.offsetY ?? 0))
  ctx.rotate(style.angle * Math.PI / 180)
  const half = BOX * .36 * style.scale
  const high = half * style.proportion
  const polygon = (points: readonly (readonly [number, number])[]) => {
    points.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x * half, y * half) : ctx.lineTo(x * half, y * half))
    ctx.closePath()
  }
  ctx.beginPath()
  switch (figure) {
    case 'circle': ctx.arc(0, 0, half, 0, 2 * Math.PI); break
    case 'oval': ctx.ellipse(0, 0, half, high, 0, 0, 2 * Math.PI); break
    case 'square': ctx.rect(-half * .75, -half * .75, half * 1.5, half * 1.5); break
    case 'rectangle': ctx.rect(-half, -high * .7, 2 * half, 1.4 * high); break
    case 'triangle':
      if (dims?.triangleKind === 'equilateral') polygon([[0, -2 / Math.sqrt(3)], [1, 1 / Math.sqrt(3)], [-1, 1 / Math.sqrt(3)]])
      else if (dims?.triangleKind === 'isosceles') polygon([[0, -1], [1, .65], [-1, .65]])
      else if (dims?.triangleKind === 'right') polygon([[-1, -.7], [-1, .7], [1, .7]])
      else polygon([[-1, .64], [.88, .45], [.48, -.82]])
      break
    case 'rhombus': polygon([[0, -.65], [1, 0], [0, .65], [-1, 0]]); break
    case 'parallelogram': polygon([[-.6, -.65], [1, -.65], [.6, .65], [-1, .65]]); break
    case 'trapezoid': polygon([[-.55, -.64], [.55, -.64], [1, .64], [-1, .64]]); break
    case 'pentagon': case 'hexagon': case 'dart': case 'kite': polygon(schoolNamedPolygons[figure]); break
    default: return undefined
  }
  if (style.outline) {
    ctx.lineWidth = style.offsetX === undefined ? 4 : 6
    ctx.strokeStyle = style.color
    ctx.stroke()
  } else ctx.fill()
  return canvas.toDataURL()
}

export function NamingFigure({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const style = item.figureAppearance!
  const src = useMemo(() => item.figure && rasterFigure(item.figure, item.dims, style),
    [item.figure, item.dims, style])
  const solved = mode === 'answers'
  return <div className="naming-figure" data-shape-reason={Boolean(item.shapeReasonTarget) || undefined} style={{ '--naming-color': style.color } as CSSProperties}>
    <div className="naming-figure-picture">
      {src ? <img src={src} alt="Figure à nommer" width={BOX} height={BOX} />
        : <div style={{ transform: `scale(${Math.max(.52, style.scale)})` }}>
          <GeometryFigure type={item.figure} dims={item.dims} fill={style.color} />
        </div>}
    </div>
    {solved ? <strong className="filled-answer">{item.answer}</strong> : <span className="answer-line-field">{' '}</span>}
  </div>
}
