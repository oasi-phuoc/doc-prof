import './tasks.css'

export function Answers({ rows, correction }: { rows: string[][], correction: boolean }) {
  return <div className="fd-questions">{rows.map(([q, a]) => <section key={q}>
    <h3>{q}</h3>{correction ? <p className="fd-key">{a}</p> : <div className="fd-write"/>}
  </section>)}</div>
}
