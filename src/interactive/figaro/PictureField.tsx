import { useRef, useState } from 'react'
import type { Subject } from './policy'
import { pictures } from './pictures'

const simplify = (s: string) => s.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu, '').trim()

export function PictureField({ domain, value, change }: {
  domain: Subject; value?: string; change: (src?: string) => void
}) {
  const [query, search] = useState('')
  const [limit, more] = useState(12)
  const [failed, error] = useState('')
  const [loading, load] = useState('')
  const details = useRef<HTMLDetailsElement>(null)
  const open = useRef<HTMLElement>(null)
  const library = pictures(domain)
  const selected = value && library.get(value)
  const term = simplify(query)
  const found = [...library.values()].filter(p => !term || simplify(p.label + ' ' + p.theme).includes(term))
  async function choose(src: string) {
    error('')
    if (src) {
      load(src)
      const img = new Image()
      img.src = src
      try { await img.decode() } catch {
        error('Image indisponible. Réessaie ou choisis un autre support.')
        return
      } finally { load('') }
      if (!details.current?.open) return
    }
    change(src || undefined)
    if (details.current) details.current.open = false
    open.current?.focus()
  }
  return <div>
    <details ref={details}>
      <summary ref={open}>{selected ? 'Changer l’image' : 'Joindre une image de la bibliothèque'}</summary>
      <label>Rechercher une image<input value={query} onChange={e => {
        search(e.target.value)
        more(12)
      }} onKeyDown={e => { if (e.key === 'Enter') e.preventDefault() }} /></label>
      <p role="status">{loading ? 'Ouverture de l’image…' : found.length + ' résultat(s)'}</p>
      {failed && <p role="alert" className="fg-warn">{failed}</p>}
      <div className="fg-library">{found.slice(0, limit).map(p => <button type="button" key={p.src}
        onClick={() => void choose(p.src)} disabled={!!loading}>
        <img loading="lazy" src={p.src} alt="" />{p.label}
      </button>)}</div>
      {found.length > limit && <button type="button" onClick={() => more(limit + 12)}>Voir plus d’images</button>}
    </details>
    {selected && <div className="fg-line">
      <img src={selected.src} width={108} alt={'Image choisie · ' + selected.label} />
      <button type="button" disabled={!!loading} onClick={() => void choose('')}>Retirer l’image</button>
    </div>}
  </div>
}
