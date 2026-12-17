import type { CompositeLabel, CompositeRight, CompositeScene } from './types'

type Point = readonly [number, number]
const fmt = (n: number) => String(Math.round(n * 1000) / 1000).replace('.', ',')
const families = ['Escalier', 'Rectangle avec encoche', 'Rectangle avec avancée',
  'Rectangle et demi-cercle', 'Angle arrondi', 'Découpe en demi-cercle', 'Deux demi-cercles']

// Keep the existing 113 positions in the question selector. Each family has
// several constructions, reflected horizontally and vertically, with upright labels.
export const compositeContourBank = Array.from({ length: 113 }, (_, index) => {
  const mode = index % families.length
  const version = Math.floor(index / families.length)
  return { mode, version, name: families[mode] + ' · ' + (version + 1) }
})

export function widthLabel(text: string, left: number, right: number, edge: number, line: number): CompositeLabel {
  return { x: (left + right) / 2, y: line + Math.sign(line - edge) * 18, text,
    dimension: { left, right, edge, line } }
}

export function buildCompositeContour(index: number, width: number, height: number, stepEnds?: readonly number[]) {
  const { mode, version } = compositeContourBank[index]!
  const mirror = Boolean(version & 1), flip = Boolean(version & 2)
  const style = Math.floor(version / 4)
  const X = (x: number) => mirror ? 260 - x : x
  const Y = (y: number) => flip ? 190 - y : y
  const point = (x: number, y: number) => X(x) + ' ' + Y(y)
  const move = (x: number, y: number) => 'M ' + point(x, y)
  const line = (x: number, y: number) => ' L ' + point(x, y)
  const arc = (r: number, x: number, y: number, outward = true) =>
    ` A ${r} ${r} 0 0 ${outward === (mirror === flip) ? 1 : 0} ${point(x, y)}`
  const rights: CompositeRight[] = []
  const helpers: NonNullable<CompositeScene['helpers']> = []
  const labels: CompositeLabel[] = []
  const label = (x: number, y: number, value: number, side = 0) => {
    const direction = mirror ? -side : side
    labels.push({ x: X(x), y: Y(y), text: fmt(value) + ' cm',
      anchor: direction === 0 ? 'middle' : direction > 0 ? 'start' : 'end' })
  }
  const corner = (x: number, y: number, dx: number, dy: number) =>
    rights.push({ x: X(x), y: Y(y), ax: mirror ? -dx : dx, ay: 0, bx: 0, by: flip ? -dy : dy })
  const guide = (a: Point, b: Point) => helpers.push({ d: move(...a) + line(...b), dashed: true })
  const left = 36, right = 224, span = right - left
  const top = mode === 3 ? 15 : mode === 6 ? 55 : 35
  const bottom = mode === 3 ? 112 : mode === 6 ? 135 : 155
  const half = (top + bottom) / 2
  const base = `2 × (${fmt(width)} + ${fmt(height)})`
  const perimeter = 2 * (width + height)
  let calc = base, value = perimeter
  let outline = move(left, top)
  if (mode !== 6) {
    if (mode === 3 || mode === 5) labels.push(widthLabel(fmt(width) + ' cm', left, right, Y(top), Y(top - 15)))
    else label(130, top - 24, width)
    corner(left, top, 1, 1)
    corner(right, top, -1, 1)
    outline += line(right, top)
  }

  if (mode === 0) {
    // Along any descending staircase the horizontal lengths add up to the
    // full width and the vertical ones to the full height.
    const count = stepEnds?.length ?? style + 2
    const stepX = (i: number) => right - span * (stepEnds?.[i - 1] ?? i / count)
    label(left - 14, half, height, -1)
    for (let i = 1; i <= count; i++) {
      const x = stepX(i - 1)
      const y = top + (bottom - top) * i / count
      outline += line(x, y) + line(stepX(i), y)
      corner(x, y, -1, -1)
    }
    corner(left, bottom, 1, -1)
  } else if (mode === 1 || mode === 2) {
    const inward = mode === 1
    const edge = inward ? bottom : 105
    const inner = inward ? 96 : bottom
    const a = left + [24, 35, 48, 25][style]!
    const b = right - [62, 43, 20, 28][style]!
    const depth = Math.min(height * .8, Math.max(height * .2, Math.round(height * (.3 + .1 * style) * 10) / 10))
    outline += line(right, edge) + line(b, edge) + line(b, inner) + line(a, inner) + line(a, edge) + line(left, edge)
    guide([a, edge], [b, edge])
    corner(left, edge, 1, -1)
    corner(right, edge, -1, -1)
    corner(a, inner, 1, inward ? 1 : -1)
    corner(b, inner, -1, inward ? 1 : -1)
    label(right + 14, (top + edge) / 2, height, 1)
    if (inward) label((a + b) / 2, (edge + inner) / 2, depth)
    else label(b + 14, (edge + inner) / 2, depth, 1)
    calc += ` + 2 × ${fmt(depth)}`
    value += 2 * depth
  } else if (mode === 4) {
    const r = [40, 55, 70, 85][style]!
    const radius = Math.min(width / 2, height / 2, Math.max(.1, Math.round(height * (.25 + .08 * style) * 10) / 10))
    outline += line(right, bottom - r) + arc(r, right - r, bottom) + line(left, bottom)
    guide([right - r, bottom], [right - r, bottom - r])
    guide([right - r, bottom - r], [right, bottom - r])
    corner(right - r, bottom - r, 1, 1)
    corner(left, bottom, 1, -1)
    label(left - 14, half, height, -1)
    label(right + 14, bottom - r, radius, 1)
    calc += ` − 2 × ${fmt(radius)} + 3,14 × ${fmt(radius)} ÷ 2`
    value += (3.14 / 2 - 2) * radius
  } else {
    const double = mode === 6
    const free = [82, 99, 70, 58][style]!
    const diameter = double ? span / 2 : span - free
    const rest = double ? width / 2 : Math.min(width * .8, Math.max(width * .2, Math.round(width * free / span * 10) / 10))
    if (double) {
      const start = style % 2 === 0 ? left : 130
      outline += line(start, top) + arc(diameter / 2, start + diameter, top, style < 2) + line(right, top)
      guide([start, top], [start + diameter, top])
      labels.push(widthLabel(fmt(width) + ' cm', left, right, Y(top), Y(-4)))
      label(start === left ? 177 : 83, top - 22, rest)
      corner(left, top, 1, 1)
      corner(right, top, -1, 1)
    }
    outline += line(right, bottom) + line(left + diameter, bottom) + arc(diameter / 2, left, bottom, mode !== 5)
    guide([left, bottom], [left + diameter, bottom])
    corner(left, bottom, 1, -1)
    corner(right, bottom, -1, -1)
    label(right + 14, half, height, 1)
    label((left + diameter + right) / 2, bottom + 23, rest)
    const count = double ? 2 : 1
    calc = double
      ? `2 × (${fmt(height)} + ${fmt(rest)}) + 3,14 × ${fmt(rest)}`
      : `${fmt(width)} + 2 × ${fmt(height)} + ${fmt(rest)} + 3,14 × (${fmt(width)} − ${fmt(rest)}) ÷ 2`
    value += count * (width - rest) * (3.14 / 2 - 1)
  }
  return { scene: { outline: outline + ' Z', labels, rights, helpers }, calc, value, usesPi: mode >= 3 }
}
