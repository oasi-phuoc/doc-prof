import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import {
  AREA_STORIES, areaStoryIllustration, areaStoryMaterial, perimeterStoryIllustration,
  type GeometryStoryProblem, type StoryShape, type StorySketch,
} from '@/math/geometry-story-problems'
import { geometryProblemSituations } from '@/math/geometry-problem-situations'
import type { PreviewMode } from '@/math/types'
import './geometry-story-plan.css'

const colors = ['#b7dce5', '#f5ccab', '#d3def3']
const surfaceUrls = import.meta.glob<string>('../../math/media/perimeter-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const contextualUrls = import.meta.glob<string>('../../math/media/area-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const surfaceEdges: Record<string, readonly [string, number][]> = {
  pizza: [['#bb6b36', 17], ['#f1b457', 13], ['#cf8440', 5]],
  piscine: [['#70b8cd', 17], ['#f0f7f4', 12], ['#c8b89c', 6]],
  toit: [['#b76c4f', 12], ['#5e3827', 6]],
}

function shapeBounds(shape: StoryShape) {
  return 'points' in shape ? shape.points : [
    [shape.center[0] - shape.radius, shape.center[1] - shape.radius] as const,
    [shape.center[0] + shape.radius, shape.center[1] + (shape.half ? 0 : shape.radius)] as const,
  ]
}

function paintPlan({ shapes, guides, labels, dimensions, measurements, seams }: StorySketch, ink: string, perimeter: boolean,
  primary?: HTMLImageElement, secondary?: HTMLImageElement, edges?: readonly [string, number][]) {
  if (typeof document === 'undefined' || !shapes.length) return
  const points = shapes.flatMap(shapeBounds)
  points.push(...(labels ?? []).map(({ at }) => at))
  const left = Math.min(...points.map(([x]) => x)), right = Math.max(...points.map(([x]) => x))
  const top = Math.min(...points.map(([, y]) => y)), bottom = Math.max(...points.map(([, y]) => y))
  const canvas = document.createElement('canvas')
  const height = perimeter ? 282 : 155
  const paddingX = perimeter ? 100 : 96
  const paddingY = perimeter ? 64 : 52
  const width = perimeter ? 420 : Math.min(320, Math.max(145,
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

  const contour = perimeter ? document.createElement('canvas') : undefined
  if (contour) {
    contour.width = canvas.width
    contour.height = canvas.height
  }
  const edge = contour?.getContext('2d')
  edge?.scale(3, 3)
  shapes.forEach((shape, index) => {
    ctx.beginPath()
    path(ctx, shape)
    if (shape.hole) {
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fill()
      ctx.restore()
    } else {
      const surface = index === 0 ? primary : secondary ?? primary
      ctx.fillStyle = colors[index % colors.length]!
      ctx.fill()
      if (surface) {
        ctx.save()
        ctx.clip()
        const [x0, y0] = project([left, top])
        const [x1, y1] = project([right, bottom])
        const zoom = Math.max((x1 - x0) / surface.naturalWidth, (y1 - y0) / surface.naturalHeight)
        const surfaceWidth = surface.naturalWidth * zoom, surfaceHeight = surface.naturalHeight * zoom
        ctx.drawImage(surface, (x0 + x1 - surfaceWidth) / 2, (y0 + y1 - surfaceHeight) / 2, surfaceWidth, surfaceHeight)
        if (!perimeter && index % 2) {
          ctx.fillStyle = '#ffffff30'
          ctx.fill()
        }
        for (const [color, lineWidth] of edges ?? [['#36271038', 9] as const]) {
          ctx.strokeStyle = color
          ctx.lineWidth = lineWidth
          ctx.stroke()
        }
        ctx.restore()
      }
    }
    const outline = edge ?? ctx
    outline.lineJoin = 'round'
    if (edge) {
      outline.beginPath()
      path(outline, shape)
      outline.strokeStyle = '#fff'
      outline.lineWidth = 6
      outline.stroke()
    }
    outline.strokeStyle = ink
    outline.lineWidth = perimeter ? 3.8 : 2.3
    outline.stroke()
  })
  function line(context: CanvasRenderingContext2D, a: readonly [number, number], b: readonly [number, number]) {
    context.beginPath()
    context.moveTo(...project(a))
    context.lineTo(...project(b))
    context.stroke()
  }
  if (edge && contour) {
    // Remove the solid stroke at joins so only the outside contour and any holes stay highlighted.
    edge.globalCompositeOperation = 'destination-out'
    edge.strokeStyle = '#000'
    edge.lineWidth = 7
    seams?.forEach(([a, b]) => line(edge, a, b))
    ctx.drawImage(contour, 0, 0, width, height)
  }
  ctx.setLineDash(perimeter ? [6, 4] : [4, 3])
  ctx.strokeStyle = perimeter ? '#24212c' : '#46677b'
  ctx.lineWidth = perimeter ? 2.4 : 1.15
  guides?.forEach(([a, b]) => line(ctx, a, b))
  seams?.forEach(([a, b]) => line(ctx, a, b))
  for (const { from, to, guide } of measurements ?? []) {
    if (!guide) continue
    line(ctx, from, to)
    if (shapes.some((shape) => 'center' in shape && shape.center[0] === from[0] && shape.center[1] === from[1])) {
      ctx.beginPath()
      ctx.arc(...project(from), 3.2, 0, 2 * Math.PI)
      ctx.fillStyle = ctx.strokeStyle
      ctx.fill()
    }
  }
  ctx.setLineDash([])
  ctx.font = `650 ${perimeter ? 18 : 13}px system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  labels?.forEach(({ at, text }) => {
    const [x, y] = project(at)
    if (perimeter || primary) {
      const labelWidth = ctx.measureText(text).width + 12
      ctx.fillStyle = '#202b35'
      ctx.beginPath()
      ctx.roundRect(x - labelWidth / 2, y - 12, labelWidth, 24, 12)
      ctx.fill()
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1.25
      ctx.stroke()
    }
    ctx.fillStyle = perimeter || primary ? '#fff' : '#162c37'
    ctx.fillText(text, x, y)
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
      ctx.save()
      ctx.setLineDash([])
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 2.7
      ctx.stroke()
      ctx.restore()
      ctx.strokeStyle = '#46677b'
      ctx.lineWidth = 1.15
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
  const occupied = (labels ?? []).map(({ at, text }) => {
    const [x, y] = project(at)
    return { x, y, halfWidth: ctx.measureText(text).width / 2 + 6, halfHeight: 12 }
  })
  ctx.font = '750 20px system-ui, sans-serif'
  const tags = measurements?.map(({ from, to, text, corrected, guide }) => {
    const [x1, y1] = project(from), [x2, y2] = project(to)
    const x = (x1 + x2) / 2, y = (y1 + y2) / 2
    const dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy) || 1
    const nx = -dy / length, ny = dx / length
    const inward = guide ? ny > 0 : (x - width / 2) * nx + (y - height / 2) * ny < 0
    const direction = inward ? -1 : 1
    const halfWidth = Math.max(ctx.measureText(text).width, ctx.measureText(corrected ?? '').width) / 2 + 6
    const halfHeight = 13
    const offsets = [[23, 0], [29, 15], [29, -15], [43, 0], [43, 26], [43, -26], [-23, 0]] as const
    const candidates = offsets.map(([offset, along]) => ({
      x: Math.max(halfWidth + 2, Math.min(width - halfWidth - 2, x + nx * direction * offset + dx / length * along)),
      y: Math.max(halfHeight + 2, Math.min(height - halfHeight - 2, y + ny * direction * offset + dy / length * along)),
      halfWidth, halfHeight,
    }))
    const position = candidates.find((candidate) => occupied.every((other) =>
      Math.abs(other.x - candidate.x) >= other.halfWidth + candidate.halfWidth + 4 ||
      Math.abs(other.y - candidate.y) >= other.halfHeight + candidate.halfHeight + 4)) ?? candidates[0]!
    occupied.push(position)
    return { text, corrected, x: 100 * position.x / width, y: 100 * position.y / height }
  }) ?? []
  return { src: canvas.toDataURL('image/png'), tags }
}

export function GeometryStoryPlan({ story, mode }: { story: GeometryStoryProblem; mode: PreviewMode }) {
  const area = story.source.type === AREA_STORIES
  const perimeterIllustration = !area && perimeterStoryIllustration(story.source.index)
  const materialName = areaStoryMaterial(story.source.index, story.source.variant)
  const edges = materialName && surfaceEdges[materialName]
  const usesContextualMaterial = area || edges || (perimeterIllustration && perimeterIllustration.includes('/aires/'))
  const materialSrc = usesContextualMaterial ? contextualUrls[`../../math/media/area-materials/${materialName}.webp`] : undefined
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#6938cc')
  const [loadedSurfaces, setLoadedSurfaces] = useState<Record<string, HTMLImageElement>>({})
  const [loadedMaterial, setLoadedMaterial] = useState<{ src: string; image: HTMLImageElement | null }>()
  const material = loadedMaterial?.src === materialSrc ? loadedMaterial?.image : undefined
  const pending = !!materialSrc && material === undefined
  const surfaces = area ? undefined : geometryProblemSituations[story.source.index]?.[5].surfaces
  const primary = material ?? (surfaces && loadedSurfaces[surfaces[0]])
  const secondary = !materialSrc && story.plan.shapes.length > 1 && surfaces?.[1] ? loadedSurfaces[surfaces[1]] : undefined
  useEffect(() => {
    if (!materialSrc) return
    const image = new Image()
    image.onload = () => setLoadedMaterial({ src: materialSrc, image })
    image.onerror = () => setLoadedMaterial({ src: materialSrc, image: null })
    image.src = materialSrc
    return () => { image.onload = image.onerror = null }
  }, [materialSrc])
  useLayoutEffect(() => {
    if (figure.current) {
      const styles = getComputedStyle(figure.current)
      const color = styles.getPropertyValue('--theme-color').trim() || styles.getPropertyValue('--purple').trim()
      setStroke(color || (area ? '#252832' : '#6938cc'))
    }
  })
  const view = useMemo(() => pending ? undefined : paintPlan(story.plan, stroke, !area, primary, secondary, edges),
    [story.plan, stroke, area, primary, secondary, edges, pending])
  const illustration = area ? areaStoryIllustration(story.source.index) : perimeterIllustration || story.illustration
  const waitForDiagram = area || Boolean(materialSrc)
  return <figure className="geometry-story-plan" data-perimeter-scene={!area || undefined} ref={figure}
    data-diagram-source={waitForDiagram ? (pending ? 'pending' : 'ready') : undefined}>
    <WorksheetImage className={waitForDiagram ? 'geometry-story-scene worksheet-diagram-png' : 'geometry-story-scene'}
      src={illustration} alt="" editable={false} applyOverrides={false} />
    {view && (!area ? (
      <div className="geometry-story-perimeter">
        <img className={waitForDiagram ? 'worksheet-diagram-png' : undefined} src={view.src} alt={`Contour à mesurer pour ${story.title.toLocaleLowerCase('fr')}`} />
        {surfaces?.slice(0, story.plan.shapes.length).map(surface => (
          <img key={surface} className="geometry-story-surface" hidden alt=""
            src={surfaceUrls[`../../math/media/perimeter-materials/${surface}.webp`]}
            onLoad={({ currentTarget }) => setLoadedSurfaces(previous => ({ ...previous, [surface]: currentTarget }))} />
        ))}
        {view.tags.map(({ text, corrected, x, y }, index) => (
          <span key={index} className="geometry-story-measure" data-corrected={Boolean(mode === 'answers' && corrected) || undefined}
            style={{ left: `${x}%`, top: `${y}%` }}>{mode === 'answers' ? corrected ?? text : text}</span>
        ))}
      </div>
    ) : <img className="worksheet-diagram-png" src={view.src} alt={`Figure cotée pour ${story.title.toLocaleLowerCase('fr')}`} />)}
  </figure>
}
