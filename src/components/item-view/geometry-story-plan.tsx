import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import {
  AREA_STORIES, areaStoryIllustration, areaStoryMaterial, geometryStoryObject, perimeterStoryIllustration,
  type GeometryStoryProblem, type StoryShape, type StorySketch,
} from '@/math/geometry-story-problems'
import { geometryProblemSituations } from '@/math/geometry-problem-situations'
import type { PreviewMode } from '@/math/types'
import './geometry-story-plan.css'

const colors = ['#b7dce5', '#f5ccab', '#d3def3']
const surfaceUrls = import.meta.glob<string>('../../math/media/perimeter-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const contextualUrls = import.meta.glob<string>('../../math/media/area-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const objectUrls = import.meta.glob<string>('../../math/media/geometry-objects/*.webp', { eager: true, import: 'default', query: '?url' })
const illustratedSurfaces: Readonly<Record<string, string>> = {
  pool: 'view-pool', roof: 'view-roof', pizza: 'view-pizza', garden: 'view-garden',
  rug: 'view-rug', 'craft-paper': 'view-craft-paper', table: 'view-table', paving: 'view-courtyard',
  dough: 'view-pastry', linen: 'view-linen', gravel: 'view-path', asphalt: 'view-parking',
}
const materialViews: Readonly<Record<string, string>> = { piscine: 'pool', toit: 'roof' }
const surfaceEdges: Record<string, readonly [string, number][]> = {
  pizza: [['#bb6b36', 17], ['#f1b457', 13], ['#cf8440', 5]],
  pool: [['#70b8cd', 17], ['#f0f7f4', 12], ['#c8b89c', 6]],
  roof: [['#b76c4f', 12], ['#5e3827', 6]],
  argile: [['#9a4934', 14], ['#dc966c', 9]],
  miroir: [['#8c735d', 14], ['#e4d5bd', 9]],
}

function surfaceUrl(name: string, illustrated = false) {
  const url = (file: string) => surfaceUrls[`../../math/media/perimeter-materials/${file}.webp`]
  const view = url(illustratedSurfaces[name] ?? name)
  return illustrated ? view : url(name) ?? view
}

function shapeBounds(shape: StoryShape) {
  return 'points' in shape ? shape.points : [
    [shape.center[0] - shape.radius, shape.center[1] - shape.radius] as const,
    [shape.center[0] + shape.radius, shape.center[1] + (shape.half ? 0 : shape.radius)] as const,
  ]
}

type Point = readonly [number, number]
type ObjectBox = { x: number; y: number; width: number; height: number }
type PlanRegion = { path: Path2D; bounds: [Point, Point]; hole?: boolean }
type PlanLabel = { x: number; y: number; halfWidth: number; halfHeight: number }
const objectScale = .94

function placeLabel(positions: readonly Point[], halfWidth: number, halfHeight: number,
  width: number, height: number, occupied: PlanLabel[]) {
  const candidates = positions.map(([x, y]) => ({
    x: Math.max(halfWidth + 2, Math.min(width - halfWidth - 2, x)),
    y: Math.max(halfHeight + 2, Math.min(height - halfHeight - 2, y)),
    halfWidth, halfHeight,
  }))
  const position = candidates.find(candidate => occupied.every(other =>
    Math.abs(other.x - candidate.x) >= other.halfWidth + candidate.halfWidth + 3 ||
    Math.abs(other.y - candidate.y) >= other.halfHeight + candidate.halfHeight + 3
  )) ?? candidates[0]!
  occupied.push(position)
  return position
}

function fitStoryObject(ctx: CanvasRenderingContext2D, regions: PlanRegion[], image: HTMLImageElement) {
  const aspect = image.naturalWidth / image.naturalHeight
  const cuts = regions.filter(region => region.hole)
  const offsets = [-.49, 0, .49]
  let best: { box: ObjectBox; region: PlanRegion } | undefined
  ctx.save()
  ctx.resetTransform()
  for (const region of regions) {
    if (region.hole) continue
    const [[left, top], [right, bottom]] = region.bounds
    const width = right - left, height = bottom - top
    const limit = Math.min(width, height * aspect)
    if (best && limit <= best.box.width) continue
    const inRegion = (x: number, y: number) =>
      ctx.isPointInPath(region.path, x, y) && !cuts.some(hole => ctx.isPointInPath(hole.path, x, y))
    // Search outwards from the centre. Narrow triangles, notches and holes can need an off-centre object.
    for (const col of [.5, .35, .65, .2, .8, .08, .92]) {
      for (const row of [.5, .35, .65, .2, .8, .08, .92]) {
        const x = left + width * col, y = top + height * row
        if (!inRegion(x, y)) continue
        let low = best?.box.width ?? 0
        let high = limit
        for (let step = 0; step < 7; step++) {
          const w = (low + high) / 2, h = w / aspect
          if (offsets.every(dx => offsets.every(dy => inRegion(x + dx * w, y + dy * h)))) low = w
          else high = w
        }
        if (low <= (best?.box.width ?? 0)) continue
        best = { region, box: { x, y, width: low, height: low / aspect } }
      }
    }
  }
  ctx.restore()
  return best
}

function paintPlan({ shapes, guides, labels, dimensions, measurements, seams }: StorySketch, ink: string, perimeter: boolean,
  primary: HTMLImageElement, secondary?: HTMLImageElement, object?: HTMLImageElement, viewName?: string, materialName?: string) {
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

  function shapePath(shape: StoryShape) {
    const path = new Path2D()
    if ('points' in shape) {
      const [first, ...rest] = shape.points.map(project)
      path.moveTo(...first!)
      rest.forEach(point => path.lineTo(...point))
    } else {
      path.arc(...project(shape.center), shape.radius * scale, shape.half ? Math.PI : 0, 2 * Math.PI)
    }
    path.closePath()
    return path
  }

  const regions: PlanRegion[] = shapes.map(shape => {
    const points = shapeBounds(shape).map(project)
    const xs = points.map(([x]) => x), ys = points.map(([, y]) => y)
    return { path: shapePath(shape), hole: shape.hole, bounds: [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]] }
  })
  const placement = object && fitStoryObject(ctx, regions, object)
  const contour = document.createElement('canvas')
  contour.width = canvas.width
  contour.height = canvas.height
  const edge = contour.getContext('2d')
  edge?.scale(3, 3)
  const sharedSurface = Boolean(seams?.length && !secondary)
  regions.forEach((region, index) => {
    const { path, hole } = region
    if (hole) {
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fill(path)
      ctx.restore()
    } else {
      const surface = index === 0 ? primary : secondary ?? primary
      ctx.fillStyle = colors[index % colors.length]!
      ctx.fill(path)
      ctx.save()
      ctx.clip(path)
      const [[x0, y0], [x1, y1]] = sharedSurface ? [project([left, top]), project([right, bottom])] : region.bounds
      const w = x1 - x0, h = y1 - y0
      const shape = shapes[index]!
      const rectangle = !sharedSurface && 'points' in shape && shape.points.length === 4 &&
        shape.points.map(project).every(([x, y]) => (x === x0 || x === x1) && (y === y0 || y === y1))
      if (viewName) {
        const inset = viewName === 'pool' && !rectangle ? Math.round(surface.naturalWidth * .055) : 0
        ctx.drawImage(surface, inset, inset, surface.naturalWidth - 2 * inset, surface.naturalHeight - 2 * inset, x0, y0, w, h)
      } else {
        const zoom = Math.max(w / surface.naturalWidth, h / surface.naturalHeight)
        const surfaceWidth = surface.naturalWidth * zoom, surfaceHeight = surface.naturalHeight * zoom
        ctx.drawImage(surface, (x0 + x1 - surfaceWidth) / 2, (y0 + y1 - surfaceHeight) / 2, surfaceWidth, surfaceHeight)
      }
      if (object || (!perimeter && index % 2)) {
        ctx.fillStyle = object ? (index % 2 ? '#ffffff95' : '#ffffff68') : '#ffffff30'
        ctx.fill(path)
      }
      if (!sharedSurface) {
        const rim = viewName === 'pool' && rectangle ? [] : surfaceEdges[viewName ?? materialName ?? '']
        for (const [color, lineWidth] of rim ?? [['#36271038', 9] as const]) {
          ctx.strokeStyle = color
          ctx.lineWidth = Math.min(lineWidth, Math.min(w, h) * .18)
          ctx.stroke(path)
        }
      }
      if (object && placement?.region === region) {
        const { x, y, width, height } = placement.box
        ctx.drawImage(object, x - width * objectScale / 2, y - height * objectScale / 2, width * objectScale, height * objectScale)
      }
      ctx.restore()
    }
    const outline = edge ?? ctx
    outline.lineJoin = 'round'
    if (edge) {
      outline.strokeStyle = '#fff'
      outline.lineWidth = perimeter ? 6 : 3.8
      outline.stroke(path)
    }
    outline.strokeStyle = ink
    outline.lineWidth = perimeter ? 3.8 : 2.3
    outline.stroke(path)
  })
  function line(context: CanvasRenderingContext2D, a: readonly [number, number], b: readonly [number, number]) {
    context.beginPath()
    context.moveTo(...project(a))
    context.lineTo(...project(b))
    context.stroke()
  }
  if (edge) {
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
  const occupied: PlanLabel[] = regions.filter(region => region.hole).map(({ bounds: [[left, top], [right, bottom]] }) => ({
    x: (left + right) / 2, y: (top + bottom) / 2, halfWidth: (right - left) / 2, halfHeight: (bottom - top) / 2,
  }))
  if (placement) {
    const { x, y, width, height } = placement.box
    occupied.push({ x, y, halfWidth: width * objectScale / 2, halfHeight: height * objectScale / 2 })
  }
  labels?.forEach(({ at, text }) => {
    const [x, y] = project(at)
    const labelWidth = ctx.measureText(text).width + 12
    const labelHeight = perimeter ? 24 : 17
    ctx.fillStyle = '#202b35'
    ctx.beginPath()
    ctx.roundRect(x - labelWidth / 2, y - labelHeight / 2, labelWidth, labelHeight, labelHeight / 2)
    ctx.fill()
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1.25
    ctx.stroke()
    ctx.fillStyle = '#fff'
    ctx.fillText(text, x, y)
    occupied.push({ x, y, halfWidth: labelWidth / 2, halfHeight: labelHeight / 2 })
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
      ctx.lineWidth = placement ? 1.9 : 2.7
      ctx.stroke()
      ctx.restore()
      ctx.strokeStyle = '#46677b'
      ctx.lineWidth = 1.15
      ctx.stroke()
      ctx.setLineDash([])
    }
    const boxWidth = ctx.measureText(text).width + 10
    const distance = offset ?? (Math.abs(nx) * (boxWidth / 2 + 3) + Math.abs(ny) * 14)
    const positions: Point[] = [[x1 + at * dx + nx * distance, y1 + at * dy + ny * distance]]
    if (placement) {
      for (const shift of [0, .25, -.25, .5, -.5]) {
        for (const gap of [14, 28, -14, -28]) {
          const along = Math.max(0, Math.min(1, at + shift))
          const normal = distance + Math.sign(distance || 1) * gap
          positions.push([x1 + along * dx + nx * normal, y1 + along * dy + ny * normal])
        }
      }
    }
    const { x, y } = placeLabel(positions, boxWidth / 2, 10, width, height, occupied)
    if (placement && Math.hypot(x - positions[0]![0], y - positions[0]![1]) > 5) {
      const along = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (length * length)))
      ctx.beginPath()
      ctx.moveTo(x1 + along * dx, y1 + along * dy)
      ctx.lineTo(x, y)
      ctx.strokeStyle = '#536173'
      ctx.lineWidth = .8
      ctx.stroke()
    }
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
    const offsets = [[23, 0], [29, 15], [29, -15], [43, 0], [43, 26], [43, -26], [-23, 0], [59, 0], [-48, 0]] as const
    const candidates: Point[] = offsets.map(([offset, along]) => [
      x + nx * direction * offset + dx / length * along,
      y + ny * direction * offset + dy / length * along,
    ])
    const position = placeLabel(candidates, halfWidth, halfHeight, width, height, occupied)
    return { text, corrected, x: 100 * position.x / width, y: 100 * position.y / height }
  }) ?? []
  return { src: canvas.toDataURL('image/png'), tags }
}

