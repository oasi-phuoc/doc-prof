import { useState } from 'react'
import { labels, type Subject } from './catalog'
import { allows } from './policy'
import { access } from './library'
import { branches, prepareSelection, type BankCopy, type EvaKind, type Selection } from './programmes'
import { nextGameSeed } from '../game-run'

export default function BankPicker({ previous, done, cancel, append }: {
  append?: boolean;
  previous?: Selection; done: (copy: BankCopy) => void; cancel: () => void
}) {
  const rights = access()
  const domains = (Object.keys(labels) as Subject[]).filter(domain => (!append || domain !== 'logistique-pq') && allows(rights, { domain }))
  const [domain, setDomain] = useState(previous?.domain ?? domains[0])
  const choices = branches(rights, domain)
  const [topic, setTopic] = useState(previous?.topic ?? choices[0]?.topic)
  const branch = choices.find(c => c.topic === topic) ?? choices[0]
  const units = branch?.units ?? []
  const [decisions, play] = useState(!!previous?.decisions)
  const [listening, setListening] = useState(!!previous?.listening)
  const eva = domain === 'logistique-eva'
  const [year, setYear] = useState('')
  const [diploma, setDiploma] = useState('')
  const [kinds, setKinds] = useState<EvaKind[]>(previous?.evaKinds ?? ['verification'])
  const options = [
    ['verification', 'Vérification des connaissances'],
    ['maths', 'Mathématiques'],
    ['situation', 'Mises en situation'],
  ] as const
  const pq = domain === 'logistique-pq'
  const [ids, check] = useState(previous?.ids ?? units.slice(0, pq ? 1 : undefined).map(u => u.id))
  const [search, filter] = useState('')
  const [busy, setBusy] = useState(false)
  const [failed, warn] = useState(false)
  const matchingBranches = choices.filter(branch => !eva || !diploma || branch.name.startsWith(diploma))
  const byYear = units.filter(u => !year || String(u.year) === year)
  const visible = byYear.filter(u => u.name.toLocaleLowerCase('fr').includes(search.trim().toLocaleLowerCase('fr')))
  function change(d: Subject, key?: string) {
    const topics = branches(rights, d)
    const next = topics.find(b => b.topic === key) ?? topics[0]
    if (domain !== d) {
      setListening(false)
      play(false)
      setDiploma('')
      setKinds(['verification'])
    }
    setYear('')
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
      done(await prepareSelection(access(), { domain, topic, ids, seed, listening, decisions: pq && decisions, evaKinds: eva ? kinds : undefined }))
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
        {eva && <label>Diplôme<select value={diploma} disabled={busy} onChange={e => {
          setDiploma(e.target.value)
          change(domain, choices.find(c => c.name.startsWith(e.target.value))?.topic)
        }}>
          <option value="">Tous les diplômes</option>
          <option>AFP</option><option>CFC</option>
        </select></label>}
        {eva && <label>Année<select value={year} disabled={busy} onChange={e => {
          setYear(e.target.value)
          check(units.filter(u => !e.target.value || String(u.year) === e.target.value).map(u => u.id))
        }}>
          <option value="">Toutes les années</option>
          {[...new Set(units.map(u => u.year))].sort().map(y => <option key={y}>{y}</option>)}
        </select></label>}
        {branch && <label>{pq ? 'Poste' : 'Thème'}<select value={branch.topic} disabled={busy} onChange={e => change(domain, e.target.value)}>
          {matchingBranches.map(c => <option key={c.topic} value={c.topic}>{c.name}</option>)}
        </select></label>}
      </div>
      {eva && <fieldset>
        <legend>Activités du test</legend>
        <p>Par module, jusqu’à six QCM et une activité guidée de chaque type choisi, selon les disponibilités.</p>
        {options.map(([id, label]) => <label key={id} className="fg-unit">
          <input type="checkbox" disabled={busy} checked={kinds.includes(id)}
            onChange={e => setKinds(e.target.checked ? [...kinds, id] : kinds.filter(k => k !== id))} />
          {label}
        </label>)}
      </fieldset>}
      {pq && <div className="fg-note">
        <p>L’atelier avec l’enseignant garde toutes les étapes pratiques, sans note automatique.</p>
        <label className="fg-unit"><input type="checkbox" checked={decisions} disabled={busy}
          onChange={e => play(e.target.checked)} /> Ajouter un cas d’entraînement · trois décisions à prendre dans l’ordre</label>
        <small>Le cas fictif permet de jouer au quiz ou à Figaro. Le formateur évalue les gestes en atelier.</small>
      </div>}
      {units.length > 4 && <label>Rechercher dans le thème<input type="search" value={search} onChange={e => filter(e.target.value)} /></label>}
      {!pq && <div className="fg-line">
        <button disabled={busy} onClick={() => check(byYear.map(u => u.id))}>Tout sélectionner</button>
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
        <button disabled={busy || !ids.length || (eva && !kinds.length)} className="fg-primary" onClick={submit}>Préparer le jeu</button>
      </div>
    </section>
  </>
}
