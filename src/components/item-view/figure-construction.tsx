import { useMemo } from 'react'
import type { FigureConstruction } from '@/math/figure-construction'
import type { MathItem, PreviewMode } from '@/math/types'
import './figure-construction.css'

function constructionImage(exercise: FigureConstruction, solved: boolean) {
  if (typeof document === 'undefined') return undefined
  const canvas = document.createElement('canvas')
  const grid = exercise.kind === 'grid'
  canvas.width = grid ? 1000 : 900
  canvas.height = grid ? 1105 : 510
  const context = canvas.getContext('2d')
  if (!context) return undefined
  const position = ([x, y]: readonly [number, number]) => grid ? [35 + x * 42, 24 + y * 42] as const : [25 + x * 8.5, 18 + y * 8.5] as const
  function drawCloud() {
    if (exercise.kind === 'grid' || !exercise.cloud || !context) return
    const { x, y, width, height } = exercise.cloud
    context.fillStyle = '#d8eff7'
    for (const [dx,dy,size] of [[-.45,.21,.54],[-.44,-.25,.58],[0,-.4,.64],[.48,-.16,.49],[.52,.25,.47],[0,.36,.61]] as const) {
      const point = position([x+dx*width,y+dy*height])
      context.beginPath()
      context.ellipse(...point,width*8.5*size,height*8.5*size,0,0,Math.PI*2)
      context.fill()
    }
  }
  if (exercise.kind === 'figure' && (!exercise.cloud?.conceal || solved)) drawCloud()
  if (grid) {
    for (let y = 0; y <= 25; y++) for (let x = 0; x <= 22; x++) {
      const [px, py] = position([x, y])
      context.beginPath()
      context.arc(px, py, 2.15, 0, Math.PI * 2)
      context.fillStyle = '#697a88'
      context.fill()
    }
  } else if (exercise.target) {
    const [x, y] = position([exercise.target.x, exercise.target.y])
    context.beginPath()
    context.arc(x, y, exercise.target.radius * 8.5, 0, Math.PI * 2)
    context.strokeStyle = '#83909c'
    context.lineWidth = 2.3
    context.stroke()
  }
  const polygons = grid ? exercise.squares : [exercise.points]
  for (const points of polygons) {
    const visible = grid ? 1 : exercise.visibleSides
    points.forEach((point, index) => {
      if (index >= visible && !solved) return
      const [x0, y0] = position(point)
      const [x1, y1] = position(points[(index + 1) % points.length]!)
      context.beginPath()
      context.moveTo(x0, y0)
      context.lineTo(x1, y1)
      context.lineWidth = 3.2
      context.strokeStyle = index < visible ? '#252f38' : '#248359'
      context.stroke()
    })
  }
  if (exercise.kind === 'figure' && exercise.cloud?.conceal && !solved) drawCloud()
  return canvas.toDataURL()
}

export function FigureConstructionView({ item, exercise, mode }: {
  item: MathItem; exercise: FigureConstruction; mode: PreviewMode
}) {
  const solved = mode === 'answers'
  const src = useMemo(() => constructionImage(exercise, solved), [exercise, solved])
  return <figure className="figure-construction" data-construction={exercise.kind}>
    {item.prompt && <figcaption>{item.prompt}</figcaption>}
    {src && <img src={src} alt={exercise.kind === 'grid' ? 'Sept segments sur un quadrillage de points' : 'Tracé de la figure'} />}
  </figure>
}
