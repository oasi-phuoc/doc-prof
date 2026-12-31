import { useEffect, useRef, useState } from 'react'
import { saveBlob } from '@/gallery/download'
import { audioGroup, audioSelection, groupUrl, comprehension } from './groupe'
import { Ecoute } from '../dossier/Ecoute'
import type { Word } from '../dossier/parcours'

export function GroupQr({ unit, words }: { unit: string, words: Word[] }) {
  const selection = audioSelection(unit, words)
  if (!selection) return null
  const count = audioGroup(selection)?.labels.length
  if (!count) return null
  const label = count === words.length ? 'Tout le vocabulaire' : `Audio · ${count} mots sur ${words.length}`
  return <Ecoute key={selection} src={groupUrl(selection)} label={label} selection={selection}/>
}

export function GroupDownload({ unit, words = [], source, selection:given }: { unit: string, words?: Word[], source?: string, selection?:string }) {
  const selection = given ?? (source ? comprehension(source).code : audioSelection(unit, words))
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
      if (!controller.signal.aborted) saveBlob(blob, group.subject + ' - ' + group.title.replace(/[?/:*"<>|]/g, '').trim() + '.mp3')
    } catch {
      if (!controller.signal.aborted) setFailed(true)
    } finally {
      if (!controller.signal.aborted) setBusy(false)
    }
  }
  const skipped = words.filter(w => !audioSelection(unit, [w]))
  return <div className="fd-group-download">
    <button type="button" disabled={!group || busy} onClick={download}>
      {busy ? 'Préparation du MP3…' : group && group.oral ? 'Télécharger les deux écoutes en MP3' : 'Télécharger le vocabulaire en MP3'}
    </button>
    {source && group && <p className="fd-limit">{group.title} · 2 écoutes · 1 piste</p>}
    {group && group.association && <p className="fd-limit">4 dialogues · 2 écoutes par dialogue · 1 piste</p>}
    {!source && group && !group.oral && <p className="fd-limit">{group.labels.length} {group.labels.length === 1 ? 'mot' : 'mots'} · 1 piste · 2 secondes entre les mots</p>}
    {!!skipped.length && <p role="status">Sans enregistrement pour cette sélection — {skipped.map(w => w.word).join(', ')}</p>}
    {failed && <p role="alert">Téléchargement impossible. Vérifiez votre connexion et réessayez.</p>}
  </div>
}
