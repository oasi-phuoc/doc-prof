import { pageCounts, situationsFor } from '@/fle/fide/catalogue'
import { libelleMot } from '@/fle/vocabulaire/articles'
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { writingBank } from '@/fle/ecriture/bank'
import { readingBank, formats, formatNames, readingFormats } from '@/fle/lectures/bank'
import type { Training } from '@/fle/entrainement/catalogue'
import { TrainingSettings, WordEditor } from '@/fle/dossier/Reglages'
import { categories, fleMenu, menuActivity, type FleMenu, type FleOption } from '@/fle/activity-menu'
import { parts, vocabulary as defaultWords, type Word } from '@/fle/dossier/parcours'
import type { ExerciseBlock } from '@/math/types'
import { comprehensionPicks, fleExerciseChoices, theoryFor, type FlePick } from './fle-selection'
import { ExercisePicker } from './ExercisePicker'
import { normalizeSearch as normalize } from './worksheet-selection'

const skills = ['CO','CE','PO','PE'] as const

function groupItems(items:FleOption[]) {
  const groups = new Map<string,FleOption[]>()
  for (const item of items) {
    const name = item.stage ?? item.section
    if (!groups.has(name)) groups.set(name,[])
    groups.get(name)!.push(item)
  }
  return [...groups]
}

