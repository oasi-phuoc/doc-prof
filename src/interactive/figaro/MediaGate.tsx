import { useEffect, useState, type ReactNode } from 'react'
import type { Question as PublicQuestion } from '../domain/types'
import { PreloadError, preloadSession, type PreparedMedia } from '../media/full-preload'
import { PreparedMediaContext } from '../media/prepared-context'
import { affectedQuestions } from './order'
import type { Question } from './catalog'

function projection(q: Question, index: number): PublicQuestion {
  return {
    id: String(index), title: q.unit, prompt: q.prompt, instruction: '', mode: 'choice', compatibility: 'auto',
    images: q.images ?? [], audio: q.audio, audioParts: q.audioParts, fractionFigure: q.fractionFigure,
    source: { page: 0, block: 0, item: index, part: 0, exerciseType: '' },
    choices: q.choices.map((text, i) => ({ id: String(i), text, image: q.choiceImages?.[i] })),
  }
}

export default function MediaGate({ questions, quit, children, exclude }: {
  exclude?: (indices: number[]) => void
  questions: Question[]; quit: () => void; children: ReactNode
}) {
  const [attempt, retry] = useState(0)
  const [pack, setPack] = useState<PreparedMedia>()
  const [failed, warn] = useState<{ indices: number[]; problem: string }>()
  const [progress, report] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    let current: PreparedMedia | undefined
    let missing: number[] = []
    preloadSession({ id: 'figaro', questions: questions.map(projection) }, {
      baseUrl: window.location.href, mascotImages: [],
      onUnavailable: ({ questionIds }) => {
        if (!missing.length) missing = affectedQuestions(questions, questionIds)
      },
    }, controller.signal, ({ completed, total }) => {
      if (!controller.signal.aborted) report(completed + ' sur ' + total)
    }).then(result => {
      if (controller.signal.aborted) { result.dispose(); return }
      current = result
      setPack(result)
    }).catch(error => {
      if (!controller.signal.aborted) warn({
        indices: missing, problem: error instanceof PreloadError ? error.message : 'Vérifie ta connexion.',
      })
    })
    return () => { controller.abort(); current?.dispose() }
  }, [attempt, questions])
  if (pack) return <PreparedMediaContext.Provider value={pack.resolve}>{children}</PreparedMediaContext.Provider>
  return <section className="fg-panel">
    {failed ? <>
      <h1>Un support manque ou ne peut pas être lu.</h1>
      <p role="alert">{failed.problem} Les questions restent dans la préparation.</p>
      {!!failed.indices.length && <p>Questions concernées · {failed.indices.map(i => i + 1).join(', ')}</p>}
      <button onClick={() => { warn(undefined); report(''); retry(attempt + 1) }}>Réessayer</button>
      {exclude && !!failed.indices.length && (failed.indices.length < questions.length
        ? <button onClick={() => exclude(failed.indices)}>Écarter les questions concernées et revoir la préparation</button>
        : <p>Il ne resterait aucune question. Choisis une autre série ou réessaie.</p>)}
    </> : <p role="status">Préparation des images et des écoutes… {progress}</p>}
    <button onClick={quit}>Retour à la préparation</button>
  </section>
}
