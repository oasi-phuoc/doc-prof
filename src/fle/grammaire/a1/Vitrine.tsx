import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {createRng,shuffle} from '@/math/rng'
import {biens,fiche,pratiqueOffres} from './offres'
import {etape} from './parcours'
import './logement.css'

const exemples:Record<number,string>={
  211:'Deux logements à louer → des logements.',
  212:'1 logement → L’agence propose un logement.',
  213:'Deux logements. Un est loué. Il reste un logement.',
  214:'Je propose un logement et des places de parking.',
}
function Lot({a,b,loue=false,muet=false}:{a:string,b:string,loue?:boolean,muet?:boolean}){
  const {image,libelle}=fiche(a,b)
  return <div className="flg-lot">
    {Array.from({length:Number(b)},(_,i)=><div key={i}>
      <img src={image} alt={a}/>{loue&&i===1&&<b>{fiche(a,'1').article==='un'?'Loué':'Louée'}</b>}
    </div>)}
    {!muet&&<span>{b} × {libelle}</span>}
  </div>
}
function Ligne({id,texte,correction,seed}:{id:number,texte:string[],correction:boolean,seed:number}){
  const [a,b='2',c,d]=texte
  const {article,libelle}=fiche(a,b)
  const ligne=(mot:string)=>correction?<div className="fd-key">{mot}</div>:<div className="fle-line"/>
  if(id===211)return <div className="flg-tri"><span>À louer · {b} × {libelle}</span>
    {['un','une','des'].map(mot=><span key={mot}>{correction&&article===mot?<b className="fd-key">×</b>:' '}</span>)}</div>
  if(id===212){
    const pluriel=fiche(a,'2').libelle
    return <div className="flg-paire"><Lot a={a} b={b} muet/>
      <div>{['un','une','des'].map(mot=>{
        const groupe=mot+' '+(mot==='des'?pluriel:a)
        return <span key={mot}>{correction&&article===mot?<b className="fd-key">{groupe}</b>:groupe}</span>
      })}</div>
    </div>
  }
  if(id===213)return <>
    <div className="flg-paire"><Lot a={a} b="2" loue/>
      <div>Il reste {ligne(fiche(a,'1').article+' '+a+'.')}</div></div>
  </>
  const autre=fiche(c,d)
  const rng=createRng(seed)
  const autres=shuffle(rng,biens.filter(([nom])=>nom!==a&&nom!==c))
  const offres=shuffle(rng,[[a,b],[c,d],[autres[0][0],b],[autres[1][0],d]])
  const lettres=offres.flatMap(([nom],i)=>nom===a||nom===c?['ABCD'[i]]:[])
  return <>
    <div>À dicter · <b>{lettres.join(' et ')}</b></div>
    <div className="flg-paire flg-choix">{offres.map(([nom,n],i)=><div key={i}>
      <b>{'ABCD'[i]}</b><Lot a={nom} b={n}/>
    </div>)}</div>
    {ligne('Je propose '+article+' '+libelle+' et '+autre.article+' '+autre.libelle+'.')}
  </>
}
export function Vitrine({id,draw,correction,batch,quantity,practice}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked
}){
  const [,,initial,,critere]=etape('logements',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueOffres(id,draw,quantity).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet flg-logement" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {id===211&&<div className="flg-tri flg-entete"><b>Annonces</b><b>un</b><b>une</b><b>des</b></div>}
    {serie.map((r,i)=><div className="flg-ligne" key={r.ref} data-case={'logements/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Ligne id={id} texte={r.texte} seed={draw+r.ref} correction={correction}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