const imageCache = new Map<string, Promise<HTMLImageElement>>()

function loadPlanImage(src: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(src)
  if (cached) return cached
  const image = new Image()
  image.src = src
  const promise = image.decode().then(() => image, (error: unknown) => {
    imageCache.delete(src)
    throw error
  })
  imageCache.set(src, promise)
  return promise
}

export function GeometryStoryPlan({ story, mode }: { story: GeometryStoryProblem; mode: PreviewMode }) {
  const { type, index, variant } = story.source
  const area = type === AREA_STORIES
  const materialName = areaStoryMaterial(index, variant)
  const objectName = geometryStoryObject(index, variant)
  const [firstSurface, secondSurface] = geometryProblemSituations[index]?.[5].surfaces ?? []
  const viewName = objectName ? undefined : materialViews[materialName ?? ''] ?? materialName ?? firstSurface
  const materialSrc = viewName ? surfaceUrl(viewName, true)
    : contextualUrls[`../../math/media/area-materials/${materialName}.webp`] ?? (firstSurface && surfaceUrl(firstSurface))
  const objectSrc = objectName && objectUrls[`../../math/media/geometry-objects/${objectName}.webp`]
  const secondarySrc = (!area || !materialName) && objectName && story.plan.shapes.length > 1 && secondSurface
    ? surfaceUrl(secondSurface) : undefined
  const missing = !materialSrc || Boolean(objectName && !objectSrc)
  const key = [materialSrc, objectSrc, secondarySrc].join('\n')
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#6938cc')
  const [loaded, setLoaded] = useState<{ key: string; images?: [HTMLImageElement, HTMLImageElement | undefined, HTMLImageElement | undefined] }>()
  const images = loaded?.key === key ? loaded.images : undefined
  useEffect(() => {
    if (missing || !materialSrc) return
    let active = true
    void Promise.all([
      loadPlanImage(materialSrc),
      secondarySrc ? loadPlanImage(secondarySrc) : undefined,
      objectSrc ? loadPlanImage(objectSrc) : undefined,
    ]).then(
      images => { if (active) setLoaded({ key, images }) },
      () => { if (active) setLoaded({ key }) },
    )
    return () => { active = false }
  }, [key, materialSrc, missing, objectSrc, secondarySrc])
  useLayoutEffect(() => {
    if (figure.current) {
      const styles = getComputedStyle(figure.current)
      const color = styles.getPropertyValue('--theme-color').trim() || styles.getPropertyValue('--purple').trim()
      setStroke(color || (area ? '#252832' : '#6938cc'))
    }
  })
  const view = useMemo(() => images && paintPlan(story.plan, stroke, !area, ...images, viewName, materialName),
    [story.plan, stroke, area, images, viewName, materialName])
  const illustration = (area ? areaStoryIllustration(index) : perimeterStoryIllustration(index)) ?? story.illustration
  const status = view ? 'ready' : missing || loaded?.key === key ? 'failed' : 'pending'
  return <figure className="geometry-story-plan" data-perimeter-scene={!area || undefined} ref={figure}
    data-diagram-source={status}>
    <WorksheetImage className="geometry-story-scene worksheet-diagram-png"
      src={illustration} alt="" editable={false} applyOverrides={false} />
    {status === 'failed' && <figcaption>Figure cotée indisponible.</figcaption>}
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
