import { useId } from 'react'
import type { ReadingChart } from '@/math/reading-charts'
import './reading-chart.css'

export function ReadingChartView({ chart, show }: { chart: ReadingChart; show: boolean }) {
  const title = useId()
  const width = 620, height = 275
  const horizontal = chart.kind === 'horizontal'
  const left = horizontal ? 133 : 58
  const right = width - 25, top = 15, bottom = height - 47
  const values = chart.kind === 'lines' ? chart.series.flatMap(({ points }) => points.map(({ y }) => y)) : chart.bars.map(({ value }) => value)
  const step = chart.step
  const min = chart.startAt ?? 0
  const max = min + Math.ceil((Math.max(...values) - min) / step) * step
  const span = max - min
  const count = (max - min) / step
  const plotWidth = right - left, plotHeight = bottom - top
  const y = (value: number) => bottom - plotHeight * (value - min) / span
  const x = (value: number) => left + plotWidth * (value - min) / span
  const ticks = Array.from({ length: count + 1 }, (_, i) => min + i * step)
  const minorStep = chart.minorStep ?? step
  const minorTicks = Array.from({ length: span / minorStep }, (_, i) => min + i * minorStep)
    .filter(value => (value - min) % step !== 0)
  const maxX = chart.kind === 'lines' ? Math.max(...chart.series.flatMap(({ points }) => points.map(({ x }) => x))) : 0
  const lineX = (value: number) => left + plotWidth * value / maxX
  const seriesColors = ['#226c9b', '#a44732']
  return <div className="reading-chart">
    <h4 id={title}>{chart.title}</h4>
    {chart.context && <p>{chart.context}</p>}
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={title}>
      {minorTicks.map(value => <path key={value} className="chart-grid" opacity=".5" d={`M${left} ${y(value)}H${right}`} />)}
      {ticks.map(value => horizontal
        ? <g key={value}><path className="chart-grid" d={`M${x(value)} ${top}V${bottom}`} /><text x={x(value)} y={bottom + 17} textAnchor="middle">{value}</text></g>
        : <g key={value}><path className="chart-grid" d={`M${left} ${y(value)}H${right}`} /><text x={left - 8} y={y(value)} textAnchor="end" dominantBaseline="central">{value}</text></g>)}
      <path className="chart-axes" d={`M${left} ${top}V${bottom}H${right}`} />
      {chart.kind === 'lines' ? <>
        {Array.from({ length: Math.floor(maxX / chart.stepX) + 1 }, (_, i) => i * chart.stepX).map(value =>
          <g key={value}><path className="chart-grid" d={`M${lineX(value)} ${top}V${bottom}`} /><text x={lineX(value)} y={bottom + 17} textAnchor="middle">{value}</text></g>)}
        {chart.series.map(({ points, label }, index) => <g key={label} style={{ color: seriesColors[index] }}>
          <polyline className={`chart-line series-${index}`} points={points.map(({ x: distance, y: value }) => `${lineX(distance)},${y(value)}`).join(' ')} />
          {points.map(({ x: distance, y: value, name }) => <g key={distance}>
            {index === 0 ? <circle cx={lineX(distance)} cy={y(value)} r="4" fill="currentColor" />
              : <rect x={lineX(distance) - 3.5} y={y(value) - 3.5} width="7" height="7" fill="currentColor" />}
            {name && <text x={lineX(distance)} y={y(value) - 9} textAnchor="middle">{name}</text>}
          </g>)}
        </g>)}
      </> : chart.bars.map(({ label, value }, index, bars) => {
        const step = (horizontal ? plotHeight : plotWidth) / bars.length
        const pos = (horizontal ? top : left) + (index + .5) * step
        return horizontal ? <g key={label}>
          <text x={left - 8} y={pos} textAnchor="end" dominantBaseline="central">{label}</text>
          <rect className="chart-bar" x={left} y={pos - step * .35} width={x(value) - left} height={step * .7} />
          <text className="chart-bar-value" x={x(value) + 3} y={pos} dominantBaseline="central">{value}</text>
        </g> : <g key={label}>
          <rect className="chart-bar" x={pos - step * .33} y={y(value)} height={bottom - y(value)} width={step * .66} />
          <text x={pos} y={bottom + 17} textAnchor="middle">{label}</text>
        </g>
      })}
      <text className="chart-axis-label" x={(left + right) / 2} y={height - 7} textAnchor="middle">{chart.xTitle}</text>
      {!horizontal && <text className="chart-axis-label" transform={`translate(14 ${(top + bottom) / 2}) rotate(-90)`} textAnchor="middle">{chart.yTitle}</text>}
    </svg>
    {chart.kind === 'lines' && chart.series.length > 1 && <p className="chart-legend">
      {chart.series.map(({ label }, index) => <span key={label} style={{ color: seriesColors[index] }}>{index ? '■' : '●'} {label}</span>)}
    </p>}
    {chart.questions.length > 0 && <ol className="chart-questions">
      {chart.questions.map(({ prompt, answer }) => <li key={prompt}>
        <span>{prompt}</span><span className="answer-line-field">{show && <b className="mental-correction">{answer}</b>}</span>
      </li>)}
    </ol>}
  </div>
}
