import { useEffect, useRef, useState } from 'react'
import { saveBlob } from '@/gallery/download'
import { audioGroup, audioSelection, groupUrl } from './groupe'
import { Ecoute } from '../dossier/Ecoute'
import type { Word } from '../dossier/parcours'

export function GroupQr({ unit, words }: { unit: string, words: Word[] }) {
  const selection = audioSelection(unit, words)
  if (!selection) return null
  return <Ecoute key={selection} src={groupUrl(selection)} label="Tout le vocabulaire" selection={selection}/>
}

export function GroupDownload({ unit, words }: { unit: string, words: Word[] }) {
  const selection = audioSelection(unit, words)
  const group = selection && audioGroup(selection)
  const pending = useRef<AbortController | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setBusy(false)
    setFailed(false)
    return () => pending.current?.abort()
  }, [selection])

  async function download() {
    if (!selection || !group || busy) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setFailed(false)
    try {
      const { groupMp3 } = await import('./mp3')
      const blob = await groupMp3(selection, controller.signal)
      if (!controller.signal.aborted) saveBlob(blob, 'Vocabulaire - ' + group.title.replace(/[?/:*"<>|]/g, '').trim() + '.mp3')
    } catch {
      if (!controller.signal.aborted) setFailed(true)
    } finally {
      if (!controller.signal.aborted) setBusy(false)
    }
  }
  const skipped = words.filter(w => !audioSelection(unit, [w]))
  return <div className="fd-group-download">
    <button type="button" disabled={!group || busy} onClick={download}>
      {busy ? 'Préparation du MP3…' : 'Télécharger le vocabulaire en MP3'}
    </button>
    {group && <p className="fd-limit">{group.labels.length} {group.labels.length === 1 ? 'mot' : 'mots'} · 1 piste · 2 secondes entre les mots</p>}
    {!!skipped.length && <p role="status">Sans enregistrement pour cette sélection — {skipped.map(w => w.word).join(', ')}</p>}
    {failed && <p role="alert">Téléchargement impossible. Vérifie ta connexion et réessaie.</p>}
  </div>
}
