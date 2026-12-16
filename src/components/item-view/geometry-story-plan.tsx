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
const areaSurfaceUrls = import.meta.glob<string>('../../math/media/area-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const objectUrls = import.meta.glob<string>('../../math/media/geometry-objects/*.webp', { eager: true, import: 'default', query: '?url' })
const illustratedSurfaces: Readonly<Record<string, string>> = {
  pool: 'view-pool', roof: 'view-roof', pizza: 'view-pizza', garden: 'view-garden',
  rug: 'view-rug', 'craft-paper': 'view-craft-paper', table: 'view-table', paving: 'view-courtyard',
  dough: 'view-pastry', linen: 'view-linen', gravel: 'view-path', asphalt: 'view-parking',
}
type Surface = { image: HTMLImageElement; name: string; painted: boolean }
type Point = readonly [number, number]
type PlanRegion = { path: Path2D; bounds: [Point, Point]; hole?: boolean }
const objectScale = .94
const objectViews: Readonly<Record<string, string>> = { piscine: 'pool', pizza: 'pizza', toit: 'roof', bitume: 'asphalt' }
const sharedAreaMaterials = new Set(['fleurs', 'lavande', 'potager'])
const illustratedRims: Readonly<Record<string, readonly [string, string]>> = {
  pizza: ['#b76a2e', '#e7ac5a'], pool: ['#ba9c76', '#ead8b8'],
  argile: ['#9a4934', '#dc966c'], miroir: ['#8c735d', '#e4d5bd'],
  'photo-frame': ['#74608c', '#cdb7d9'], tray: ['#a67746', '#e5c396'],
  ardoise: ['#9d764f', '#ddba87'], flatbread: ['#a76331', '#e4aa59'],
}

function shapeBounds(shape: StoryShape) {
  return 'points' in shape ? shape.points : [
    [shape.center[0] - shape.radius, shape.center[1] - shape.radius] as const,
    [shape.center[0] + shape.radius, shape.center[1] + (shape.half ? 0 : shape.radius)] as const,
  ]
}

function shapeCenter(shape: StoryShape): readonly [number, number] {
  if ('center' in shape) return shape.half
    ? [shape.center[0], shape.center[1] - 4 * shape.radius / (3 * Math.PI)] : shape.center
  let twiceArea = 0, x = 0, y = 0
  shape.points.forEach(([ax, ay], i) => {
    const [bx, by] = shape.points[(i + 1) % shape.points.length]!
    const cross = ax * by - bx * ay
    twiceArea += cross
    x += (ax + bx) * cross
    y += (ay + by) * cross
  })
  return twiceArea ? [x / (3 * twiceArea), y / (3 * twiceArea)] : shape.points[0]!
}

function fitStoryObject(ctx: CanvasRenderingContext2D, regions: PlanRegion[], image: HTMLImageElement) {
  const aspect = image.naturalWidth / image.naturalHeight
  const cuts = regions.filter(region => region.hole)
  const offsets = [-.49, 0, .49]
  let best: { region: PlanRegion; x: number; y: number; width: number; height: number } | undefined
  ctx.save()
  ctx.resetTransform()
  for (const region of regions) {
    if (region.hole) continue
    const [[left, top], [right, bottom]] = region.bounds
    const width = right - left, height = bottom - top
    const limit = Math.min(width, height * aspect)
    if (best && limit <= best.width) continue
    const inRegion = (x: number, y: number) =>
      ctx.isPointInPath(region.path, x, y) && !cuts.some(hole => ctx.isPointInPath(hole.path, x, y))
    for (const col of [.5, .35, .65, .2, .8, .08, .92]) {
      for (const row of [.5, .35, .65, .2, .8, .08, .92]) {
        const x = left + width * col, y = top + height * row
        if (!inRegion(x, y)) continue
        let low = best?.width ?? 0
        let high = limit
        for (let step = 0; step < 7; step++) {
          const w = (low + high) / 2, h = w / aspect
          if (offsets.every(dx => offsets.every(dy => inRegion(x + dx * w, y + dy * h)))) low = w
          else high = w
        }
        if (low > (best?.width ?? 0)) best = { region, x, y, width: low, height: low / aspect }
      }
    }
  }
  ctx.restore()
  return best
}

function paintPlan({ shapes, guides, labels, dimensions, measurements, seams }: StorySketch, ink: string, perimeter: boolean,
  mode: PreviewMode, surfaces: readonly (Surface | undefined)[], object?: HTMLImageElement) {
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
  const annotations = perimeter ? (measurements ?? []).map(measure => ({ ...measure, at: .5, offset: undefined }))
    : (dimensions ?? []).map(({ along: [from, to], at = .5, offset, ...dimension }) => ({ from, to, at, offset, ...dimension }))

  function path(context: CanvasRenderingContext2D | Path2D, shape: StoryShape) {
    if ('points' in shape) {
      const [first, ...rest] = shape.points.map(project)
      context.moveTo(...first!)
      rest.forEach(point => context.lineTo(...point))
    } else {
      context.arc(...project(shape.center), shape.radius * scale, shape.half ? Math.PI : 0, 2 * Math.PI)
    }
    context.closePath()
  }

  const regions = object ? shapes.map(shape => {
    const region = new Path2D()
    path(region, shape)
    const bounds = shapeBounds(shape).map(project)
    const xs = bounds.map(([x]) => x), ys = bounds.map(([, y]) => y)
    return { path: region, hole: shape.hole, bounds: [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]] } satisfies PlanRegion
  }) : []
  const placement = object && fitStoryObject(ctx, regions, object)
  const [primary, secondary] = surfaces
  const illustrated = surfaces.some(Boolean)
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
      const surface = index === 0 ? primary : surfaces[index] ?? secondary ?? primary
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
        const { image, name, painted } = surface
        const rectangle = 'points' in shape && bounds.length === 4 &&
          bounds.every(([x, y]) => (x === x0 || x === x1) && (y === y0 || y === y1))
        if (name === 'cabin-gable' && 'points' in shape) {
          // Align the painted apex with the measured apex while keeping the base fixed.
          const [apex] = project(shape.points[2]!)
          const shift = apex - (x0 + w * .443)
          ctx.save()
          ctx.translate(x0 + shift, y0)
          ctx.transform(1, 0, -shift / h, 1, 0, 0)
          ctx.drawImage(image, 0, 0, w, h)
          ctx.restore()
        } else if (name === 'cabin-garage') {
          ctx.drawImage(image, x0, y0, w, h)
        } else if (painted) {
          // On garde la texture des marches même quand la margelle suit une courbe ou un côté oblique.
          const inset = name === 'pool' && (sharedSurface || !rectangle) ? Math.round(image.naturalWidth * .055) : 0
          const [cx, cy] = sharedSurface ? [(x0 + x1) / 2, (y0 + y1) / 2] as const : project(shapeCenter(shape))
          const halfWidth = Math.max(cx - x0, x1 - cx), halfHeight = Math.max(cy - y0, y1 - cy)
          ctx.drawImage(image, inset, inset, image.naturalWidth - 2 * inset, image.naturalHeight - 2 * inset,
            cx - halfWidth, cy - halfHeight, 2 * halfWidth, 2 * halfHeight)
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
      if (object && placement && placement.region === regions[index]) {
        const { x, y, width, height } = placement
        ctx.save()
        ctx.clip()
        ctx.fillStyle = '#ffffff68'
        ctx.fill()
        ctx.drawImage(object, x - width * objectScale / 2, y - height * objectScale / 2, width * objectScale, height * objectScale)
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
  for (const { from, to, guide } of annotations) {
    if (!guide) continue
    ctx.save()
    ctx.setLineDash([])
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = perimeter ? 3.6 : 2.7
    line(ctx, from, to)
    ctx.restore()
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
  type Box = { x: number; y: number; halfWidth: number; halfHeight: number }
  const occupied: Box[] = shapes.filter(shape => shape.hole).map(shape => {
    const bounds = shapeBounds(shape).map(project)
    const xs = bounds.map(([x]) => x), ys = bounds.map(([, y]) => y)
    const left = Math.min(...xs), right = Math.max(...xs)
    const top = Math.min(...ys), bottom = Math.max(...ys)
    return { x: (left + right) / 2, y: (top + bottom) / 2, halfWidth: (right - left) / 2, halfHeight: (bottom - top) / 2 }
  })
  if (placement) occupied.push({ x: placement.x, y: placement.y,
    halfWidth: placement.width * objectScale / 2, halfHeight: placement.height * objectScale / 2 })
  function placeBox(anchor: readonly [number, number], halfWidth: number, halfHeight: number,
    candidates: ReadonlyArray<readonly [number, number]>) {
    const left = halfWidth + 2, right = width - left, top = halfHeight + 2, bottom = height - top
    const free = ({ x, y }: Box) => occupied.every(other =>
      Math.abs(other.x - x) >= other.halfWidth + halfWidth + 4 || Math.abs(other.y - y) >= other.halfHeight + halfHeight + 4)
    const preferred = candidates.map(([x, y]) => ({
      x: Math.max(left, Math.min(right, x)), y: Math.max(top, Math.min(bottom, y)), halfWidth, halfHeight,
    }))
    let position = preferred.find(free)
    if (!position) {
      let closest = Infinity
      for (let y = top; y <= bottom; y += 8) {
        for (let x = left; x <= right; x += 8) {
          const distance = (x - anchor[0]) ** 2 + (y - anchor[1]) ** 2
          const candidate = { x, y, halfWidth, halfHeight }
          if (distance < closest && free(candidate)) {
            position = candidate
            closest = distance
          }
        }
      }
    }
    const box = position ?? preferred[0]!
    occupied.push(box)
    return { ...box, anchorX: anchor[0], anchorY: anchor[1] }
  }
  const partLabels = labels?.map(({ at, text, preferred = at }) => {
    return { ...placeBox(project(at), ctx.measureText(text).width / 2 + 6, perimeter ? 12 : 9, [project(preferred)]), text }
  }) ?? []
  ctx.font = perimeter ? '750 20px system-ui, sans-serif' : '700 15px system-ui, sans-serif'
  const tags = annotations.map(({ from, to, text, corrected, guide, offset, at }) => {
    const [x1, y1] = project(from), [x2, y2] = project(to)
    const dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy) || 1
    const anchorX = x1 + at * dx, anchorY = y1 + at * dy
    const nx = dy / length, ny = -dx / length
    const inward = guide ? ny > 0 : (anchorX - width / 2) * nx + (anchorY - height / 2) * ny < 0
    const direction = perimeter && inward ? -1 : 1
    const halfWidth = Math.max(ctx.measureText(text).width, ctx.measureText(corrected ?? '').width) / 2 + 6
    const halfHeight = perimeter ? 13 : 10
    const base = offset ?? direction * (Math.abs(nx) * halfWidth + Math.abs(ny) * halfHeight + 8)
    const alongStep = Math.min(18, length / 4)
    const farther = Math.sign(base || direction) * (Math.abs(base) + 15)
    const offsets = [[base, 0], [base, alongStep], [base, -alongStep], [farther, 0], [farther, alongStep],
      [farther, -alongStep], [-base, 0], [-farther, alongStep], [-farther, -alongStep]] as const
    const candidates = offsets.map(([distance, along]) => [
      anchorX + nx * distance + dx / length * along, anchorY + ny * distance + dy / length * along,
    ] as const)
    return { ...placeBox([anchorX, anchorY], halfWidth, halfHeight, candidates),
      text: mode === 'answers' ? corrected ?? text : text, answer: mode === 'answers' && corrected !== undefined }
  })
  for (const { x, y, anchorX, anchorY } of [...partLabels, ...tags]) {
    if (x === anchorX && y === anchorY) continue
    ctx.beginPath()
    ctx.moveTo(anchorX, anchorY)
    ctx.lineTo(x, y)
    ctx.lineWidth = 3
    ctx.strokeStyle = '#fffdf5'
    ctx.stroke()
    ctx.lineWidth = 1.1
    ctx.strokeStyle = '#465563'
    ctx.stroke()
  }
  ctx.font = `650 ${perimeter ? 18 : 13}px system-ui, sans-serif`
  for (const { x, y, halfWidth, halfHeight, text } of partLabels) {
    if (perimeter || illustrated) {
      ctx.beginPath()
      ctx.roundRect(x - halfWidth, y - halfHeight, 2 * halfWidth, 2 * halfHeight, halfHeight)
      ctx.fillStyle = '#202b35'
      ctx.fill()
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1.25
      ctx.stroke()
    }
    ctx.fillStyle = perimeter || illustrated ? '#fff' : '#162c37'
    ctx.fillText(text, x, y)
  }
  ctx.font = perimeter ? '750 20px system-ui, sans-serif' : '700 15px system-ui, sans-serif'
  for (const { x, y, halfWidth, halfHeight, text, answer } of tags) {
    ctx.beginPath()
    ctx.roundRect(x - halfWidth, y - halfHeight, 2 * halfWidth, 2 * halfHeight, 4)
    ctx.fillStyle = '#fffdf5'
    ctx.fill()
    ctx.lineWidth = .8
    ctx.strokeStyle = '#aeb8c1'
    ctx.stroke()
    ctx.fillStyle = answer ? '#6335a5' : '#162c37'
    ctx.fillText(text, x, y)
  }
  return { src: canvas.toDataURL('image/png'), measurements: tags.map(({ text }) => text) }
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
  const area = story.source.type === AREA_STORIES
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#6938cc')
  const situation = geometryProblemSituations[story.source.index]
  const appearance = situation?.[5]
  const areaMaterial = areaStoryMaterial(story.source.index, story.source.variant)
  const dedicatedView = appearance && 'objectArt' in appearance ? appearance.objectArt : undefined
  const objectView = dedicatedView ?? (areaMaterial ? objectViews[areaMaterial] : undefined)
  const objectUrl = objectView && surfaceUrls[`../../math/media/perimeter-materials/view-${objectView}.webp`]
  const areaUrl = areaMaterial && (area || situation?.[4] === '' || sharedAreaMaterials.has(areaMaterial)) && !objectUrl
    ? areaSurfaceUrls[`../../math/media/area-materials/${areaMaterial}.webp`] : undefined
  const materialSources = (appearance?.surfaces ?? []).slice(0, story.plan.shapes.length).flatMap(name => {
    const src = surfaceUrls[`../../math/media/perimeter-materials/${illustratedSurfaces[name] ?? name}.webp`]
    return src ? [{ name, src, painted: Object.hasOwn(illustratedSurfaces, name) }] : []
  })
  const sources = objectUrl && objectView ? [{ name: objectView, src: objectUrl, painted: true }]
    : areaUrl && areaMaterial ? [{ name: areaMaterial, src: areaUrl, painted: false }] : materialSources
  const [primary, secondary] = sources
  const house = story.source.variant === 'combine' && (situation?.[4] === 'cabane-noe' || situation?.[4] === 'jardin-de-la-maison')
  const garageSrc = house ? surfaceUrls['../../math/media/perimeter-materials/view-cabin-garage.webp'] : undefined
  const gableSrc = house ? surfaceUrls['../../math/media/perimeter-materials/view-cabin-gable.webp'] : undefined
  const isolatedObject = dedicatedView && objectUrl ? undefined : geometryStoryObject(story.source.index, story.source.variant)
  const overlaySrc = isolatedObject ? objectUrls[`../../math/media/geometry-objects/${isolatedObject}.webp`] : undefined
  const primarySrc = primary?.src, secondarySrc = garageSrc ?? secondary?.src
  const key = [primarySrc, secondarySrc, gableSrc, overlaySrc].join('\n')
  const [loaded, setLoaded] = useState<{ key: string; images: (HTMLImageElement | undefined)[] }>()
  const [primaryImage, secondaryImage, gableImage, overlay] = loaded?.key === key ? loaded.images : []
  const pending = loaded?.key !== key
  useEffect(() => {
    let active = true
    void Promise.all([primarySrc, secondarySrc, gableSrc, overlaySrc].map(src => src ? loadPlanImage(src).catch(() => undefined) : undefined))
      .then(images => { if (active) setLoaded({ key, images }) })
    return () => { active = false }
  }, [key, primarySrc, secondarySrc, gableSrc, overlaySrc])
  useLayoutEffect(() => {
    if (figure.current) {
      const styles = getComputedStyle(figure.current)
      const color = styles.getPropertyValue('--theme-color').trim() || styles.getPropertyValue('--purple').trim()
      setStroke(color || (area ? '#252832' : '#6938cc'))
    }
  })
  const primaryName = primary?.name, secondaryName = garageSrc ? 'cabin-garage' : secondary?.name
  const primaryPainted = primary?.painted ?? false, secondaryPainted = Boolean(garageSrc || secondary?.painted)
  const view = useMemo(() => pending ? undefined : paintPlan(story.plan, stroke, !area, mode, [
    primaryName && primaryImage ? { name: primaryName, image: primaryImage, painted: primaryPainted } : undefined,
    secondaryName && secondaryImage ? { name: secondaryName, image: secondaryImage, painted: secondaryPainted } : undefined,
    gableImage ? { name: 'cabin-gable', image: gableImage, painted: true } : undefined,
  ], overlay), [story.plan, stroke, area, mode, pending, primaryName, primaryImage, primaryPainted, secondaryName, secondaryImage, secondaryPainted, gableImage, overlay])
  const illustration = area ? areaStoryIllustration(story.source.index) : perimeterStoryIllustration(story.source.index) ?? story.illustration
  return <figure className="geometry-story-plan" data-perimeter-scene={!area || undefined} ref={figure}
    data-diagram-source={pending ? 'pending' : 'ready'}>
    <WorksheetImage className="geometry-story-scene worksheet-diagram-png" src={illustration} alt="" editable={false} applyOverrides={false} />
    {view && <img className="geometry-story-diagram worksheet-diagram-png" src={view.src}
      alt={[`Figure cotée pour ${story.title.toLocaleLowerCase('fr')}`, ...view.measurements].join('. ')} />}
  </figure>
}
