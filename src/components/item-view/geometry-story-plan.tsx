import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { AREA_STORIES, areaStoryIllustration, type GeometryStoryProblem, type StoryShape, type StorySketch } from '@/math/geometry-story-problems'
import './geometry-story-plan.css'

const colors = ['#b7dce5', '#f5ccab', '#d3def3']

function paintPlan({ shapes, guides, labels, dimensions }: StorySketch, ink: string, area: boolean) {
  if (typeof document === 'undefined' || !shapes.length) return
  const points = shapes.flatMap(shape => 'points' in shape ? shape.points : [
    [shape.center[0] - shape.radius, shape.center[1] - shape.radius] as const,
    [shape.center[0] + shape.radius, shape.center[1] + (shape.half ? 0 : shape.radius)] as const,
  ])
  points.push(...(labels ?? []).map(({ at }) => at))
  const left = Math.min(...points.map(([x]) => x)), right = Math.max(...points.map(([x]) => x))
  const top = Math.min(...points.map(([, y]) => y)), bottom = Math.max(...points.map(([, y]) => y))
  const canvas = document.createElement('canvas')
  const height = area ? 155 : 144
  const paddingX = area ? 96 : 54
  const paddingY = area ? 52 : 30
  const width = Math.min(area ? 320 : 400, Math.max(area ? 145 : 106,
    Math.ceil((height - paddingY) * (right - left) / (bottom - top)) + paddingX))
  canvas.width = 3 * width
  canvas.height = 3 * height
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(3, 3)
  const scale = Math.min((width - paddingX) / (right - left), (height - paddingY) / (bottom - top))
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
    if (area && shape.hole) {
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fill()
      ctx.restore()
    } else if (area) {
      ctx.fillStyle = colors[index % colors.length]!
      ctx.fill()
    }
    ctx.strokeStyle = ink
    ctx.lineWidth = area ? 2.3 : 1.7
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
  if (dimensions?.length) ctx.font = '650 15px system-ui, sans-serif'
  dimensions?.forEach(({ along: [a, b], text, offset, at = .5, guide }) => {
    const [x1, y1] = project(a), [x2, y2] = project(b)
    const dx = x2 - x1, dy = y2 - y1
    const length = Math.hypot(dx, dy)
    const nx = dy / length, ny = -dx / length
    if (guide) {
      ctx.setLineDash([4, 3])
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      ctx.setLineDash([])
    }
    const boxWidth = ctx.measureText(text).width + 10
    const distance = offset ?? (Math.abs(nx) * (boxWidth / 2 + 3) + Math.abs(ny) * 14)
    const x = x1 + at * dx + nx * distance, y = y1 + at * dy + ny * distance
    ctx.fillStyle = '#fffdf5'
    ctx.beginPath()
    ctx.roundRect(x - boxWidth / 2, y - 10, boxWidth, 20, 4)
    ctx.fill()
    ctx.lineWidth = .6
    ctx.strokeStyle = '#ccd0d8'
    ctx.stroke()
    ctx.fillStyle = '#162c37'
    ctx.fillText(text, x, y)
    ctx.lineWidth = 1.15
    ctx.strokeStyle = '#46677b'
  })
  return canvas.toDataURL('image/png')
}

export function GeometryStoryPlan({ story }: { story: GeometryStoryProblem }) {
  const area = story.source.type === AREA_STORIES
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#252832')
  useLayoutEffect(() => {
    if (figure.current) {
      const styles = getComputedStyle(figure.current)
      const color = styles.getPropertyValue(area ? '--theme-color' : '--perimeter-ink').trim()
      setStroke(color || (area && styles.getPropertyValue('--purple').trim()) || '#252832')
    }
  })
  const source = useMemo(() => paintPlan(story.plan, stroke, area), [story.plan, stroke, area])
  return <figure className="geometry-story-plan" ref={figure}>
    <WorksheetImage src={area ? areaStoryIllustration(story.source.index) : story.illustration} alt="" editable={false} applyOverrides={false} />
    {source && <img src={source} alt={`Figure ${area ? 'cotée' : 'du plan'} pour ${story.title.toLocaleLowerCase('fr')}`} />}
  </figure>
}
