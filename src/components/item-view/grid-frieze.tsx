import { useMemo } from 'react'
import type { GridFrieze } from '@/logique/frise'
import type { PreviewMode } from '@/math/types'

function stripImage(pattern: GridFrieze, solved: boolean) {
  if (typeof document === 'undefined') return undefined
  const canvas = document.createElement('canvas')
  canvas.width = 192
  canvas.height = 1056
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const rows = pattern.period * 5
  const cell = (canvas.height - 22) / rows
  const left = (canvas.width - cell * 4) / 2
  const line = (points: readonly (readonly [number,number])[], color: string, width: number) => {
    ctx.beginPath()
    points.forEach(([x,y],i) => {
      const px = left + cell*x
      const py = 11 + cell*(rows-y)
      if (i === 0) ctx.moveTo(px,py)
      else ctx.lineTo(px,py)
    })
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  for (let x=0;x<=4;x++) line([[x,0],[x,rows]],'#8996a0',1.2)
  for (let y=0;y<=rows;y++) line([[0,y],[4,y]],'#8996a0',1.2)
  for (let repeat=0;repeat<(solved ? 5 : 2);repeat++) {
    pattern.paths.forEach(points => line(points.map(([x,y]) => [x,y+pattern.period*repeat]),repeat<2 ? '#1e2d3b' : '#208259',2.7))
  }
  return canvas.toDataURL()
}

function Strip({ pattern, solved }: { pattern: GridFrieze; solved: boolean }) {
  const src = useMemo(() => stripImage(pattern,solved),[pattern,solved])
  return src && <img src={src} width={192} height={1056} alt="Motif tracé sur une bande quadrillée" />
}

export function GridFriezeView({ patterns, mode }: { patterns: GridFrieze[]; mode: PreviewMode }) {
  return <div className="grid-frieze">{patterns.map((pattern,i) => <Strip key={i} pattern={pattern} solved={mode === 'answers'} />)}</div>
}
