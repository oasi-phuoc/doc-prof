import {createRng,shuffle} from '@/math/rng'
import {series} from '../../comprehension/practice'
import {planches,legendes,type Modele} from './album'
import {fiches} from './accordsPortrait'
import {debutAtelier,etape} from './parcours'

type Ligne = {
  ref:string,question:string,reponse:string,suite?:string,solution?:string,
  selection?:Modele[],indice?:string,base?:string,inverse?:boolean
}

function portraits(id:number,draw:number,start?:number):Ligne[] {
  if(id===111 || id===117) return planches(draw,id===117).map(r=>({...r,ref:r.nom+'/'+r.selection.find(s=>s.fiche[0]===r.nom)!.grand}))
  if(id===114)return legendes(draw).map(r=>({...r,ref:r.selection.map(s=>s.fiche[0]).join('/')}))
  const ordre=shuffle(createRng(draw),fiches)
  const debut=(start??debutAtelier('portrait',id))%ordre.length
  const rng=createRng(draw+id*11981)
  const ordreReponses=Array.from({length:25},()=>shuffle(rng,[false,true])).flat()
  return ordre.slice(debut).concat(ordre.slice(0,debut)).map((r,i):Ligne=>{
    const ref=String(r.index), inverse=ordreReponses[i]
    if(id===112)return {ref,inverse,question:r.nom+' '+r.etre,reponse:r.personne+'.',
      suite:r.nom+' '+r.avoir,solution:'les '+r.detail+'.'}
    if(id===113){
      const nom=r.nom.split(' ').at(-1)!
      return {ref,question:inverse?r.a+' '+r.est:r.est+' '+r.a,
        reponse:inverse?r.support+' / '+nom:nom+' / '+r.support}
    }
    if(id===115)return {ref,question:r.depart,reponse:r.apres,suite:r.autre}
    return {ref,question:r.fautive,reponse:r.juste}
  })
}

const champs:Record<number,string[]>={
  111:['Description','Lettre'],
  112:['Premier début','Première fin','Deuxième début','Deuxième fin'],
  113:['Phrases','Mots décrits, dans l’ordre ( / )'],
  114:['Début avec être','Adjectif accordé','Début avec avoir','Adjectif du nom','Premier indice','Deuxième indice'],
  115:['Phrases initiales','Transformation','Nouveau sujet'],
  116:['Fiche à corriger','Phrase corrigée'],
  117:['Personne à faire reconnaître','Exemple possible'],
}
export function pratiquePortrait(id:number,draw:number,n?:number,start?:number) {
  const [,,initial]=etape('portrait',id)!
  return series('portrait-g'+id,portraits(id,draw,start),n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite??'',r.solution??'',r.indice??'',r.base??''].slice(0,champs[id].length),
    (r,[question,reponse,suite,solution,indice,base])=>({...r,question,reponse,suite,solution,indice,base}),
    1,([question,reponse])=>{
      if(id===111 && !/^[ABC]$/.test(reponse))return 'Choisissez la lettre A, B ou C.'
      if(id===113 && reponse.split('/').some(m=>!m.trim() || !question.split(/[ .!?]+/).includes(m.trim())))
        return 'Chaque mot à souligner doit figurer dans le texte.'
    })
}
export type LignePortrait=Ligne
