import { fmt } from './column-arith'
import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { pythagorasLength, triangleCheck, type PythagorasPractice, type TriangleLabels, type TriangleSides } from './pythagoras'

type Point = readonly [number, number]
type Vertices = readonly [Point, Point, Point]
type Illustration = Omit<MeasurementWorkshop, 'questions'>
type DiagramOptions = { right: boolean; reveal?: boolean; dimensions?: readonly [string, string, string]; labelVertices?: boolean }

const ink = '#30455a'
const purpleFill = '#e8dcf4'
const blueFill = '#c9dcea'
const greenFill = '#d7e4b7'
const coralFill = '#f4cdb6'

const plus = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]]
const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]]
const times = ([x, y]: Point, scale: number): Point => [x * scale, y * scale]
const unit = (p: Point) => times(p, 1 / Math.hypot(...p))
const middle = (a: Point, b: Point): Point => times(plus(a, b), .5)
const dotProduct = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1]
const label = (at: Point, text: string): DrawingMark => ({ kind: 'text', at, text })
const line = (points: Point[], options: { dashed?: boolean; solution?: boolean; emphasis?: boolean } = {}): DrawingMark =>
  ({ kind: 'line', points, ...options })
const polygon = (points: Point[], fill = 'none'): DrawingMark => ({ kind: 'polygon', points, fill })
const dot = (at: Point): DrawingMark => ({ kind: 'circle', at, radius: .72, fill: ink })
const parts = ([p, q, r]: Vertices) => [[p, q, r], [p, r, q], [q, r, p]] as const

function outwardNormal(a: Point, b: Point, interior: Point): Point {
  const [x, y] = unit(minus(b, a))
  const normal: Point = [-y, x]
  return dotProduct(normal, minus(interior, a)) > 0 ? times(normal, -1) : normal
}

function rectangle(x: number, y: number, w: number, h: number, fill: string) {
  return polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill)
}

function rightMarker([p, q, r]: Vertices, solution = false) {
  const u = times(unit(minus(q, p)), 4.1)
  const v = times(unit(minus(r, p)), 4.1)
  return line([plus(p, u), plus(plus(p, u), v), plus(p, v)], { solution, emphasis: true })
}

function fittedDrawing(points: readonly Point[], width: number, height: number, paddingX: number, paddingY: number) {
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y)
  const left = Math.min(...xs), top = Math.min(...ys)
  const w = Math.max(...xs) - left, h = Math.max(...ys) - top
  const scale = Math.min((width - 2 * paddingX) / w, (height - 2 * paddingY) / h)
  return ([x, y]: Point): Point => [((width - scale * w) / 2) + (x - left) * scale, ((height - scale * h) / 2) + (y - top) * scale]
}

export function namedTriangle(a: number, b: number, turn: number, names: TriangleLabels, options: DiagramOptions, longest?: number): Illustration {
  const width = 108, height = 60
  const angle = turn * Math.PI / 180
  const cos = Math.cos(angle), sin = Math.sin(angle)
  const ratio = Math.min(2.8, Math.max(.4, b / a))
  // Le rapport affiché garde de la place pour les annotations des triangles très allongés.
  const opposite = longest == null ? 0 : Math.max(-.84, Math.min(.84, (a ** 2 + b ** 2 - longest ** 2) / (2 * a * b)))
  const rotate = ([x, y]: Point): Point => [x * cos - y * sin, x * sin + y * cos]
  const raw = [[0, 0], rotate([1, 0]), rotate([ratio * opposite, -ratio * Math.sqrt(1 - opposite ** 2)])] as const
  const fit = fittedDrawing(raw, width, height, 19, 11)
  const points: Vertices = [fit(raw[0]), fit(raw[1]), fit(raw[2])]
  const [p, q, r] = points
  const centre = times(plus(plus(p, q), r), 1 / 3)
  return {
    width, height, marks: [
      polygon([p, q, r], '#f8f5fb'),
      ...(options.right ? [rightMarker(points)] : []),
      ...(options.reveal ? [line([q, r], { solution: true }), ...(!options.right ? [rightMarker(points, true)] : [])] : []),
      ...points.flatMap((point, i) => options.labelVertices === false ? [] : [
        dot(point), label(plus(plus(point, times(unit(minus(point, centre)), 5.1)), [0, 1.2]), names[i]!),
      ]),
      ...parts(points).flatMap(([start, end, off], i) => options.dimensions?.[i] ? [
        label(plus(plus(middle(start, end), times(outwardNormal(start, end, off), 5)), [0, 1.2]), options.dimensions[i]!),
      ] : []),
    ],
  }
}

