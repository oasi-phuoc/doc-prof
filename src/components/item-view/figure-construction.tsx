import { renderActivityPrompt } from '@/components/sheet-copy'
import { useMemo, type CSSProperties } from 'react'
import type { FigureConstruction } from '@/math/figure-construction'
import type { MathItem, PreviewMode } from '@/math/types'
import './figure-construction.css'

function constructionImage(exercise: Extract<FigureConstruction, { kind: 'figure' }>, solved: boolean) {
  if (typeof document === 'undefined') return undefined
  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 510
  const context = canvas.getContext('2d')
  if (!context) return undefined
  const position = ([x, y]: readonly [number, number]) => [25 + x * 8.5, 18 + y * 8.5] as const
  function drawCloud() {
    if (!exercise.cloud || !context) return
    const { x, y, width, height } = exercise.cloud
    context.fillStyle = '#d8eff7'
    for (const [dx,dy,size] of [[-.45,.21,.54],[-.44,-.25,.58],[0,-.4,.64],[.48,-.16,.49],[.52,.25,.47],[0,.36,.61]] as const) {
      const point = position([x+dx*width,y+dy*height])
      context.beginPath()
      context.ellipse(...point,width*8.5*size,height*8.5*size,0,0,Math.PI*2)
      context.fill()
    }
  }
  if (!exercise.cloud?.conceal || solved) drawCloud()
  if (exercise.target) {
    const [x, y] = position([exercise.target.x, exercise.target.y])
    context.beginPath()
    context.arc(x, y, exercise.target.radius * 8.5, 0, Math.PI * 2)
    context.strokeStyle = '#83909c'
    context.lineWidth = 2.3
    context.stroke()
  }
  const { points, visibleSides } = exercise
  points.forEach((point, index) => {
    if (index >= visibleSides && !solved) return
    const [x0, y0] = position(point)
    const [x1, y1] = position(points[(index + 1) % points.length]!)
    context.beginPath()
    context.moveTo(x0, y0)
    context.lineTo(x1, y1)
    context.lineWidth = 3.2
    context.strokeStyle = index < visibleSides ? '#252f38' : '#248359'
    context.stroke()
  })
  if (exercise.cloud?.conceal && !solved) drawCloud()
  return canvas.toDataURL()
}

export function FigureConstructionView({ item, exercise, mode }: {
  item: MathItem; exercise: FigureConstruction; mode: PreviewMode
}) {
  const solved = mode === 'answers'
  const src = useMemo(() => exercise.kind === 'figure' ? constructionImage(exercise, solved) : undefined, [exercise, solved])
  if (exercise.kind === 'grid') {
    const columns = exercise.columns ?? 23, rows = exercise.rows ?? 26
    return <figure className="figure-construction" data-construction="grid">
      {item.prompt && <figcaption>{renderActivityPrompt(item.prompt)}</figcaption>}
      <div className="square-completion-space" style={{ '--grid-columns': columns, '--grid-rows': rows } as CSSProperties}>
        <div className="square-completion-dots">
          <svg viewBox={`0 0 ${columns} ${rows}`} role="img" aria-label="Carrés à compléter sur un quadrillage de points">
            {exercise.squares.map((points, square) => {
              const [a, b] = points
              return <g key={square}>
                <line x1={a![0] + .5} y1={a![1] + .5} x2={b![0] + .5} y2={b![1] + .5} />
                {solved && <polyline className="square-completion-answer"
                  points={[...points.slice(1), a!].map(([x, y]) => `${x + .5},${y + .5}`).join(' ')} />}
              </g>
            })}
          </svg>
        </div>
      </div>
    </figure>
  }
  return <figure className="figure-construction" data-construction={exercise.kind}>
    {item.prompt && <figcaption>{renderActivityPrompt(item.prompt)}</figcaption>}
    {src && <img src={src} alt="Tracé de la figure" />}
  </figure>
}
