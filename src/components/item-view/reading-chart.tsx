import { renderActivityPrompt, renderWorksheetNumerals } from '@/components/sheet-copy'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { ReadingChart } from '@/math/reading-charts'
import './reading-chart.css'

const chartColors = ['#247498', '#a44732', '#43663b', '#7a548a']
const swissNumber = new Intl.NumberFormat('fr-CH', { useGrouping: false })

function PiePlot({ chart, show, title }: { chart: Extract<ReadingChart, { kind: 'pie' }>; show: boolean; title: string }) {
  const size = 232, radius = 102, centre = size / 2
  const point = (turn: number, distance: number) => [
    centre + distance * Math.sin(2 * Math.PI * turn), centre - distance * Math.cos(2 * Math.PI * turn),
  ]
  const angles = chart.sectors.reduce((ends, sector) => [...ends, ends.at(-1)! + sector.percent / 100], [0])
  return <div className="chart-pie">
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-labelledby={title}>
      {chart.sectors.map(({ label, percent, hidden }, i) => {
        const start = angles[i]!, end = angles[i + 1]!
        const [x, y] = point((start + end) / 2, .68 * radius)
        const printed = hidden && !show ? '?' : percent
        return <g key={label} className="chart-sector">
          <path fill={chartColors[i]} d={`M ${centre} ${centre} L ${point(start, radius).join(' ')} A ${radius} ${radius} 0 ${percent > 50 ? 1 : 0} 1 ${point(end, radius).join(' ')} Z`} />
          <text x={x} y={y} textAnchor="middle" dominantBaseline="central">{String.fromCharCode(65 + i)} · {printed} %</text>
        </g>
      })}
    </svg>
    <ul className="chart-pie-legend">
      {chart.sectors.map(({ label }, i) => <li key={label}>
        <b style={{ background: chartColors[i] }}>{String.fromCharCode(65 + i)}</b> {label}
      </li>)}
    </ul>
  </div>
}

function ConstructionTable({ chart, show }: { chart: Extract<ReadingChart, { kind: 'lines' }> | Extract<ReadingChart, { bars: unknown }>; show: boolean }) {
  if (chart.kind === 'lines') return <table className="chart-data">
    <tbody>
      <tr><th scope="row">{chart.xTitle}</th>{chart.series[0]!.points.map(({ x }) => <td key={x}>{x}</td>)}</tr>
      {chart.series.map(({ label, points }) => <tr key={label}>
        <th scope="row">{chart.series.length > 1 ? `${label} · ${chart.yTitle}` : chart.yTitle}</th>
        {points.map(({ x, y }) => <td key={x}>{chart.completeTable && !show ? '\u00a0' : y}</td>)}
      </tr>)}
    </tbody>
  </table>
  const data = chart.bars
  return <table className="chart-data">
    <tbody>
      <tr><th scope="row">{chart.xTitle}</th>{data.map(({ label }) => <td key={label}>{label}</td>)}</tr>
      <tr><th scope="row">{chart.yTitle}</th>{data.map(({ label, value }) => <td key={label}>{value}</td>)}</tr>
    </tbody>
  </table>
}

