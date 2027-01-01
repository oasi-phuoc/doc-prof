import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {services} from './repas'

export const scenes=[
  {ref:1,image:'/lib/images/fle/fide/atelier-buffet-5-1.webp',alt:'Maya arrive avec un saladier de fruits dans les mains.',texte:['Maya','la salade de fruits','apporte']},
  {ref:2,image:'/lib/images/fle/fide/atelier-buffet-4-4.webp',alt:'Diego donne une part de gâteau à une invitée.',texte:['Diego','le gâteau','partage']},
]
const verbes={label:'Verbe',choices:['apporter','partager']}
const champs:Record<number,Field[]>={
  191:['Prénom'],
  192:['Buffet',verbes,'Moi · quoi ?', 'Nous · quoi ?'],
  193:['Buffet',verbes,'Quoi ?'],
  194:['Buffet','Personne absente','Premier responsable','Deuxième responsable',verbes,'Quoi ?'],
  195:['Buffet','Objet A','Objet B','Plat commun'],
}
export type Service={ref:number,texte:string[],image?:string,alt?:string}
function liste(id:number,draw:number,start?:number):Service[]{
  const rng=createRng(draw)
  if(id===191)return shuffle(rng,scenes)
  const ordre=shuffle(rng,services)
  const debut=(start??debutAtelier('buffet',id)-scenes.length)%ordre.length
  return ordre.slice(debut).concat(ordre.slice(0,debut)).map((s,j)=>{
    const {ref,contexte,plat,objet,autre,absent,premier,second}=s
    const apporter=(draw+j)%2===0
    const action=apporter?'apporter':'partager'
    const quoi=apporter?objet:plat
    if(id===192)return {ref,texte:[contexte,action,quoi,apporter?plat:objet]}
    if(id===193)return {ref,texte:[contexte,action,quoi]}
    if(id===194)return {ref,texte:[contexte,absent,premier,second,action,quoi]}
    return {ref,texte:[contexte,objet,autre,plat]}
  })
}

export const nous=(verbe:string)=>verbe==='apporter'?'Nous apportons':'Nous partageons'
export const moi=(verbe:string)=>verbe==='apporter'?'J’apporte':'Je partage'
export const autreVerbe=(verbe:string)=>verbe==='apporter'?'partager':'apporter'
export function pratiqueService(id:number,draw:number,n?:number,start?:number){
  return series('buffet-g'+id,liste(id,draw,start),n??etape('buffet',id)![2],champs[id],
    // Dans les scènes, seul le prénom change. Le plat et le geste viennent de l’image.
    r=>id===191?[r.texte[0]]:r.texte,(r,texte)=>id===191
      ? {...r,texte:[texte[0],...r.texte.slice(1)],alt:r.alt?.replace(r.texte[0],texte[0])}
      : {...r,texte},1,([,b,c,d,e])=>{
      if(id===192&&c===d)return 'Indiquez deux choses différentes.'
      if(id===194&&new Set([b,c,d]).size!==3)return 'Choisissez trois personnes différentes.'
      if(id===195&&new Set([b,c,d]).size!==3)return 'Choisissez deux objets distincts et un plat.'
      if((id===192||id===193||id===194)&&!verbes.choices.includes(id===194?e:b))return 'Choisissez apporter ou partager.'
    })
}