export const sidesInCm = (sides: TriangleSides): [string, string, string] =>
  [`${fmt(sides[0])} cm`, `${fmt(sides[1])} cm`, `${fmt(sides[2])} cm`]

export function areaSquares(sides: TriangleSides, areas = false): Illustration {
  const [a, b] = sides
  const triangle: Vertices = [[0, 0], [a, 0], [0, -b]]
  const squares = parts(triangle).map(([start, end, off]) => {
    const depth = times(outwardNormal(start, end, off), Math.hypot(...minus(end, start)))
    return { points: [start, end, plus(end, depth), plus(start, depth)], centre: plus(middle(start, end), times(depth, .5)) }
  })
  const width = 104, height = 77
  const fit = fittedDrawing(squares.flatMap(({ points }) => points), width, height, 5, 4)
  const fittedTriangle: Vertices = [fit(triangle[0]), fit(triangle[1]), fit(triangle[2])]
  const color = [blueFill, greenFill, purpleFill]
  return { width, height, marks: [
    ...squares.flatMap(({ points, centre }, i) => [
      polygon(points.map(fit), color[i]),
      label(plus(fit(centre), [0, 1]), areas ? `${fmt(sides[i]! ** 2)} cm²` : ['A', 'B', 'C'][i]!),
    ]),
    polygon([...fittedTriangle], 'white'),
    rightMarker(fittedTriangle),
    ...parts(fittedTriangle).map(([p, q, r], i) => label(
      plus(plus(middle(p, q), times(outwardNormal(p, q, r), 3.2)), [0, 1.1]), `${fmt(sides[i]!)} cm`)),
  ] }
}

export function pythagorasGrid(item: Extract<PythagorasPractice, { kind: 'grid' }>): Illustration {
  const { columns, rows, flip } = item
  const step = 6, width = 112, height = 65
  const left = 55 - columns * step / 2
  const top = (height - rows * step) / 2
  const bottom = top + rows * step
  const right = left + columns * step
  const start: Point = [left, flip ? top : bottom]
  const end: Point = [right, flip ? bottom : top]
  const elbow: Point = [right, start[1]]
  const corner: Vertices = [elbow, start, end]
  const yOffset = flip ? -2.7 : 4.4
  return {
    width, height,
    grid: { step, x: left % step, y: top % step },
    marks: [
      line([start, end], { emphasis: true }),
      line([start, elbow, end], { dashed: true, solution: true }),
      rightMarker(corner, true), dot(start), dot(end),
      label(plus(start, [-3.2, yOffset]), 'A'), label(plus(end, [3.2, -yOffset + 1.2]), 'B'),
    ],
  }
}

export function pythagorasScene(item: Extract<PythagorasPractice, { kind: 'context' }>): Illustration {
  const { scene, a, given, missing } = item
  const height = 58, width = 116
  const bottom = 46
  const other = missing === 'leg' ? pythagorasLength(item).value : given
  const ratio = Math.max(scene === 'ramp' ? .16 : .30, Math.min(2.2, other / a))
  const span = Math.min(59, 29 / ratio)
  const x = (width - span) / 2
  const p: Point = [x, bottom], q: Point = [x + span, bottom], r: Point = [x, bottom - span * ratio]
  const ground = line([[x - 11, bottom], [q[0] + 13, bottom]])
  const diagonal = line([r, q], { emphasis: true })
  const known = `${fmt(given)} m`
  const marks: DrawingMark[] = []
  switch (scene) {
    case 'ladder': {
      const [dx, dy] = times(outwardNormal(r, q, p), 2.2)
      marks.push(rectangle(x - 6, r[1] - 6, 6, bottom - r[1] + 6, blueFill), ground,
        line([plus(r, [dx, dy]), plus(q, [dx, dy])]), line([plus(r, [-dx, -dy]), plus(q, [-dx, -dy])]),
        ...Array.from({ length: 7 }, (_, i) => {
          const point = plus(r, times(minus(q, r), (i + 1) / 8))
          return line([plus(point, [dx, dy]), plus(point, [-dx, -dy])])
        }))
      break
    }
    case 'room':
      marks.push(rectangle(x, r[1], span, span * ratio, greenFill), line([r, q], { dashed: true, emphasis: true }))
      break
    case 'ramp':
      marks.push(rectangle(x - 15, r[1], 15, span * ratio, coralFill), ground,
        polygon([p, q, r], blueFill), diagonal)
      break
    case 'mast':
      marks.push(rectangle(x - 2, r[1], 2, span * ratio, blueFill), ground, diagonal, dot(q))
      break
  }
  return { width, height, marks: [
    ...marks,
    rightMarker([p, q, r]),
    label(plus(middle(p, q), [0, 6]), `${fmt(a)} m`),
    label(plus(middle(p, r), [-7, 1]), missing === 'leg' ? '?' : known),
    label(plus(plus(middle(r, q), times(outwardNormal(r, q, p), 5.6)), [0, 1]), missing === 'hypotenuse' ? '?' : known),
  ] }
}

