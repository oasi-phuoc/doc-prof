import { ActivityInstruction, ActivityQuestions, editableItemQuestion } from '@/components/generator/ActivityQuestions'
import {useRef,useState,type ReactNode} from 'react'
import type {MathItem,PhraseCategory,PhraseImageClue} from '@/math/types'
import {PHRASE_CATEGORY_LABELS,PHRASE_COLORS} from './phrase-banks'
import {GATTEGNO_PICTOGRAMS,INTERROGATIVE_PICTOGRAMS,NEGATION_PICTOGRAMS} from './phrase-pictograms'
import tcfPictures from './phrase-tcf-pictures.generated.json'
import {VocabImagePicker} from '@/tcf/VocabImagePicker'
import {MAX_PHRASE_IMAGE_CLUES,nounPicture,newPictureSentence} from './phrase-images'
const choices=[...GATTEGNO_PICTOGRAMS.map(image=>({...image,theme:'Gattegno — pronoms et verbes'})),...INTERROGATIVE_PICTOGRAMS.map(image=>({...image,theme:'Gattegno — mots interrogatifs'})),...NEGATION_PICTOGRAMS.map(image=>({...image,theme:'Gattegno — négation'})),...tcfPictures.map(image=>({...image,theme:'TCF — objets, personnages et lieux'}))]

export function PhraseImageEditor({items,instruction,maxQuestions,onChangeItems,onChangeInstruction,refresh}:{items:MathItem[];instruction:string;maxQuestions?:number;onChangeItems:(items:MathItem[])=>void;onChangeInstruction:(instruction:string)=>void;refresh?:ReactNode}) {
  const [selected,setSelected]=useState<{item:number;clue:number}|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  const close=()=>{setSelected(null);requestAnimationFrame(()=>trigger.current?.focus())}
  const update=(index:number,patch:Partial<MathItem>)=>onChangeItems(items.map((item,i)=>i===index?{...item,...patch}:item))
  const cluesFor=(index:number,clues:PhraseImageClue[])=>update(index,{phraseImages:clues})
  function moveClue(itemIndex: number, from: number, to: number) {
    const clues = items[itemIndex]?.phraseImages
    const clue = clues?.[from]
    if (!clues || !clue || to < 0 || to >= clues.length) return
    cluesFor(itemIndex, clues.toSpliced(from, 1).toSpliced(to, 0, clue))
  }
  const patchClue=(item:number,clue:number,patch:Partial<PhraseImageClue>)=>cluesFor(item,(items[item]?.phraseImages??[]).map((value,i)=>i===clue?{...value,...patch}:value))
  const imageLabel=(src:string)=>choices.find(image=>image.src===src)?.label
  return <div className="phrase-libre-editor">
    <div className="activity-content-heading"><b>Questions</b>{refresh}</div>
    <ActivityInstruction><label className="phrase-libre-field"><span>Consigne</span><textarea value={instruction} onChange={event=>onChangeInstruction(event.target.value)}/></label></ActivityInstruction>
    <small>Choisissez les images, leur ordre et la nature des mots. Adaptez l’exemple après avoir changé les images.</small>
    <ActivityQuestions as="div" items={items} className="phrase-image-editor-list"
      question={(_, index) => editableItemQuestion(items, index, onChangeItems, maxQuestions)}>
      {(item, itemIndex) => <div className="phrase-libre-card">
      <b>Phrase {itemIndex+1}</b>
      {(item.phraseImages??[]).map((clue,index)=><div className="phrase-image-editor-clue" key={index} style={{borderColor:PHRASE_COLORS[clue.category]}}>
        <span>{index+1}.</span>
        <label>Nature du mot<select aria-label={`Nature de l’indice ${index+1}, phrase ${itemIndex+1}`} value={clue.category} onChange={event=>patchClue(itemIndex,index,{category:event.target.value as PhraseCategory})}>{Object.entries(PHRASE_CATEGORY_LABELS).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
        <label>Mot ou indice<input aria-label={`Mot de l’indice ${index+1}, phrase ${itemIndex+1}`} value={clue.label} onChange={event=>patchClue(itemIndex,index,{label:event.target.value})}/></label>
        <button type="button" aria-label={`Changer l’image ${index+1}, phrase ${itemIndex+1}`} onClick={event=>{trigger.current=event.currentTarget;setSelected({item:itemIndex,clue:index})}}>{clue.imageSrc&&<img src={clue.imageSrc} alt=""/>}Choisir une image</button>
        <label>Place<select aria-label={`Place de l’indice ${index+1}, phrase ${itemIndex+1}`} value={index}
          onChange={event => moveClue(itemIndex, index, Number(event.target.value))}>
          {item.phraseImages!.map((_,place)=><option key={place} value={place}>{place+1}</option>)}
        </select></label>
        <div className="phrase-libre-actions">
          <button type="button" className="phrase-libre-icon-btn" aria-label={`Monter l’indice ${index + 1}`}
            disabled={index === 0} onClick={() => moveClue(itemIndex, index, index - 1)}>↑</button>
          <button type="button" className="phrase-libre-icon-btn" aria-label={`Descendre l’indice ${index + 1}`}
            disabled={index === item.phraseImages!.length - 1} onClick={() => moveClue(itemIndex, index, index + 1)}>↓</button>
        </div>
        <button type="button" disabled={item.phraseImages!.length<=2} aria-label={`Supprimer l’indice ${index+1}, phrase ${itemIndex+1}`} onClick={()=>cluesFor(itemIndex,item.phraseImages!.filter((_,i)=>i!==index))}>Supprimer</button>
        {clue.imageSrc&&<button type="button" onClick={()=>patchClue(itemIndex,index,{imageSrc:undefined})}>Utiliser le mot seul</button>}
      </div>)}
      <div className="phrase-libre-actions">
        <button type="button" disabled={(item.phraseImages?.length??0)>=MAX_PHRASE_IMAGE_CLUES} onClick={()=>cluesFor(itemIndex,[...item.phraseImages??[],{category:'nom',label:'pomme',imageSrc:nounPicture('pomme')}])}>Ajouter une image</button>
        <button type="button" disabled={(item.phraseImages?.length??0)>=MAX_PHRASE_IMAGE_CLUES} onClick={()=>cluesFor(itemIndex,[...item.phraseImages??[],{category:'preposition',label:'avec'}])}>Ajouter un mot indice</button>
      </div>
      <label className="phrase-libre-field"><span>Phrase exemple</span><textarea aria-label={`Phrase exemple ${itemIndex+1}`} value={item.responseAnswer??item.answer} onChange={event=>update(itemIndex,{answer:event.target.value,responseAnswer:event.target.value})}/></label>
      </div>}
    </ActivityQuestions>
    <button type="button" onClick={()=>onChangeItems([...items,newPictureSentence()])}>Ajouter une phrase en images</button>
    <VocabImagePicker choices={choices} open={!!selected} onClose={close}
      initialQuery={selected?items[selected.item]?.phraseImages?.[selected.clue]?.label??'':''}
      onPick={(src,pickedLabel)=>{
        if(selected){const label=pickedLabel??imageLabel(src);patchClue(selected.item,selected.clue,{imageSrc:src,...(label?{label}:{})});close()}
      }}/>
  </div>
}
