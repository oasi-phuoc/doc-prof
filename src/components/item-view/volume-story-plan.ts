import type { VolumePlan } from '@/math/volume-story-problems'
import anchors from './volume-story-anchors.json'

// Les points sont relevés sur chaque image dans un repère de 300 × 300.
// Après les limites du sujet viennent les extrémités des arêtes ou les centres des bases.
// Les proportions du dessin restent celles de l’objet, même si l’enseignant change les valeurs.
type Point = [number, number]
const positions: Record<string, number[]> = anchors

export function paintVolumePlan(plan: VolumePlan, image: HTMLImageElement, color: string) {
  const name = plan.object.split('/').pop()!.replace(/\.webp$/, '')
  const points = positions[name]
  if (!points) return
  const [x0, y0, x1, y1, a, b, c, d, inset = 0] = points
  const canvas = document.createElement('canvas')
  const width = 368, height = 216, resolution = 3
  canvas.width = width * resolution
  canvas.height = height * resolution
  const ctx = canvas.getContext('2d')!
  ctx.scale(resolution, resolution)
  const { solid, measures } = plan
  const round = solid === 'boule'
  const baseAbove = solid === 'cylindre' || (solid === 'cone' && a! < (y0! + y1!) / 2)
  const w = image.naturalWidth / 300, h = image.naturalHeight / 300
  const scale = Math.min(258 / ((x1! - x0!) * w), (round ? 205 : solid === 'cube' ? 195 : 174) / ((y1! - y0!) * h))
  const centerX = width / 2 + (solid === 'pave' || solid === 'cube' ? 28 : round ? 0 : -18)
  const centerY = height / 2 + (baseAbove ? 13 : solid === 'cone' || solid === 'pave' ? -13 : 0)
  const X = (v: number) => centerX + (v - (x0! + x1!) / 2) * w * scale
  const Y = (v: number) => centerY + (v - (y0! + y1!) / 2) * h * scale
  const left = X(x0!), right = X(x1!), top = Y(y0!), bottom = Y(y1!)
  ctx.drawImage(image, X(0), Y(0), image.naturalWidth * scale, image.naturalHeight * scale)
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.font = 'bold 17px Arial, sans-serif'
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'

  function segment(from: Point, to: Point, dotted = false) {
    ctx.beginPath()
    ctx.moveTo(...from)
    ctx.lineTo(...to)
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 4.4
    ctx.stroke()
    ctx.strokeStyle = dotted ? '#252832' : color
    ctx.lineWidth = 2.5
    if (dotted) ctx.setLineDash([4, 4])
    ctx.stroke()
    ctx.setLineDash([])
  }
  function dot(x: number, y: number) {
    ctx.beginPath()
    ctx.arc(x, y, 3.5, 0, 2 * Math.PI)
    ctx.fillStyle = color
    ctx.fill()
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 1.4
    ctx.stroke()
  }
  function tag(i: number, x: number, y: number) {
    const text = measures[i]!.text
    const half = ctx.measureText(text).width / 2 + 6
    x = Math.min(width - half - 2, Math.max(half + 2, x))
    y = Math.min(height - 14, Math.max(14, y))
    ctx.beginPath()
    ctx.roundRect(x - half, y - 12, half * 2, 24, 5)
    ctx.fillStyle = '#fffdf3'
    ctx.fill()
    ctx.strokeStyle = '#c8cbd3'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.fillStyle = '#162c37'
    ctx.fillText(text, x, y + 1)
  }

  if (solid === 'cube' || solid === 'pave') {
    const upper = Y(solid === 'cube' ? a! : d!)
    const lower = Y(solid === 'cube' ? b! : a!)
    segment([left, upper], [left, lower])
    dot(left, upper)
    dot(left, lower)
    tag(solid === 'cube' ? 0 : 2, left - 44, (upper + lower) / 2)
    if (solid === 'pave') {
      const corner = X(b!)
      segment([left, lower], [corner, bottom])
      segment([corner, bottom], [right, Y(c!)])
      dot(corner, bottom)
      dot(right, Y(c!))
      const frontIsLength = corner > centerX
      tag(frontIsLength ? 0 : 1, (left + corner) / 2, (lower + bottom) / 2 + 22)
      tag(frontIsLength ? 1 : 0, Math.max((corner + right) / 2 + 16, (left + corner) / 2 + 85), (Y(c!) + bottom) / 2 + 22)
    }
  } else {
    const base = round ? centerY : Y(a!)
    const radius = measures[0]!.key === 'radius'
    const start = radius ? centerX : X(x0! + inset)
    const end = X(x1! - inset)
    if (solid === 'cylindre') {
      segment([right, base], [right, Y(b!)])
      dot(right, Y(b!))
      tag(1, right + 44, (base + Y(b!)) / 2)
    }
    if (solid === 'cone') {
      const tip = baseAbove ? bottom : top
      segment([centerX, tip], [centerX, base], true)
      dot(centerX, tip)
      tag(1, centerX + 46, (tip + base) / 2)
    }
    segment([start, base], [end, base])
    dot(start, base)
    dot(end, base)
    if (!radius) dot(centerX, base)
    tag(0, (start + end) / 2, round ? base - 23 : baseAbove ? top - 19 : bottom + 19)
  }

  return {
    src: canvas.toDataURL('image/png'), wide: false,
    measurements: measures.map(({ label, text }) => `${label} ${text}`),
  }
}
