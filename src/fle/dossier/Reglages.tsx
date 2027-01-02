import { matchingSets, storyTitles } from '../grammaire/possessifs'
import { accordRange, paired } from '../grammaire/accords-a1'
import { originRange } from '../grammaire/origine'
import { lexiconOrder } from './worksheet'
import { GroupDownload } from '../vocabulaire/AudioGroupe'
import { Ecoute } from './Ecoute'
import { libelleMot } from '../vocabulaire/articles'
import { greetingRange } from '../salutations-bank'
import { ListeningFields } from '../co/Listening'
import { CardOptions } from './CardOptions'
import { oralArt } from './oral-art'
import { createRng, randomSeed, shuffle } from '@/math/rng'
import { clozeTitles } from '../entrainement/textes'
import { describe } from '../entrainement/lexique'
import { limits } from '../entrainement/progression'
import { grammarRange } from '../grammaire/questions'
import { batches, minimumQuestions, trainingPlan } from '../entrainement/plan'
import type { Training } from '../entrainement/catalogue'
import { useContext, useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { ContentFields } from '../comprehension/ContentFields'
import { QuestionEditorPanel } from '../comprehension/forms'
import { familyPractice } from '../grammaire/relations'
import { pronounPractice } from '../grammaire/exercices-pronoms'
import { treeQuestions } from './tree-reading'
import { families, ofName } from './tree-families'
import { notionsFor, type Notion } from './notions'
import { SelectBox } from '@/components/generator/SelectBox'
import type { Course } from '@/grammaire/theory/fle/course'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { etreRange, type EtreFormat } from '../grammaire/etre'
import { babyOnTree, hasFamilyTree, resizeWords, vocabulary, wordBank, lexiconSize, type Options, type Word } from './parcours'
import { supportCO, supportsFor } from '../co/banque'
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
    {busy ? <p>Recherche…</p> : error ? <p role="alert">Galerie indisponible. Réessayez.</p> :
      searched && !results.length ? <p>Aucune image trouvée.</p> :
      <div className="fd-gallery">{results.map(r => <button type="button" title={r.label} key={r.id}
        onClick={() => select(r.src)}><img loading="lazy" src={r.src} alt={r.label}/></button>)}</div>}
  </>
}

