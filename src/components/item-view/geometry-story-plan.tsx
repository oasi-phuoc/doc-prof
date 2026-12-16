import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import {
  AREA_STORIES, areaStoryIllustration, areaStoryMaterial, combinedStoryKind, geometryStoryObject, perimeterStoryIllustration,
  type GeometryStoryProblem, type StoryShape, type StorySketch,
} from '@/math/geometry-story-problems'
import { geometryProblemSituations } from '@/math/geometry-problem-situations'
import type { PreviewMode } from '@/math/types'
import './geometry-story-plan.css'

const colors = ['#b7dce5', '#f5ccab', '#d3def3']
const surfaceUrls = import.meta.glob<string>('../../math/media/perimeter-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const areaSurfaceUrls = import.meta.glob<string>('../../math/media/area-materials/*.webp', { eager: true, import: 'default', query: '?url' })
const objectUrls = import.meta.glob<string>('../../math/media/geometry-objects/*.webp', { eager: true, import: 'default', query: '?url' })
const detailUrls = import.meta.glob<string>('../../math/media/geometry-details/*.webp', { eager: true, import: 'default', query: '?url' })
const illustratedSurfaces: Readonly<Record<string, string>> = {
  pool: 'view-pool', roof: 'view-roof', pizza: 'view-pizza', garden: 'view-garden',
  rug: 'view-rug', 'craft-paper': 'view-craft-paper', table: 'view-table', paving: 'view-courtyard',
  dough: 'view-pastry', linen: 'view-linen', gravel: 'view-path', asphalt: 'view-parking',
}
type SurfaceSource = { src: string; name: string; painted: boolean }
type Surface = SurfaceSource & { image: HTMLImageElement }
type ArtworkSources = {
  surfaces: SurfaceSource[]
  objects: (string | undefined)[]
  kind?: ReturnType<typeof combinedStoryKind>
}
type Artwork = {
  surfaces: Surface[]
  objects: (HTMLImageElement | undefined)[]
  kind?: ReturnType<typeof combinedStoryKind>
}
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
  if ('points' in shape) return shape.points
  const { center: [x, y], radius, half } = shape
  return [
    [half === 'right' ? x : x - radius, y - radius] as const,
    [x + radius, half === true ? y : y + radius] as const,
  ]
}

function shapeCenter(shape: StoryShape): readonly [number, number] {
  if ('center' in shape) {
    const offset = 4 * shape.radius / (3 * Math.PI)
    if (shape.half === 'right') return [shape.center[0] + offset, shape.center[1]]
    return shape.half ? [shape.center[0], shape.center[1] - offset] : shape.center
  }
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

// Each object has its own drawing area. A cut-out leaves two usable strips on the same face.
function fitStoryObject(ctx: CanvasRenderingContext2D, { path, bounds }: PlanRegion, image: HTMLImageElement) {
  const [[left, top], [right, bottom]] = bounds
  const width = right - left, height = bottom - top
  const aspect = image.naturalWidth / image.naturalHeight
  const limit = Math.min(width, height * aspect)
  let bestWidth = 0, x = 0, y = 0
  ctx.save()
  ctx.resetTransform()
  const positions = [.5, .35, .65, .25, .75]
  for (const col of positions) {
    for (const row of positions) {
      const cx = left + width * col, cy = top + height * row
      let high = Math.min(limit, 2 * (cx - left), 2 * (right - cx), 2 * (cy - top) * aspect, 2 * (bottom - cy) * aspect)
      if (high <= bestWidth + .1 || !ctx.isPointInPath(path, cx, cy)) continue
      let low = bestWidth
      for (let step = 0; step < 7; step++) {
        const w = (low + high) / 2, h = w / aspect
        const inside = [-.5, .5].every(dx => [-.5, .5].every(dy => ctx.isPointInPath(path, cx + dx * w, cy + dy * h)))
        if (inside) low = w
        else high = w
      }
      if (low > bestWidth * 1.015) {
        bestWidth = low
        x = cx
        y = cy
      }
    }
  }
  ctx.restore()
  return { image, x, y, width: bestWidth * objectScale, height: bestWidth * objectScale / aspect }
}

function drawTrack(ctx: CanvasRenderingContext2D, field: HTMLImageElement, left: number, top: number, width: number, height: number) {
  const lane = height * .048
  ctx.save()
  const cx = left + width / 2, cy = top + height / 2
  const radius = height * .35
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, 2 * Math.PI)
  ctx.clip()
  ctx.drawImage(field, cx - radius, cy - radius, 2 * radius, 2 * radius)
  ctx.restore()
  const oval = (inset: number) => {
    ctx.beginPath()
    ctx.roundRect(left + inset, top + inset, width - 2 * inset, height - 2 * inset, height / 2 - inset)
    ctx.stroke()
  }
  ctx.strokeStyle = '#b24c32'
  ctx.lineWidth = 3 * lane
  oval(1.5 * lane)
  ctx.strokeStyle = '#fff8ed'
  ctx.lineWidth = Math.max(.5, lane * .14)
  for (const n of [1, 2, 3]) oval(n * lane)
  ctx.restore()
}

function paintPlan({ shapes, guides, labels, dimensions, measurements, seams }: StorySketch, ink: string, perimeter: boolean,
  mode: PreviewMode, { surfaces, objects, kind }: Artwork) {
  if (typeof document === 'undefined' || !shapes.length) return
  const points = shapes.flatMap(shapeBounds)
  points.push(...(labels ?? []).map(({ at }) => at))
  const left = Math.min(...points.map(([x]) => x)), right = Math.max(...points.map(([x]) => x))
  const top = Math.min(...points.map(([, y]) => y)), bottom = Math.max(...points.map(([, y]) => y))
  const canvas = document.createElement('canvas')
  const height = perimeter ? 282 : 155
  const paddingX = perimeter ? (kind ? 142 : 100) : 96
  const paddingY = perimeter ? 64 : 52
  const width = perimeter ? 320 + paddingX : Math.min(320, Math.max(145,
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
      const rotate = shape.half === 'right' ? Math.PI / 2 : 0
      context.arc(...project(shape.center), shape.radius * scale, (shape.half ? Math.PI : 0) + rotate, 2 * Math.PI + rotate)
    }
    context.closePath()
  }

  const regions: PlanRegion[] = shapes.map(shape => {
    const region = new Path2D()
    path(region, shape)
    const bounds = shapeBounds(shape).map(project)
    const xs = bounds.map(([x]) => x), ys = bounds.map(([, y]) => y)
    return { path: region, hole: shape.hole, bounds: [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]] }
  })
  const cut = kind === 'hole' || kind === 'notch'
  let drawingAreas = regions
  if (cut) {
    const frame = regions[0]!
    const [[x0, y0], [x1, y1]] = frame.bounds
    const first = shapes[0]!
    const [start, end] = kind === 'notch' && 'points' in first
      ? [project(first.points[1]!)[0], project(first.points[4]!)[0]]
      : [regions[1]!.bounds[0][0], regions[1]!.bounds[1][0]]
    drawingAreas = [
      { path: frame.path, bounds: [[x0, y0], [start, y1]] },
      { path: frame.path, bounds: [[end, y0], [x1, y1]] },
    ]
  }
  const placements = kind === 'track' ? [] : objects.flatMap((image, index) => {
    const region = drawingAreas[index]
    if (!image || !region || region.hole) return []
    return [{ ...fitStoryObject(ctx, region, image), index: cut ? 0 : index }]
  })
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
        if (kind === 'pizzas' && 'center' in shape) {
          // The large pizza is cut along its diameter, never squashed into a semicircle.
          const size = 2 * shape.radius * scale
          ctx.drawImage(image, x0, y0, size, size)
        } else if (name === 'cabin-gable' && 'points' in shape) {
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
      const objectsHere = placements.filter(part => part.index === index)
      if (objectsHere.length) {
        ctx.save()
        ctx.clip()
        ctx.fillStyle = index > 0 ? '#ffffff78' : '#ffffff48'
        ctx.fill()
        if (kind) {
          ctx.shadowColor = '#30251080'
          ctx.shadowBlur = 5
          ctx.shadowOffsetY = 2
        }
        for (const { x, y, width, height, image } of objectsHere) {
          ctx.drawImage(image, x - width / 2, y - height / 2, width, height)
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
      const maxStroke = shape.hole && 'radius' in shape ? shape.radius * scale * .42 : Infinity
      outline.lineWidth = Math.min(perimeter ? 6 : 3.8, maxStroke)
      outline.stroke()
    }
    outline.strokeStyle = ink
    outline.lineWidth = Math.min(perimeter ? 3.8 : 2.3, edge ? outline.lineWidth * .65 : Infinity)
    outline.stroke()
  })
  function line(context: CanvasRenderingContext2D, a: readonly [number, number], b: readonly [number, number]) {
    context.beginPath()
    context.moveTo(...project(a))
    context.lineTo(...project(b))
    context.stroke()
  }
  if (kind === 'track' && objects[0]) {
    const [x, y] = project([left, top])
    drawTrack(ctx, objects[0], x, y, (right - left) * scale, (bottom - top) * scale)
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
    const circle = shapes.find(shape => 'center' in shape && shape.center[0] === from[0] && shape.center[1] === from[1])
    if (circle && 'radius' in circle) {
      ctx.beginPath()
      ctx.arc(...project(from), Math.min(3.2, circle.radius * scale * .18), 0, 2 * Math.PI)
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
  for (const part of placements) {
    occupied.push({ x: part.x, y: part.y, halfWidth: part.width / 2, halfHeight: part.height / 2 })
  }
  if (kind === 'notch' && 'points' in shapes[0]!) {
    const [x0, y0] = project(shapes[0].points[1]!)
    const [x1, y1] = project(shapes[0].points[3]!)
    occupied.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, halfWidth: (x1 - x0) / 2, halfHeight: (y1 - y0) / 2 })
  }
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
  const partLabels = labels?.map(({ at, text, preferred = at }, index) => {
    const anchor = project(at)
    const [x, y] = project(preferred)
    const part = placements.find(part => part.index === index)
    // A narrow extension can be only a few pixels wide. Show its detail enlarged beside the letter.
    const zoom = part && Math.max(part.width, part.height) < (perimeter ? 25 : 17) ? part : undefined
    const iconSize = zoom ? (perimeter ? 32 : 24) : 0
    const halfWidth = ctx.measureText(text).width / 2 + 6 + iconSize / 2
    const halfHeight = zoom ? iconSize / 2 + 3 : perimeter ? 12 : 9
    let target: Point = [x, y]
    if (kind && text === 'A') {
      target = kind === 'attached' ? [Math.min(x, anchor[0] - halfWidth - 7), y] : [x, Math.max(y, anchor[1] + halfHeight + 6)]
    } else if (kind && text === 'B') {
      target = kind === 'attached' ? [x, Math.min(y, anchor[1] - halfHeight - 6)] : [Math.max(x, project([right, 0])[0] + halfWidth + 5), y]
    }
    return { ...placeBox(anchor, halfWidth, halfHeight, [target]), text, zoom, iconSize }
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
    if (kind === 'notch' && dx === 0 && from[0] > 0) {
      const above = Math.min(y1, y2) - halfHeight - 9
      candidates.unshift([anchorX + 2 * halfWidth + 6, above], [anchorX + halfWidth + 9, above])
    }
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
  for (const { x, y, halfWidth, halfHeight, text, zoom, iconSize } of partLabels) {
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
    ctx.fillText(text, x - iconSize / 2, y)
    if (zoom) {
      const { naturalWidth, naturalHeight } = zoom.image
      const ratio = iconSize / Math.max(naturalWidth, naturalHeight)
      const w = naturalWidth * ratio, h = naturalHeight * ratio
      ctx.drawImage(zoom.image, x + halfWidth - (iconSize + w) / 2 - 3, y - h / 2, w, h)
    }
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

function materialSource(name: string, painted = false): SurfaceSource {
  const view = painted ? illustratedSurfaces[name] ?? `view-${name}` : name
  return { src: surfaceUrls[`../../math/media/perimeter-materials/${view}.webp`]!, name, painted }
}

function detailUrl(name: string) {
  if (name.startsWith('/')) return name
  return detailUrls[`../../math/media/geometry-details/${name}.webp`]!
}

function artSources({ type, index, variant }: GeometryStoryProblem['source']): ArtworkSources {
  const situation = geometryProblemSituations[index]!
  const appearance = situation[5]
  const kind = variant === 'combine' ? combinedStoryKind(index) : undefined
  if (kind === 'house') {
    return { kind, surfaces: ['roof', 'cabin-garage', 'cabin-gable'].map(name => materialSource(name, true)), objects: [] }
  }
  if (kind === 'pizzas') {
    const surfaces = ['pizza-basilic', 'pizza-olives'].map(name => ({ name, src: detailUrl(name), painted: true }))
    return { kind, surfaces, objects: [] }
  }
  if (kind === 'track') return { kind, surfaces: [materialSource('grass')], objects: [materialSource('sports-court', true).src] }

  const [base, second] = appearance.surfaces
  const material = areaStoryMaterial(index, variant)
  const areaSrc = material && areaSurfaceUrls[`../../math/media/area-materials/${material}.webp`]
  const texture = areaSrc ? { name: material!, src: areaSrc, painted: false }
    : materialSource(base, !surfaceUrls[`../../math/media/perimeter-materials/${base}.webp`])
  const view = 'objectArt' in appearance ? appearance.objectArt : material && objectViews[material]
  const objectName = geometryStoryObject(index, variant)
  const object = objectName && objectUrls[`../../math/media/geometry-objects/${objectName}.webp`]

  if (kind && 'detail' in appearance) {
    const detail = detailUrl(appearance.detail)
    if (kind === 'hole' || kind === 'notch') {
      // The opening belongs to the negative space. Place the artwork on its two sides.
      return { kind, surfaces: [object ? texture : materialSource('pool', true)], objects: [object, detail] }
    }
    // A rectangular face can be very long. Fit its object independently so it stays in proportion.
    const painted = !object || (kind === 'attached' && 'objectArt' in appearance)
    const main = painted ? materialSource(view ?? base, true) : texture
    const extension = second ? materialSource(second) : texture
    return { kind, surfaces: [main, extension], objects: [painted ? undefined : object, detail] }
  }

  const useArea = material && (type === AREA_STORIES || situation[4] === '' || sharedAreaMaterials.has(material))
  const surface = view ? materialSource(view, true) : useArea ? texture : materialSource(base, Object.hasOwn(illustratedSurfaces, base))
  return { kind, surfaces: [surface], objects: ['objectArt' in appearance ? undefined : object] }
}

async function loadArtwork(sources: ArtworkSources): Promise<Artwork> {
  const [surfaces, objects] = await Promise.all([
    Promise.all(sources.surfaces.map(async surface => ({ ...surface, image: await loadPlanImage(surface.src) }))),
    Promise.all(sources.objects.map(src => src ? loadPlanImage(src) : undefined)),
  ])
  return { kind: sources.kind, surfaces, objects }
}

export function GeometryStoryPlan({ story, mode }: { story: GeometryStoryProblem; mode: PreviewMode }) {
  const { type, index, variant } = story.source
  const area = type === AREA_STORIES
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#6938cc')
  const sources = useMemo(() => artSources({ type, index, variant }), [type, index, variant])
  const [loaded, setLoaded] = useState<{ sources: typeof sources; artwork?: Artwork }>()
  const artwork = loaded?.sources === sources ? loaded.artwork : undefined
  useEffect(() => {
    let active = true
    void loadArtwork(sources).then(
      artwork => { if (active) setLoaded({ sources, artwork }) },
      () => { if (active) setLoaded({ sources }) },
    )
    return () => { active = false }
  }, [sources])
  useLayoutEffect(() => {
    if (figure.current) {
      const styles = getComputedStyle(figure.current)
      const color = styles.getPropertyValue('--theme-color').trim() || styles.getPropertyValue('--purple').trim()
      setStroke(color || (area ? '#252832' : '#6938cc'))
    }
  })
  const view = useMemo(() => artwork && paintPlan(story.plan, stroke, !area, mode, artwork),
    [story.plan, stroke, area, mode, artwork])
  const illustration = area ? areaStoryIllustration(index) : perimeterStoryIllustration(index) ?? story.illustration
  const status = view ? 'ready' : loaded?.sources === sources ? 'failed' : 'pending'
  return <figure className="geometry-story-plan" data-perimeter-scene={!area || undefined} ref={figure}
    data-diagram-source={status}>
    <WorksheetImage className="geometry-story-scene worksheet-diagram-png" src={illustration} alt="" editable={false} applyOverrides={false} />
    {status === 'failed' && <figcaption>Figure cotée indisponible.</figcaption>}
    {view && <img className="geometry-story-diagram worksheet-diagram-png" src={view.src}
      alt={[`Figure cotée pour ${story.title.toLocaleLowerCase('fr')}`, ...view.measurements].join('. ')} />}
  </figure>
}
