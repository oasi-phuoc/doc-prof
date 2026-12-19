import { FigureMeasure, MeasuredDiagram } from './MeasuredDiagram'
import type { CompositeLabel, CompositeRight, CompositeScene, CompositeTick } from '@/math/types'

function Tick({ tick }: { tick: CompositeTick }) {
  const rad = (tick.angle * Math.PI) / 180
  const tx = Math.cos(rad)
  const ty = Math.sin(rad)
  const nx = -ty
  const ny = tx
  const span = 3.6
  const gap = 3.4
  const start = -((tick.n - 1) * gap) / 2
  return (
    <g className="geo-tick" stroke="currentColor" strokeWidth="1.5" fill="none">
      {Array.from({ length: tick.n }, (_, i) => {
        const ox = tick.x + (start + i * gap) * tx
        const oy = tick.y + (start + i * gap) * ty
        return (
          <line
            key={i}
            x1={ox - nx * span}
            y1={oy - ny * span}
            x2={ox + nx * span}
            y2={oy + ny * span}
          />
        )
      })}
    </g>
  )
}

function Right({ r }: { r: CompositeRight }) {
  const na = Math.hypot(r.ax, r.ay) || 1
  const nb = Math.hypot(r.bx, r.by) || 1
  const s = 8
  const ax = (r.ax / na) * s
  const ay = (r.ay / na) * s
  const bx = (r.bx / nb) * s
  const by = (r.by / nb) * s
  return (
    <polyline
      className="geo-right"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      points={`${r.x + ax},${r.y + ay} ${r.x + ax + bx},${r.y + ay + by} ${r.x + bx},${r.y + by}`}
    />
  )
}

function WidthDimension({ left, right, edge, line }: NonNullable<CompositeLabel['dimension']>) {
  const direction = Math.sign(line - edge)
  const start = edge + direction * 4, end = line + direction * 5
  return <g className="composite-width" fill="none" stroke="currentColor" strokeWidth="1.1">
    <path d={`M ${left} ${start} V ${end} M ${right} ${start} V ${end}`} />
    <line x1={left} x2={right} y1={line} y2={line} />
    <path d={`M ${left} ${line} l 7 -3 v 6 Z M ${right} ${line} l -7 -3 v 6 Z`} fill="currentColor" stroke="none" />
  </g>
}

export function CompositeFigure({ scene }: { scene: CompositeScene }) {
  return (
    <MeasuredDiagram className="geometry-figure cotee composite-figure" viewBox="-54 -46 368 282" label="Figure composée" overlay>
      <path
        data-perimeter-edge=""
        d={scene.outline}
        fill="none"
        fillRule="evenodd"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {(scene.helpers ?? []).map((h, i) => (
        <path
          key={`h-${i}`}
          d={h.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeDasharray={h.dashed ? '5 4' : undefined}
          strokeOpacity={h.dashed ? 0.85 : 1}
        />
      ))}
      {(scene.rights ?? []).map((r, i) => (
        <Right key={`r-${i}`} r={r} />
      ))}
      {(scene.ticks ?? []).map((t, i) => (
        <Tick key={`t-${i}`} tick={t} />
      ))}
      {scene.labels.map(({ dimension }, i) => dimension && <WidthDimension key={i} {...dimension} />)}
      {scene.labels.map((lab, i) => (
        <FigureMeasure
          key={`l-${i}`}
          x={lab.x}
          y={lab.y}
          anchor={lab.anchor ?? 'middle'}
        >
          {lab.text}
        </FigureMeasure>
      ))}
    </MeasuredDiagram>
  )
}