export function WordEditor({ lesson, unit, words, change, onEdit, options, content }: {
  options?: Options
  lesson: Course, unit: string, words: Word[], change: (words?: Word[]) => void, onEdit?:(editing:boolean)=>void,
  content?: boolean
}) {
  const panel = useContext(QuestionEditorPanel)
  const [editing, setEditing] = useState<number>()
  function edit(i?:number) { setEditing(i); onEdit?.(i!=null) }
  const [draft, setDraft] = useState<Word>({word:''})
  const [gallery, openGallery] = useState(false)
  const [filter, search] = useState('')
  const [drag, setDrag] = useState<{from:number,to:number} | null>(null)
  const bank = wordBank(lesson, unit)
  const label = (item:Word) => item.literal ? item.word : libelleMot(item.word)
  const key = (w:Word) => w.word.toLocaleLowerCase('fr')
  const selected = new Map(words.map((w,i) => [key(w),i]))
  const pool = [...new Map([...bank,...words].map(w => [key(w),w])).values()]
  const normalize = (value: string) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu, '')
  const matches = pool.filter(item => normalize(item.word + " " + label(item)).includes(normalize(filter.trim())))
  const available = matches.filter(item => !selected.has(key(item)))
  // Saisir « 13 » passe d’abord par « 1 ». Garder les choix faits avant la saisie.
  const beforeInput = useRef<Word[]>(words)
  // Pour agrandir la liste, proposer les mots encore inutilisés avant ceux que l’on a décochés.
  const removed = useRef(new Set<string>())
  function resize(n: number, from = words) {
    const priority = (item: Word) => Number(removed.current.has(key(item)))
    change(resizeWords(from, [...pool].sort((a,b) => priority(a)-priority(b)), n))
  }
  function move(from:number,to:number) {
    if(from===to || to<0 || to>=words.length)return
    const next=words.slice()
    next.splice(to,0,...next.splice(from,1))
    change(next)
  }
  function target(event:PointerEvent<HTMLButtonElement>) {
    const list=event.currentTarget.closest('.fd-selected-list')!
    const rows=Array.from(list.querySelectorAll<HTMLElement>('.fd-selected-word'))
    const position=rows.findIndex(row=>row.getBoundingClientRect().bottom>event.clientY)
    return position<0 ? words.length-1 : Number(rows[position].dataset.index)
  }
  function mix() {
    if(words.length<2)return
    const next=shuffle(createRng(randomSeed()),words)
    if(next.every((word,index)=>word===words[index]))next.push(next.shift()!)
    change(next)
  }
  const full = words.length >= pool.length
  const tree = !content && hasFamilyTree(unit) && (!options?.view || options.view==='lexique')
  const wordsPerPage = lexiconSize(unit)
  const pageCount = Math.ceil(words.length / wordsPerPage) + (tree ? 2 - Number(babyOnTree(unit,words)) : 0)
  const start = (i: number) => { edit(i); setDraft(words[i] ?? { word:'' }); openGallery(false) }
  const duplicate = words.some((w,i) => i !== editing && label(w).toLowerCase() === label(draft).toLowerCase())
  const editor = <details className="fd-editor" open>
    <summary>Questions · {words.length} sur {pool.length}
      <button type="button" className="fd-shuffle" aria-label="Mélanger les questions" title="Mélanger les questions"
        disabled={words.length<2} onClick={event=>{event.preventDefault();mix()}}>Mélanger</button>
    </summary>
    {editing == null ? <>
      <div className="fd-quantity">
        <span>Nombre de mots</span>
        <button type="button" aria-label="Retirer une question" disabled={words.length <= 1} onClick={() => resize(words.length - 1)}>−</button>
        <NumberEntry className="pill-input" aria-label="Nombre de mots" min={1} max={pool.length} step={1}
          value={words.length} onFocus={() => { beforeInput.current = words }}
          onChange={e => resize(e.currentTarget.valueAsNumber, beforeInput.current)}/>
        <button type="button" aria-label="Ajouter une question de la banque" disabled={full} onClick={() => resize(words.length + 1)}>+</button>
      </div>
      <p className="fd-limit">{pool.length} mots dans la banque · {pageCount} {pageCount > 1 ? 'pages' : 'page'}{tree && ' dont un arbre généalogique et une page de cartes explicatives'} · {wordsPerPage} mots par page au maximum</p>
      <GroupDownload unit={unit} words={options ? lexiconOrder(words,options,unit) : words}/>
      <p className="fd-limit">Mots sélectionnés · faites glisser la poignée ou utilisez ↑ et ↓ pour les déplacer.</p>
      <div className="fd-choices fd-selected-list">
        {words.map((item,index)=>{
          const drop=drag && index===drag.to && drag.from!==index ? (index<drag.from ? 'above':'below') : undefined
          return <div key={key(item)} className="fd-selected-word" data-index={index}
            data-drop={drop} data-dragging={drag?.from===index || undefined}>
            <label>
              <input type="checkbox" checked disabled={words.length===1}
                onChange={()=>{
                  removed.current.add(key(item))
                  change(words.filter(w=>key(w)!==key(item)))
                }}/>
              {item.image ? <img src={item.image} alt="" loading="lazy"/> : <span className="fd-empty-image"/>}
              <span><b>{index+1}. </b>{label(item)}{item.feminine && <><br/>{item.feminine}</>}
                {item.question && <small>{item.question}</small>}
              </span>
            </label>
            <Ecoute compact label={label(item)} src={item.audio}/>
            <button type="button" aria-label={'Modifier la question '+(index+1)}
              title="Modifier la question, le mot ou l’image"
              onClick={()=>{start(index);setDraft(item)}}>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="m4 16 12-12a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1zM14 6l4 4"/>
              </svg>
            </button>
            <button type="button" className="fd-word-grip" disabled={words.length<2}
              aria-label={'Déplacer la question '+(index+1)} title="Glisser ou utiliser les flèches ↑ et ↓"
              onKeyDown={event=>{
                if(event.key!=='ArrowUp' && event.key!=='ArrowDown')return
                event.preventDefault()
                move(index,index+(event.key==='ArrowUp'?-1:1))
              }}
              onPointerDown={event=>{
                if(!event.isPrimary || event.button!==0)return
                event.currentTarget.setPointerCapture(event.pointerId)
                setDrag({from:index,to:index})
              }}
              onPointerMove={event=>{if(drag && event.currentTarget.hasPointerCapture(event.pointerId))setDrag({...drag,to:target(event)})}}
              onPointerUp={event=>{
                if(drag && event.currentTarget.hasPointerCapture(event.pointerId))move(drag.from,target(event))
                setDrag(null)
              }}
              onLostPointerCapture={()=>setDrag(null)} onPointerCancel={()=>setDrag(null)}>
              <svg viewBox="0 0 16 24" width="16" height="24" aria-hidden="true" fill="currentColor">
                {[5,12,19].map(y=><g key={y}><circle cx="5" cy={y} r="1.7"/><circle cx="11" cy={y} r="1.7"/></g>)}
              </svg>
            </button>
          </div>
        })}
      </div>
      <div className="fd-pool">
        <p className="fd-limit">Banque de mots</p>
        <input type="search" placeholder="Rechercher un mot" aria-label="Rechercher un mot" value={filter}
          onChange={event => search(event.currentTarget.value)}/>
        <div className="fd-choices">
          {available.map(item => {
            return <div key={key(item)}><label>
              <input type="checkbox" checked={false}
                onChange={() => {
                  removed.current.delete(key(item))
                  change([...words,item])
                }}/>
              {item.image ? <img src={item.image} alt="" loading="lazy"/> : <span className="fd-empty-image"/>}
              <span>{label(item)}{item.optional && <small> (facultatif)</small>}{item.feminine && <><br/>{item.feminine}</>}</span>
            </label>
            <Ecoute compact label={label(item)} src={item.audio}/>
            <button type="button" aria-label={'Modifier et ajouter '+label(item)}
              title="Modifier et ajouter ce mot"
              onClick={() => { start(words.length); setDraft(item) }}>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="m4 16 12-12a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1zM14 6l4 4"/>
              </svg>
            </button>
            </div>
          })}
          {!available.length && <p>{matches.length ? 'Tous les mots trouvés sont déjà dans l’exercice.' : 'Aucun mot trouvé.'}</p>}
        </div>
      </div>
      <div className="fd-search">
        {pool.length>wordsPerPage && <button type="button" onClick={()=>change(shuffle(createRng(randomSeed()),pool).slice(0,wordsPerPage))}>{wordsPerPage} mots au hasard</button>}
        <button type="button" onClick={() => change(pool)}>Tous les mots</button>
        <button type="button" onClick={() => { removed.current.clear(); change() }}>Rétablir le lexique</button>
      </div>
      <p className="fd-limit">Les exercices de vocabulaire utilisent uniquement les mots choisis.</p>
      <button type="button" onClick={() => start(words.length)}>+ Ajouter un mot</button>
    </> : <>
      <label>Banque du sous-thème
        <select value={draft.word} onChange={e=>{
          const item = pool.find(w=>w.word===e.target.value)
          if (item) setDraft(item)
        }}>
          <option value="">Choisir un mot</option>
          {pool.map(item => <option key={item.word} value={item.word}>{label(item)}</option>)}
        </select>
      </label>
      <label>Mot ou expression
        <input value={pool.some(w => w.word === draft.word) ? label(draft) : draft.word} maxLength={54} onChange={e => {
          const word = e.target.value
          const exact = pool.find(w => w.word === word.trim() || label(w) === word.trim())
          setDraft(exact ?? { ...draft, word })
        }}/>
      </label>
      <label>Question ou indice
        <textarea value={draft.question ?? ''} maxLength={240}
          onChange={event=>setDraft({...draft,question:event.currentTarget.value || undefined})}/>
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
  return content && panel?.target ? createPortal(editor,panel.target) : editor
}

