import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { PERIMETER_STORIES, type GeometryStoryProblem, type StoryShape, type StorySketch } from '@/math/geometry-story-problems'
import './geometry-story-plan.css'

const colors = ['#b7dce5', '#f5ccab', '#d3def3']

function paintPlan({ shapes, guides, labels }: StorySketch, outline?: string) {
  if (typeof document === 'undefined' || !shapes.length) return
  const points = shapes.flatMap(shape => 'points' in shape ? shape.points : [
    [shape.center[0] - shape.radius, shape.center[1] - shape.radius] as const,
    [shape.center[0] + shape.radius, shape.center[1] + (shape.half ? 0 : shape.radius)] as const,
  ])
  points.push(...(labels ?? []).map(({ at }) => at))
  const left = Math.min(...points.map(([x]) => x)), right = Math.max(...points.map(([x]) => x))
  const top = Math.min(...points.map(([, y]) => y)), bottom = Math.max(...points.map(([, y]) => y))
  const canvas = document.createElement('canvas')
  const height = 144
  const width = Math.min(400, Math.max(106, Math.ceil((height - 30) * (right - left) / (bottom - top)) + 54))
  canvas.width = 3 * width
  canvas.height = 3 * height
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(3, 3)
  const scale = Math.min((width - 54) / (right - left), (height - 30) / (bottom - top))
  const project = ([x, y]: readonly [number, number]) => [
    width / 2 + scale * (x - (left + right) / 2), height / 2 + scale * (y - (top + bottom) / 2),
  ] as const

  function path(context: CanvasRenderingContext2D, shape: StoryShape) {
    if ('points' in shape) {
      const [first, ...rest] = shape.points.map(project)
      context.moveTo(...first!)
      rest.forEach(point => context.lineTo(...point))
    } else {
      context.arc(...project(shape.center), shape.radius * scale, shape.half ? Math.PI : 0, 2 * Math.PI)
    }
    context.closePath()
  }

  shapes.forEach((shape, index) => {
    ctx.beginPath()
    path(ctx, shape)
    if (!outline && shape.hole) {
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fill()
      ctx.restore()
    } else if (!outline) {
      ctx.fillStyle = colors[index % colors.length]!
      ctx.fill()
    }
    ctx.strokeStyle = outline || '#294454'
    ctx.lineWidth = 1.7
    ctx.lineJoin = 'round'
    ctx.stroke()
  })
  ctx.setLineDash([4, 3])
  ctx.strokeStyle = '#46677b'
  ctx.lineWidth = 1.15
  guides?.forEach(([a, b]) => {
    ctx.beginPath()
    ctx.moveTo(...project(a))
    ctx.lineTo(...project(b))
    ctx.stroke()
  })
  ctx.setLineDash([])
  ctx.font = '600 13px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  labels?.forEach(({ at, text }) => {
    ctx.fillStyle = '#162c37'
    ctx.fillText(text, ...project(at))
  })
  return canvas.toDataURL('image/png')
}

export function GeometryStoryPlan({ story }: { story: GeometryStoryProblem }) {
  const perimeter = story.source.type === PERIMETER_STORIES
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#252832')
  useLayoutEffect(() => {
    if (perimeter && figure.current) {
      const color = getComputedStyle(figure.current).getPropertyValue('--perimeter-ink').trim()
      setStroke(color || '#252832')
    }
  })
  const source = useMemo(() => paintPlan(story.plan, perimeter ? stroke : undefined), [story.plan, perimeter, stroke])
  return <figure className="geometry-story-plan" ref={figure}>
    <WorksheetImage src={story.illustration} alt="" editable={false} applyOverrides={false} />
    {source && <img src={source} alt={`Plan des formes pour ${story.title.toLocaleLowerCase('fr')}`} />}
  </figure>
}
