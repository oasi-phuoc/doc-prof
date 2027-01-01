import { ReadingClock } from '@/components/ReadingClock'
import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import { Blanc, Carte, emphase, Entourer, Ligne, Relier } from '../supports/Reponses'
import { pratiqueA2 } from './pratique'
import { parcoursA2, seriesA2 } from './parcours'
import type { CasA2, FormatA2 } from './types'
import './cahier.css'

function Document({format,texte}:{format:FormatA2,texte:string}){
  const lignes=texte.split('\n')
  if(format==='frise'||format==='agenda'||format==='dialogue'||format==='liste')
    return <div className={'fa2-'+format}>{lignes.map((l,i)=><div key={i}>{emphase(l)}</div>)}</div>
  if(format==='courriel')return <div className="fa2-courriel">
    <b>Courriel</b><div>{emphase(texte)}</div>
  </div>
  return <div className={'fa2-'+format}>{emphase(texte)}</div>
}

function Support({cas:c,format}:{cas:CasA2,format:FormatA2}){
  const photos=c.photos??(c.image?[{image:c.image,alt:c.alt,legende:c.legende}]:[])
  return <>
    {c.clock&&<ReadingClock clock={c.clock}/>}
    {c.titre&&<strong>{emphase(c.titre)}</strong>}
    {photos.length>0&&<div className="fa2-photos">{photos.map((p,i)=><figure key={i}>
      <img src={p.image} alt={p.alt}/>{p.legende&&<figcaption>
        {c.choix?.[i]===String.fromCharCode(65+i) && <strong>{c.choix[i]} · </strong>}{p.legende}
      </figcaption>}
    </figure>)}</div>}
    {c.support&&<Document format={format} texte={c.support}/>}
    {c.cartes&&<div className="fa2-cartes">{c.cartes.map((s,i)=><Carte key={i}>{emphase(s)}</Carte>)}</div>}
    {c.colonnes&&c.lignes&&<table>
      <thead><tr>{c.colonnes.map((s,i)=><th key={i} scope="col">{s}</th>)}</tr></thead>
      <tbody>{c.lignes.map((ligne,i)=><tr key={i}>{ligne.map((s,j)=><td key={j}>{s}</td>)}</tr>)}</tbody>
    </table>}
    {c.indices&&<div className="fa2-indices">{c.indices.map((s,i)=><span key={i}>{s}</span>)}</div>}
  </>
}

function Reponse({cas:c,afficher,tirage,ouvert}:{cas:CasA2,afficher:boolean,tirage:number,ouvert?:boolean}){
  const {phrase,choix,paires,reponse}=c
  if(phrase?.includes('…'))return choix
    ? <Entourer texte={phrase} {...{choix,reponse,afficher}}/>
    : <Blanc texte={phrase} reponses={reponse.split(' | ')} afficher={afficher} adapter/>
  if(paires)return <Relier {...{paires,afficher,tirage}}/>
  if(choix)return <div className="fa2-choix">{choix.map((s,i)=>{
    const juste=afficher&&s===reponse
    return <span key={i} className={juste?'fd-key':''}>{juste?'☒':'☐'} {s}</span>
  })}</div>
  return <>
    {afficher&&ouvert&&<em>Exemple de réponse</em>}
    <Ligne {...{reponse,afficher}}/>
    {!afficher&&Array.from({length:Math.max(ouvert?1:0,Math.floor(reponse.length/48))},(_,i)=>
      <Ligne key={i} reponse="" afficher={false}/>)}
  </>
}

export function CahierA2({unit,id,draw,correction,batch,quantity,practice}:{
  unit:string,id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked
}){
  const {format,exemple,ouvert}=seriesA2[id]
  const {offset,length}=batch??{offset:0,length:quantity??parcoursA2[unit][id][2]}
  const cas=pratiqueA2(unit,id,draw,quantity).select(practice).slice(offset,offset+length)
  return <div className="rcg fg-a2" data-atelier={id} data-support={format}>
    {!offset&&exemple&&<div><b>Exemple</b> · {emphase(exemple)}</div>}
    {cas.map((c,i)=><div key={c.ref} className="rcg-question" data-case={unit+'/'+id+'/'+c.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div>
        <Support cas={c} format={format}/>
        {c.phrase&&!c.phrase.includes('…')&&<div>{emphase(c.phrase)}</div>}
        <Reponse cas={c} afficher={correction} tirage={draw+c.ref+id} ouvert={ouvert}/>
        {correction&&c.explication&&<div className="fd-key">{c.explication}</div>}
      </div>
    </div>)}
  </div>
}
