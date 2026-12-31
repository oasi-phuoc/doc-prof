import { useState } from 'react'
import { changeShelf, draftKey, personalDraft, saveDraft, openAuthored, readShelf, shelfKey, type SavedGame } from './authored'
import { sessionKey } from './current'
import { deleteEdition, editions, saveEdition } from './composition'
import type { Draft } from './combine'
import { labels, revealsAnswer, type Chapter, type Question } from './catalog'

type Library = { allowed: Chapter[]; scope: string }

type Removed = { removed: (id: string) => void }
export function Compositions({ scope, open, removed }: Removed & { scope: string; open: (id:string) => void }) {
  const [items, set] = useState(() => {
    try { return editions(scope) } catch { return null }
  })
  if (!items) return <p role="alert">Jeux composés indisponibles sur cet appareil.</p>
  if (!items.length) return null
  return <section className="fg-panel">
    <h2>Jeux composés sur cet appareil</h2>
    <p>Les sources doivent rester accessibles et inchangées. Chaque version reste dans ce navigateur jusqu’à sa suppression.</p>
    {items.map(({ id, title, count }) => <div className="fg-line" key={id}>
      <button onClick={() => open(id)}>{title}<small>{count} question{count > 1 && 's'}</small></button>
      <button aria-label={'Supprimer ' + title} onClick={() => {
        if (!confirm('Supprimer cette version du jeu « ' + title + ' » et sa progression ?')) return
        try { deleteEdition(scope, id); removed(id); set(editions(scope)) } catch { set(null) }
      }}>Supprimer</button>
    </div>)}
  </section>
}

export function SaveComposition({ scope, allowed, draft, saved }: Library & {
  draft: Draft; saved: (name: string, id: string) => void
}) {
  const [name, set] = useState('')
  const [message, notify] = useState('')
  const [busy, wait] = useState(false)
  const fallback = labels[draft.chapter.domain] + ' · Jeu composé'
  const save = async () => {
    wait(true)
    notify('')
    try {
      const title = name.trim() || fallback
      const id = await saveEdition(scope, allowed, draft, title)
      saved(title, id)
      notify('Version enregistrée dans « Créer un jeu ».')
    } catch {
      notify('Enregistrement impossible. Vérifie le stockage, la connexion et les versions des sources. Les corrections des questions d’origine restent dans cet onglet.')
    } finally { wait(false) }
  }
  return <details>
    <summary>Enregistrer le jeu sur cet appareil</summary>
    <div className="fg-stack">
      <p>Ce navigateur conserve le titre, les références, l’ordre et tes nouvelles questions jusqu’à suppression. Une modification du cours ou de la fiche peut empêcher la réouverture. Évite les postes partagés.</p>
      <label>Titre du jeu<input disabled={busy} maxLength={100} value={name} placeholder={fallback}
        onChange={e => { set(e.target.value); notify('') }} /></label>
      <button disabled={busy} onClick={save}>{busy ? 'Vérification…' : 'Enregistrer une version'}</button>
      {message && <p role="status">{message}</p>}
    </div>
  </details>
}

export function MyGames({ allowed, scope, choose, removed }: Library & Removed & { choose: (copy: ReturnType<typeof openAuthored>) => void }) {
  const [error, warn] = useState(false)
  const [draft, setDraft] = useState(() => {
    try { return personalDraft(scope, allowed) } catch { return null }
  })
  const [games, set] = useState(() => {
    try { return readShelf(localStorage.getItem(shelfKey(scope)), allowed) } catch { return null }
  })
  if (error || !games) return <p role="alert">Jeux personnels indisponibles. Vérifie les droits et le stockage de cet appareil.</p>
  if (!games.length && draft === undefined) return null
  return <section className="fg-panel">
    {draft && <div className="fg-stack">
      <h2>Brouillon sur cet appareil</h2>
      <p>Disponible 24 heures après sa dernière ouverture.</p>
      <div className="fg-line">
        <button onClick={() => {
          if (scope !== sessionKey()) { warn(true); return }
          try {
            const current = personalDraft(scope, allowed)
            if (!current) { setDraft(undefined); return }
            const copy = openAuthored(current, allowed)
            saveDraft(scope, allowed, current)
            choose({ ...copy, authoredId: '' })
          } catch { warn(true) }
        }}>Reprendre le brouillon · {draft.title}</button>
        <button onClick={() => {
          if (scope !== sessionKey() || !confirm('Effacer ce brouillon ?')) return
          try { localStorage.removeItem(draftKey(scope)); setDraft(undefined) } catch { warn(true) }
        }}>Effacer le brouillon</button>
      </div>
    </div>}
    {draft === null && <p role="status">Brouillon inaccessible. Vérifie les droits et le stockage de cet appareil.</p>}
    {!!games.length && <>
    <h2>Mes jeux sur cet appareil</h2>
    <p>Les versions enregistrées restent dans ce navigateur jusqu’à leur suppression.</p>
    {games.map(g => <div key={g.id} className="fg-line">
      <button onClick={() => {
        if (scope !== sessionKey()) { warn(true); return }
        choose(openAuthored(g, allowed))
      }}>{g.title}<small>{labels[g.domain]} · {g.questions.length} question(s)</small></button>
      <button aria-label={'Supprimer ' + g.title} onClick={() => {
        if (!confirm('Supprimer cette version du jeu « ' + g.title + ' » et sa progression ?')) return
        if (scope !== sessionKey()) { warn(true); return }
        try { set(changeShelf(scope, allowed, g.id)); removed(g.id) } catch { warn(true) }
      }}>Supprimer</button>
    </div>)}
    </>}
  </section>
}

export function SaveGame({ scope, allowed, chapter, title, questions, rename }: Library & {
  chapter: Chapter; title: string; questions: Question[]; rename: (title: string, id: string) => void
}) {
  const [notice, show] = useState<{ title: string; text: string }>()
  const notify = (text: string) => show({ title, text })
  const invalid = questions.findIndex(q => revealsAnswer(q) ||
    (chapter.domain === 'logistique-pq' && (!q.hint.trim() || !q.explanation.trim())))
  const save = (draft: boolean) => {
    try {
      if (scope !== sessionKey()) throw Error()
      const game: SavedGame = {
        id: crypto.randomUUID(), title: title.trim() || labels[chapter.domain] + ' · Mon jeu',
        domain: chapter.domain, topic: chapter.topic, questions, context: chapter.context,
      }
      if (draft) {
        if (personalDraft(scope, allowed) && !confirm('Remplacer le dernier brouillon sur cet appareil ?')) return
        saveDraft(scope, allowed, game)
        notify('Brouillon conservé pendant 24 heures dans « Créer un jeu ».')
        return
      }
      changeShelf(scope, allowed, game)
      rename(game.title, game.id)
      notify('Version enregistrée dans « Créer un jeu ».')
    } catch { notify('Enregistrement impossible. La préparation reste disponible dans cet onglet.') }
  }
  return <details>
    <summary>Enregistrer le jeu sur cet appareil</summary>
    <div className="fg-stack">
      <p>Chaque enregistrement conserve une nouvelle version avec son corrigé dans ce navigateur. À éviter sur un poste partagé.</p>
      {invalid >= 0 && <p role="status">Vérifie l’indice et l’explication de la question {invalid + 1} avant d’enregistrer.</p>}
      <button disabled={invalid >= 0} onClick={() => save(false)}>Enregistrer une version</button>
      <button disabled={invalid >= 0} onClick={() => save(true)}>Garder un brouillon pendant 24 heures</button>
      {notice?.title === title && <p role="status">{notice.text}</p>}
    </div>
  </details>
}
