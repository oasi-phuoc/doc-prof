import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import lexique from '../../dossier/banques.json'
import {etape} from './parcours'

export const biens=[
  ['maison','maisons','une',lexique.logements[0].image],
  ['appartement','appartements','un',lexique.logements[1].image],
  ['studio','studios','un',lexique.logements[2].image],
  ['pavillon','pavillons','un',lexique.logements[3].image],
  ['cabane','cabanes','une',lexique.logements[4].image],
  ['ferme','fermes','une',lexique.logements[5].image],
  ['caravane','caravanes','une',lexique.logements[7].image],
  ['chalet','chalets','un',lexique.logements[11].image],
  ['villa','villas','une',lexique.logements[12].image],
  ['immeuble','immeubles','un','/lib/images/grammaire/fle/parcours/a2-mot-immeuble.webp'],
  ['chambre à louer','chambres à louer','une',lexique['a1-l04'][1].image],
]
const type={label:'Bien',choices:biens.map(([nom])=>nom)}
const nombres={label:'Disponibles',choices:['1','2','3']}
const champs:Record<number,Field[]>={
  211:[type,nombres],
  212:[type,nombres],
  213:[type],
  214:[type,nombres,{...type,label:'Autre bien'},{...nombres,label:'Autres disponibles'}],
}
export function fiche(nom:string,nombre:string){
  const [,pluriel,article,image]=biens.find(b=>b[0]===nom)!
  return {nom,image,article:nombre==='1'?article:'des',libelle:nombre==='1'?nom:pluriel}
}

export type Offre={ref:number,texte:string[]}
function affiche(id:number,draw:number):Offre[]{
  const rng=createRng(draw)
  const liste=shuffle(rng,biens)
  if(id===213)return liste.map(([nom])=>({ref:biens.findIndex(b=>b[0]===nom)+1,texte:[nom]}))
  if(id===214){
    // Une seule paire par combinaison de deux biens distincts. Les quantités
    // sont des indices de lecture et ne créent pas d’exemples supplémentaires.
    const paires=biens.flatMap(([nom],i)=>biens.slice(i+1).map(([autre])=>[nom,autre]))
    return shuffle(rng,paires.map(([a,b],i)=>({ref:i+1,texte:[a,i%2?'1':'2',b,i%2?'3':'1']})))
  }
  // Chaque bien apparaît une fois au singulier et une fois au pluriel.
  const debut=id===211?0:6
  const decalee=liste.slice(debut).concat(liste.slice(0,debut))
  const premiere=decalee.map(([nom],i)=>[nom,(i+draw)%2?'1':rng()<.5?'3':'2'])
  return premiere.concat(premiere.map(([nom,n])=>[nom,n==='1'?'2':'1'])).map(([nom,n])=>({
    ref:biens.findIndex(b=>b[0]===nom)*2+(n==='1'?1:2),texte:[nom,n],
  }))
}
export function pratiqueOffres(id:number,draw:number,n?:number){
  const resultat=series('logements-g'+id,affiche(id,draw),n??etape('logements',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b,c,d])=>{
      if(!type.choices.includes(a)||id===214&&!type.choices.includes(c))return 'Choisissez un logement de l’agence.'
      if(id===214&&a===c)return 'Montrez deux biens différents.'
      if(id!==213&&!nombres.choices.includes(b)||id===214&&!nombres.choices.includes(d))return 'Choisissez une quantité de 1 à 3.'
    })
  resultat.pool.preview=([a,b,c,d])=>id===213?a+' · 2 offres dont une louée':b+' × '+a+(c?' · '+d+' × '+c:'')
  return resultat
}
