import { useEffect, useState } from 'react'
import type { SavedFiche } from '@/fiches/recipe'
import { library, access } from './library'
import { labels, subject, type Subject } from './policy'
import { copyWorksheet, type WorksheetCopy } from './worksheet'

const subjects = (item: SavedFiche) => [...new Set(item.recipe.pages.map(page => page.domain).filter(subject))]
function updatedAt(item: SavedFiche) {
  const date = new Date(item.updatedAt)
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString('fr-CH') : ''
}

export default function SavedCopies({ select, append, create }: {
  append?: boolean; select: (copy: WorksheetCopy) => void; create?: () => void
}) {
  const [items, setItems] = useState<SavedFiche[]>()
  const [query, search] = useState('')
  const [domain, filter] = useState<Subject | ''>('')
  const [error, warn] = useState('')
  const [attempt, retry] = useState(0)
  useEffect(() => {
    let active = true
    // StrictMode mounts twice in development. Defer the first request until
    // cleanup has cancelled the provisional render.
    Promise.resolve().then(() => active ? library() : []).then(rows => {
      if (active) setItems(append ? rows.filter(item => !subjects(item).includes('logistique-pq')) : rows)
    }).catch(() => { if (active) warn('Impossible d’ouvrir la bibliothèque. Vérifie la connexion et les droits du compte.') })
    return () => { active = false }
  }, [attempt, append])
  const domains = [...new Set(items?.flatMap(subjects))]
  const matches = items?.filter(sheet => (!domain || subjects(sheet).includes(domain)) &&
    sheet.name.toLocaleLowerCase('fr').includes(query.trim().toLocaleLowerCase('fr')))
  return <section className="fg-panel">
    <h2>Mes fiches</h2>
    {error ? <div role="alert" className="fg-warn">{error} <button onClick={() => {
      warn(''); setItems(undefined); filter(''); retry(attempt + 1)
    }}>Réessayer</button></div> : !items ? <p role="status">Recherche des fiches accessibles…</p>
      : !items.length ? <>
        <p>Aucune fiche disponible pour ces matières.</p>
        {create && <button onClick={create}>Créer un jeu</button>}
      </> : <>
        <label>Rechercher une fiche<input type="search" value={query} onChange={e => search(e.target.value)} /></label>
        <label>Matière et niveau de la fiche<select value={domain} onChange={e => filter(e.target.value as Subject | '')}>
          <option value="">Toutes les matières</option>
          {domains.map(id => <option key={id} value={id}>{labels[id]}</option>)}
        </select></label>
        <p role="status">{matches?.length || 'Aucun'} résultat{matches && matches.length > 1 ? 's' : ''}</p>
        {!matches?.length && <button onClick={() => { filter(''); search('') }}>Retirer les filtres</button>}
        {matches?.map(item => <button key={item.id} onClick={() => {
          try { select(copyWorksheet(access(), item)) }
          catch { warn('Impossible de préparer cette fiche.') }
        }}>{item.name}<small>{[subjects(item).map(id => labels[id]).join(', '), updatedAt(item),
          item.readOnly && 'Lecture seule', 'Copier le tirage enregistré'].filter(Boolean).join(' · ')}</small></button>)}
      </>}
  </section>
}
