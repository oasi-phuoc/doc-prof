import { useEffect, useState, type ReactNode } from 'react'
import type { Question as PublicQuestion } from '../domain/types'
import { preloadSession, type PreparedMedia } from '../media/full-preload'
import { PreparedMediaContext } from '../media/prepared-context'
import type { Question } from './catalog'

function projection(q: Question, index: number): PublicQuestion {
  return {
    id: String(index), title: q.unit, prompt: q.prompt, instruction: '', mode: 'choice', compatibility: 'auto',
    images: q.images ?? [], audio: q.audio, audioParts: q.audioParts, fractionFigure: q.fractionFigure,
    source: { page: 0, block: 0, item: index, part: 0, exerciseType: '' },
    choices: q.choices.map((text, i) => ({ id: String(i), text, image: q.choiceImages?.[i] })),
  }
}

export default function MediaGate({ questions, quit, children }: {
  questions: Question[]; quit: () => void; children: ReactNode
}) {
  const [attempt, retry] = useState(0)
  const [pack, setPack] = useState<PreparedMedia>()
  const [failed, warn] = useState(false)
  const [progress, report] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    let current: PreparedMedia | undefined
    preloadSession({ id: 'figaro', questions: questions.map(projection) }, {
      baseUrl: window.location.href, mascotImages: [],
    }, controller.signal, ({ completed, total }) => {
      if (!controller.signal.aborted) report(completed + ' sur ' + total)
    }).then(result => {
      if (controller.signal.aborted) { result.dispose(); return }
      current = result
      setPack(result)
    }).catch(() => { if (!controller.signal.aborted) warn(true) })
    return () => { controller.abort(); current?.dispose() }
  }, [attempt, questions])
  if (pack) return <PreparedMediaContext.Provider value={pack.resolve}>{children}</PreparedMediaContext.Provider>
  return <section className="fg-panel">
    {failed ? <>
      <h1>Un support manque ou ne peut pas être lu.</h1>
      <p>Vérifie ta connexion. Les questions restent dans la préparation.</p>
      <button onClick={() => { warn(false); report(''); retry(attempt + 1) }}>Réessayer</button>
    </> : <p role="status">Préparation des images et des écoutes… {progress}</p>}
    <button onClick={quit}>Retour à la préparation</button>
  </section>
}
