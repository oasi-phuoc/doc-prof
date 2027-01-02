import { useEffect, useRef, useState } from 'react'
import { allows, labels, type Subject } from './policy'
import { access, sessionKey } from './current'
import { menuFor } from './menu'
import type { BankCopy, EvaKind, Selection, formatInventory } from './programmes'
import { activities, genres, type Activity } from './activities'
import { selectedSize, sizeOf } from './quantity'

const normalized = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr').trim()

export default function BankPicker({ previous, done, cancel, append }: {
  append?: boolean;
  previous?: Selection; done: (copy: BankCopy) => void; cancel: () => void
}) {
  const rights = access()
  const domains = (Object.keys(labels) as Subject[]).filter(domain => (!append || domain !== 'logistique-pq') && allows(rights, { domain }))
  const [domain, setDomain] = useState(previous?.domain ?? domains[0])
  const choices = menuFor(rights, domain)
  const [topic, setTopic] = useState(previous?.topic ?? choices[0]?.topic)
  const branch = choices.find(c => c.topic === topic) ?? choices[0]
  const units = branch?.units ?? []
  const [decisions, play] = useState(!!previous?.decisions)
  const [skill, chooseSkill] = useState<Activity | 'co' | 'all'>(previous?.activity ?? (previous?.listening ? 'co' : 'all'))
  const [advanced, setAdvanced] = useState(!!previous?.advanced)
  const difficult = skill==='ce' && domain==='fle-a1' && advanced
  const [genre, setGenre] = useState(previous?.genre ?? '')
  const listening = skill === 'co'
  const activity = skill === 'co' || skill === 'all' ? undefined : skill
  const formats = skill === 'co' || skill === 'ce' || skill === 'pe' ? genres[skill] : undefined
  const [inventory, show] = useState<{
    domain: Subject; topic: string; skill: keyof typeof genres; counts: Awaited<ReturnType<typeof formatInventory>>
  }>()
  useEffect(() => {
    if (skill !== 'ce' && skill !== 'pe' && skill !== 'co') return
    let cancelled = false
    void import('./programmes').then(({ formatInventory }) => formatInventory(access(), domain, topic, skill))
      .then(counts => { if (!cancelled) show({ domain, topic, skill, counts }) })
      .catch(() => { if (!cancelled) show(undefined) })
    return () => { cancelled = true }
  }, [domain, topic, skill])
  const counts = inventory?.domain === domain && inventory.topic === topic && inventory.skill === skill
    ? inventory.counts : undefined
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
  const available = (id: string) => genre && counts ? counts.get(id)?.get(genre) ?? 0 : undefined
  const absent = ids.filter(id => available(id) === 0)
  const empty = ids.length > 0 && absent.length === ids.length
  const [search, filter] = useState('')
  const [busy, setBusy] = useState(false)
  const attempt = useRef(0)
  useEffect(() => () => { attempt.current++ }, [])
  const [failed, warn] = useState(false)
  const [prepared, store] = useState<{ key: string; copy: BankCopy; limit?: number }>()
  const key = JSON.stringify([domain, topic, ids, skill, genre, kinds, decisions, difficult])
  const current = prepared?.key === key ? prepared : undefined
  const original = previous?.domain === domain && previous.topic === topic &&
    !!previous.advanced === difficult && previous.activity === activity && (previous.genre ?? '') === genre && !!previous.listening === listening && JSON.stringify(previous.evaKinds ?? ['verification']) === JSON.stringify(kinds) &&
    previous.ids.length === ids.length && ids.every(id => previous.ids.includes(id))
  const limit = current ? current.limit : original ? previous?.limit : undefined
  const sizes = current && sizeOf(current.copy.distribution, current.limit)
  const matchingBranches = choices.filter(branch => !eva || !diploma || branch.name.startsWith(diploma))
  const byYear = units.filter(u => !year || String(u.year) === year)
  const query = normalized(search)
  const visible = byYear.filter(u => normalized(u.name).includes(query))
  const hidden = byYear.filter(u => ids.includes(u.id) && !visible.includes(u))
  const related = eva && query ? matchingBranches.filter(b => b.topic !== topic).flatMap(b =>
    b.units.filter(u => (!year || String(u.year) === year) && normalized(u.name).includes(query))
      .map(unit => ({ branch: b, unit }))) : []
  const [selections, remember] = useState<Record<string,{ ids:string[]; year:string }>>({})
  const selectionKey = (d: Subject, topic: string) => d + '/' + topic
  function change(d: Subject, key?: string) {
    const topics = menuFor(rights, d)
    const next = topics.find(b => b.topic === key) ?? topics[0]
    if (next?.topic === topic && d === domain) return
    const last = next && selections[selectionKey(d, next.topic)]
    if (branch) remember({ ...selections, [selectionKey(domain, branch.topic)]: { ids, year } })
    if (domain !== d) {
      chooseSkill('all')
      setAdvanced(false)
      setGenre('')
      play(false)
      setDiploma('')
      setKinds(['verification'])
    }
    setYear(last?.year ?? '')
    setDomain(d)
    setTopic(next?.topic)
    check(last?.ids ?? next?.units.slice(0, d === 'logistique-pq' ? 1 : undefined).map(u => u.id) ?? [])
    filter('')
    warn(false)
  }
  async function submit(inspect = false) {
    if (busy) return
    const id = ++attempt.current
    const scope = sessionKey()
    setBusy(true)
    warn(false)
    try {
      const [{ prepareSelection, selectedUnits }, { nextGameSeed }] = await Promise.all([
        import('./programmes'), import('../game-run'),
      ])
      if (id !== attempt.current || sessionKey() !== scope) return
      let copy = current?.copy
      if (copy) selectedUnits(access(), copy.bank)
      else {
        const seed = previous?.domain === domain && previous.topic === topic ? previous.seed : nextGameSeed(0)
        copy = await prepareSelection(access(), {
          domain, topic, ids, seed, listening, activity, genre: genre || undefined, ...(difficult && {advanced:true}), decisions: pq && decisions, evaKinds: eva ? kinds : undefined,
        })
      }
      if (id !== attempt.current || sessionKey() !== scope) return
      if (inspect) store({ key, copy, limit: limit && copy.distribution.totals.includes(limit) ? limit : undefined })
      else done(selectedSize(copy, limit))
    } catch { if (id === attempt.current) warn(true) }
    finally { if (id === attempt.current) setBusy(false) }
  }
  return <>
    <div className="fg-row"><h1>Par thème ou module</h1><button onClick={cancel} disabled={busy}>Retour</button></div>
    {busy && <div className="fg-note fg-row">
      <strong role="status">Chargement des questions de {branch.name}…</strong>
      <button onClick={() => { attempt.current++; setBusy(false) }}>Annuler la préparation</button>
    </div>}
    <section className="fg-panel" aria-busy={busy}>
      <div className="fg-filters">
        <label>Matière et niveau<select disabled={busy} value={domain} onChange={e => change(e.target.value as Subject)}>
          {domains.map(id => <option key={id} value={id}>{labels[id]}</option>)}
        </select></label>
        {domain.startsWith('fle-') && <label>Activité<select value={skill} disabled={busy}
          onChange={e => { chooseSkill(e.target.value as typeof skill); setGenre('') }}>
          <option value="all">Lecture, langue et atelier guidé</option>
          <option value="co">Compréhension orale · Document et questions</option>
          {Object.entries(activities).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select></label>}
        {domain==='fle-a1' && skill==='ce' && <label>Niveau de lecture<select disabled={busy}
          value={advanced?'plus':'normal'} onChange={e=>setAdvanced(e.target.value==='plus')}>
          <option value="normal">Facile · A1.1 · 5 questions</option>
          <option value="plus">Difficile · A1.2 · 10 questions</option>
        </select></label>}
        {formats && <label>Format du support<select disabled={busy} value={genre} onChange={e => setGenre(e.target.value)}>
          <option value="">{listening ? 'Tous les formats à choix unique' : 'Tous les formats'}</option>
          {Object.entries(formats).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select></label>}
        {eva && <label>Diplôme<select value={diploma} disabled={busy} onChange={e => {
          setDiploma(e.target.value)
          if (!branch?.name.startsWith(e.target.value)) change(domain, choices.find(c => c.name.startsWith(e.target.value))?.topic)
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
      {activity && <p className="fg-note">{activity === 'ce'
        ? 'Les documents à choix unique sont jouables en quiz. Les questions ouvertes se travaillent en atelier.'
        : 'Cette activité se travaille en atelier avec son modèle, sans points.'}</p>}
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
      {(eva || units.length > 4) && <label>{eva ? 'Rechercher un module par numéro ou par titre' : 'Rechercher dans le thème'}
        <input type="search" value={search} disabled={busy} onChange={e => filter(e.target.value)} /></label>}
      {query && <div className="fg-line">
        <button disabled={busy} onClick={() => filter('')}>Effacer la recherche</button>
        <small role="status">{visible.length} résultat{visible.length !== 1 && 's'} dans ce thème</small>
      </div>}
      {!!hidden.length && <details>
        <summary>{hidden.length} rubrique{hidden.length > 1 ? 's cochées' : ' cochée'} hors recherche</summary>
        <ul>{hidden.map(u => <li key={u.id}>{u.name}</li>)}</ul>
      </details>}
      {!pq && <div className="fg-line">
        <button disabled={busy || !visible.length} onClick={() => check(byYear.filter(u =>
          !query || ids.includes(u.id) || visible.includes(u)).map(u => u.id))}>
          {query ? 'Cocher les résultats' : 'Tout sélectionner'}
        </button>
        {query && <button disabled={busy || !visible.length} onClick={() => check(visible.map(u => u.id))}>
          Garder seulement les résultats
        </button>}
        <button disabled={busy} onClick={() => check([])}>Tout retirer</button>
      </div>}
      {visible.map(u => <label className="fg-unit" key={u.id}>
        <input type={pq ? 'radio' : 'checkbox'} disabled={busy} name="rubrique" checked={ids.includes(u.id)}
          onChange={e => check(pq ? [u.id] : e.target.checked ? [...ids, u.id] : ids.filter(id => id !== u.id))} />
        <span>{u.name}{u.year && <small>Année {u.year}</small>}
          {genre && counts && <small>{available(u.id) || 'Aucun'} support{(available(u.id) ?? 0) > 1 ? 's' : ''} dans ce format</small>}
        </span>
      </label>)}
      {!!related.length && <section className="fg-stack fg-note">
        <h2>Dans les autres thèmes</h2>
        <p>Ouvre un module seul. En revenant au thème actuel, tu retrouveras les cases cochées.</p>
        {related.map(({ branch: b, unit }) => <button disabled={busy} key={b.topic + '/' + unit.id} onClick={() => {
          change(domain, b.topic)
          setYear(year)
          check([unit.id])
        }}>
          {unit.name}<small>{b.name} · Année {unit.year}</small>
        </button>)}
      </section>}
      {!!absent.length && <div className="fg-warn" role="status">
        <p>{empty ? 'Aucun support dans les rubriques cochées.' :
          'Ce format manque dans certaines rubriques cochées.'} Choisis un autre format ou change les rubriques.</p>
        {!empty && <button disabled={busy} onClick={() => check(ids.filter(id => !absent.includes(id)))}>
          Garder les rubriques disponibles
        </button>}
      </div>}
      {!!visible.length && !empty && !pq && ids.length > 0 && (!eva || kinds.length > 0) && (current && sizes ? <section className="fg-stack fg-note">
        <h2>Questions par rubrique</h2>
        <ul>{sizes.sections.map((unit, i) => <li key={i}>
          <strong>{unit.name} · {unit.count} sur {unit.length}</strong>
          {unit.example && <small>{unit.example}</small>}
        </li>)}</ul>
        {current.copy.questions.length > 0 ? <>
          <label>Nombre de questions
            <select value={limit ?? ''} disabled={busy} onChange={e => store({ ...current, limit: Number(e.target.value) || undefined })}>
              <option value="">Toutes · {current.copy.questions.length}</option>
              {current.copy.distribution.totals.slice(0, -1).map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <small>Chaque rubrique jouable garde au moins une question. Les documents liés restent entiers.</small>
        </> : <p>Cette sélection ne contient aucune question à choix unique.</p>}
        <small>{current.copy.tasks.length} activité(s) guidée(s) conservée(s) à part.</small>
      </section> : <button disabled={busy} onClick={() => submit(true)}>
        {limit ? 'Modifier la quantité · ' + limit : 'Choisir le nombre de questions'}
      </button>)}
      {failed && <div role="alert" className="fg-warn">Impossible de charger cette sélection. Réessaie ou choisis une autre rubrique.</div>}
      <div className="fg-row">
        <strong role="status">{busy ? 'Préparation…' : !visible.length ? 'Aucune rubrique trouvée.'
          : eva && !kinds.length ? 'Coche au moins une activité du test.'
          : ids.length ? ids.length + (ids.length === 1 ? ' rubrique' : ' rubriques') : 'Coche au moins une rubrique.'}</strong>
        <button disabled={busy || !visible.length || empty || !ids.length || (eva && !kinds.length)} className="fg-primary" onClick={() => submit()}>Préparer le jeu</button>
      </div>
    </section>
  </>
}
