import { useContext, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { QuestionEditorPanel } from '../comprehension/forms'
import { QuestionGrip, type QuestionDrag } from '../comprehension/QuestionGrip'
import { revealQuestionEditor } from '../comprehension/QuestionControls'
import type { Options } from '../dossier/parcours'
import { listeningScenes, listeningSet, type SceneRow } from '../listening-set'
import { editScene, moveScene, sceneChoices } from './scene-choices'
import './scene-picker.css'

const letter=(n:number)=>'ABCDEF'[n]
const role=(slot:number)=>slot<5 ? 'Dialogue '+slot : 'Leurre '+(slot-4)
const scenes=new Map(listeningScenes.map(s=>[s.code,s]))
const normalize=(text:string)=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()

function SceneEditor({unit,index,rows,save,close}:{
  unit:string,index:number,rows:SceneRow[],save:(next:SceneRow[])=>void,close:()=>void
}) {
  const [code,setCode]=useState(rows[index].code)
  const [slot,setSlot]=useState(rows[index].slot)
  const [position,setPosition]=useState(index)
  const [search,setSearch]=useState('')
  const current=scenes.get(code)!
  const {theme,catalogue}=sceneChoices(unit)
  const used=new Map(rows.flatMap((row,i)=>i===index?[]:[[scenes.get(row.code)!.image,letter(i)] as const]))
  const matches=catalogue.filter(c=>normalize(c.label).includes(normalize(search.trim())))
  const groups=[['Liés au thème',matches.filter(c=>theme.includes(c))],
    ['Autres scènes du catalogue',matches.filter(c=>!theme.includes(c))]] as const
  const other=rows.findIndex(r=>r.slot===slot)
  return <section className="fd-editor fq-rich-editor co-scene-editor" ref={revealQuestionEditor}
    onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();close()}}} aria-label={'Modifier la scène '+letter(index)}>
    <h4>Scène {letter(index)} · {role(rows[index].slot)}</h4>
    <label>Position sur la feuille
      <select value={position} onChange={e=>setPosition(Number(e.target.value))}>
        {rows.map((_,i)=><option key={i} value={i}>{letter(i)} · position {i+1}</option>)}
      </select>
    </label>
    <label>Numéro dans l’écoute
      <select value={slot} onChange={e=>setSlot(Number(e.target.value))}>
        {[1,2,3,4,5,6].map(n=><option key={n} value={n}>{role(n)}{n>4?' · sans audio':''}</option>)}
      </select>
    </label>
    {other!==index && <p className="fd-limit">La scène {letter(other)} devient « {role(rows[index].slot)} ».</p>}
    <label>Rechercher une scène
      <input type="search" placeholder="Mot du titre" value={search} onChange={e=>setSearch(e.target.value)}/>
    </label>
    <label>{slot<=4?'Dialogue et image':'Image du leurre'} · {theme.length} pour ce thème
      <select value={code} onChange={e=>setCode(Number(e.target.value))}>
        {!matches.includes(current) && <option value={code}>{current.label} · sélection actuelle</option>}
        {groups.map(([label,items])=>items.length>0 && <optgroup key={label} label={label+' ('+items.length+')'}>
          {items.map(s=><option key={s.code} value={s.code} disabled={used.has(s.image)}>
            {s.label}{used.has(s.image)?' · déjà en '+used.get(s.image):''}
          </option>)}
        </optgroup>)}
      </select>
    </label>
    {!matches.length && <p role="status">Aucune scène trouvée. Essayez un autre mot.</p>}
    <img src={current.image} alt={current.label}/>
    <p>{current.label}</p>
    {slot<=4 ? <audio controls preload="none" key={code} src={current.src} aria-label="Écouter le dialogue sélectionné"/>
      : <p className="fd-limit">Cette image reste sans numéro. Aucun audio ne sera joué.</p>}
    <div className="fq-rich-editor-actions">
      <button type="button" className="button primary" onClick={()=>save(moveScene(editScene(rows,index,code,slot),index,position))}>Enregistrer</button>
      <button type="button" className="button secondary" onClick={close}>Annuler</button>
    </div>
  </section>
}

