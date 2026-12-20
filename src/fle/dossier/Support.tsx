import type { Word } from './parcours'
import type { Task } from './pratique'

export function Support({ task, words }: { task: Task, words: Word[] }) {
  function illustration(label: string) {
    const word = words.find(w => w.word === label)
    return word?.image ? <img src={word.image} alt=""/> : null
  }
  if (task.plan) {
    const [a, library, b, c] = task.plan
    return <div className="fd-campus" role="group" aria-label="Plan de l’école">
      <div>{illustration(a)}A</div>
      <div>{illustration(library)}Bibliothèque</div>
      <div>{illustration(b)}B</div>
      <span>Couloir</span>
      <div>{illustration(c)}C</div>
      <strong>↑ Entrée</strong>
      <div>Accueil</div>
    </div>
  }
  if (task.signs) return <div className="fd-signs">
    {task.signs.map(sign => <figure key={sign.word}>
      <div className={sign.forbidden ? 'fd-ban' : undefined} aria-label={sign.forbidden ? 'Interdiction' : undefined}>
        {illustration(sign.word)}
      </div>
      <figcaption>{sign.place}</figcaption>
    </figure>)}
  </div>
  if (task.document) {
    const [head, ...rows] = task.document
    return <table className="fd-schedule">
      <thead><tr>{head.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{rows.map(([label,...cells]) => <tr key={label}>
        <th scope="row">{label}</th>{cells.map((cell,i) => <td key={i}>{cell}</td>)}
      </tr>)}</tbody>
    </table>
  }
  return <><p className="fd-note">{task.message}</p><p><b>{task.notice}</b></p></>
}
