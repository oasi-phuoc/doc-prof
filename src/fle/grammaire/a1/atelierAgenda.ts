import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {visites,jours} from './rendezVous'
import {debutAtelier,etape} from './parcours'
import {lower} from './support'

export type LigneAgenda = {
  ref:number, question:string, reponse:string, suite:string, solution:string,
  jour:string, exception:string, date:number, inverse:boolean
}
const champs:Record<number,Field[]>={
  131:['Activité A','Groupe de mots A','Activité B','Groupe de mots B'],
  132:['Activité','Jour à entourer',{label:'Repère de la semaine',choices:['Cette semaine','Chaque semaine']}],
  133:['Cours habituel','Phrase habituelle','Séance déplacée','Phrase de cette semaine'],
  134:['Annonce incorrecte','Nouvelle date'],
  135:['Activité et jour habituel','Première phrase','Exception','Deuxième phrase'],
}

export function pratiqueAgenda(id:number,draw:number,n?:number,start?:number) {
  const [,,initial]=etape('dateInvitation',id)!
  const ordre=shuffle(createRng(draw),visites)
  const debut=(start??debutAtelier('dateInvitation',id))%ordre.length
  const rng=createRng(draw+131)
  const paires=()=>Array.from({length:25},()=>shuffle(rng,[false,true])).flat()
  const permutation=paires(),habitude=paires()
  const lignes=ordre.slice(debut).concat(ordre.slice(0,debut)).map((r,i):LigneAgenda=>{
    const {ref,action,jour,occasion,autre,exception,date}=r
    const inverse=permutation[i]
    const base={ref,jour,exception,date,inverse}
    if(id===131){
      const a=[r.habitude,'le '+jour],b=[occasion,exception]
      const [question,reponse,suite,solution]=inverse?[...b,...a]:[...a,...b]
      return {...base,question,reponse,suite,solution}
    }
    if(id===132)return {...base,question:lower(action),reponse:(habitude[i]?'le ':'')+jour,
      suite:habitude[i]?'Chaque semaine':'Cette semaine',solution:''}
    if(id===135)return {...base,question:r.habitude+' · chaque '+jour,reponse:action+' le '+jour+'.',
      suite:occasion+' · cette semaine, '+exception,solution:autre+' '+exception+'.'}
    if(id===134)return {...base,question:autre+' le '+exception+'.',reponse:exception+' '+(date===1?'1er':date),suite:occasion,solution:''}
    return {...base,question:action+' · '+jour,reponse:'D’habitude, '+lower(action)+' le '+jour+'.',
      suite:'Exception · '+exception,solution:'Cette semaine, '+lower(action)+' '+exception+'.'}
  })
  return series('dateInvitation-g'+id,lignes,n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite,r.solution].slice(0,champs[id].length),
    (r,[question,reponse,suite=r.suite,solution=r.solution])=>{
      const ligne={...r,question,reponse,suite,solution}
      if(id===131){
        const inverse=solution.startsWith('le ')
        const [a,b]=inverse?[solution,reponse]:[reponse,solution]
        return {...ligne,inverse,jour:a.slice(3),exception:b,date:7*Math.floor((r.date-1)/7)+jours.indexOf(b)+1}
      }
      if(id===134)return {...ligne,date:parseInt(reponse.split(' ').at(-1)!)}
      return ligne
    },
    1,([question,reponse,suite,solution])=>{
      if(id===131){
        const [a,b]=reponse.startsWith('le ')?[reponse,solution]:[solution,reponse]
        if(!a.startsWith('le ')||!jours.includes(a.slice(3))||!jours.includes(b)||a.slice(3)===b)
          return 'Précisez deux jours différents, un seul avec « le ».'
      }
      if(id===132&&(!jours.includes(reponse.replace(/^le /,''))||/^Chaque/.test(suite)!==reponse.startsWith('le ')))return 'Vérifiez le jour et l’article.'
      if(id===134){
        const [jour,numero]=reponse.replace(/^le /,'').split(' ')
        if(!/^(le )?\p{L}+ (1er|[2-9]|1\d|2[0-8])$/u.test(reponse)||jours[(parseInt(numero)-1)%7]!==jour)
          return 'Vérifiez le jour et la date en février 2027.'
        if(!question.includes(' le '+jour))return 'L’annonce doit présenter ce jour comme une habitude.'
      }
    })
}
