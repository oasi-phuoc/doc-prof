import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import {
  AREA_STORIES, areaStoryIllustration, combinedStoryKind, perimeterStoryIllustration,
  type GeometryStoryProblem, type StoryShape, type StorySketch,
} from '@/math/geometry-story-problems'
import { geometryProblemSituations } from '@/math/geometry-problem-situations'
import type { PreviewMode } from '@/math/types'
import './geometry-story-plan.css'

type Point = readonly [number, number]
type Bounds = readonly [Point, Point]
type Appearance = (typeof geometryProblemSituations)[number][5]
type Artwork = {
  images: HTMLImageElement[]
  face: Appearance
  kind?: ReturnType<typeof combinedStoryKind>
}

const faceUrls = import.meta.glob<string>('../../math/media/perimeter-materials/view-*.webp', { eager: true, import: 'default', query: '?url' })
const pizzaUrls = import.meta.glob<string>('../../math/media/geometry-details/pizza-*.webp', { eager: true, import: 'default', query: '?url' })
const faceUrl = (name: string) => faceUrls[`../../math/media/perimeter-materials/view-${name}.webp`]!
const pizzaUrl = (name: string) => pizzaUrls[`../../math/media/geometry-details/pizza-${name}.webp`]!

// The physical edge follows the same path as the dimensioned outline, including cut-outs.
const rims: Record<Appearance['edge'], [string, string, number]> = {
  wood: ['#724123', '#cf935b', .085],
  textile: ['#37211794', '#faf1cef0', .065],
  stone: ['#846c58', '#e2cda8', .11],
  pastry: ['#9d4f20', '#eda959', .15],
  grass: ['#274d21', '#b3bb63', .06],
  ceramic: ['#8d3924', '#e49569', .14],
  gold: ['#75532b', '#eac582', .105],
  chocolate: ['#48150d', '#915235', .08],
  roof: ['#652613', '#c86c3d', .08],
  marking: ['#41423e', '#f6f2dd', .09],
  iron: ['#424243', '#adafb0', .07],
  paper: ['#67381f88', '#fef4d5aa', .045],
}

function drawRim(ctx: CanvasRenderingContext2D, outline: Path2D, edge: Appearance['edge'], size: number) {
  const [dark, light, ratio] = rims[edge]
  const width = size * ratio
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.strokeStyle = dark
  ctx.lineWidth = width
  ctx.stroke(outline)
  if (edge === 'textile') ctx.setLineDash([width * .55, width * .4])
  ctx.strokeStyle = light
  ctx.lineWidth = width * .78
  ctx.stroke(outline)
  ctx.restore()
}

function boundsOf(points: Point[]): Bounds {
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y)
  return [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]]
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

// A bed of plants can be cropped like an aerial photograph. On an object with
// a central emblem, extend only the plain margin instead of stretching the emblem.
const panoramic = new Set([
  'potager', 'massif', 'poulailler', 'cadeau', 'carrot-bed', 'sentier', 'salades', 'strawberries',
  'lavande', 'chocolat', 'jardin-partage', 'pizza', 'pain-plat', 'serre', 'velos', 'tortues', 'petanque',
  'terrasse-cafe', 'terrasse-buvette', 'papier-boulangerie', 'papier-biscuits', 'pique-nique', 'banquette',
])
const preserveCenter = new Set([
  'sports-court', 'set-table', 'autocollant', 'tree-bed', 'bench-area', 'camping-emplacement',
  'lake-boats', 'button-motif', 'museum-card', 'piece-jeu', 'yoga', 'kiosque', 'fanion', 'paillasson', 'parasol',
])

