import { TrainingOptions } from '../entrainement/Options'
import { useRef, useState } from 'react'
import { SelectBox } from '@/components/generator/SelectBox'
import type { Course } from '@/grammaire/theory/fle/course'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { stepId } from './worksheet'
import { CardOptions } from './CardOptions'
import { oralArt } from './oral-art'
import { parts, plan, resizeWords, stepTitle, vocabulary, wordBank, wordsPerPage, type Options, type Word } from './parcours'
import { listening, tracks } from './ecoutes'
import type { GalleryImage } from '@/gallery/catalog'
import './reglages.css'

function Gallery({ select }: { select: (image: string) => void }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<GalleryImage[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  async function search() {
    setBusy(true)
    setError(false)
    try {
      const { galleryImages, filterGallery } = await import('@/gallery/catalog')
      setResults(filterGallery(galleryImages, query, '', '', '').slice(0, 36))
    } catch { setError(true) } finally { setBusy(false) }
  }
  const [searched, setSearched] = useState(false)
  return <>
    <div className="fd-search">
      <input aria-label="Chercher une illustration" placeholder="Ex. passeport" value={query}
        onChange={e => setQuery(e.target.value)} onKeyDown={e => {
          if (e.key === 'Enter') { e.preventDefault(); setSearched(true); void search() }
        }}/>
      <button type="button" disabled={busy} onClick={() => { setSearched(true); void search() }}>Chercher</button>
    </div>
    {busy ? <p>Recherche…</p> : error ? <p role="alert">Galerie indisponible. Réessaie.</p> :
      searched && !results.length ? <p>Aucune image trouvée.</p> :
      <div className="fd-gallery">{results.map(r => <button type="button" title={r.label} key={r.id}
        onClick={() => select(r.src)}><img loading="lazy" src={r.src} alt={r.label}/></button>)}</div>}
  </>
}

export function WordEditor({ lesson, unit, words, change }: {
  lesson: Course, unit: string, words: Word[], change: (words?: Word[]) => void
}) {
  const [editing, edit] = useState<number>()
  const [draft, setDraft] = useState<Word>({word:''})
  const [gallery, openGallery] = useState(false)
  const [filter, search] = useState('')
  const pool = wordBank(lesson, unit)
  const selected = new Set(words.map(w => w.word.toLocaleLowerCase('fr')))
  const normalize = (value: string) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu, '')
  const matches = pool.filter(item => normalize(item.word).includes(normalize(filter.trim())))
  // Saisir « 13 » passe d’abord par « 1 ». Garder les choix faits avant la saisie.
  const beforeInput = useRef<Word[]>(words)
  const resize = (n: number, from = words) => change(resizeWords(from, pool, n))
  const full = words.length >= pool.length
  const start = (i: number) => { edit(i); setDraft(words[i] ?? { word:'' }); openGallery(false) }
  const duplicate = words.some((w,i) => i !== editing && w.word.toLowerCase() === draft.word.trim().toLowerCase())
  return <details className="fd-editor" open>
    <summary>Mots à apprendre ({words.length})</summary>
    {editing == null ? <>
      <div className="fd-quantity">
        <span>Nombre de mots</span>
        <button type="button" aria-label="Retirer un mot" disabled={words.length <= 1} onClick={() => resize(words.length - 1)}>−</button>
        <NumberEntry className="pill-input" aria-label="Nombre de mots" min={1} max={pool.length} step={1}
          value={words.length} onFocus={() => { beforeInput.current = words }}
          onChange={e => resize(e.currentTarget.valueAsNumber, beforeInput.current)}/>
        <button type="button" aria-label="Ajouter un mot de la banque" disabled={full} onClick={() => resize(words.length + 1)}>+</button>
      </div>
      <p className="fd-limit">{pool.length} mots dans la banque · {Math.ceil(words.length / wordsPerPage)} {words.length > wordsPerPage ? 'pages' : 'page'} · {wordsPerPage} mots par page au maximum</p>
      <details className="fd-pool">
        <summary>Choisir dans la banque du sous-thème</summary>
        <input type="search" placeholder="Rechercher un mot" aria-label="Rechercher un mot" value={filter}
          onChange={event => search(event.currentTarget.value)}/>
        <div className="fd-choices">
          {matches.map(item => {
            const checked = selected.has(item.word.toLocaleLowerCase('fr'))
            return <label key={item.word}>
              <input type="checkbox" checked={checked} disabled={checked ? words.length === 1 : full}
                onChange={() => change(checked ? words.filter(w => w.word.toLocaleLowerCase('fr') !== item.word.toLocaleLowerCase('fr')) : [...words, item])}/>
              {item.image && <img src={item.image} alt="" loading="lazy"/>}
              <span>{item.word}</span>
            </label>
          })}
          {!matches.length && <p>Aucun mot trouvé.</p>}
        </div>
      </details>
      <div className="fd-search">
        <button type="button" onClick={() => change(pool)}>Tous les mots</button>
        <button type="button" onClick={() => change()}>Rétablir le lexique</button>
      </div>
      <p className="fd-limit">Les exercices de vocabulaire utilisent uniquement les mots choisis.</p>
      {words.map((w,i) => <div key={i} className="fd-row">
        <button type="button" onClick={() => start(i)} aria-label={'Modifier le mot ' + (i+1)}>
          {w.image && <img src={w.image} alt=""/>}<span>{w.word}</span>
        </button>
        <button type="button" aria-label={'Retirer ' + w.word} disabled={words.length === 1}
          onClick={() => change(words.filter((_,n) => n !== i))}>×</button>
      </div>)}
      <button type="button" disabled={full} onClick={() => start(words.length)}>+ Ajouter un mot</button>
    </> : <>
      <SelectBox label="Banque du sous-thème" value={draft.word} onChange={word => {
        const item = pool.find(w => w.word === word)
        if (item) setDraft(item)
      }}>
        <option value="">Choisir un mot</option>
        {pool.map(item => <option key={item.word} value={item.word}>{item.word}</option>)}
      </SelectBox>
      <label>Mot ou expression
        <input value={draft.word} maxLength={54} onChange={e => {
          const word = e.target.value
          const exact = pool.find(w => w.word === word.trim())
          setDraft(exact ?? { word, image: draft.image })
        }}/>
      </label>
      {draft.image && <img className="fd-preview" src={draft.image} alt="Illustration choisie"/>}
      <button type="button" onClick={() => openGallery(!gallery)}>{gallery ? 'Fermer la galerie' : 'Changer l’image'}</button>
      {gallery && <Gallery select={image => { setDraft({...draft, image}); openGallery(false) }}/>}
      {duplicate && <p role="alert">Ce mot est déjà sur la fiche.</p>}
      <div className="fd-search">
        <button type="button" disabled={!draft.word.trim() || duplicate} onClick={() => {
          const next = words.slice()
          next[editing] = { ...draft, word:draft.word.trim() }
          change(next)
          edit(undefined)
        }}>Appliquer</button>
        <button type="button" onClick={() => edit(undefined)}>Annuler</button>
      </div>
    </>}
  </details>
}

