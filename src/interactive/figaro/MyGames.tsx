import { useState } from 'react'
import { changeShelf, draftKey, personalDraft, saveDraft, openAuthored, readShelf, shelfKey, type SavedGame } from './authored'
import { sessionKey } from './current'
import { labels, type Chapter, type Question } from './catalog'

type Library = { allowed: Chapter[]; scope: string }

export function MyGames({ allowed, scope, choose }: Library & { choose: (copy: ReturnType<typeof openAuthored>) => void }) {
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
        if (!confirm('Supprimer cette version du jeu « ' + g.title + ' » ?')) return
        if (scope !== sessionKey()) { warn(true); return }
        try { set(changeShelf(scope, allowed, g.id)) } catch { warn(true) }
      }}>Supprimer</button>
    </div>)}
    </>}
  </section>
}

export function SaveGame({ scope, allowed, chapter, title, questions, rename }: Library & {
  chapter: Chapter; title: string; questions: Question[]; rename: (title: string, id: string) => void
}) {
  const [message, notify] = useState('')
  const [name, set] = useState(title)
  const save = (draft: boolean) => {
    try {
      if (scope !== sessionKey()) throw Error()
      const game: SavedGame = {
        id: crypto.randomUUID(), title: name.trim() || labels[chapter.domain] + ' · Mon jeu',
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
      <label>Titre du jeu<input maxLength={100} value={name} onChange={e => { set(e.target.value); notify('') }} /></label>
      <button onClick={() => save(false)}>Enregistrer une version</button>
      <button onClick={() => save(true)}>Garder un brouillon pendant 24 heures</button>
      {message && <p role="status">{message}</p>}
    </div>
  </details>
}
