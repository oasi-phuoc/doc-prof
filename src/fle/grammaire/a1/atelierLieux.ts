import { createRng, shuffle } from '@/math/rng'
import { series } from '../../comprehension/practice'
import { supports, vues } from './lieux'
import { debutAtelier, etape } from './parcours'

// Tous les ateliers partagent la même permutation. Les scènes de marché
// et de bureau restent prioritaires aux emplacements du tirage initial.
const panier = new Set(['ananas','poire','pomme','oignon','citron','tomate','fraise','carotte','courgette','cerise','banane'])
const bureau = new Set(['telephone-fixe','souris-dordinateur','clavier','calculatrice','feuille-de-papier','imprimante','agrafeuse','classeur'])
function ordreDesVues(draw:number) {
  const ordre=draw ? shuffle(createRng(draw),vues) : vues.slice()
  for(const [id,liste] of [[102,panier],[106,bureau]] as const){
    const debut=debutAtelier('descriptionLieu',id)
    const n=etape('descriptionLieu',id)![2]
    const selection=ordre.filter(v=>liste.has(v.cible[0])).slice(0,n)
    for(const [i,v] of selection.entries()){
      const j=ordre.indexOf(v)
      ordre[j]=ordre[debut+i]
      ordre[debut+i]=v
    }
  }
  return ordre
}

export function pratiqueLieu(id:number,draw:number,n?:number,start?:number) {
  const [,,initial]=etape('descriptionLieu',id)!
  const ordre=ordreDesVues(draw)
  const debut=(start ?? debutAtelier('descriptionLieu',id)) % ordre.length
  const groupe=ordre.slice(debut).concat(ordre.slice(0,debut))
  const rng=createRng(draw*13+id*3019)
  const inversions=Array.from({length:groupe.length/2},()=>shuffle(rng,[true,false])).flat()
  const lignes=groupe.map((vue,i)=>{
    const {nom,groupe,designation,inventaire}=supports(vue)
    const inverse=inversions[i]
    const nommer='Qu’est-ce que c’est, '+vue.lieu+' ?'
    const voir=(i%3?'Que voyez-vous ':'Qu’est-ce qu’il y a ')+vue.lieu+' ?'
    const base={vue,inverse,lieu:vue.lieu,question:nommer,reponse:designation,
      suite:voir,solution:inventaire}
    if(id===102) return {...base,question:inverse?nommer:voir,reponse:inverse?'C’est':'Il y a',
      suite:inverse?nom:groupe,solution:inverse?'Vous donnez un nom.':'Vous indiquez une présence.'}
    if(id===103) return {...base,question:nom+'.',reponse:'C’est',suite:groupe+'.',solution:'il y a'}
    if(id===104) return {...base,question:vue.lieu,reponse:inventaire}
    if(id===105) return {...base,suite:'Il y a '+vue.repere[1]+' et '+groupe+'.'}
    if(id===106) return {...base,question:'Objet marqué · '+vue.repere[1],reponse:'C’est '+vue.repere[1]+'.',
      suite:'À côté · '+groupe}
    return base
  })
  const champs: Record<number,Parameters<typeof series>[3]>={
    101:['Première question','Réponse au pointage','Deuxième question','Réponse sur le lieu'],
    102:['Question du client',{label:'Début',choices:['C’est','Il y a']},'Fin de la réponse','Explication'],
    103:['Légende avec flèche','Début','Légende sans flèche','Forme attendue'],
    104:['Repère','Réponse possible'],
    105:['Question du visiteur','Réponse possible','Ancienne légende'],
    106:['Objet à nommer','Première phrase','Groupe à signaler','Deuxième phrase'],
  }
  return series('descriptionLieu-g'+id,lignes,n??initial,champs[id],
    r=>[r.question,r.reponse,r.suite,r.solution].slice(0,champs[id].length),
    (r,[question,reponse,suite=r.suite,solution=r.solution])=>({...r,question,reponse,suite,solution}))
}
export type LigneLieu = ReturnType<ReturnType<typeof pratiqueLieu>['select']>[number]