export function EtreSettings({format,origin,quantity,update,label}:{format:EtreFormat|'origine',origin?:Options['origin'],quantity?:number,update:(n:number)=>void,label:string}) {
  const range=(q?:number)=>format==='origine'?originRange(q,origin):etreRange(format,q)
  const {value,max}=range(quantity)
  return <ContentFields><div className="fd-editor"><div className="fd-quantity">
    <span>Nombre de questions</span>
    <button type="button" aria-label={'Retirer une question · '+label} disabled={value===1} onClick={()=>update(value-1)}>−</button>
    <NumberEntry className="pill-input" aria-label={'Nombre de questions · '+label} min={1} max={max} step={1}
      value={value} onChange={e=>update(range(e.currentTarget.valueAsNumber).value)}/>
    <button type="button" aria-label={'Ajouter une question · '+label} disabled={value===max} onClick={()=>update(value+1)}>+</button>
  </div><p>{max} questions disponibles</p></div></ContentFields>
}

export function GreetingSettings({greeting,quantity,update}:{
  greeting:NonNullable<Options['greeting']>,quantity?:number,update:(quantity:number)=>void
}) {
  const range=greetingRange(greeting,quantity)
  if (!range) return null
  const {min,max,value}=range
  const set=(n:number)=>Number.isFinite(n) && update(Math.max(min,Math.min(max,Math.round(n))))
  return <ContentFields><div className="fd-editor"><div className="fd-quantity">
    <span>Nombre de questions</span>
    <button type="button" aria-label="Retirer une question" disabled={value<=min} onClick={()=>set(value-1)}>−</button>
    <NumberEntry className="pill-input" aria-label="Nombre de questions" min={min} max={max} step={1}
      value={value} onChange={e=>set(e.currentTarget.valueAsNumber)}/>
    <button type="button" aria-label="Ajouter une question" disabled={value>=max} onClick={()=>set(value+1)}>+</button>
  </div></div></ContentFields>
}