export function FleExerciseDialog({menu:original,block:source,onClose,onGenerate}:{
  menu:FleMenu, block:ExerciseBlock, onClose:()=>void, onGenerate:(picks:FlePick[],block:ExerciseBlock)=>void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const {unit,current} = original
  const lexicon = original.items.find(i=>i.options?.view==='lexique')
  const activity = lexicon && menuActivity({...source,topic:original.topic})
  const lesson = activity && activity.lesson!=='B1' ? activity.lesson : undefined
  const [choosing,setChoosing] = useState(!!lesson)
  const [editing,setEditing] = useState(false)
  const [words,setWords] = useState<Word[]>(()=>source.fleDossier?.words ??
    (source.fleVocabulary?.unit===unit ? source.fleVocabulary.words : undefined) ?? (lesson ? defaultWords(lesson,unit) : []))
  // Conserver le brouillon dans le dialogue. « Annuler » ne touche jamais à la fiche.
  const block = useMemo(()=>!lesson ? source : {
    ...source, fleDossier:source.fleDossier && {...source.fleDossier,words}, fleVocabulary:{unit,words},
  },[source,unit,words,lesson])
  const menu = useMemo(()=>activity && lesson ? fleMenu(activity,block) : original,[original,activity,block,lesson])
  const {items,objectives,vocabulary,review,initial} = fleExerciseChoices(menu)
  function changeWords(next?:Word[]) {
    if (!lesson || !activity) return
    const updated = next ?? defaultWords(lesson,unit)
    const complete = vocabulary.every(i=>checked.has(i.id))
    if (complete) {
      const revised = fleMenu(activity,{...block,fleDossier:block.fleDossier && {...block.fleDossier,words:updated},
        fleVocabulary:{unit,words:updated}})
      setChecked(new Set([...checked,...fleExerciseChoices(revised).vocabulary.map(i=>i.id)]))
    }
    setWords(updated)
  }
  const [checked,setChecked] = useState(initial)
  const [settings,setSettings] = useState<Record<string,Partial<Training>>>({})
  const [aids,setAids] = useState<Record<string,boolean>>({
    'vocabulaire-11': current.id==='vocabulaire-11' && block.fleDossier?.training?.help==='guide',
    'vocabulaire-36': current.id!=='vocabulaire-36' || block.fleDossier?.training?.help!=='autonome',
  })
  const hasReadings = !!readingBank(unit)
  const hasLevels = hasReadings || !!writingBank(unit || menu.topic)
  const availableFormats = readingFormats(unit)
  const [format,setFormat] = useState<typeof formats[number]>()
  const [advanced,setAdvanced] = useState(!!block.fleDossier?.advanced)
  const [banks] = useState(()=>({
    PO:comprehensionPicks(menu,block,'PO'), PE:comprehensionPicks(menu,block,'PE'),
    CO:comprehensionPicks(menu,block,'CO'), CE:comprehensionPicks(menu,block,'CE'),
  }))
  const defaultCounts = {
    CO:Math.min(1,banks.CO.length), CE:Math.min(1,banks.CE.length),
    PO:Math.min(1,banks.PO.length), PE:Math.min(1,banks.PE.length),
  }
  const [counts,setCounts] = useState(defaultCounts)
  const [search,setSearch] = useState('')
  const filter = normalize(search.trim())
  const guide = items.find(i=>i.guide)
  const columns = categories.map(category=>({
    category,
    groups:groupItems(items.filter(item=>item.category === category && item!==objectives && item!==review && !item.guide && !item.skill)),
  }))
  const picks:FlePick[] = []
  if (guide && checked.has(guide.id)) picks.push({id:guide.id})
  if (objectives && checked.has(objectives.id)) picks.push({id:objectives.id})
  for (const {category,groups} of columns) {
    if (category === 'Communication') {
      const recorded = banks.CO.slice(0,counts.CO).map(p=>p.scenario)
      const rank = (pick:FlePick)=>{
        // Respecter la situation choisie, même sans piste du même numéro.
        if (pick.id===current.id && current.skill!=='CO' && pick.scenario===block.fleDossier?.scenario) return -1
        return recorded.includes(pick.scenario) ? recorded.indexOf(pick.scenario) : recorded.length
      }
      const ordered = skills.map(skill=>banks[skill].slice().sort((a,b)=>rank(a)-rank(b)))
      for (let i=0;i<Math.max(...Object.values(counts));i++) {
        skills.forEach((skill,index)=>{
          if (i>=counts[skill] || !ordered[index][i]) return
          picks.push({...ordered[index][i],advanced,format:skill==='CE' ? format : undefined})
        })
      }
    }
    for (const [,group] of groups) for (const item of group) if (checked.has(item.id)) {
      const options = settings[item.id]
      picks.push({id:item.id,...options,...(options && 'textIndex' in options && {textIndex:options.textIndex ?? null}),aid:item.options?.training?.sequence ? aids[item.id] : undefined})
    }
  }
  if (review && checked.has(review.id)) picks.push({id:review.id})
  function toggle(group:FleOption[],value:boolean) {
    const next = new Set(checked)
    for (const item of group) {
      if (value) {
        const theory = theoryFor(items,item)
        if (theory && !items.some(i=>checked.has(i.id) && theoryFor(items,i)===theory)) next.add(theory.id)
        next.add(item.id)
      } else next.delete(item.id)
    }
    setChecked(next)
  }
  function changeCount(skill:typeof skills[number], amount:number) {
    const count = Math.max(0,Math.min(banks[skill].length,Math.trunc(amount || 0)))
    setCounts({...counts,[skill]:count})
  }
  useEffect(()=>{
    if (!choosing) ref.current?.querySelector<HTMLElement>('input:checked')?.scrollIntoView({block:'nearest'})
  },[choosing])
  return <ExercisePicker className="fle-pick" title={choosing?'Choisir les mots':'Composer la fiche'}
    subtitle={menu.units.get(menu.unit)} step={lesson ? 'Étape '+(choosing?1:2)+' sur 2' : undefined}
    search={search} onSearch={choosing ? undefined : setSearch} onClose={onClose}>
    {choosing && lesson ? <>
      <div className="fle-choose-words">
        <p>Choisis les mots à travailler. Les exercices proposés à l’étape suivante dépendent de ta sélection.</p>
        <WordEditor unit={unit} lesson={lesson} words={words} change={changeWords} onEdit={setEditing}/>
      </div>
      <div className="exercise-picker-actions">
        <b aria-live="polite">{words.length} mot{words.length>1?'s':''} sélectionné{words.length>1?'s':''}</b>
        <button type="button" onClick={onClose}>Annuler</button>
        <button type="button" disabled={editing || !words.length} onClick={()=>setChoosing(false)}>Choisir les exercices</button>
      </div>
    </> : <>
    {lesson && <div className="fle-chosen">
      <button type="button" onClick={()=>setChoosing(true)}>Modifier les mots ({words.length})</button>
      <span title={words.map(w=>w.literal ? w.word : libelleMot(w.word)).join(' · ')}>{words.map(w=>w.literal ? w.word : libelleMot(w.word)).join(' · ')}</span>
    </div>}
    {objectives && <label className="fle-pick-guide">
      <input type="checkbox" checked={checked.has(objectives.id)} onChange={e=>toggle([objectives],e.target.checked)}/>
      <b>{objectives.label}</b> <span>Première page de l’élève, avant le vocabulaire</span>
    </label>}
    {guide && <label className="fle-pick-guide">
      <input type="checkbox" checked={checked.has(guide.id)} onChange={e=>toggle([guide],e.target.checked)}/>
      <b>Guide pédagogique</b> <span>En tête du corrigé enseignant uniquement, sans en-tête ni pied de page</span>
    </label>}
    <div ref={ref} className="fle-pick-columns">
      {columns.map(({category,groups})=>{
        const visible = groups.map(([name,group])=>({name,group:group.filter(i=>
          normalize([name,i.stage,i.label].join(' ')).includes(filter))})).filter(g=>g.group.length)
        const numbers = category === 'Communication' ? skills.filter(s=>banks[s].length && normalize(parts[s]).includes(filter)) : []
        const total = groups.flatMap(([,g])=>g).filter(i=>checked.has(i.id)).length +
          (category === 'Communication' ? counts.CO+counts.CE+counts.PO+counts.PE : 0)
        const categoryItems = groups.flatMap(([,group])=>group)
        const hasBanks = category === 'Communication' && skills.some(skill=>banks[skill].length)
        function selectCategory(value:boolean) {
          toggle(categoryItems,value)
          if (hasBanks) setCounts(value ? {
            CO:banks.CO.length, CE:banks.CE.length, PO:banks.PO.length, PE:banks.PE.length,
          } : {CO:0,CE:0,PO:0,PE:0})
        }
        return <section key={category} aria-label={category}>
          <h3>{category}<span>{total}</span>
            <button type="button" aria-label={'Tout sélectionner · '+category}
              disabled={!categoryItems.length && !hasBanks} onClick={()=>selectCategory(true)}>Tout</button>
            <button type="button" aria-label={'Tout désélectionner · '+category}
              disabled={!total} onClick={()=>selectCategory(false)}>Aucun</button>
          </h3>
          {!!numbers.length && <div className="fle-pick-counts">
            <strong>Nombre sur la fiche</strong>
            {items.some(i=>i.options?.scenario != null) && <label>Niveau de l’écrit
              <select aria-label="Niveau de l’écrit" value={advanced?'plus':'normal'} onChange={e=>setAdvanced(e.target.value==='plus')}>
                <option value="normal">{hasLevels ? 'Facile' : 'Standard'}</option><option value="plus">{hasLevels ? 'Avancé' : 'Renforcé'}</option>
              </select>
            </label>}
            {hasReadings && numbers.includes('CE') && <label>Réponses en lecture
              <select value={format ?? 'mixte'} onChange={e=>setFormat(availableFormats.find(f=>f===e.target.value))}>
                <option value="mixte">Mixte</option>
                {availableFormats.map(f=><option key={f} value={f}>{formatNames[f]}</option>)}
              </select>
            </label>}
            {numbers.map(skill=>{
              const max = banks[skill].length
              return <label key={skill}>
                <span>{parts[skill]}<small>{max} support{max>1?'s':''} disponible{max>1?'s':''}</small>
                  {skill==='PO' && <small>Situation illustrée, rôles A et B et cartes à découper</small>}</span>
                <input type="number" min={0} max={max} step={1} aria-label={parts[skill]} value={counts[skill] || ''}
                  placeholder="0" onChange={e=>changeCount(skill,e.target.valueAsNumber)}/>
              </label>
            })}
          </div>}
          {visible.map(({name,group})=>{
            return <div className="fle-pick-group" key={name}>
              <strong>{name}</strong>
              {group.map(item=><Fragment key={item.id}>
                <label>
                  <input type="checkbox" checked={checked.has(item.id)} onChange={e=>toggle([item],e.target.checked)}/>
                  <span>{item.label}{item.options?.fide && <small className="fide-hint">{pageCounts(item.options.fide).student} feuilles élève · Plan de cours avec le corrigé</small>}</span>
                </label>
                {checked.has(item.id) && item.options?.training &&
                  <TrainingSettings showQuantity={false} unit={unit} words={words} label={item.label}
                    training={{...item.options.training,...(current.id===item.id && block.fleDossier?.training),...settings[item.id]}}
                    update={patch=>setSettings({...settings,[item.id]:{...settings[item.id],...patch}})}/>}
                {checked.has(item.id) && item.options?.training?.sequence && item.id in aids &&
                  <select className="fle-pick-aid" aria-label={item.id==='vocabulaire-11'?'Aide pour les définitions':'Aide pour les phrases'}
                    value={aids[item.id]?'yes':'no'} onChange={e=>setAids({...aids,[item.id]:e.target.value==='yes'})}>
                    <option value="no">Sans aide</option>
                    <option value="yes">{item.id==='vocabulaire-11'?'Avec la première lettre':'Avec l’image'}</option>
                  </select>}
              </Fragment>)}
            </div>
          })}
          {category==='Mise en situation' && <div className="fle-pick-group">
            <SituationIdeas situations={menu.situations} filter={filter}/>
            {menu.units.size>1 && <details className="fide-list" open={filter ? true : undefined}>
              <summary>Autres situations du thème</summary>
              {Array.from(menu.units,([id,name])=>id===menu.unit ? null :
                <SituationIdeas key={id} name={name} filter={filter} situations={situationsFor(id || menu.topic,name)}/>)}
            </details>}
          </div>}
          {!visible.length && !numbers.length && category!=='Mise en situation' && <p>{filter?'Aucun résultat.':'Aucun exercice pour ce sous-thème.'}</p>}
        </section>
      })}
    </div>
    {review && <label className="fle-pick-guide">
      <input type="checkbox" checked={checked.has(review.id)} onChange={e=>toggle([review],e.target.checked)}/>
      <b>{review.label}</b> <span>Dernière page · vocabulaire, grammaire et communication</span>
    </label>}
    <div className="exercise-picker-actions">
      {!!vocabulary.length && <button type="button" onClick={()=>{
        const suggested = new Set(initial)
        for (const item of items) {
          if (['match','practice'].includes(item.options?.view ?? '') ||
            ['theorie','grammaire','bilan'].includes(item.id)) suggested.add(item.id)
        }
        setChecked(suggested)
        setCounts(defaultCounts)
        setSearch('')
      }}>Proposer une fiche</button>}
      <button type="button" onClick={()=>{setChecked(new Set());setCounts({CO:0,CE:0,PO:0,PE:0})}}>Tout décocher</button>
      <button type="button" onClick={onClose}>Annuler</button>
      <button type="button" disabled={!picks.length} onClick={()=>onGenerate(picks,block)}>Générer la fiche</button>
    </div>
    </>}
  </ExercisePicker>
}

function SituationIdeas({situations,name,filter}:{
  situations:FleMenu['situations'], name?:string, filter:string
}) {
  const {grammar,available,planned} = situations
  const matches = (task:string)=>normalize([name,grammar,task].join(' ')).includes(filter)
  const tasks = planned.filter(matches)
  // Le parcours actif a déjà sa case à cocher dans la liste des exercices.
  const existing = name ? available.filter(matches) : []
  if (!tasks.length && !existing.length) return null
  return <div className="fide-ideas">
    {name && <b>{name}</b>}
    {grammar && <div>Grammaire · {grammar}</div>}
    {existing.map(title=><div key={title}>{title} · Disponible</div>)}
    {!!tasks.length && <><strong>À concevoir</strong>
      <ul>{tasks.map(task=><li key={task}>{task}</li>)}</ul>
    </>}
  </div>
}
