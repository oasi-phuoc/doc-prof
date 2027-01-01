import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {cycle,fetes,programmes} from './programmesSaisons'
import {debutAtelier,etape} from './parcours'

const saisons={label:'Saison',choices:cycle.map(c=>c.word)}
const quand={label:'Groupe de temps',choices:fetes.map(c=>c.quand)}
const champs:Record<number,Field[]>={
  151:['Programme',saisons],
  152:['Activité',{label:'Préposition',choices:['au','en']},saisons],
  153:['Phrase initiale','Phrase transformée',{...saisons,label:'Nouvelle saison'}],
  154:['Début de la carte',quand],
  155:['Programme de la saison','Première phrase','Programme de la fête','Deuxième phrase'],
}
export type LigneSaison={ref:number,question:string,reponse:string,suite:string,solution:string}
export const affiches=(draw:number)=>shuffle(createRng(draw+151),cycle)
export const voeux=(draw:number)=>shuffle(createRng(draw+154),fetes)

// Mélanger les activités de chaque saison avant de les faire alterner.
// Les mêmes positions de départ sont utilisées dans les quatre formats.
function ordreAnnuel(draw:number) {
  const rng=createRng(draw)
  const listes=cycle.map(c=>shuffle(rng,programmes.filter(p=>p.depart===c)))
  const ordre=[]
  while(listes.some(g=>g.length)){
    for(const g of shuffle(rng,listes))if(g.length)ordre.push(g.pop()!)
  }
  return ordre
}

function lignes(id:number,draw:number,start?:number):LigneSaison[] {
  if(id===154){
    // Quatre dates et quatre formes à travailler, les quatre vœux
    // ne sont pas comptés comme cinquante permutations.
    const debuts=shuffle(createRng(draw+4),['On se retrouve','Je viens chez toi','On se voit','Je vous invite'])
    return shuffle(createRng(draw+47),fetes).map((c,i)=>({
      ref:fetes.indexOf(c)+1,question:debuts[i],reponse:c.quand,suite:'',solution:'',
    }))
  }
  const ordre=ordreAnnuel(draw)
  const debut=(start??debutAtelier('saisons',id))%ordre.length
  return ordre.slice(debut).concat(ordre.slice(0,debut)).map(p=>{
    const {ref,action,titre,depart,arrivee,carte,annexe,autre}=p
    const annonce=action+' '+depart.quand+'.'
    if(id===151)return {ref,question:action,reponse:depart.word,suite:'',solution:''}
    if(id===152)return {ref,question:action,reponse:depart.debut,suite:depart.word,solution:''}
    if(id===153)return {ref,question:annonce,reponse:action+' '+arrivee.quand+'.',suite:arrivee.word,solution:''}
    return {ref,question:titre+' · '+depart.word,reponse:annonce,
      suite:annexe+' · '+carte.nom,solution:autre+' '+carte.quand+'.'}
  })
}

export function pratiqueSaisons(id:number,draw:number,n?:number,start?:number) {
  const [,,initial]=etape('saisons',id)!
  return series('saisons-g'+id,lignes(id,draw,start),n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite,r.solution].slice(0,champs[id].length),
    (r,[question,reponse,suite='',solution=''])=>({...r,question,reponse,suite,solution}),
    1,([question,reponse,suite,solution])=>{
      if(id===151&&!cycle.some(c=>c.word===reponse))return 'Choisissez une des quatre saisons.'
      if(id===152&&cycle.find(c=>c.word===suite)?.debut!==reponse)return 'Vérifiez la préposition devant la saison.'
      if(id===153){
        const depart=cycle.find(c=>question.includes(c.quand))
        const cible=cycle.find(c=>c.word===suite)
        if(!depart||!cible||depart===cible||question.replace(depart.quand,cible.quand)!==reponse)
          return 'Gardez la même activité et remplacez seulement le groupe de temps.'
      }
      if(id===154&&!fetes.some(c=>c.quand===reponse))return 'Vérifiez la fête de la carte.'
      if(id===155){
        if(!cycle.some(c=>question.includes(c.word)&&reponse.includes(c.quand)))return 'Vérifiez la saison et sa préposition.'
        if(!fetes.some(c=>suite.includes(c.nom)&&solution.includes(c.quand)))return 'Vérifiez la fête et sa préposition.'
      }
    })
}
