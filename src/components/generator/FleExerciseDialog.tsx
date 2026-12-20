import { useEffect, useRef, useState } from 'react'
import { categories, type FleMenu, type FleOption } from '@/fle/activity-menu'
import { parts } from '@/fle/dossier/parcours'
import type { ExerciseBlock } from '@/math/types'
import { comprehensionPicks, type FlePick } from './fle-selection'
import './fle-exercise-dialog.css'

const skills = ['CO','CE','PO','PE'] as const
const normalize = (value:string) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu,'')

function groupItems(items:FleOption[]) {
  const groups = new Map<string,FleOption[]>()
  for (const item of items) {
    const name = item.category === 'Vocabulaire' && item.stage ? item.stage : item.section
    if (!groups.has(name)) groups.set(name,[])
    groups.get(name)!.push(item)
  }
  return [...groups]
}

export function FleExerciseDialog({menu,block,onClose,onGenerate}:{
  menu:FleMenu, block:ExerciseBlock, onClose:()=>void, onGenerate:(picks:FlePick[])=>void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const {items,current} = menu
  const initial = new Set(current.skill ? [] : [current.id])
  const vocabulary = items.filter(i=>i.options?.view === 'lexique' || i.explanation)
  const sequence = items.filter(i=>i.options?.training?.sequence === 'a1')
  const defaults = [...vocabulary,...sequence]
  if (vocabulary.includes(current)) defaults.forEach(i=>initial.add(i.id))
  const [checked,setChecked] = useState(initial)
  const [counts,setCounts] = useState({CO:Number(current.skill === 'CO'),CE:Number(current.skill === 'CE'),
    PO:Number(current.skill === 'PO'),PE:Number(current.skill === 'PE')})
  const [advanced,setAdvanced] = useState(!!block.fleDossier?.advanced)
  const [banks] = useState(()=>({
    PO:comprehensionPicks(menu,block,'PO'), PE:comprehensionPicks(menu,block,'PE'),
    CO:comprehensionPicks(menu,block,'CO'), CE:comprehensionPicks(menu,block,'CE'),
  }))
  const [search,setSearch] = useState('')
  const filter = normalize(search.trim())
  const guide = items.find(i=>i.guide)
  const columns = categories.map(category=>({
    category,
    groups:groupItems(items.filter(item=>item.category === category && !item.guide && !item.skill)),
  }))
  const picks:FlePick[] = []
  if (guide && checked.has(guide.id)) picks.push({id:guide.id})
  for (const {category,groups} of columns) {
    if (category === 'Communication') {
      const recorded = banks.CO.slice(0,counts.CO).map(p=>p.scenario)
      const rank = (pick:FlePick)=>recorded.includes(pick.scenario) ? recorded.indexOf(pick.scenario) : recorded.length
      const ordered = skills.map(skill=>banks[skill].slice().sort((a,b)=>rank(a)-rank(b)))
      for (let i=0;i<Math.max(...Object.values(counts));i++) {
        skills.forEach((skill,index)=>{
          if (i<counts[skill] && ordered[index][i]) picks.push({...ordered[index][i],advanced})
        })
      }
    }
    for (const [,group] of groups) for (const item of group) if (checked.has(item.id)) picks.push({id:item.id})
  }
  function toggle(group:FleOption[],value:boolean) {
    const next = new Set(checked)
    for (const item of group) {
      if (value) next.add(item.id)
      else next.delete(item.id)
    }
    setChecked(next)
  }
  useEffect(()=>{
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLElement>('.fle-pick-columns input:checked')?.scrollIntoView({block:'nearest'})
    return ()=>dialog.close()
  },[])
  return <dialog ref={ref} className="fle-pick" onCancel={onClose} aria-labelledby="fle-pick-title">
    <div className="fle-pick-top">
      <div><h2 id="fle-pick-title">Composer la fiche</h2>
        <p>{menu.units.get(menu.unit)}</p>
      </div>
      <input type="search" value={search} onChange={e=>setSearch(e.target.value)}
        placeholder="Rechercher une notion, un exercice…" aria-label="Rechercher une notion ou un exercice"/>
      <button type="button" onClick={onClose} aria-label="Fermer">×</button>
    </div>
    {guide && <label className="fle-pick-guide">
      <input type="checkbox" checked={checked.has(guide.id)} onChange={e=>toggle([guide],e.target.checked)}/>
      <b>Guide pédagogique</b> <span>En tête du corrigé enseignant uniquement, sans en-tête ni pied de page</span>
    </label>}
    <div className="fle-pick-columns">
      {columns.map(({category,groups})=>{
        const visible = groups.map(([name,group])=>({name,group:group.filter(i=>
          normalize([name,i.stage,i.label].join(' ')).includes(filter))})).filter(g=>g.group.length)
        const numbers = category === 'Communication' ? skills.filter(s=>banks[s].length && normalize(parts[s]).includes(filter)) : []
        const total = groups.flatMap(([,g])=>g).filter(i=>checked.has(i.id)).length +
          (category === 'Communication' ? counts.CO+counts.CE+counts.PO+counts.PE : 0)
        return <section key={category} aria-label={category}>
          <h3>{category}<span>{total}</span></h3>
          {!!numbers.length && <div className="fle-pick-counts">
            <strong>Nombre sur la fiche</strong>
            {items.some(i=>i.options?.scenario != null) && <label>Niveau de l’écrit
              <select aria-label="Niveau de l’écrit" value={advanced?'plus':'normal'} onChange={e=>setAdvanced(e.target.value==='plus')}>
                <option value="normal">Standard</option><option value="plus">Renforcé</option>
              </select>
            </label>}
            {numbers.map(skill=>{
              const max = banks[skill].length
              return <label key={skill}>
                <span>{parts[skill]}<small>{max} support{max>1?'s':''} disponible{max>1?'s':''}</small></span>
                <input type="number" min={0} max={max} step={1} aria-label={parts[skill]} value={counts[skill] || ''}
                  placeholder="0" onChange={e=>setCounts({...counts,[skill]:Math.max(0,Math.min(max,Math.trunc(e.target.valueAsNumber || 0)))})}/>
              </label>
            })}
          </div>}
          {visible.map(({name,group})=>{
            const all = group.every(i=>checked.has(i.id))
            return <div className="fle-pick-group" key={name}>
              <div><strong>{name}</strong>{group.length > 1 && <button type="button" aria-label={(all?'Désélectionner ':'Sélectionner ')+name}
                onClick={()=>toggle(group,!all)}>{all?'Aucun':'Tout'}</button>}</div>
              {group.map(item=><label key={item.id}>
                <input type="checkbox" checked={checked.has(item.id)} onChange={e=>toggle([item],e.target.checked)}/>
                {item.label}
              </label>)}
            </div>
          })}
          {!visible.length && !numbers.length && <p>{filter?'Aucun résultat.':'Aucun exercice pour ce sous-thème.'}</p>}
        </section>
      })}
    </div>
    <div className="fle-pick-actions">
      {!!sequence.length && <button type="button" onClick={()=>toggle(defaults,!defaults.every(i=>checked.has(i.id)))}>
        {defaults.every(i=>checked.has(i.id))?'Décocher le vocabulaire':'Tout le vocabulaire'}
      </button>}
      {!!vocabulary.length && <button type="button" onClick={()=>{
        const suggested = new Set(defaults.map(i=>i.id))
        for (const item of items) {
          if (['match','practice'].includes(item.options?.view ?? '') ||
            ['theorie','grammaire','bilan'].includes(item.id)) suggested.add(item.id)
        }
        setChecked(suggested)
        setCounts({CO:1,CE:1,PO:1,PE:1})
        setSearch('')
      }}>Proposer une fiche</button>}
      <button type="button" onClick={()=>{setChecked(new Set());setCounts({CO:0,CE:0,PO:0,PE:0})}}>Tout décocher</button>
      <button type="button" onClick={onClose}>Annuler</button>
      <button type="button" disabled={!picks.length} onClick={()=>onGenerate(picks)}>Générer la fiche</button>
    </div>
  </dialog>
}
