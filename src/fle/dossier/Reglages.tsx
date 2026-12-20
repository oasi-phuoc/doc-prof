import { useState } from 'react'
import { SelectBox } from '@/components/generator/SelectBox'
import type { Course } from '@/grammaire/theory/fle/course'
import { familyCards } from '../vocabulaire/famille-cartes'
import { themeFor } from '../vocabulaire/themes'
import { lessonBank } from '../enchante/bank'
import { parts, vocabulary, type Options, type Word } from './parcours'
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

function Editor({ lesson, unit, words, change }: {
  lesson: Course, unit: string, words: Word[], change: (words?: Word[]) => void
}) {
  const [editing, edit] = useState<number>()
  const [draft, setDraft] = useState<Word>({word:''})
  const [gallery, openGallery] = useState(false)
  const bank = lessonBank('fle-' + lesson.id, unit === 'nationalites' || unit === 'metiers' ? unit : undefined)!
  const groups = unit === 'monVisage' ? ['visage'] : unit === 'etatCivil' ? []
    : unit === 'a1-l02' ? ['famille-mila','groupes','proches','entourage']
    : unit === 'tenue' ? ['tenues','dehors','accessoires'] : unit === 'portrait' ? ['visage']
    : unit === 'identite' ? ['argent-administration','ecole-bureau','temps-calendrier','identité'] : undefined
  const pool = themeFor(unit)?.cards ?? [...vocabulary(lesson, unit), ...(unit === 'tenue' ? familyCards : bank?.images ?? []).filter(w => !groups || groups.includes(w.group))]
    .filter((w, i, list) => list.findIndex(item => item.word === w.word) === i)
  const start = (i: number) => { edit(i); setDraft(words[i] ?? { word:'' }); openGallery(false) }
  const duplicate = words.some((w,i) => i !== editing && w.word.toLowerCase() === draft.word.trim().toLowerCase())
  return <details className="fd-editor" open>
    <summary>Mots à apprendre ({words.length})</summary>
    {editing == null ? <>
      {words.map((w,i) => <div key={i} className="fd-row">
        <button type="button" onClick={() => start(i)} aria-label={'Modifier le mot ' + (i+1)}>
          {w.image && <img src={w.image} alt=""/>}<span>{w.word}</span>
        </button>
        <button type="button" aria-label={'Retirer ' + w.word} disabled={words.length === 1}
          onClick={() => change(words.filter((_,n) => n !== i))}>×</button>
      </div>)}
      <button type="button" onClick={() => start(words.length)}>+ Ajouter un mot</button>
      <button type="button" onClick={() => change()}>Rétablir le lexique</button>
    </> : <>
      <SelectBox label="Banque du sous-thème" value={draft.word} onChange={word => {
        const item = pool.find(w => w.word === word)
        if (item) setDraft({ word, image: item.image, audio: item.audio, note: 'note' in item ? item.note : undefined })
      }}>
        <option value="">Choisir un mot</option>
        {pool.map(item => <option key={item.word} value={item.word}>{item.word}</option>)}
      </SelectBox>
      <label>Mot ou expression
        <input value={draft.word} maxLength={54} onChange={e => {
          const word = e.target.value
          const exact = pool.find(w => w.word === word.trim())
          setDraft({ ...draft, word, audio: exact?.audio, note: undefined })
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
  const { part } = options
  const all = part === 'all'
  return <>
    <SelectBox label="Pages du dossier" value={part}
      onChange={value => update({ ...options, part:value as Options['part'] })}>
      <option value="all">Tout le sous-thème</option>
      {Object.entries(parts).map(([id,label]) => <option key={id} value={id}>{label}</option>)}
    </SelectBox>
    <SelectBox label="Niveau de l’écrit" value={options.advanced ? 'plus' : 'normal'}
      onChange={value => update({ ...options, advanced:value === 'plus' })}>
      <option value="normal">{lesson.level} standard</option>
      <option value="plus">{lesson.level} renforcé · fin {lesson.level}</option>
    </SelectBox>
    {(all || part === 'CO' || part === 'guide') && <>
      {tracks[unit].length > 1 && <SelectBox label="Écoute" value={String(options.track ?? 0)}
        onChange={value => update({ ...options, track:Number(value) })}>
        {tracks[unit].map(([id],i) => <option key={id} value={i}>Piste {i+1}</option>)}
      </SelectBox>}
      <audio aria-label="Préécoute" controls preload="none" style={{width:'100%'}} src={listening(unit, options.track).src}/>
    </>}
    {(all || part === 'lexique' || part === 'vocabulaire') && <Editor lesson={lesson} unit={unit}
      words={options.words ?? vocabulary(lesson,unit)} change={words => update({...options,words})}/>}
    <button type="button" className="button secondary" onClick={() => update()}>Activités individuelles</button>
  </>
}