export function PracticeSettings({unit,quantity,update,label}:{
  unit:string, quantity?:number, update:(quantity:number)=>void, label?:string
}) {
  return <TrainingSettings unit={unit} words={[]} label={label}
    training={{subject:'grammaire',ids:[0],quantity}} update={patch=>update(patch.quantity!)}/>
}

export function ColumnCount({training,update}:{training:Training,update:(patch:Partial<Training>)=>void}) {
  if(!training.sequence || training.ids?.[0]!==3) return null
  return <div className="mode-toggle column-count-toggle" role="group" aria-label="Nombre de colonnes">
        {([1,2] as const).map(n=><button key={n} type="button" className={(training.syllableColumns ?? 1)===n?'active':''}
          aria-pressed={(training.syllableColumns ?? 1)===n} aria-label={n===1?'1 colonne':'2 colonnes'}
          onClick={()=>update({syllableColumns:n})}>{n}</button>)}
      </div>
}

export function TrainingSettings({training,words,update,label,unit,draw,picker}:{
  picker?:boolean,
  unit:string, draw?:number,
  training:Training, words:Word[], update:(patch:Partial<Training>)=>void, label?:string
}) {
  const id = training.ids?.[0]
  if (id==null || id===50) return null
  function range(id:number) {
    if (training.sequence) return limits(words.map(describe),id,training)
    if (training.subject==='grammaire') return grammarRange(unit,id,training.quantity)
    const groups = batches(words.map(describe),id)
    const min = minimumQuestions(id)
    const max = id===13 ? groups.length : groups.flat().length
    return {min,max,value:Math.min(max,training.quantity ?? max)}
  }
  const titles = training.sequence && id===49 ? clozeTitles(unit,words.map(describe),training.storyRevision??1) : undefined
  const quantityLabel = id===38 || id===40 ? 'Nombre de phrases' : id===48 ? 'Mots à dicter' : titles ? 'Mots à compléter' : 'Nombre de questions'
  function counter(name:string) {
    const {min,max,value} = range(id!)
    if (max<min || (!training.sequence && max===min)) return null
    const set = (n:number)=>Number.isFinite(n) && update({quantity:Math.min(max,Math.max(min,Math.round(n)))})
    const suffix = label ? ' · '+label : ''
    return <div className="fd-quantity">
      <span>{name}</span>
      <button type="button" aria-label={'Retirer une question'+suffix} disabled={value<=min} onClick={()=>set(value-1)}>−</button>
      <NumberEntry className="pill-input" aria-label={label ? name+' · '+label : name} min={min} max={max} step={1}
        value={value} onChange={e=>set(e.currentTarget.valueAsNumber)}/>
      <button type="button" aria-label={'Ajouter une question'+suffix} disabled={value>=max} onClick={()=>set(value+1)}>+</button>
    </div>
  }
  return <div className="fd-editor fd-task-options">
    {!picker && <ContentFields><div className="fd-editor">{counter(quantityLabel)}<ColumnCount training={training} update={update}/></div></ContentFields>}
    {titles && <label>Texte à compléter
      <select value={training.textIndex ?? ''} onChange={e=>update({textIndex:e.target.value==='' ? undefined : Number(e.target.value)})}>
        <option value="">Au hasard{draw!=null && ' · '+titles[(draw+id*111)%titles.length]}</option>
        {titles.map((title,i)=><option key={i} value={i}>{i+1}. {title}</option>)}
      </select></label>}
    {training.sequence && id===17 && <label>Présentation des syllabes
      <select value={training.reconstruction ?? 'puzzle'} onChange={e=>update({reconstruction:e.target.value==='slashes'?'slashes':'puzzle'})}>
        <option value="puzzle">Cartes-puzzle</option><option value="slashes">Barres obliques</option>
      </select></label>}
    {id===38 && <label>Propositions
      <select value={training.proposals ?? 'colors'} onChange={e=>update({proposals:e.target.value as Training['proposals']})}>
        <option value="colors">Mots en couleur</option><option value="plain">Mots sans couleur</option>
        <option value="none">Sans propositions · dictée</option>
      </select></label>}
  </div>
}

