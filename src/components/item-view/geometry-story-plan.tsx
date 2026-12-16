import { useLayoutEffect, useMemo, useRef, useState } from 'react'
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
const areaSurfaceUrls = import.meta.glob<string>('../../math/media/area-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const illustratedSurfaces: Readonly<Record<string, string>> = {
  pool: 'view-pool', roof: 'view-roof', pizza: 'view-pizza', garden: 'view-garden',
  rug: 'view-rug', 'craft-paper': 'view-craft-paper', table: 'view-table', paving: 'view-courtyard',
  dough: 'view-pastry', linen: 'view-linen', gravel: 'view-path', asphalt: 'view-parking',
}
type Surface = { image: HTMLImageElement; name: string }
const objectViews: Readonly<Record<string, string>> = { piscine: 'pool', pizza: 'pizza', toit: 'roof', bitume: 'asphalt' }
const illustratedRims: Readonly<Record<string, readonly [string, string]>> = {
  pizza: ['#b76a2e', '#e7ac5a'], pool: ['#ba9c76', '#ead8b8'],
  argile: ['#9a4934', '#dc966c'], miroir: ['#8c735d', '#e4d5bd'],
}

function shapeBounds(shape: StoryShape) {
  return 'points' in shape ? shape.points : [
    [shape.center[0] - shape.radius, shape.center[1] - shape.radius] as const,
    [shape.center[0] + shape.radius, shape.center[1] + (shape.half ? 0 : shape.radius)] as const,
  ]
}

