import { useEffect, useState, type ReactNode } from 'react'
import type { Question as PublicQuestion } from '../domain/types'
import { PreloadError, preloadSession, type PreparedMedia } from '../media/full-preload'
import { PreparedMediaContext } from '../media/prepared-context'
import { affectedQuestions } from './order'
import type { Question } from './catalog'
import type { Task } from './tasks'

function projection(q: Question, index: number): PublicQuestion {
  return {
    id: String(index), title: q.unit, prompt: q.prompt, instruction: '', mode: 'choice', compatibility: 'auto',
    images: q.images ?? [], audio: q.audio, audioParts: q.audioParts, fractionFigure: q.fractionFigure,
    source: { page: 0, block: 0, item: index, part: 0, exerciseType: '' },
    choices: q.choices.map((text, i) => ({ id: String(i), text, image: q.choiceImages?.[i] })),
  }
}

function activity(task: Task, index: number): PublicQuestion {
  return {
    id: String(index), title: task.unit, prompt: task.prompt, instruction: '', mode: 'choice', compatibility: 'auto',
    images: [...task.images ?? [], ...task.actions?.map(step => step.image.src) ?? []],
    audioParts: task.playlist ?? task.audio, choices: [],
    source: { page: 0, block: 0, item: index, part: 0, exerciseType: '' },
  }
}

type MediaGateProps = { quit: () => void; children: ReactNode } & (
  | { questions: Question[]; exclude?: (indices: number[]) => void; tasks?: never }
  | { tasks: Task[]; questions?: never; exclude?: never }
)

export default function MediaGate({ questions, tasks, quit, children, exclude }: MediaGateProps) {
  const [attempt, retry] = useState(0)
  const [pack, setPack] = useState<PreparedMedia>()
  const [failed, warn] = useState<{ title: string; indices: number[]; problem: string }>()
  const [progress, report] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    let current: PreparedMedia | undefined
    let missing: number[] = []
    let title = 'Un support manque ou ne peut pas être lu.'
    // A later audio question must still work offline after a text-only start.
    const ready = questions?.some(q => q.audio) ? import('../components/Media') : Promise.resolve()
    ready.then(() => preloadSession({ id: 'figaro', questions: tasks ? tasks.map(activity) : questions.map(projection) }, {
      baseUrl: window.location.href, mascotImages: [],
      onUnavailable: ({ questionIds, kind }) => {
        if (missing.length || !questionIds.length) return
        missing = tasks ? questionIds.map(Number) : affectedQuestions(questions, questionIds)
        const item = (tasks ? 'l’activité ' : 'la question ') + (Number(questionIds[0]) + 1)
        title = kind === 'audio' ? 'L’enregistrement de ' + item + ' ne peut pas être lu.'
          : 'La figure de ' + item + ' ne s’affiche pas.'
      },
    }, controller.signal, ({ completed, total }) => {
      if (!controller.signal.aborted) report(completed + ' sur ' + total)
    })).then(result => {
      if (controller.signal.aborted) { result.dispose(); return }
      current = result
      setPack(result)
    }).catch(error => {
      if (!controller.signal.aborted) warn({
        title, indices: missing, problem: error instanceof PreloadError ? error.message : 'Vérifie ta connexion.',
      })
    })
    return () => { controller.abort(); current?.dispose() }
  }, [attempt, questions, tasks])
  if (pack) return <PreparedMediaContext.Provider value={pack.resolve}>{children}</PreparedMediaContext.Provider>
  return <section className="fg-panel">
    {failed ? <>
      <h1>{failed.title}</h1>
      <p role="alert">{failed.problem} La préparation reste intacte.</p>
      {!!failed.indices.length && <p>{tasks ? 'Activités concernées' : 'Questions concernées'} · {failed.indices.map(i => i + 1).join(', ')}</p>}
      {questions && failed.indices.length > 1 && <p>Ces questions partagent le même support ou le même document. Elles restent ensemble.</p>}
      <button onClick={() => { warn(undefined); report(''); retry(attempt + 1) }}>Réessayer</button>
      {exclude && !!failed.indices.length && (failed.indices.length < questions.length
        ? <button onClick={() => exclude(failed.indices)}>{failed.indices.length === 1
          ? 'Retirer cette question' : 'Écarter les questions concernées et revoir la préparation'}</button>
        : <p>Il ne resterait aucune question. Choisis une autre série ou réessaie.</p>)}
    </> : <p role="status">Préparation des images et des écoutes… {progress}</p>}
    <button onClick={quit}>Retour à la préparation</button>
  </section>
}