function drawFace(ctx: CanvasRenderingContext2D, image: HTMLImageElement, [[x0, y0], [x1, y1]]: Bounds,
  center: Point, name: string, inset: number) {
  const w = x1 - x0, h = y1 - y0
  const iw = image.naturalWidth, ih = image.naturalHeight
  const fraction = 1 - inset * 2
  if (name === 'stationnement' && (h > 1.4 * w || center[0] < x0 + .4 * w)) {
    // Extend only the empty asphalt and the bay markings, not the car.
    const bay = Math.min(w, center[0] - x0, x1 - center[0], center[1] - y0, y1 - center[1])
    const car = h > 1.4 * w ? 1.15 * w : 1.4 * bay
    const x = center[0] - car / 2, y = center[1] - car / 2
    ctx.drawImage(image, .04 * iw, .05 * ih, .17 * iw, .9 * ih, x0, y0, w, h)
    ctx.fillStyle = '#edede9'
    for (const fraction of [.226, .741]) ctx.fillRect(x + fraction * car, y0, .032 * car, h)
    ctx.drawImage(image, .2 * iw, .035 * ih, .6 * iw, .93 * ih, x + .2 * car, y, .6 * car, car)
    return
  }
  if (panoramic.has(name)) {
    const sw = iw * fraction * Math.min(1, w * 1.15 / h)
    const sh = ih * fraction * Math.min(1, h * 1.15 / w)
    const focus = name === 'poulailler' ? .37 : .5
    ctx.drawImage(image, (iw - sw) / 2, (ih - sh) * focus, sw, sh, x0, y0, w, h)
    return
  }
  if (!preserveCenter.has(name)) {
    ctx.drawImage(image, iw * inset, ih * inset, iw * fraction, ih * fraction, x0, y0, w, h)
    return
  }
  const side = Math.min(w, h)
  const bands = (length: number, middle: number, pixels: number) => {
    const half = Math.min(.37 * length, middle * .78, (length - middle) * .78, .44 * side)
    const dest = [0, middle - half, middle + half, length]
    const src = [inset, .13, .87, 1 - inset].map(k => k * pixels)
    return [0, 1, 2].map(i => ({
      start: src[i]!, size: src[i + 1]! - src[i]!, at: dest[i]!, length: dest[i + 1]! - dest[i]!,
    }))
  }
  const columns = bands(w, center[0] - x0, iw)
  const rows = bands(h, center[1] - y0, ih)
  for (const a of columns) for (const b of rows) {
    ctx.drawImage(image, a.start, b.start, a.size, b.size, x0 + a.at, y0 + b.at, a.length + .25, b.length + .25)
  }
}