function paintPlan({ shapes, guides, labels, dimensions, measurements, seams }: StorySketch, ink: string, perimeter: boolean,
  primary?: Surface, secondary?: Surface) {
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

  const illustrated = Boolean(primary || secondary)
  const contour = perimeter || illustrated ? document.createElement('canvas') : undefined
  if (contour) {
    contour.width = canvas.width
    contour.height = canvas.height
  }
  const edge = contour?.getContext('2d')
  edge?.scale(3, 3)
  const sharedSurface = Boolean(seams?.length && !secondary)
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
        const bounds = shapeBounds(shape).map(project)
        const [x0, y0] = sharedSurface ? project([left, top])
          : [Math.min(...bounds.map(([x]) => x)), Math.min(...bounds.map(([, y]) => y))] as const
        const [x1, y1] = sharedSurface ? project([right, bottom])
          : [Math.max(...bounds.map(([x]) => x)), Math.max(...bounds.map(([, y]) => y))] as const
        const w = x1 - x0, h = y1 - y0
        const { image, name } = surface
        const rectangle = 'points' in shape && bounds.length === 4 &&
          bounds.every(([x, y]) => (x === x0 || x === x1) && (y === y0 || y === y1))
        if (Object.hasOwn(illustratedSurfaces, name)) {
          // On garde la texture des marches même quand la margelle suit une courbe ou un côté oblique.
          const inset = name === 'pool' && (sharedSurface || !rectangle) ? Math.round(image.naturalWidth * .055) : 0
          ctx.drawImage(image, inset, inset, image.naturalWidth - 2 * inset, image.naturalHeight - 2 * inset, x0, y0, w, h)
        } else {
          const zoom = Math.max(w / image.naturalWidth, h / image.naturalHeight)
          const width = image.naturalWidth * zoom, height = image.naturalHeight * zoom
          ctx.drawImage(image, (x0 + x1 - width) / 2, (y0 + y1 - height) / 2, width, height)
        }
        const rim = name === 'pool' && rectangle ? undefined : illustratedRims[name]
        if (rim && !sharedSurface) {
          ctx.lineJoin = 'round'
          ctx.strokeStyle = rim[0]
          ctx.lineWidth = Math.min(perimeter ? 24 : 14, Math.min(w, h) * .17)
          ctx.stroke()
          ctx.strokeStyle = rim[1]
          ctx.lineWidth *= .68
          ctx.stroke()
        }
        if (!perimeter && index % 2 === 1 && !secondary) {
          ctx.fillStyle = '#ffffff30'
          ctx.fill()
        }
        if (!sharedSurface) {
          ctx.strokeStyle = '#36271030'
          ctx.lineWidth = perimeter ? 9 : 5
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
      outline.lineWidth = perimeter ? 6 : 3.8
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
    if (perimeter || illustrated) {
      const labelWidth = ctx.measureText(text).width + 12
      ctx.fillStyle = '#202b35'
      ctx.beginPath()
      const labelHeight = perimeter ? 24 : 17
      ctx.roundRect(x - labelWidth / 2, y - labelHeight / 2, labelWidth, labelHeight, labelHeight / 2)
      ctx.fill()
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1.25
      ctx.stroke()
    }
    ctx.fillStyle = perimeter || illustrated ? '#fff' : '#162c37'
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
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#6938cc')
  const [loadedSurfaces, setLoadedSurfaces] = useState<Record<string, HTMLImageElement | null>>({})
  const situation = geometryProblemSituations[story.source.index]
  const areaMaterial = areaStoryMaterial(story.source.index, story.source.variant)
  const objectView = areaMaterial ? objectViews[areaMaterial] : undefined
  const areaUrl = areaMaterial && (area || situation?.[4] === '' || areaMaterial === 'lavande') && !objectView
    ? areaSurfaceUrls[`../../math/media/area-materials/${areaMaterial}.webp`] : undefined
  const surfaceNames = objectView ? [objectView] : situation?.[5].surfaces ?? []
  const sources = areaUrl && areaMaterial ? [{ name: areaMaterial, src: areaUrl }] : surfaceNames.slice(0, story.plan.shapes.length).flatMap(name => {
    const src = surfaceUrls[`../../math/media/perimeter-materials/${illustratedSurfaces[name] ?? name}.webp`]
    return src ? [{ name, src }] : []
  })
  const [primary, secondary] = sources
  const primaryImage = primary ? loadedSurfaces[primary.src] : undefined
  const secondaryImage = secondary ? loadedSurfaces[secondary.src] : undefined
  const pending = sources.some(({ src }) => !Object.hasOwn(loadedSurfaces, src))
  useLayoutEffect(() => {
    if (figure.current) {
      const styles = getComputedStyle(figure.current)
      const color = styles.getPropertyValue('--theme-color').trim() || styles.getPropertyValue('--purple').trim()
      setStroke(color || (area ? '#252832' : '#6938cc'))
    }
  })
  const primaryName = primary?.name, secondaryName = secondary?.name
  const view = useMemo(() => pending ? undefined : paintPlan(story.plan, stroke, !area,
    primaryName && primaryImage ? { name: primaryName, image: primaryImage } : undefined,
    secondaryName && secondaryImage ? { name: secondaryName, image: secondaryImage } : undefined),
  [story.plan, stroke, area, pending, primaryName, primaryImage, secondaryName, secondaryImage])
  const illustration = area ? areaStoryIllustration(story.source.index) : perimeterStoryIllustration(story.source.index) ?? story.illustration
  return <figure className="geometry-story-plan" data-perimeter-scene={!area || undefined} ref={figure}
    data-diagram-source={pending ? 'pending' : 'ready'}>
    <WorksheetImage className="geometry-story-scene worksheet-diagram-png" src={illustration} alt="" editable={false} applyOverrides={false} />
    {sources.map(({ src }) => (
      <img key={src} className="geometry-story-surface" hidden alt="" src={src}
        onLoad={({ currentTarget }) => setLoadedSurfaces(previous => ({ ...previous, [src]: currentTarget }))}
        onError={() => setLoadedSurfaces(previous => ({ ...previous, [src]: null }))} />
    ))}
    {view && (!area ? (
      <div className="geometry-story-perimeter">
        <img className="worksheet-diagram-png" src={view.src} alt={`Contour à mesurer pour ${story.title.toLocaleLowerCase('fr')}`} />
        {view.tags.map(({ text, corrected, x, y }, index) => (
          <span key={index} className="geometry-story-measure" data-corrected={Boolean(mode === 'answers' && corrected) || undefined}
            style={{ left: `${x}%`, top: `${y}%` }}>{mode === 'answers' ? corrected ?? text : text}</span>
        ))}
      </div>
    ) : <img className="worksheet-diagram-png" src={view.src} alt={`Figure cotée pour ${story.title.toLocaleLowerCase('fr')}`} />)}
  </figure>
}
