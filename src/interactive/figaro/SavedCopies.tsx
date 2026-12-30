import { useEffect, useState } from 'react'
import type { SavedFiche } from '@/fiches/recipe'
import { library, access } from './library'
import { copyWorksheet, type WorksheetCopy } from './worksheet'

export default function SavedCopies({ select, append }: { append?: boolean; select: (copy: WorksheetCopy) => void }) {
  const [items, setItems] = useState<SavedFiche[]>()
  const [query, search] = useState('')
  const [error, warn] = useState('')
  const [attempt, retry] = useState(0)
  useEffect(() => {
    let active = true
    // StrictMode mounts twice in development. Defer the first request until
    // cleanup has cancelled the provisional render.
    Promise.resolve().then(() => active ? library() : []).then(rows => { if (active) setItems(rows) })
      .catch(() => { if (active) warn('Impossible d’ouvrir la bibliothèque. Vérifie la connexion et les droits du compte.') })
    return () => { active = false }
  }, [attempt])
  const matches = items?.filter(sheet => (!append || !sheet.recipe.pages.some(p => p.domain === 'logistique-pq')) && sheet.name.toLocaleLowerCase('fr').includes(query.trim().toLocaleLowerCase('fr')))
  return <section className="fg-panel">
    <h2>Mes fiches</h2>
    {error ? <div role="alert" className="fg-warn">{error} <button onClick={() => {
      warn(''); setItems(undefined); retry(attempt + 1)
    }}>Réessayer</button></div> : !items ? <p role="status">Recherche des fiches accessibles…</p>
      : !items.length ? <p>Aucune fiche disponible pour ces matières.</p> : <>
        <label>Rechercher une fiche<input type="search" value={query} onChange={e => search(e.target.value)} /></label>
        <p role="status">{matches?.length || 'Aucun'} résultat{matches && matches.length > 1 ? 's' : ''}</p>
        {matches?.map(item => <button key={item.id} onClick={() => {
          try { select(copyWorksheet(access(), item)) }
          catch { warn('Impossible de préparer cette fiche.') }
        }}>{item.name}<small>Copier le tirage enregistré</small></button>)}
      </>}
  </section>
}
