import { formatNumber, type Test } from './model'
import { percent, scaleMaximum, showDate, type Observation, type Series } from './progress'

export function Change({ value }: { value: number | null }) {
  if (value === null) return <small>Écart indisponible</small>
  return <small className="results-progress-change" data-direction={value > 0 ? 'up' : value < 0 ? 'down' : 'level'}>
    {value === 0 ? 'Stable' : (value > 0 ? 'Hausse +' : 'Baisse ') + formatNumber(value) + (Math.abs(value) === 1 ? ' point' : ' points')}
  </small>
}

export function TrendChart({ tests, points, title }: { tests: Test[]; points: Observation[]; title: string }) {
  const maximum = scaleMaximum(points)
  const x = (i: number) => (i + 0.5) * 100 / tests.length
  const y = (value: number) => (1 - value / maximum) * 100
  return <figure className="results-trend" aria-label={title}>
    <figcaption>{title}</figcaption>
    {!points.some(point => point.count) ? <p>Aucun résultat complet pour cette sélection.</p> :
      <div className="results-plot-scroll" tabIndex={0} role="region" aria-label="Courbe et résultats par date">
        <div className="results-plot" style={{ minWidth: points.length * 112 }}>
          <div className="results-plot-grid" aria-hidden="true">
            {[0, 1, 2, 3, 4].map(n => <span key={n} style={{ bottom: n * 25 + '%' }}>{percent(maximum * n / 4)}</span>)}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              {points.map(({ mean }, i) => {
                const previous = points[i - 1]?.mean
                return previous == null || mean === null ? null : <line key={i} x1={x(i - 1)} y1={y(previous)} x2={x(i)} y2={y(mean)} />
              })}
            </svg>
          </div>
          <ol>{tests.map((entry, i) => {
            const { mean, count } = points[i]
            return <li key={entry.id}>
              <div className="results-plot-slot"><div className="results-plot-point" style={{ top: (mean === null ? 50 : y(mean)) + '%' }} data-missing={mean === null || undefined}>
                <b>{mean === null ? 'Sans résultat' : percent(mean)}</b>
              </div></div>
              <strong>{entry.title}</strong><span>{showDate(entry.date)}</span>
              {count > 0 && <small>{count} élève{count > 1 && 's'}</small>}
            </li>
          })}</ol>
        </div>
      </div>}
  </figure>
}

export function SeriesTable({ tests, series, title, column }: {
  tests: Test[]; series: Series[]; title: string; column: string
}) {
  if (!series.length) return null
  return <section className="results-series">
    <h3>{title}</h3>
    <div className="results-table-scroll" tabIndex={0} role="region" aria-label={title}>
      <table className="results-table results-progress-table" aria-label={title}>
        <thead><tr><th scope="col">{column}</th>{tests.map(test =>
          <th scope="col" key={test.id}>{test.title}<small>{showDate(test.date)}</small></th>)}</tr></thead>
        <tbody>{series.map(({ label, points }, i) => <tr key={i}>
          <th scope="row">{label}</th>
          {points.map(({ mean, count }, n) => <td key={tests[n].id}>
            {mean === null ? '—' : <>
              <strong>{percent(mean)}</strong>
              <div className="results-track" aria-hidden="true"><span style={{ width: Math.min(mean, 100) + '%' }} /></div>
              <small>{count} élève{count > 1 && 's'}</small>
            </>}
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </section>
}
