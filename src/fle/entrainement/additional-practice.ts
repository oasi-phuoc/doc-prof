import { nounFields, nounValues } from './genre-nombre'
import { series,checkGap,type Field } from '../comprehension/practice'
import { ordered } from '../dossier/worksheet'
import { batches,minimumQuestions } from './plan'
import { definition,type Card } from './lexique'
import type { Training } from './catalogue'

export function agreement(c: Card) {
  if (c.pair) return ['Elle est (' + c.pair.masculine + ').', c.pair.feminine]
  const adjective = 'petit' + (c.gender === 'féminin' ? 'e' : '') + (c.definite === 'les ' ? 's' : '')
  const article = c.definite === 'l’' ? c.gender === 'féminin' ? 'la ' : 'le ' : c.definite
  return [article + '(petit) ' + c.bare, adjective]
}
export type ExtraCard=Card & {custom?:string[]}

// Dans les ateliers supplémentaires A2, une question peut être un groupe de mots.
export function additionalPractice(unit:string,cards:Card[],id:number,training:Training,draw:number,initialCount?:number){
  const key=unit+'-extra-'+id
  const all=batches(cards,id)
  if(id===50 || !all.length)return
  if(id===13)return series(key,all,training.quantity??all.length,['Premier mot','Deuxième mot','Intrus'],
    group=>group.map(c=>c.label),(group,values)=>group.map((c,i)=>({...c,label:values[i],bare:values[i]})),1,
    values=>{
      const [a,b,c]=values.map(s=>s[0]?.toLowerCase())
      if(a!==b || a===c)return 'Les deux premiers mots commencent par la même lettre. L’intrus commence par une autre lettre.'
    })
  const active=batches(cards,id,initialCount)[0]??[]
  const rows=[...ordered(active,draw),...all[0].slice(active.length)]
  const fields:Record<number,Field[]>={
    29:nounFields,
    12:['Définition','Réponse'],15:['Mot','Définition'],30:['Nom','Réponse avec article'],
    35:['Groupe à accorder','Réponse'],37:['Phrase avec …','Réponse'],39:['Définition','Mot'],
    43:['Nom','Réponse avec article'],47:['Définition','Réponse'],
  }
  const label=[1,2,4,6,8,10,14,20,41,44,45,46].includes(id)
  return series<ExtraCard[]>(key,rows.map((c,index)=>[{...c,index}]),training.quantity??active.length,fields[id]??['Mot'],
    ([c],index)=>{
      switch(id){
        case 12:case 47:return [definition(c),c.bare]
        case 15:return [c.label,c.gloss!]
        case 29:return nounValues(c,index)!
        case 30:return [c.bare,c.partitive+c.bare]
        case 35:return agreement(c)
        case 37:return [c.phrase!.replace('~','…'),c.bare]
        case 39:return [c.gloss||definition(c)||c.label,c.bare]
        case 43:return [c.bare,c.prefix?c.label:c.indefinite+c.bare]
        default:return [label?c.label:c.bare]
      }
    },([c],custom)=>{
      const [a,b]=custom
      switch(id){
        case 12:case 39:case 47:return [{...c,gloss:a,bare:b,custom}]
        case 15:return [{...c,label:a,gloss:b}]
        case 37:return [{...c,phrase:a.replace('…','~'),bare:b}]
        default:return [{...c,custom,bare:a,label:a,word:a}]
      }
    },minimumQuestions(id),id===37?checkGap:undefined)
}
