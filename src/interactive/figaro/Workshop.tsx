import { ReadingClock } from '@/components/ReadingClock'
import { useState } from 'react'
import { AudioPlayer, SafeImage } from '../components/Media'
import type { Task } from './tasks'
import MediaGate from './MediaGate'
import { DialoguePlayer } from './DialoguePlayer'

const skills = { PE: 'Production écrite', PO: 'Production orale', CE: 'Compréhension écrite', CO: 'Compréhension orale' }
function Activity({ task }: { task: Task }) {
  const [index, setIndex] = useState(0)
  const steps = task.actions
  const current = steps?.[index]
  const [listens, setListens] = useState<number[]>([])
  return <section className="fg-panel fg-workshop">
    <h2>{task.unit}{task.skill && ' · ' + skills[task.skill]}</h2>
    {task.clock && <ReadingClock {...task.clock} />}
    {task.context && <div className="fg-note fg-document">{task.context}</div>}
    <p className="fg-document">{task.prompt}</p>
    {task.playlist ? <DialoguePlayer playlist={task.playlist} /> : task.audio?.map((src, i) => <div key={i}>
      <p>Piste {i + 1}</p>
      <AudioPlayer src={src} listens={listens[i] ?? 0} maxListens={task.maxListens ?? 2} onListenStarted={() => setListens(old => {
        const next = [...old]
        next[i] = (old[i] ?? 0) + 1
        return next
      })} />
    </div>)}
    {!!task.images?.length && <div className={task.playlist ? 'fg-task-pictures fg-dialogues' : 'fg-task-pictures'}>{task.images.map((image, i) => <div key={i}>
      {task.labels?.[i] && <strong>{task.labels[i]}</strong>}
      <SafeImage zoom src={image} alt={'Support ' + (i + 1)} />
    </div>)}</div>}
    {current && steps && <>
      <h3 aria-live="polite">Étape {index + 1} sur {steps.length}</h3>
      <SafeImage zoom key={index} src={current.image.src} alt={current.image.alt} />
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

export default function Workshop({ tasks, quit }: { tasks: Task[]; quit: () => void }) {
  const activities = tasks.map((task, i) => <Activity key={i} task={task} />)
  return tasks.some(task => task.images?.length || task.audio?.length || task.actions?.length || task.playlist?.length)
    ? <MediaGate tasks={tasks} quit={quit}>{activities}</MediaGate>
    : activities
}
