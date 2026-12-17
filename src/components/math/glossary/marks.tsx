import type { ReactNode } from 'react'

// One coordinate system for every cell, including the compact A5 print version.
export const ink = '#263b56',
  blue = '#1e62ae',
  teal = '#007766',
  accent = '#b22e58',
  violet = '#6c42b4'
export const pale = '#deedf9',
  mint = '#a1e3ce',
  rose = '#ffdfd9',
  faint = '#90a6bb'
export const repeat = (n: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>)
export const line = (x: number, y: number, a: number, b: number, color = ink, width = 2, dash?: string) => (
  <line x1={x} y1={y} x2={a} y2={b} stroke={color} strokeWidth={width} strokeDasharray={dash} />
)
export const rect = (x: number, y: number, w: number, h: number, fill = pale, color = ink, width = 1.6) => (
  <rect x={x} y={y} width={w} height={h} fill={fill} stroke={color} strokeWidth={width} />
)
export const dot = (x: number, y: number, r = 4, fill = accent, color = 'none') => (
  <circle cx={x} cy={y} r={r} fill={fill} stroke={color} strokeWidth={1.8} />
)
export const label = (x: number, y: number, text: ReactNode, color = ink, size = 15) => (
  <text x={x} y={y} fontSize={size} fill={color} fontWeight="650" textAnchor="middle" dominantBaseline="central">
    {text}
  </text>
)
export const path = (d: string, fill = 'none', color = ink, width = 2) => (
  <path d={d} fill={fill} stroke={color} strokeWidth={width} />
)
export const arrow = (x: number, y: number, a: number, b: number, color = teal, width = 2) => (
  <g>
    {line(x, y, a, b, color, width)}
    <path
      d="M-7,-4 L1,0 -7,4Z"
      fill={color}
      transform={`translate(${a} ${b}) rotate(${(Math.atan2(b - y, a - x) * 180) / Math.PI})`}
    />
  </g>
)
export function grid(x: number, y: number, cols: number, rows: number, side: number, color = faint) {
  return (
    <g>
      {repeat(cols + 1, (i) => line(x + i * side, y, x + i * side, y + rows * side, color, 1))}
      {repeat(rows + 1, (i) => line(x, y + i * side, x + cols * side, y + i * side, color, 1))}
    </g>
  )
}
export function picture(alt: string, children: ReactNode) {
  return (
    <svg
      className="glossary-diagram"
      viewBox="0 0 160 80"
      role="img"
      aria-label={alt}
      strokeLinecap="round"
      strokeLinejoin="round"
      fontFamily="Arial, sans-serif"
    >
      <title>{alt}</title>
      {children}
    </svg>
  )
}