export function Reglages({ lesson, unit, options, update, peer, picker }: {
  picker?:boolean,
  peer?: Training['peer'], lesson: Course, unit: string, options: Options, update: (next: Options) => void
}) {
  const { part, training } = options
  const audio = unit!=='salutations' && (part === 'CO' || part === 'all') ? supportCO(unit,options.track) : undefined
  const sequence = training?.sequence
  const [warning, setWarning] = useState(false)
  function change(words?:Word[]) {
    if (training?.ids?.length) {
      const steps = trainingPlan(words ?? vocabulary(lesson,unit), {subject:training.subject,sequence:training.sequence}, unit)
      const possible = new Set(steps.flatMap(s => s.session!.tasks.map(t => t.id)))
      if (!training.ids.some(id=>possible.has(id))) {
        setWarning(true)
        return
      }
    }
    setWarning(false)
    update({...options,words})
  }
  if (unit==='salutations' && part==='CO') return <ContentFields>
    <ListeningFields unit={unit} options={{...options,coMode:'scenes'}} update={update}/>
  </ContentFields>
  if (options.familyMode || options.pronoun) {
    if (picker) return null
    const {draw,practiceQuantity}=options
    const {pool}=options.familyMode ? familyPractice(options.familyMode,draw,practiceQuantity)
      : pronounPractice(options.pronoun!,draw,practiceQuantity)
    return <ContentFields><div className="fd-editor">
      <SelectBox label={options.pronoun==='texte'?'Nombre de textes':'Nombre de questions'} value={String(pool.defaults!.length)}
        onChange={v=>update({...options,practiceQuantity:Number(v),practice:undefined})}>
        {Array.from({length:pool.questions.length-pool.minimum+1},(_,i)=>
          <option key={i} value={i+pool.minimum}>{i+pool.minimum}</option>)}
      </SelectBox>
    </div></ContentFields>
  }
  if (options.possessive==='relier') return <ContentFields>
    <div className="fd-editor"><SelectBox label="Groupes à relier" value={String(Math.abs(options.draw??0)%matchingSets.length)}
      onChange={v=>update({...options,draw:Number(v),practice:undefined})}>
      {matchingSets.map(([first,second],i)=><option key={i} value={i}>{i+1} · {first.answer}, {second.answer}…</option>)}
    </SelectBox></div>
  </ContentFields>
  if (options.possessive) return options.possessive==='texte' ? <ContentFields>
    <div className="fd-editor"><SelectBox label="Texte à compléter" value={String(Math.abs(options.draw??0)%storyTitles.length)}
      onChange={v=>update({...options,draw:Number(v)})}>
      {storyTitles.map((title,i)=><option key={i} value={i}>{i+1} · {title}</option>)}
    </SelectBox></div>
  </ContentFields> : null
  if (options.accordA1) {
    const {max,value}=accordRange(options.accordA1,options.practiceQuantity)
    return <div className="fd-editor"><SelectBox label={paired(options.accordA1)?'Questions par exercice':'Nombre de questions'} value={String(value)}
      onChange={v=>update({...options,practiceQuantity:Number(v)})}>
      {Array.from({length:max},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}
    </SelectBox></div>
  }
  if (options.clockReading) return null
  if (options.treeReading) return <ContentFields>
    <div className="fd-editor"><SelectBox label="Arbre généalogique" value={String(options.familyIndex ?? 0)}
      onChange={v=>update({...options,familyIndex:Number(v),practice:undefined})}>
      {families.map((family,i)=><option key={i} value={i} disabled={!treeQuestions(unit,options.words ?? vocabulary(lesson,unit),options.treeReading!,i).length}>{i+1} · La famille {ofName(family[5])}</option>)}
    </SelectBox></div>
  </ContentFields>
  if (picker && !training && part==='grammaire' && !options.grammarNotion) return null
  if (options.origin) return options.origin==='theorie' ? null : <EtreSettings format="origine" origin={options.origin} label="Pays d’origine" quantity={options.practiceQuantity}
    update={practiceQuantity=>update({...options,practiceQuantity})}/>
  if (options.etre) return <EtreSettings format={options.etre} label={unit==='metiers'?'Avoir au présent':'Être au présent'} quantity={options.practiceQuantity}
    update={practiceQuantity=>update({...options,practiceQuantity})}/>
  if (options.greeting) {
    const {greeting}=options
    return <GreetingSettings greeting={greeting} quantity={options.practiceQuantity} update={practiceQuantity=>update({...options,practiceQuantity})}/>
  }
  return <>
    {part==='grammaire' && options.grammarNotion && <SelectBox label="Notion travaillée" value={options.grammarNotion}
      onChange={v=>update({...options,grammarNotion:v as Notion,practice:undefined,grammarOffset:undefined})}>
      {notionsFor(unit)?.filter(([key])=>!['possessifs','temps','prepositions'].includes(key)).map(([key,label])=><option key={key} value={key}>{label}</option>)}
    </SelectBox>}
    {!training && part==='grammaire' && <PracticeSettings unit={unit} quantity={options.practiceQuantity}
      update={practiceQuantity=>update({...options,practiceQuantity,grammarRevision:options.grammarRevision ?? 1})}/>}
    {training && <TrainingSettings picker={picker} unit={unit} draw={options.draw} training={{...training,peer}} words={options.words ?? vocabulary(lesson,unit)}
      update={patch=>update({...options,...(training.subject==='grammaire' && {grammarRevision:options.grammarRevision ?? 1}),training:{...training,...patch}})}/>}
    {(part==='all' || part==='PO' && !options.poMode) && (unit==='salutations' || oralArt(unit)) &&
      <CardOptions lesson={lesson} unit={unit} options={options}/>}
    {audio && <>
      {supportsFor(unit).length > 1 && <SelectBox label="Écoute" value={String(options.track ?? 0)}
        onChange={value => update({ ...options, track:Number(value), questions:undefined, scenario:part === 'CO' ? Number(value) : undefined })}>
        {supportsFor(unit).map(({id,title,script},i) => <option key={id} value={i}>
          {title}{script && !script.src ? ' · à enregistrer' : ''}
        </option>)}
      </SelectBox>}
      {audio.src ? <>
        <GroupDownload unit={unit} source={audio.src}/>
        <audio aria-label="Préécoute" controls preload="none" style={{width:'100%'}} src={audio.src}/>
      </> : <p className="fd-limit">{audio.script?.type} · Audio à enregistrer. Lire le texte deux fois.</p>}
      <details className="fd-script">
        <summary>Transcription · {audio.title}</summary>
        <p>{audio.transcription}</p>
      </details>
    </>}
    {options.lexiconGroup != null && options.view==='lexique' && <p className="fd-limit">
      La sélection met à jour les exercices de cette fiche. Les exercices sans mot compatible disparaissent.
    </p>}
    {sequence && options.lexiconGroup != null && <p className="fd-limit">Ici, modifier les mots adapte seulement cet exercice.</p>}
    {warning && <p role="alert">Choix conservé. Il faut davantage de mots compatibles pour cet exercice.</p>}
    {(part === 'lexique' && options.view !== 'map' || part === 'vocabulaire') &&
      <WordEditor lesson={lesson} unit={unit} options={part === 'lexique' ? options : undefined}
        content={part === 'vocabulaire'} words={options.words ?? vocabulary(lesson,unit)} change={change}/>}
  </>
}
