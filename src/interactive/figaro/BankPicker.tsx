import { useState } from 'react'
import { labels, type Subject } from './catalog'
import { allows } from './policy'
import { access } from './library'
import { branches, prepareSelection, type BankCopy, type Selection } from './programmes'
import { nextGameSeed } from '../game-run'

export default function BankPicker({ previous, done, cancel }: {
  previous?: Selection; done: (copy: BankCopy) => void; cancel: () => void
}) {
  const rights = access()
  const domains = (Object.keys(labels) as Subject[]).filter(domain => allows(rights, { domain }))
  const [domain, setDomain] = useState(previous?.domain ?? domains[0])
  const choices = branches(rights, domain)
  const [topic, setTopic] = useState(previous?.topic ?? choices[0]?.topic)
  const branch = choices.find(c => c.topic === topic) ?? choices[0]
  const units = branch?.units ?? []
  const [listening, setListening] = useState(!!previous?.listening)
  const pq = domain === 'logistique-pq'
  const [ids, check] = useState(previous?.ids ?? units.slice(0, pq ? 1 : undefined).map(u => u.id))
  const [search, filter] = useState('')
  const [busy, setBusy] = useState(false)
  const [failed, warn] = useState(false)
  const visible = units.filter(u => u.name.toLocaleLowerCase('fr').includes(search.trim().toLocaleLowerCase('fr')))
  function change(d: Subject, key?: string) {
    const topics = branches(rights, d)
    const next = topics.find(b => b.topic === key) ?? topics[0]
    if (domain !== d) setListening(false)
    setDomain(d)
    setTopic(next?.topic)
    check(next?.units.slice(0, d === 'logistique-pq' ? 1 : undefined).map(u => u.id) ?? [])
    filter('')
    warn(false)
  }
  async function submit() {
    setBusy(true)
    warn(false)
    try {
      const seed = previous?.domain === domain && previous.topic === topic ? previous.seed : nextGameSeed(0)
      done(await prepareSelection(access(), { domain, topic, ids, seed, listening }))
    } catch { warn(true) }
    finally { setBusy(false) }
  }
  return <>
    <div className="fg-row"><h1>Par thème ou module</h1><button onClick={cancel} disabled={busy}>Retour</button></div>
    <section className="fg-panel" aria-busy={busy}>
      <div className="fg-filters">
        <label>Matière et niveau<select disabled={busy} value={domain} onChange={e => change(e.target.value as Subject)}>
          {domains.map(id => <option key={id} value={id}>{labels[id]}</option>)}
        </select></label>
        {domain.startsWith('fle-') && <label>Activité<select value={listening ? 'co' : 'ce'} disabled={busy}
          onChange={e => setListening(e.target.value === 'co')}>
          <option value="ce">Lecture, langue et atelier guidé</option>
          <option value="co">Compréhension orale</option>
        </select></label>}
        {branch && <label>{pq ? 'Poste' : 'Thème'}<select value={branch.topic} disabled={busy} onChange={e => change(domain, e.target.value)}>
          {choices.map(c => <option key={c.topic} value={c.topic}>{c.name}</option>)}
        </select></label>}
      </div>
      {domain === 'logistique-eva' && <p>Vérification des connaissances · QCM de six questions par module selon les disponibilités.</p>}
      {pq && <p>Un poste et une tâche pratique à travailler avec l’enseignant, sans note automatique.</p>}
      {units.length > 4 && <label>Rechercher dans le thème<input type="search" value={search} onChange={e => filter(e.target.value)} /></label>}
      {!pq && <div className="fg-line">
        <button disabled={busy} onClick={() => check(units.map(u => u.id))}>Tout sélectionner</button>
        <button disabled={busy} onClick={() => check([])}>Tout retirer</button>
      </div>}
      {visible.map(u => <label className="fg-unit" key={u.id}>
        <input type={pq ? 'radio' : 'checkbox'} disabled={busy} name="rubrique" checked={ids.includes(u.id)}
          onChange={e => check(pq ? [u.id] : e.target.checked ? [...ids, u.id] : ids.filter(id => id !== u.id))} />
        {u.name}{u.year && <small>Année {u.year}</small>}
      </label>)}
      {failed && <div role="alert" className="fg-warn">Impossible de charger cette sélection. Réessaie ou choisis une autre rubrique.</div>}
      <div className="fg-row">
        <strong role="status">{busy ? 'Préparation…' : !visible.length ? 'Aucune rubrique trouvée.'
          : ids.length ? ids.length + (ids.length === 1 ? ' rubrique' : ' rubriques') : 'Coche au moins une rubrique.'}</strong>
        <button disabled={busy || !ids.length} className="fg-primary" onClick={submit}>Préparer le jeu</button>
      </div>
    </section>
  </>
}
