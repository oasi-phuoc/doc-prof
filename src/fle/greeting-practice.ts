import {createRng,shuffle} from '@/math/rng'
import { checkGap,series } from './comprehension/practice'
import { expressions,expressionCount,completionSet,exchanges,exchangeCapacity,sentences,subjectChoices,subjectReplacements } from './salutations-bank'
import type { GreetingPage } from './salutations'
import { grammarTokens } from './entrainement/grammar-tokens'

const registers=['Formel','Informel','Les deux']
const codes=['A','B','AB']
export function expressionPractice(seed:number,count:number,observe=false) {
  const first=expressions(seed,observe?5:10)
  const rows=[...first,...expressions(seed,expressionCount).filter(x=>!first.some(f=>f.line===x.line))]
  return series('register',rows,count,['Expression',{label:'Registre',choices:registers}],
    r=>[r.line,registers[codes.indexOf(r.key)]],(_,[line,answer])=>({line,key:codes[registers.indexOf(answer)]}))
}
export function orderPractice(seed:number,count=7) {
  return series<(typeof sentences)[number]>('order',shuffle(createRng(seed),sentences),count,['Phrase dans le bon ordre'],
    ([s])=>[s],(_,[s])=>[s,grammarTokens(s).map(t=>[t.text.replace(/[,?!]/g,''),t.category])])
}
export function dialoguePractice(seed:number,count=3) {
  return series<import('./salutations-bank').Completion>('completer',completionSet(seed,20),count,
    ['Dialogue • une réplique par ligne et deux signes …','Première réponse','Deuxième réponse'],
    ([,,lines,answers])=>[lines.join('\n').replaceAll('~','…'),...answers],
    ([title,image],[text,a,b])=>[title,image,text.replaceAll('…','~').split('\n'),[a,b]],1,([text])=>
      text.split('…').length===3 && !text.includes('… …') && text.split('\n').every(l=>l.split('…').length<=2)
        ? undefined : 'Placez un signe … dans deux répliques différentes.')
}
export function exchangePractice(seed:number,count=exchangeCapacity) {
  return series<(typeof exchanges)[number]>('pronom',shuffle(createRng(seed),exchanges),count,['Phrase avec …',{label:'Réponse',choices:['tu','vous']},'Réplique'],
    ([,,cue,reply,key])=>[cue.replace('~','…'),key,reply],
    ([art,alt],[cue,key,reply])=>[art,alt,cue.replace('…','~'),reply,key as 'tu'|'vous'],1,checkGap)
}
export function subjectPractice(seed:number,replace:boolean,count?:number) {
  const rows=shuffle(createRng(seed),replace?subjectReplacements:subjectChoices)
  return series('subjects',rows,count??(replace?7:rows.length),['Personne ou groupe','Suite de la phrase','Pronom sujet'],
    r=>r,(_,fields)=>fields)
}
export function greetingPractice(page:GreetingPage,seed:number,count?:number) {
  switch(page){
    case 'relier': case 'observer': return {...expressionPractice(seed,count??(page==='relier'?10:5),page==='observer').pool,minimum:page==='relier'?2:1}
    case 'completer':return dialoguePractice(seed,count).pool
    case 'pronom':return exchangePractice(seed,count).pool
    case 'ordre':return orderPractice(seed,count).pool
    case 'choisirSujet':case 'ecrireSujet':case 'remplacerSujet':return subjectPractice(seed,page==='remplacerSujet',count).pool
  }
}
