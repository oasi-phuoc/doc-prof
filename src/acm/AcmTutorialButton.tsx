import { useEffect, useId, useRef, useState } from 'react'
import './tutorial.css'

type TutorialProps = {
  title: string
  src: string
  captions: string
  label?: string
}

function TutorialDialog({ title, src, captions, onClose }: TutorialProps & { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [mediaError, setMediaError] = useState(false)
  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog ref={ref} className="acm-tutorial no-print" aria-labelledby={titleId} onClose={onClose}>
      <header className="acm-tutorial-heading">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="button small secondary" autoFocus onClick={() => ref.current?.close()}>
          Fermer
        </button>
      </header>
      <video aria-label={title} src={src} controls playsInline preload="metadata" onError={() => setMediaError(true)}>
        <track kind="captions" srcLang="fr" src={captions} label="Français" default />
      </video>
      {mediaError && <p role="status">Téléchargez la vidéo pour l’ouvrir dans votre lecteur.</p>}
      <a className="acm-tutorial-download button small secondary" href={src} download={`${title}.mp4`}>
        Télécharger la vidéo
      </a>
    </dialog>
  )
}

export function AcmTutorialButton(props: TutorialProps) {
  const button = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <button ref={button} type="button" className="acm-tutorial-launch button small secondary no-print"
        aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {props.label ?? 'Voir le geste en vidéo'}
      </button>
      {open && <TutorialDialog {...props} onClose={() => {
        setOpen(false)
        button.current?.focus()
      }} />}
    </>
  )
}
