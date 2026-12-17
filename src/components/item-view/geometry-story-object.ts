import type { geometryProblemSituations } from '@/math/geometry-problem-situations'
import type { StoryShape } from '@/math/geometry-story-problems'

type Appearance = (typeof geometryProblemSituations)[number][5]
type Point = readonly [number, number]
type Bounds = readonly [Point, Point]
type Project = (p: Point) => Point

// The garden pond was illustrated as a trapezoid. Its four physical coping
// corners (and the other two transparent drawings) define the artwork extents.
const extents: Partial<Record<Appearance['objectArt'], [number, number, number, number, number]>> = {
  bassin: [17 / 1536, 249 / 1024, 1514 / 1536, 798 / 1024, 408 / 1536],
  pool: [.077, .078, .92, .92, 0],
  'terrasse-buvette': [.061, .061, .939, .941, 0],
}

// Large central details need to keep their proportions on long objects.
// The plain material near each end absorbs the additional length.
const centredDetails = new Set([
  'terrasse-cafe', 'fete', 'sports-court', 'button-motif', 'tree-bed', 'paillasson', 'parasol',
  'yoga', 'piece-jeu', 'velvet', 'bench-area', 'petanque', 'support-basilic', 'stationnement',
  'liege', 'clapier', 'terrain-cabane', 'poulailler', 'kermesse', 'camping-emplacement', 'velos',
  'parcours-chien', 'tortues', 'refuge', 'exposition', 'club', 'compost', 'lake-boats',
  'museum-card', 'carnet-cuir', 'etiquette-panier', 'etiquette-enveloppe', 'fanion', 'tapis-chien', 'patinoire', 'voile-miniature',
])

// Preserve both the central motif and the thickness of a real outer frame.
// Only the plain band between them stretches. A hole shifts the motif to
// one side of the opening, while the frame still reaches both ends.
function materialAxis(value: number, stretch: number, focus = .5) {
  const t = value - focus
  const distance = Math.abs(t)
  const length = t < 0 ? focus : 1 - focus
  if (length * stretch <= .5) return .5 + t * .5 / length
  const core = .41 / stretch
  const rim = length - .045 / stretch
  const mapped = distance <= core ? distance * stretch
    : distance >= rim ? .5 - (length - distance) * stretch
      : .41 + .045 * (distance - core) / (rim - core)
  return .5 + Math.sign(t) * mapped
}

// For a polygon, the greatest signed distance from the centre towards
// any edge is 1 exactly on its boundary. Use that distance to carry the
// outer frame of the drawing onto the actual sides, even when they slope.
function boundaryRatio(shape: StoryShape, project: Project, [[x, y], [right, bottom]]: Bounds) {
  if ('center' in shape) {
    if (!shape.half) return (u: number, v: number) => Math.hypot(u, v) * 2
    // Ray from the centre of the half-disc's bounding box. It meets
    // either the straight diameter or the circular part of the edge.
    return (u: number, v: number) => {
      const a = shape.half === 'right' ? -u : v
      const b = shape.half === 'right' ? v : u
      return Math.max(2 * a, (Math.sqrt(a * a + 3 * b * b) - .5 * a) / .75)
    }
  }
  const points = shape.points.map(p => {
    const [px, py] = project(p)
    return [(px - x) / (right - x) - .5, (py - y) / (bottom - y) - .5] as const
  })
  const normals = points.map(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length]!
    const d = ax * by - ay * bx
    return [(by - ay) / d, (ax - bx) / d] as const
  })
  return (u: number, v: number) => {
    let ratio = 0
    for (const [a, b] of normals) ratio = Math.max(ratio, a * u + b * v)
    return ratio
  }
}

