import { useState } from 'react'
import { exerciseCompetence, formatNumber, TCF_COMPETENCE_DETAILS, type Test, type exerciseScores } from './model'
import { percent } from './progress'

export function ExercisePerformance({ rows, test, individual }: {
  rows: ReturnType<typeof exerciseScores>; test: Test; individual: boolean
}) {
  const [byScore, setByScore] = useState(false)
  const competence = new Map(test.exercises.map(item => [item.id, exerciseCompetence(item)]))
  const result = (row: typeof rows[number]) => row.mean === null ? Infinity : row.mean / row.max
  const ordered = byScore ? [...rows].sort((a, b) => result(a) - result(b)) : rows
  const missing = rows.filter(row => !row.entered).length
  const acquired = rows.filter(row => row.acquired).length
  if (!rows.length) return <p>Aucun exercice pour cette sélection.</p>
  return <>
    <div className="results-heading">
      <p className="results-hint">{individual
        ? `${acquired} exercice${acquired > 1 ? 's' : ''} au seuil ou au-dessus sur ${rows.length - missing} évalué${rows.length - missing > 1 ? 's' : ''}.`
        : 'La barre indique le pourcentage moyen de points obtenus. La réussite compte les élèves qui atteignent le seuil.'}
        {' '}Le trait indique le seuil de {percent(test.threshold)}. Les cases vides sont exclues.</p>
      <label className="results-check"><input type="checkbox" checked={byScore} onChange={event => setByScore(event.target.checked)} />Résultats les plus faibles en premier</label>
    </div>
    <div className="results-table-scroll" tabIndex={0} role="region" aria-label="Réussite des exercices">
      <table className="results-table results-skill-table" aria-label="Détail par exercice de la sélection">
        <thead><tr><th scope="col">Exercice</th><th scope="col">{individual ? 'Points' : 'Points moyens'}</th>
          <th scope="col">Réussite</th>{!individual && <th scope="col">Sans points saisis</th>}</tr></thead>
        <tbody>{ordered.map(row => {
          const key = competence.get(row.id)
          const skill = test.kind === 'TCF' && key ? TCF_COMPETENCE_DETAILS[key] : undefined
          const rate = row.mean === null ? null : row.mean / row.max * 100
          return <tr key={row.id}>
            <th scope="row">{row.label}{test.kind === 'TCF' && <small>{skill?.label ?? 'À classer'}</small>}</th>
            <td>{row.mean === null ? '—' : <>
              <div className="results-bar-label"><span>{formatNumber(row.mean)} / {formatNumber(row.max)}</span><strong>{percent(rate)}</strong></div>
              <div className="results-track" aria-hidden="true">
                <span style={{ width: Math.min(rate!, 100) + '%', background: skill?.color }} />
                <i style={{ left: test.threshold + '%' }} />
              </div>
            </>}</td>
            <td>{!row.entered ? 'Sans résultat' : individual
              ? <span className="results-score-state" data-state={row.acquired ? 'saved' : 'pending'}>{row.acquired ? 'Acquis' : 'À travailler'}</span>
              : <><strong>{percent(row.acquired / row.entered * 100)}</strong> · {row.acquired} sur {row.entered}
                <small>{row.entered - row.acquired} sous le seuil</small></>}</td>
            {!individual && <td>{row.total - row.entered}</td>}
          </tr>
        })}</tbody>
      </table>
    </div>
  </>
}
