import type { ReactNode } from 'react'

// The same coordinate system and semantic colours are used on both paper sizes.
export const ink = '#213752',
  blue = '#165caa',
  amber = '#ad480d',
  green = '#087462'
export const sky = '#cde6fc',
  mint = '#b9e9d9',
  sand = '#ffdfb5',
  grid = '#a7bfd4'
export const series = (n: number, draw: (index: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>)

export const line = (a: number, b: number, c: number, d: number, color = ink, w = 2, dash = false) => (
  <line x1={a} y1={b} x2={c} y2={d} stroke={color} strokeWidth={w} strokeDasharray={dash ? '5 4' : undefined} />
)
export const path = (d: string, fill = 'none', stroke = ink, width = 2.4) => (
  <path d={d} fill={fill} stroke={stroke} strokeWidth={width} strokeLinejoin="round" />
)
export const box = (x: number, y: number, w: number, h: number, fill = 'none', stroke = ink, thick = 1.8) => (
  <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={thick} />
)
export const dot = (x: number, y: number, r = 5, color = blue, stroke = 'none') => (
  <circle cx={x} cy={y} r={r} fill={color} stroke={stroke} strokeWidth={2} />
)
export const label = (x: number, y: number, text: string | number, size = 18, color = ink) => (
  <text x={x} y={y} textAnchor="middle" fill={color} fontWeight={600} fontSize={size}>
    {text}
  </text>
)
export function arrow(x: number, y: number, toX: number, toY: number, color = amber) {
  const angle = (Math.atan2(toY - y, toX - x) * 180) / Math.PI
  return (
    <>
      {line(x, y, toX, toY, color, 3)}
      <g transform={`translate(${toX} ${toY}) rotate(${angle})`}>{path('M-10 -5L0 0 -10 5Z', color, color, 1)}</g>
    </>
  )
}
export function lattice(x: number, y: number, w: number, h: number, step: number, fill = 'white') {
  return (
    <>
      {box(x, y, w * step, h * step, fill, grid, 1)}
      {series(w - 1, (i) => line(x + step * (i + 1), y, x + step * (i + 1), y + h * step, grid, 1))}
      {series(h - 1, (i) => line(x, y + step * (i + 1), x + w * step, y + step * (i + 1), grid, 1))}
    </>
  )
}
export function fraction(x: number, y: number, value: string) {
  const [a, b] = value.split('/')
  return (
    <>
      {label(x, y - 6, a, 22)}
      {line(x - 23, y, x + 23, y)}
      {label(x, y + 23, b, 22)}
    </>
  )
}
