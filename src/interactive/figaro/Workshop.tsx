import { useState } from 'react'
import { SafeImage } from '../components/Media'
import type { Task } from './tasks'

const skills = { PE: 'Production écrite', PO: 'Production orale', CE: 'Compréhension écrite' }
function Activity({ task }: { task: Task }) {
  const [index, setIndex] = useState(0)
  const steps = task.actions
  const current = steps?.[index]
  return <section className="fg-panel fg-workshop">
    <h2>{task.unit}{task.skill && ' · ' + skills[task.skill]}</h2>
    {task.context && <div className="fg-note fg-document">{task.context}</div>}
    <p className="fg-document">{task.prompt}</p>
    {task.images?.map((image, i) => <SafeImage key={i} src={image} alt={'Support ' + (i + 1)} />)}
    {current && steps && <>
      <h3 aria-live="polite">Étape {index + 1} sur {steps.length}</h3>
      <SafeImage key={index} src={current.image.src} alt={current.image.alt} />
      <p>{current.text}</p>
      <div className="fg-line">
        <button disabled={!index} onClick={() => setIndex(index - 1)}>Étape précédente</button>
        {index < steps.length - 1 && <button className="fg-primary" onClick={() => setIndex(index + 1)}>Étape suivante</button>}
      </div>
    </>}
    {(!steps || index === steps.length - 1) && <details><summary>Voir le modèle après l’activité</summary>
      <p className="fg-document">{task.model}</p>
      <ul>{task.criteria?.map((text, j) => <li key={j}>{text}</li>)}</ul>
    </details>}
  </section>
}

export default function Workshop({ tasks }: { tasks: Task[] }) {
  return tasks.map((task, i) => <Activity key={i} task={task} />)
}
