import { libelleMot } from '@/fle/vocabulaire/articles'
import { useEffect, useMemo, useRef, useState } from 'react'
import { WordEditor } from '@/fle/dossier/Reglages'
import { categories, fleMenu, menuActivity, speakingLabels, writingLabels, type FleMenu, type FleOption } from '@/fle/activity-menu'
import { parts, vocabulary as defaultWords, type Word } from '@/fle/dossier/parcours'
import type { ExerciseBlock } from '@/math/types'
import { comprehensionPicks, writingPicks, fleExerciseChoices, theoryFor, type FlePick } from './fle-selection'
import { ExercisePicker } from './ExercisePicker'
import { normalizeSearch as normalize } from './worksheet-selection'

import { oralLabels } from '@/fle/co/media'

const skills = ['CO','CO2','CE','PO','PO2','PE','PE2','PE3'] as const

const supplements='Exercices complémentaires'
function groupItems(items:FleOption[],complements:FleOption[]) {
  const groups = new Map<string,FleOption[]>()
  for (const item of items) {
    const name = complements.includes(item) ? supplements : item.options?.grammarNotion ? item.section : item.stage ?? item.section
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
  const {items:principal,objectives,vocabulary,review,initial} = fleExerciseChoices(menu)
  const items=[...principal,...menu.complements]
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
  const [banks] = useState(()=>({
    PO:comprehensionPicks(menu,block,'PO'), PO2:comprehensionPicks(menu,block,'PO2'), ...writingPicks(menu,block),
    CO:comprehensionPicks(menu,block,'CO'), CO2:comprehensionPicks(menu,block,'CO2'), CE:comprehensionPicks(menu,block,'CE'),
  }))
  const labels={...parts,...writingLabels,PE:banks.PE2.length?writingLabels.PE:parts.PE,...oralLabels,...speakingLabels,PO:banks.PO2.length?speakingLabels.PO:parts.PO}
  const defaultCounts = {
    CO:Math.min(1,banks.CO.length), CO2:Math.min(1,banks.CO2.length), CE:Math.min(1,banks.CE.length),
    PO:Math.min(1,banks.PO.length), PO2:Math.min(1,banks.PO2.length), PE:Math.min(1,banks.PE.length), PE2:Math.min(1,banks.PE2.length), PE3:Math.min(1,banks.PE3.length),
  }
  const [counts,setCounts] = useState(defaultCounts)
  const graded=menu.topic.startsWith('fle-a1')
  const [difficult,setDifficult]=useState(source.fleDossier?.part==='CE' && !!source.fleDossier.advanced)
  const [search,setSearch] = useState('')
  const filter = normalize(search.trim())
  const guide = items.find(i=>i.guide)
  const columns = categories.map(category=>({
    category,
    groups:groupItems(items.filter(item=>item.category === category && item!==objectives && item!==review && !item.guide && !item.skill),menu.complements),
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
      const ordered = skills.map(skill=>skill.startsWith('PE') && banks.PE2.length ? banks[skill] : banks[skill].slice().sort((a,b)=>rank(a)-rank(b)))
      for (let i=0;i<Math.max(...Object.values(counts));i++) {
        skills.forEach((skill,index)=>{
          if (i>=counts[skill] || !ordered[index][i]) return
          const pick=ordered[index][i]
          picks.push(skill==='CE' && graded ? {...pick,advanced:difficult} : pick)
        })
      }
    }
    for (const [,group] of groups) for (const item of group) if (checked.has(item.id)) {
      picks.push({id:item.id})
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
          normalize([name,i.section,i.stage,i.label].join(' ')).includes(filter))})).filter(g=>g.group.length)
        const numbers = category === 'Communication' ? skills.filter(s=>banks[s].length && normalize(labels[s]).includes(filter)) : []
        const total = groups.flatMap(([,g])=>g).filter(i=>checked.has(i.id)).length +
          (category === 'Communication' ? Object.values(counts).reduce((n,count)=>n+count,0) : 0)
        const categoryItems = groups.flatMap(([,group])=>group)
        const hasBanks = category === 'Communication' && skills.some(skill=>banks[skill].length)
        function selectCategory(value:boolean) {
          toggle(categoryItems,value)
          if (hasBanks) setCounts(value ? {
            CO:banks.CO.length, CO2:banks.CO2.length, CE:banks.CE.length, PO:banks.PO.length, PO2:banks.PO2.length, PE:banks.PE.length, PE2:banks.PE2.length, PE3:banks.PE3.length,
          } : {CO:0,CO2:0,CE:0,PO:0,PO2:0,PE:0,PE2:0,PE3:0})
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
            {graded && numbers.includes('CE') && counts.CE>0 && <label>
              <span>Niveau de lecture</span>
              <select value={difficult?'plus':'normal'} onChange={e=>setDifficult(e.target.value==='plus')}>
                <option value="normal">Facile · A1.1 · 5 questions</option>
                <option value="plus">Difficile · A1.2 · 10 questions</option>
              </select>
            </label>}
            {numbers.map(skill=>{
              const max = banks[skill].length
              return <label key={skill}>
                <span>{labels[skill]}</span>
                <input type="number" min={0} max={max} step={1} aria-label={labels[skill]} value={counts[skill] || ''}
                  placeholder="0" onChange={e=>changeCount(skill,e.target.valueAsNumber)}/>
              </label>
            })}
          </div>}
          {visible.map(({name,group})=>{
            const options=group.map(item=><label key={item.id}>
                  <input type="checkbox" checked={checked.has(item.id)} onChange={e=>toggle([item],e.target.checked)}/>
                  <span>{item.options?.step?.notion && item.label===item.section ? 'Fiche de théorie' : item.label}</span>
              </label>)
            if (name===supplements) return <details className="fle-pick-group" key={name}
              open={!!filter || group.some(i=>checked.has(i.id))}>
              <summary>{name}</summary>{options}
            </details>
            return <div className="fle-pick-group" key={name}><strong>{name}</strong>{options}</div>
          })}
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
        for (const item of principal) {
          if (['match','practice'].includes(item.options?.view ?? '') ||
            ['theorie','grammaire','bilan'].includes(item.id)) suggested.add(item.id)
        }
        setChecked(suggested)
        setCounts(defaultCounts)
        setSearch('')
      }}>Proposer une fiche</button>}
      <button type="button" onClick={()=>{setChecked(new Set());setCounts({CO:0,CO2:0,CE:0,PO:0,PO2:0,PE:0,PE2:0,PE3:0})}}>Tout décocher</button>
      <button type="button" onClick={onClose}>Annuler</button>
      <button type="button" disabled={!picks.length} onClick={()=>onGenerate(picks,block)}>Générer la fiche</button>
    </div>
    </>}
  </ExercisePicker>
}
