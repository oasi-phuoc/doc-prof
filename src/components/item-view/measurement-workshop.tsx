import type { DrawingMark, MeasurementWorkshop } from '@/math/measurement-workshop'
import './worksheet-practice.css'

function Mark({ mark }: { mark: DrawingMark }) {
  const className = mark.solution ? 'measurement-solution' : undefined
  if (mark.kind === 'text') return <text className={className} x={mark.at[0]} y={mark.at[1]} textAnchor={mark.align ?? 'middle'}>{mark.text}</text>
  if (mark.kind === 'circle') return <circle className={className} cx={mark.at[0]} cy={mark.at[1]} r={mark.radius} fill={mark.fill} />
  const points = mark.points.map(([x, y]) => `${x},${y}`).join(' ')
  if (mark.kind === 'polygon') return <polygon className={className} points={points} fill={mark.fill} />
  const ends = mark.endMarks ? [0, mark.points.length - 1] : []
  return <g className={className}>
    <polyline points={points} fill="none" strokeDasharray={mark.dashed ? '1.5 1.5' : undefined} />
    {ends.map(i => {
      const [x, y] = mark.points[i]!
      const [a, b] = mark.points[i === 0 ? 1 : i - 1]!
      const factor = 1.2 / Math.hypot(x - a, y - b)
      const u = (y - b) * factor, v = (a - x) * factor
      return <line key={i} x1={x - u} y1={y - v} x2={x + u} y2={y + v} />
    })}
  </g>
}

export function MeasurementWorkshopView({ activity, show }: { activity: MeasurementWorkshop; show: boolean }) {
  const { width, height, grid } = activity
  const axis = (origin: number, limit: number, step: number) =>
    Array.from({ length: Math.floor((limit - origin) / step) + 1 }, (_, i) => origin + i * step)
  return <div className="worksheet-practice">
    <svg className={`measurement-drawing${activity.physical ? ' is-physical' : ''}${grid ? ' has-grid' : ''}`}
      style={activity.physical ? { width: width + 'mm', height: height + 'mm' } : undefined}
      viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Figure de l’exercice">
      {grid && <g className="measurement-grid">
        {axis(grid.x, width, grid.step).map(x => <line key={'x' + x} x1={x} y1="0" x2={x} y2={height} />)}
        {axis(grid.y, height, grid.step).map(y => <line key={'y' + y} x1="0" y1={y} x2={width} y2={y} />)}
      </g>}
      {activity.marks.map((mark, i) => (show || !mark.solution) && <Mark key={i} mark={mark} />)}
    </svg>
    {activity.questions.map(({ prompt, solution }) => <div className="practice-row" key={prompt}>
      <p>{prompt}</p>
      <span className="practice-answer">{show && <b className="practice-correct">{solution}</b>}</span>
    </div>)}
  </div>
}