// A flat elevation, evaluated for the dimensions of this particular question.
// Keep the original edge on every side. A simple rectangular crop would lose
// the coping, bindings, crust or wooden frame on non-rectangular figures.
export function drawStoryObject(ctx: CanvasRenderingContext2D, image: HTMLImageElement, face: Appearance,
  shape: StoryShape, bounds: Bounds, project: Project, compound: boolean, opening = 0) {
  const [[x, y], [right, bottom]] = bounds
  const w = right - x, h = bottom - y
  const name = face.objectArt
  const [l, t, r, b, inset] = extents[name] ?? [0, 0, 1, 1, 0]
  const { naturalWidth: iw, naturalHeight: ih } = image
  const centre = centredDetails.has(name)
  const corners = !compound && 'points' in shape ? shape.points.map(project) : []
  const rectangular = compound || (corners.length === 4 && corners.every(([px, py]) =>
    (px === x || px === right) && (py === y || py === bottom)))
  const wide = w / h
  if (rectangular && name !== 'soucoupe' && !inset && (!centre || (!opening && Math.abs(wide - 1) < .08))) {
    ctx.drawImage(image, l * iw, t * ih, (r - l) * iw, (b - t) * ih, x, y, w, h)
    return
  }

  // Trapezoids and parallelograms have corresponding top and bottom edges.
  // Map every horizontal section between the two real ends of the object.
  const parallel = corners.length === 4 && corners[0]![1] === corners[1]![1] && corners[2]![1] === corners[3]![1]
  const triangle = corners.length === 3
  const ratio = rectangular || parallel || triangle ? undefined : boundaryRatio(shape, project, bounds)
  const source = document.createElement('canvas')
  source.width = iw
  source.height = ih
  const sourceCtx = source.getContext('2d')!
  sourceCtx.drawImage(image, 0, 0)
  const pixels = sourceCtx.getImageData(0, 0, iw, ih).data
  const output = document.createElement('canvas')
  const cols = output.width = Math.max(1, Math.ceil(3 * w))
  const rows = output.height = Math.max(1, Math.ceil(3 * h))
  const buffer = output.getContext('2d')!
  const frame = buffer.createImageData(cols, rows)
  const target = new Uint32Array(frame.data.buffer)
  const colors = new Uint32Array(pixels.buffer)
  // Centre the motif in the largest legible part of the figure. On a
  // parallelogram the ends are oblique, but the chairs are still round.
  const focus = triangle ? .29 : .5
  const focusWidth = opening ? (1 - opening) / 2 : triangle ? .55 : parallel ? 1 - Math.abs(corners[3]![0] - corners[0]![0]) / w : 1
  const motif = Math.max(.01, Math.min(w * focusWidth, h * (triangle ? .55 : 1)))
  const stretchX = w / motif, stretchY = h / motif
  for (let j = 0; j < rows; j++) {
    const fy = (j + .5) / rows
    let start = 0, end = 1
    if (parallel && !rectangular) {
      const [bl, br, tr, tl] = corners as [Point, Point, Point, Point]
      start = ((1 - fy) * tl[0] + fy * bl[0] - x) / w
      end = ((1 - fy) * tr[0] + fy * br[0] - x) / w
    }
    for (let i = 0; i < cols; i++) {
      const fx = (i + .5) / cols
      let u = (fx - start) / (end - start), v = fy
      if (!centre && triangle) {
        // Split the diagonal of a right triangle at its midpoint. Map the
        // two halves of the square to these triangles without losing a corner.
        u = fx + Math.min(fx, fy)
        v = fy + Math.min(fx, fy)
      } else if (!centre && ratio) {
        const a = fx - .5, d = fy - .5
        const k = Math.min(1, ratio(a, d))
        const distance = Math.max(Math.abs(a), Math.abs(d))
        const scale = distance ? 1 + k * k * (k / (2 * distance) - 1) : 1
        u = .5 + a * scale
        v = .5 + d * scale
      }
      if (centre) {
        const a = fx - focus, b = fy - focus
        const distance = Math.max(Math.abs(a * stretchX), Math.abs(b * stretchY))
        const edgeRatio = triangle ? Math.max(-a / focus, -b / focus, (a + b) / (1 - 2 * focus))
          : parallel ? Math.max(Math.abs(2 * u - 1), Math.abs(2 * v - 1))
            : ratio ? ratio(a, b) : Math.max(Math.abs(2 * a), Math.abs(2 * b))
        if (rectangular) {
          u = materialAxis(fx, stretchX, opening ? focusWidth / 2 : .5)
          v = materialAxis(fy, stretchY)
        } else {
          // Keep the centre undistorted, mapping the corners at the end of each ray.
          const radius = edgeRatio > 0 ? distance / edgeRatio : .5
          const core = Math.min(.44, .83 * radius)
          const z = distance <= core ? 1 : (core + (.5 - core) * (distance - core) / (radius - core)) / distance
          u = .5 + a * stretchX * z
          v = .5 + b * stretchY * z
        }
      }
      u = Math.max(0, Math.min(1, u))
      v = Math.max(0, Math.min(1, v))
      if (name === 'soucoupe') {
        // The saucer is circular in the source. Its clay lip must form the
        // complete outside edge even for a square or triangular saucer.
        const a = u - .5, d = v - .5
        const scale = .97 * Math.max(Math.abs(a), Math.abs(d)) / (Math.hypot(a, d) || 1)
        u = .5 + a * scale
        v = .5 + d * scale
      }
      const edge = inset * (1 - v)
      const ix = Math.round((l + edge + (r - l - 2 * edge) * u) * (iw - 1))
      const iy = Math.round((t + (b - t) * v) * (ih - 1))
      target[j * cols + i] = colors[iy * iw + ix]!
    }
  }
  buffer.putImageData(frame, 0, 0)
  ctx.drawImage(output, x, y, w, h)
  source.width = output.width = 0
}