export function pythagorasDrawing(item: PythagorasPractice, reveal = true): MeasurementWorkshop {
  let illustration: Illustration
  switch (item.kind) {
    case 'identify':
    case 'equation':
      illustration = namedTriangle(item.a, item.b, item.turn, item.labels, { right: true, reveal })
      break
    case 'squares':
      illustration = areaSquares(item.sides)
      break
    case 'check':
      illustration = namedTriangle(item.sides[0], item.sides[1], item.turn, item.labels,
        { right: false, reveal: reveal && triangleCheck(item.sides).right, dimensions: sidesInCm(item.sides) }, item.sides[2])
      break
    case 'length': {
      const length = pythagorasLength(item)
      const hypotenuse = item.missing === 'hypotenuse'
      illustration = namedTriangle(item.a, hypotenuse ? item.given : length.value, item.turn, item.labels, {
        right: true, dimensions: [`${fmt(item.a)} cm`, hypotenuse ? `${fmt(item.given)} cm` : '?',
          hypotenuse ? '?' : `${fmt(item.given)} cm`],
      })
      break
    }
    case 'grid':
      illustration = pythagorasGrid(item)
      break
    case 'context':
      illustration = pythagorasScene(item)
      break
  }
  return { ...illustration, questions: [] }
}

export function pythagorasDiagramAlt(item: PythagorasPractice): string {
  switch (item.kind) {
    case 'squares':
      return `Trois carrés A, B et C ont respectivement pour côtés ${sidesInCm(item.sides).join(', ')}.`
    case 'grid':
      return `Sur le quadrillage, B est à ${item.columns} cases à droite de A et à ${item.rows} cases ${item.flip ? 'plus bas' : 'plus haut'}.`
    case 'length': {
      const [p, q, r] = item.labels
      return item.missing === 'hypotenuse'
        ? `Triangle ${p}${q}${r} rectangle en ${p}. ${p}${q} mesure ${fmt(item.a)} cm et ${p}${r} mesure ${fmt(item.given)} cm.`
        : `Triangle ${p}${q}${r} rectangle en ${p}. ${p}${q} mesure ${fmt(item.a)} cm et ${q}${r} mesure ${fmt(item.given)} cm.`
    }
    case 'check': {
      const [p, q, r] = item.labels
      const [a, b, c] = sidesInCm(item.sides)
      return `Triangle ${p}${q}${r} avec ${p}${q} de ${a}, ${p}${r} de ${b} et ${q}${r} de ${c}.`
    }
    case 'context':
      return `Le schéma montre un triangle rectangle avec une base de ${fmt(item.a)} m et ${item.missing === 'leg' ? 'un côté oblique' : 'une hauteur'} de ${fmt(item.given)} m.`
    default:
      return `Le triangle ${item.labels.join('')} porte un petit carré en ${item.labels[0]}.`
  }
}

export const pythagorasGlossaryDiagrams: Readonly<Record<string, MeasurementWorkshop>> = {
  'pythagore/theoreme': { ...areaSquares([3, 4, 5]), questions: [] },
  'pythagore/reciproque': { ...namedTriangle(3, 4, 40, ['A', 'B', 'C'],
    { right: true, dimensions: sidesInCm([3, 4, 5]) }), questions: [] },
}