function CartesianPlot({ chart, title, show, expand }: {
  chart: Exclude<ReadingChart, { kind: 'pie' }>; title: string; show: boolean; expand: boolean
}) {
  const width = 620
  const svg = useRef<SVGSVGElement>(null)
  const [height, setHeight] = useState(275)
  useLayoutEffect(() => {
    const element = svg.current
    if (!expand || !element) return
    const update = () => {
      if (element.clientWidth && element.clientHeight) {
        setHeight(Math.max(100, Math.round(width * element.clientHeight / element.clientWidth)))
      }
    }
    const observer = new ResizeObserver(update)
    observer.observe(element)
    update()
    return () => observer.disconnect()
  }, [expand])
  const horizontal = chart.kind === 'horizontal'
  const left = horizontal ? 133 : 58
  const right = width - 33, top = 16, bottom = height - 47
  const values = chart.kind === 'lines' ? chart.series.flatMap(({ points }) => points.map(({ y }) => y))
    : chart.kind === 'grouped' ? chart.groups.flatMap(({ values }) => values) : chart.bars.map(({ value }) => value)
  const step = chart.step
  const min = chart.startAt ?? 0
  const max = Math.max(min + step, chart.endAt ?? min + Math.ceil((Math.max(...values) - min) / step) * step)
  const span = max - min
  const plotWidth = right - left, plotHeight = bottom - top
  const y = (value: number) => bottom - plotHeight * (value - min) / span
  const x = (value: number) => left + plotWidth * (value - min) / span
  const ticks = Array.from({ length: Math.floor(span / step) + 1 }, (_, i) => min + i * step)
  const minorStep = chart.minorStep ?? step
  const minorTicks = Array.from({ length: Math.ceil(span / minorStep) }, (_, i) => min + i * minorStep)
    .filter(value => (value - min) % step !== 0)
  const startX = chart.kind === 'lines' ? chart.startX ?? 0 : 0
  const maxX = chart.kind === 'lines' ? Math.max(...chart.series.flatMap(({ points }) => points.map(({ x }) => x))) : 0
  const lineX = (value: number) => left + plotWidth * (value - startX) / Math.max(1, maxX - startX)
  const drawData = show || !chart.construction
  return <>
    <svg ref={svg} viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={title}>
      {minorTicks.map(value => <path key={value} className="chart-grid" opacity=".5"
        d={horizontal ? `M${x(value)} ${top}V${bottom}` : `M${left} ${y(value)}H${right}`} />)}
      {ticks.map(value => horizontal
        ? <g key={value}><path className="chart-grid" d={`M${x(value)} ${top}V${bottom}`} /><text x={x(value)} y={bottom + 17} textAnchor="middle">{swissNumber.format(value)}</text></g>
        : <g key={value}><path className="chart-grid" d={`M${left} ${y(value)}H${right}`} /><text x={left - 8} y={y(value)} textAnchor="end" dominantBaseline="central">{swissNumber.format(value)}</text></g>)}
      <path className="chart-axes" d={`M${left} ${top}V${bottom}H${right}`} />
      {!horizontal && min > 0 && <path className="chart-axis-break" d={`M${left - 4} ${bottom - 3}l8 -4m-8 8l8 -4`} />}
      {chart.kind === 'lines' ? <>
        {Array.from({ length: Math.floor((maxX - startX) / chart.stepX) + 1 }, (_, i) => startX + i * chart.stepX).map(value =>
          <g key={value}><path className="chart-grid" d={`M${lineX(value)} ${top}V${bottom}`} /><text x={lineX(value)} y={bottom + 17} textAnchor="middle">{value}</text></g>)}
        {drawData && chart.series.map(({ points, label }, index) => <g key={label} style={{ color: chartColors[index] }}>
          <polyline className={`chart-line series-${index}`} points={points.map(({ x: distance, y: value }) => `${lineX(distance)},${y(value)}`).join(' ')} />
          {points.map(({ x: distance, y: value, name }) => <g key={distance}>
            {index === 0 ? <circle cx={lineX(distance)} cy={y(value)} r="4" fill="currentColor" />
              : index === 1 ? <rect x={lineX(distance) - 3.5} y={y(value) - 3.5} width="7" height="7" fill="currentColor" />
                : <rect x={lineX(distance) - 3} y={y(value) - 3} width="6" height="6" fill="currentColor" transform={`rotate(45 ${lineX(distance)} ${y(value)})`} />}
            {name && <text x={lineX(distance)} y={y(value) - 9} textAnchor="middle">{name}</text>}
          </g>)}
        </g>)}
      </> : chart.kind === 'grouped' ? chart.categories.map((label, index) => {
        const slot = plotWidth / chart.categories.length
        const centre = left + (index + .5) * slot
        const bar = .64 * slot / chart.groups.length
        return <g key={label}>
          {chart.groups.map(({ label: group, values }, j) => <rect className="chart-group-bar" data-series={j} key={group}
            x={centre - .32 * slot + j * bar} y={y(values[index]!)} width={bar - 4} height={bottom - y(values[index]!)}
            style={{ fill: chartColors[j] }} />)}
          <text x={centre} y={bottom + 17} textAnchor="middle">{label}</text>
        </g>
      }) : chart.bars.map(({ label, value }, index, bars) => {
        const slot = (horizontal ? plotHeight : plotWidth) / bars.length
        const pos = (horizontal ? top : left) + (index + .5) * slot
        return horizontal ? <g key={label}>
          <text x={left - 8} y={pos} textAnchor="end" dominantBaseline="central">{label}</text>
          <rect className="chart-bar" x={left} y={pos - slot * .35} width={x(value) - left} height={slot * .7} />
          <text className="chart-bar-value" x={x(value) + 3} y={pos} dominantBaseline="central">{value}</text>
        </g> : <g key={label}>
          {drawData && <rect className="chart-bar" x={pos - slot * .33} y={y(value)} height={bottom - y(value)} width={slot * .66} />}
          {!drawData && <path className="chart-grid" opacity=".45" d={`M${pos} ${top}V${bottom}`} />}
          <text x={pos} y={bottom + 17} textAnchor="middle">{label}</text>
        </g>
      })}
      <text className="chart-axis-label" x={(left + right) / 2} y={height - 7} textAnchor="middle">{chart.xTitle}</text>
      {!horizontal && <text className="chart-axis-label" transform={`translate(14 ${(top + bottom) / 2}) rotate(-90)`} textAnchor="middle">{chart.yTitle}</text>}
    </svg>
    {chart.kind === 'lines' && chart.series.length > 1 && <p className="chart-legend">
      {chart.series.map(({ label }, index) => <span key={label} style={{ color: chartColors[index] }}>{['●', '■', '◆'][index % 3]} {label}</span>)}
    </p>}
    {chart.kind === 'grouped' && <p className="chart-legend">{chart.groups.map(({ label }, index) =>
      <span key={label}><i className="chart-legend-swatch" data-series={index} style={{ background: chartColors[index] }} />
        {label} <small>({index === 0 ? 'à gauche' : index === chart.groups.length - 1 ? 'à droite' : 'au milieu'})</small>
      </span>
    )}</p>}
  </>
}

export function ReadingChartView({ chart, show, expand = false }: { chart: ReadingChart; show: boolean; expand?: boolean }) {
  const title = useId()
  return <div className={`reading-chart${expand ? ' is-page-filling' : ''}`}>
    <h4 id={title}>{chart.title}</h4>
    {chart.context && <p>{renderWorksheetNumerals(chart.context)}</p>}
    {chart.construction && (chart.kind === 'bars' || chart.kind === 'lines') && <ConstructionTable chart={chart} show={show} />}
    <div className="chart-plot">
      {chart.kind === 'pie' ? <PiePlot chart={chart} show={show} title={title} />
        : <CartesianPlot chart={chart} show={show} title={title} expand={expand} />}
    </div>
    {chart.questions.length > 0 && <ol className="chart-questions">
      {chart.questions.map(({ prompt, answer }) => <li key={prompt}>
        <div className="chart-question-row">
          <span>{renderActivityPrompt(prompt)}</span><span className="answer-line-field">{show && <b className="mental-correction">{answer}</b>}</span>
        </div>
      </li>)}
    </ol>}
  </div>
}
