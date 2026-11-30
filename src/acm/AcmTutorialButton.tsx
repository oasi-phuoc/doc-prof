import { useEffect, useId, useRef, useState } from 'react'
import type { AcmActivity } from './types'
import type { TutorialChapter } from './tutorial'
import './tutorial.css'

type Preparation =
  | { state: 'loading'; count: number; total: number }
  | { state: 'ready'; url: string; chapters: TutorialChapter[] }
  | { state: 'error' }

function AcmTutorialDialog({ activity, onClose }: { activity: AcmActivity; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const titleId = useId()
  const chapterId = useId()
  const [attempt, setAttempt] = useState(0)
  const [hasMediaError, setHasMediaError] = useState(false)
  const [chapterIndex, setChapterIndex] = useState(0)
  const [preparation, setPreparation] = useState<Preparation>({ state: 'loading', count: 0, total: 0 })

  useEffect(() => {
    const node = dialog.current
    node?.showModal()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let objectUrl: string | undefined
    import('./tutorial').then(({ buildAcmTutorial }) =>
      buildAcmTutorial(activity, controller.signal, (count, total) =>
        setPreparation({ state: 'loading', count, total })))
      .then(({ video, chapters }) => {
        if (controller.signal.aborted) return
        objectUrl = URL.createObjectURL(video)
        setPreparation({ state: 'ready', url: objectUrl, chapters })
      }).catch(() => {
        if (!controller.signal.aborted) setPreparation({ state: 'error' })
      })
    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [activity, attempt])

  function goToChapter(index: number, chapters: TutorialChapter[]) {
    const player = video.current
    const chapter = chapters[index]
    if (player && chapter) player.currentTime = chapter.start
    setChapterIndex(index)
  }

  return (
    <dialog
      ref={dialog}
      className="acm-tutorial no-print"
      aria-labelledby={titleId}
      onClose={onClose}
    >
      <header className="acm-tutorial-heading">
        <h2 id={titleId}>{activity.title}</h2>
        <button type="button" className="button small secondary" autoFocus onClick={() => dialog.current?.close()}>Fermer</button>
      </header>
      {preparation.state === 'loading' && (
        <div role="status" className="acm-tutorial-status">
          <p>Préparation de la vidéo…</p>
          <progress aria-label="Préparation de la vidéo" max={preparation.total || 1}
            value={preparation.total ? preparation.count : undefined} />
        </div>
      )}
      {preparation.state === 'error' && (
        <div role="alert" className="acm-tutorial-status">
          <p>La vidéo n’a pas pu être préparée. Vérifiez la connexion et réessayez.</p>
          <button type="button" className="button small secondary" onClick={() => {
            setPreparation({ state: 'loading', count: 0, total: 0 })
            setAttempt(current => current + 1)
          }}>Réessayer</button>
        </div>
      )}
      {preparation.state === 'ready' && (
        <>
          {hasMediaError ? <p role="status">Téléchargez la vidéo pour l’ouvrir dans votre lecteur.</p> : (
            <video
              ref={video}
              src={preparation.url}
              aria-label={`Vidéo de l’activité « ${activity.title} »`}
              controls
              preload="auto"
              playsInline
              onError={() => setHasMediaError(true)}
              onTimeUpdate={(event) => {
                const currentTime = event.currentTarget.currentTime
                setChapterIndex(preparation.chapters.findLastIndex(chapter => chapter.start <= currentTime))
              }}
            />
          )}
          <div className="acm-tutorial-actions">
            {!hasMediaError && <div className="acm-tutorial-select">
              <label htmlFor={chapterId}>Aller à</label>
              <select id={chapterId} value={chapterIndex} onChange={event =>
                goToChapter(Number(event.target.value), preparation.chapters)}>
                {preparation.chapters.map((chapter, index) =>
                  <option key={chapter.start} value={index}>{chapter.label}</option>)}
              </select>
            </div>}
            <a className="button small secondary" href={preparation.url} download={`${activity.title}.webm`}>
              Télécharger la vidéo
            </a>
          </div>
          <details className="acm-tutorial-transcript">
            <summary>Lire les consignes</summary>
            {activity.materials.length > 0 && <p><strong>Matériel</strong> · {activity.materials.join(', ')}</p>}
            <ol>
              {activity.steps.map((step, index) => {
                const visual = activity.stepImages?.[index]
                const description = visual && ('brief' in visual ? visual.brief : visual.alt)
                return <li key={index}>{step}{description && <small>{description}</small>}</li>
              })}
            </ol>
          </details>
        </>
      )}
    </dialog>
  )
}

export function AcmTutorialButton({ activity }: { activity: AcmActivity }) {
  const button = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState<AcmActivity>()

  function close() {
    setSelected(undefined)
    button.current?.focus()
  }

  return (
    <>
      <button ref={button} type="button" className="acm-tutorial-launch button small secondary no-print"
        aria-haspopup="dialog" onClick={() => setSelected(activity)}>
        Voir la vidéo
      </button>
      {selected && <AcmTutorialDialog activity={selected} onClose={close} />}
    </>
  )
}
