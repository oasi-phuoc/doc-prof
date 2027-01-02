import { positionSentence, positionValues } from './positions'
import { nounFields, nounValues } from './genre-nombre'
import { greetingExamples, greetingSituations } from '../salutations'
import { series,checkGap,type Field } from '../comprehension/practice'
import type { Training } from './catalogue'
import { groups,a1Batches,limits } from './progression'
import { type Card,definition } from './lexique'
import { example,cloze } from './textes'

export type ExerciseCard=Card & {custom?:string[],index?:number}
export function sentenceOf(unit:string,id:number,c:Card,seed:number) {
  const phrase=example(c,seed)
  const sentence=id===38?phrase.split(/(?<=[.!?]) +/).find(s=>s.includes('~'))??phrase:phrase
  return unit==='salutations' && id===40 ? greetingExamples[c.word] : sentence.replace('~',c.bare)
}
export function vocabularyPractice(unit:string,cards:Card[],id:number,training:Training,draw:number,initialCount?:number) {
  const {value,max,min}=limits(cards,id,training)
  if(!max || id===50 || id===49)return
  const seed=draw+111*id
  const active=a1Batches(cards,id,{...training,quantity:initialCount},draw)[0]??[]
  const full=a1Batches(cards,id,{...training,quantity:max},draw)[0]??[]
  const rows:ExerciseCard[]=[...active,...full.filter(c=>!active.includes(c))].map((c,index)=>({...c,index}))
  const fields:Record<number,Field[]>={
    3:['Syllabes séparées par /'],17:['Syllabes séparées par /','Mot à écrire'],
    11:['Définition','Réponse'],29:nounFields,
    27:['Avec un article défini','Avec un article indéfini'],28:['Avec un article indéfini','Avec un article défini'],
    31:['Masculin','Féminin'],32:['Féminin','Masculin'],33:['Singulier','Pluriel'],34:['Pluriel','Singulier'],
    36:['Phrase avec … à compléter','Réponse'],38:['Phrase dans le bon ordre'],40:['Mot proposé','Réponse modèle'],
    52:['Phrase avec … à compléter','Réponse','Choix 1','Choix 2','Choix 3'],
    53:['Phrase à relier'],
    51:['Situation','Réponse','Autre choix 1','Autre choix 2'],
  }
  return series(unit+'-v'+id,rows,value,fields[id]??['Mot'],(c,i)=>{
    switch(id){
      case 3:return [groups(c).join(' / ')]
      case 17:return [groups(c).join(' / '),c.label]
      case 11:return [definition(c),c.bare]
      case 29:return nounValues(c,i)!
      case 27:return [c.definite+c.bare,c.indefinite+c.bare]
      case 28:return [c.indefinite+c.bare,c.definite+c.bare]
      case 31:return [c.pair!.masculine,c.pair!.feminine]
      case 32:return [c.pair!.feminine,c.pair!.masculine]
      case 33:return [c.singular,c.plural]
      case 34:return [c.plural,c.singular]
      case 36:return [example(c,seed+i).replace('~','…'),c.bare]
      case 38:return [sentenceOf(unit,id,c,seed+i)]
      case 40:return [c.label,sentenceOf(unit,id,c,seed+i)]
      case 52:return positionValues(c,seed)
      case 53:return [positionSentence(c)]
      case 51:{
        const [prompt,a,b]=greetingSituations[c.word]
        return [prompt,c.word[0].toUpperCase()+c.word.slice(1),a,b]
      }
      default:return [id===21||id===22?c.bare:c.label]
    }
  },(c,custom)=>({...c,custom,...(fields[id]?{}:{label:custom[0],bare:custom[0]})}),min,id===36?checkGap:id===52?values=>{
    const [prompt,answer,...choices]=values
    return checkGap([prompt]) ?? (new Set(choices).size!==3 || !choices.includes(answer)
      ? 'Indiquez trois choix différents dont la réponse.' : undefined)
  }:undefined)
}

export function storyPractice(unit:string,cards:Card[],seed:number,training:Training){
  const story=cloze(unit,cards,seed,training.textIndex,Math.min(8,cards.length),training.storyRevision??1)
  const rows=story.paragraphs.flat().map(g=>({...g,answer:story.answers[g.index],label:story.labels[g.index]}))
  const fields=['Phrase avec … à compléter','Réponse','Mot proposé']
  const timed=rows.some(g=>g.clock)
  if(timed) fields.push('Heure du cadran (HH:MM ou – pour le dessin du mot)')
  const bank=series(unit+'-story',rows,training.quantity??8,fields,
    g=>[g.before+'…'+g.after,g.answer,g.label,...(timed?[g.clock??'–']:[])],(g,[q,answer,label,time])=>{
      const [before,after]=q.split('…')
      const clock=time==='–' || time==='-' ? undefined : time
      return {...g,answer,label,before,after,clock}
    },1,values=>checkGap(values) ?? (timed && !/^(?:[–-]|(?:[01]\d|2[0-3]):[0-5]\d)$/.test(values[3])
      ? 'Écrivez une heure comme 09:15 ou un tiret pour garder le dessin du mot.' : undefined))
  if(training.storyRevision===2) bank.pool.fixedOrder=true
  return bank
}