function drawTrack(ctx: CanvasRenderingContext2D, left: number, top: number, width: number, height: number) {
  const lane = height * .048
  ctx.save()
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
  mode: PreviewMode, { face, images, kind }: Artwork) {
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

  const shapesOnPage = shapes.map(shape => {
    const outline = new Path2D()
    path(outline, shape)
    return { outline, bounds: boundsOf(shapeBounds(shape).map(project)) }
  })
  const first = shapes[0]!
  const bounds: Bounds = [project([left, top]), project([right, bottom])]
  const [[x0, y0], [x1, y1]] = bounds
  const horizontal = x1 - x0, vertical = y1 - y0
  const object = new Path2D()
  // Treat A and B as a single object. The joint is a guide, never a new physical rim.
  if (kind === 'half' && 'center' in shapes[1]!) {
    const cap = shapes[1]!
    object.moveTo(x0, y0)
    object.arc(...project(cap.center), cap.radius * scale, -Math.PI / 2, Math.PI / 2)
    object.lineTo(x0, y1)
    object.closePath()
  } else if (kind === 'track') {
    object.roundRect(x0, y0, horizontal, vertical, vertical / 2)
  } else if ((kind === 'attached' || kind === 'triangle') && 'points' in first && 'points' in shapes[1]!) {
    const extension = shapes[1]!.points
    const outside = kind === 'triangle' ? [extension[1]!] : extension.slice(0, 3)
    path(object, { points: [first.points[0]!, first.points[1]!, ...outside, first.points[3]!] })
  } else {
    for (const region of shapesOnPage) object.addPath(region.outline)
  }

  ctx.save()
  ctx.clip(object, 'evenodd')
  if (kind === 'house') {
    shapesOnPage.forEach(({ bounds: [[x, y], [u, v]], outline }, index) => {
      const w = u - x, h = v - y
      ctx.save()
      ctx.clip(outline)
      const shape = shapes[index]!
      if (index === 2 && 'points' in shape) {
        // Align the apex of the real gable with the measured apex, keeping its base fixed.
        const shift = project(shape.points[2]!)[0] - (x + w * .443)
        ctx.translate(x + shift, y)
        ctx.transform(1, 0, -shift / h, 1, 0, 0)
        ctx.drawImage(images[index]!, 0, 0, w, h)
      } else {
        ctx.drawImage(images[index]!, x, y, w, h)
      }
      ctx.restore()
    })
  } else if (kind === 'pizzas' || (face.objectArt === 'pizza' && 'center' in first)) {
    shapes.forEach((shape, index) => {
      if (!('center' in shape)) return
      const [x, y] = project(shape.center)
      const r = shape.radius * scale
      ctx.drawImage(images[index]!, x - r, y - r, r * 2, r * 2)
    })
  } else {
    // Keep the printed building clear of the central opening in the museum ticket.
    const center: Point = kind === 'hole' && face.objectArt === 'museum-card'
      ? [x0 + .77 * horizontal, (y0 + y1) / 2]
      : kind ? [(x0 + x1) / 2, (y0 + y1) / 2] : project(shapeCenter(first))
    const rectangular = 'points' in first && first.points.length === 4 &&
      first.points.every(([x, y]) => (x === left || x === right) && (y === top || y === bottom))
    const size = Math.min(horizontal, vertical)
    const inset = face.objectArt === 'plateau' || face.objectArt === 'ponton' ? 0 : rectangular ? .012 : .045
    ctx.save()
    if (face.objectArt === 'stationnement' && horizontal > 1.5 * vertical) {
      ctx.translate(x1, y0)
      ctx.rotate(Math.PI / 2)
      drawFace(ctx, images[0]!, [[0, 0], [vertical, horizontal]], [vertical / 2, horizontal / 2], face.objectArt, inset)
    } else {
      // Turn edge details towards the intact side of a cut-out, before clipping.
      if ((face.objectArt === 'pool' || face.objectArt === 'ponton' || face.objectArt === 'compost')
        && (kind === 'triangle' || kind === 'half' || ('points' in first && first.points.length === 3))) {
        ctx.translate(x0 + x1, 0)
        ctx.scale(-1, 1)
      }
      if (face.objectArt === 'bureau' && kind === 'notch') {
        ctx.translate(0, y0 + y1)
        ctx.scale(1, -1)
      }
      drawFace(ctx, images[0]!, bounds, center, face.objectArt, inset)
    }
    ctx.restore()
    // The detachable stub belongs to the ticket and follows its left edge.
    if (face.objectArt === 'museum-card') {
      ctx.save()
      ctx.fillStyle = '#307a90'
      ctx.fillRect(x0, y0, .105 * horizontal, vertical)
      ctx.setLineDash([2, 2])
      ctx.lineWidth = Math.min(1.8, size * .02)
      ctx.strokeStyle = '#755d40'
      ctx.beginPath()
      ctx.moveTo(x0 + horizontal * .14, y0)
      ctx.lineTo(x0 + horizontal * .14, y1)
      ctx.stroke()
      ctx.restore()
    }
    if (kind === 'track') drawTrack(ctx, x0, y0, horizontal, vertical)
    else drawRim(ctx, object, face.edge, size)
  }
  ctx.restore()

  // Draw the mathematical outline and dimensions last, irrespective of the illustration.
  const hole = shapes.find(shape => shape.hole)
  const maxStroke = hole && 'radius' in hole ? hole.radius * scale * .42 : Infinity
  ctx.lineJoin = 'round'
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = Math.min(perimeter ? 6 : 3.8, maxStroke)
  ctx.stroke(object)
  ctx.strokeStyle = ink
  ctx.lineWidth = Math.min(perimeter ? 3.8 : 2.3, ctx.lineWidth * .65)
  ctx.stroke(object)

  function line(context: CanvasRenderingContext2D, a: Point, b: Point) {
    context.beginPath()
    context.moveTo(...project(a))
    context.lineTo(...project(b))
    context.stroke()
  }
  ctx.setLineDash(perimeter ? [6, 4] : [4, 3])
  ctx.strokeStyle = perimeter ? '#24212c' : '#354451'
  ctx.lineWidth = perimeter ? 2.4 : 1.35
  for (const [a, b] of [...(guides ?? []), ...(seams ?? [])]) {
    ctx.save()
    ctx.setLineDash([])
    ctx.strokeStyle = '#ffffffcb'
    ctx.lineWidth += perimeter ? 1.6 : 1
    line(ctx, a, b)
    ctx.restore()
    line(ctx, a, b)
  }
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
  const partLabels = labels?.map(({ at, text, preferred = at }) => {
    const anchor = project(at)
    const [x, y] = project(preferred)
    const halfWidth = ctx.measureText(text).width / 2 + 6
    const halfHeight = perimeter ? 12 : 9
    let target: Point = [x, y]
    if (kind && text === 'A') {
      target = kind === 'attached' ? [Math.min(x, anchor[0] - halfWidth - 7), y] : [x, Math.max(y, anchor[1] + halfHeight + 6)]
    } else if (kind && text === 'B') {
      target = kind === 'attached' ? [x, Math.min(y, anchor[1] - halfHeight - 6)] : [Math.max(x, project([right, 0])[0] + halfWidth + 5), y]
    }
    return { ...placeBox(anchor, halfWidth, halfHeight, [target]), text }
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
    if ('center' in first && !first.half && !kind && guide) {
      candidates.unshift([x2 + halfWidth + 4, y1 - halfHeight - 5])
    }
    if (kind === 'hole' && guide) {
      candidates.unshift([anchorX, bounds[1][1] + halfHeight + 7])
    }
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
  for (const { x, y, halfWidth, halfHeight, text } of partLabels) {
    ctx.beginPath()
    ctx.roundRect(x - halfWidth, y - halfHeight, 2 * halfWidth, 2 * halfHeight, halfHeight)
    ctx.fillStyle = '#202b35'
    ctx.fill()
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1.25
    ctx.stroke()
    ctx.fillStyle = '#fff'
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

async function loadArtwork({ index, variant }: Pick<GeometryStoryProblem['source'], 'index' | 'variant'>): Promise<Artwork> {
  const face = geometryProblemSituations[index]![5]
  const kind = variant === 'combine' ? combinedStoryKind(index) : undefined
  let urls: string[]
  if (kind === 'house') urls = ['roof', 'cabin-garage', 'cabin-gable'].map(faceUrl)
  else if (kind === 'pizzas') urls = ['basilic', 'olives'].map(pizzaUrl)
  else if (face.objectArt === 'pizza' && (variant === 'disque' || variant === 'demi-disque')) urls = [pizzaUrl('basilic')]
  else urls = [faceUrl(face.objectArt)]
  const images = await Promise.all(urls.map(loadPlanImage))
  return { face, kind, images }
}

export function GeometryStoryPlan({ story, mode }: { story: GeometryStoryProblem; mode: PreviewMode }) {
  const { type, index, variant } = story.source
  const area = type === AREA_STORIES
  const figure = useRef<HTMLElement>(null)
  const [stroke, setStroke] = useState('#6938cc')
  const sources = useMemo(() => ({ index, variant }), [index, variant])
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