export function ScenePicker({unit,options,update}:{unit:string,options:Options,update:(next:Options)=>void}) {
  const panel=useContext(QuestionEditorPanel)
  const detail=panel?.detail
  const id=useId()
  const {rows}=listeningSet(options.draw,unit,options.sceneRevision,options.sceneRows)
  const [drag,setDrag]=useState<QuestionDrag>(null)
  const [editing,setEditing]=useState<{code:number,key:string,button:HTMLButtonElement}>()
  const [playing,setPlaying]=useState<number>()
  const player=useRef<HTMLAudioElement>(null)
  const key=[panel?.scope,unit,options.draw,options.sceneRevision,JSON.stringify(options.sceneRows)].join('/')
  const active=editing && editing.key===key && (!panel || panel.current) && (!detail || detail.selected.has(id))
  const index=active ? rows.findIndex(r=>r.code===editing.code) : -1
  useEffect(()=>{
    if(index<0 && editing){
      setEditing(undefined)
      if(detail?.selected.has(id))detail.close()
    }
  },[index,editing,detail,id])
  useEffect(()=>{
    const audio=player.current
    return ()=>audio?.pause()
  },[key,panel?.current])
  function close(){
    detail?.close()
    setEditing(undefined)
    requestAnimationFrame(()=>editing?.button.focus())
  }
  function save(next:SceneRow[]){
    if(editing)close()
    update({...options,sceneRows:next})
  }
  function move(from:number,to:number) {
    const next=moveScene(rows,from,to)
    if(next!==rows)save(next)
  }
  const editor=index>=0 && <SceneEditor key={rows[index].code} unit={unit} index={index} rows={rows} save={save} close={close}/>
  return <div className="fd-editor fq-picker co-scene-picker">
    <b>Scènes · 4 dialogues et 2 leurres</b>
    <p className="fd-limit">Déplacez les images de A à F. Le crayon permet de choisir le dialogue et son numéro d’écoute.</p>
    <audio hidden ref={player} onEnded={()=>setPlaying(undefined)} onPause={()=>setPlaying(undefined)}/>
    <div className="fq-picks">{rows.map(({code,slot},i)=>{
      const scene=scenes.get(code)!
      const drop=drag && i===drag.to && i!==drag.from ? (i<drag.from?'above':'below') : undefined
      return <div key={code} className="fq-selected" data-drop={drop} data-dragging={drag?.from===i || undefined}>
        <b>{letter(i)}.</b>
        {slot<=4 && <button type="button" className="co-play" aria-label={(playing===code?'Pause · ':'Écouter · ')+role(slot)}
          onClick={()=>{
            const audio=player.current!
            if(playing===code){audio.pause();return}
            audio.src=scene.src
            void audio.play().then(()=>setPlaying(code)).catch(()=>setPlaying(undefined))
          }}>{playing===code?'Ⅱ':'▶'}</button>}
        <button type="button" className="co-edit" title={scene.label} aria-label={'Modifier la scène '+letter(i)+' · '+role(slot)}
          aria-expanded={index===i} aria-controls={detail?'activity-options-panel':undefined} onClick={e=>{
            player.current?.pause()
            setEditing({code,key,button:e.currentTarget})
            if(detail)detail.open(id)
            else panel?.show('content')
          }}>
          <span>{role(slot)} · {scene.label}</span>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
            <path d="M14 5l5 5M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15z"/>
          </svg>
        </button>
        <button type="button" className="co-step" disabled={!i} aria-label={'Monter la scène '+letter(i)} onClick={()=>move(i,i-1)}>↑</button>
        <button type="button" className="co-step" disabled={i===5} aria-label={'Descendre la scène '+letter(i)} onClick={()=>move(i,i+1)}>↓</button>
        <QuestionGrip n={i} label={'Déplacer la scène '+letter(i)} drag={drag} setDrag={setDrag} move={move}/>
      </div>
    })}</div>
    {detail ? detail.target && editor && createPortal(editor,detail.target) : editor}
  </div>
}
