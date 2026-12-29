import { consignesCO } from './annonces'
import { useEffect, useState } from 'react'
import { audioGroup } from './groupe'
import { groupMp3 } from './mp3'
import './lecteur.css'

// Destination publique du QR. Seuls les codes du lexique local sont acceptés.
export default function Lecteur({ selection }: { selection: string }) {
  const group = audioGroup(selection)
  const [src, setSrc] = useState('')
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    let url = ''
    setFailed(false)
    groupMp3(selection,controller.signal).then(blob => {
      if (!controller.signal.aborted) {
        url = URL.createObjectURL(blob)
        setSrc(url)
      }
    }).catch(() => { if (!controller.signal.aborted) setFailed(true) })
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [selection, attempt])
  if (!group) return <main className="fle-reader">Ce code ne correspond à aucune écoute.</main>
  return <main className="fle-reader" lang="fr">
    <p>{group.subject} · FLE</p>
    <h1>{group.title}</h1>
    {failed ? <button onClick={() => retry(attempt+1)}>Réessayer de charger l’audio</button>
      : src ? <audio src={src} controls aria-label={group.title}/>
      : <p role="status">Préparation de l’audio…</p>}
    <p>{group.mission ? 'Écoutez le dialogue deux fois. Votre enseignant dicte ensuite les trois éléments de l’exercice 6.' :
      group.association ? 'Écoutez les 4 dialogues deux fois. Notez leur numéro sous les images.' : group.oral ? consignesCO.instruction + ' Deux écoutes, chacune après la sonnerie.' :
      'Écoutez chaque mot, puis répétez-le pendant la pause.'}</p>
    <ol>{group.labels.map(label => <li key={label}>{label}</li>)}</ol>
  </main>
}
