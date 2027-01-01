import type { FleOption } from '../../../activity-menu'
import { rencontres } from './modeles'

// Les leçons historiques ont leurs propres clés de théorie. Elles permettent
// d’ouvrir une ancienne fiche sans jamais réaffecter son identifiant.
const chapitres:Record<string,[id:string,dernier:number][]> = {
  salutations:[['fle-a1-l01-salutations-politesse',1006],['fle-a1-l01-salutations-sujets',1009]],
  identite:[['theorie',1015]],
  nationalites:[['map',1018],['fle-a1-l01-1-theory',1020],['theorie',1023]],
  metiers:[['theorie',1026],['fle-a1-l01-2-theory',1030]],
  etatCivil:[['theorie',1060]],
  parente:[['theorie',1070]],
}

export const leconsFamille:Record<string,string>={
  etatCivil:'Dire sa situation et préciser avec qui',
  parente:'Les liens de famille avec « de » ou « d’ »',
}

export function parcoursRencontres(unit:string,items:FleOption[]) {
  if (unit==='a1-l02') return items.map(i=>{
    if(i.options?.part!=='grammaire'||i.options.context)return i
    return {...i,options:{...i.options,cahierA1:true}}
  })
  const liste=rencontres[unit]
  if (!liste) return items
  const cours=chapitres[unit]
  const type=items.find(i=>i.options?.part==='lexique' && !i.explanation)!.type
  const programmes:FleOption[]=[]
  for (const [cle,dernier] of cours) {
    const theorie=items.find(i=>i.id===cle)!
    const section=leconsFamille[unit] ?? theorie.section
    programmes.push(leconsFamille[unit]
      ? {...theorie,id:'theorie-cahier',section,label:section,options:{...theorie.options!,grammarRevision:3}}
      : theorie)
    for(const [code,[label]] of Object.entries(liste)){
      if(cours.find(([,limite])=>Number(code)<=limite)![1]!==dernier)continue
      programmes.push({id:'grammaire-'+code,type,label,section,category:'Grammaire',
        options:{part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[Number(code)]}}})
    }
  }
  const position=items.findIndex(i=>i.category==='Grammaire')
  const autres=items.filter(i=>i.category!=='Grammaire')
  autres.splice(position,0,...programmes)
  return autres
}