export function Reglages({ lesson, unit, options, update }: {
  lesson: Course, unit: string, options: Options, update: (next?: Options) => void
}) {
  const { part, step } = options
  if (options.training) {
    const words = options.words ?? vocabulary(lesson,unit)
    return <>
      <TrainingOptions options={options} words={words} update={update} unit={unit}/>
      {options.training.subject === 'vocabulaire' && <WordEditor lesson={lesson} unit={unit}
        words={words} change={words => update({...options,words})}/>}
      {!step && <button type="button" className="button secondary" onClick={() => update({part:'all',words:options.words})}>Dossier du sous-thème</button>}
      <button type="button" className="button secondary" onClick={() => update()}>Activités individuelles</button>
    </>
  }
  const all = part === 'all'
  const steps = step ? plan(lesson, unit, { ...options, part:'all' }) : []
  return <>
    {step ? <SelectBox label="Contenu de cette page" value={stepId(step)}
      onChange={value => {
        const target = steps.find(s => stepId(s) === value)
        if (target) update({ ...options, part:target.part, step:target, draw:undefined })
      }}>
      {steps.map(s => <option key={stepId(s)} value={stepId(s)}>{stepTitle(s)}</option>)}
    </SelectBox> : <SelectBox label="Pages du dossier" value={part}
      onChange={value => update({ ...options, part:value as Options['part'] })}>
      <option value="all">Tout le sous-thème</option>
      {Object.entries(parts).map(([id,label]) => <option key={id} value={id}>{label}</option>)}
    </SelectBox>}
    <SelectBox label="Niveau de l’écrit" value={options.advanced ? 'plus' : 'normal'}
      onChange={value => update({ ...options, advanced:value === 'plus' })}>
      <option value="normal">{lesson.level} standard</option>
      <option value="plus">{lesson.level} renforcé · fin {lesson.level}</option>
    </SelectBox>
    {(all || part === 'PO') && oralArt(unit) &&
      <CardOptions lesson={lesson} unit={unit} options={options} update={update}/>}
    {(all || part === 'CO' || part === 'guide') && <>
      {tracks[unit].length > 1 && <SelectBox label="Écoute" value={String(options.track ?? 0)}
        onChange={value => update({ ...options, track:Number(value) })}>
        {tracks[unit].map(([id],i) => <option key={id} value={i}>Piste {i+1}</option>)}
      </SelectBox>}
      <audio aria-label="Préécoute" controls preload="none" style={{width:'100%'}} src={listening(unit, options.track).src}/>
    </>}
    {(all || part === 'lexique' || part === 'vocabulaire' || part === 'guide') && <WordEditor lesson={lesson} unit={unit}
      words={options.words ?? vocabulary(lesson,unit)} change={words => update({...options,words})}/>}
    <button type="button" className="button secondary" onClick={() => update()}>Activités individuelles</button>
  </>
}
