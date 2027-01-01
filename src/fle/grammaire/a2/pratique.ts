import { createRng, shuffle } from '@/math/rng'
import { series } from '../../comprehension/practice'
import { parcoursA2, seriesA2 } from './parcours'
import type { CasA2 } from './types'

const libelles={
  titre:'Titre ou repère', support:'Document', phrase:'Phrase (… pour chaque blanc)',
  cartes:'Cartes séparées par |', indices:'Indices séparés par |', choix:'Choix séparés par |',
  colonnes:'En-têtes séparés par |', lignes:'Tableau (une ligne par rangée, colonnes séparées par |)',
  paires:'Associations (une paire par ligne, gauche | droite)', legende:'Légende',
  reponse:'Réponse (plusieurs blancs séparés par |)', explication:'Explication du corrigé',
}
type Champ=keyof typeof libelles
const liste=(s:string)=>s.split('|').map(v=>v.trim())
const tableau=(s:string)=>s.split('\n').map(liste)
function lire(c:CasA2,k:Champ){
  if(k==='lignes'||k==='paires')return c[k]?.map(r=>r.join(' | ')).join('\n')??''
  const v=c[k]
  return Array.isArray(v)?v.join(' | '):v??''
}

export function pratiqueA2(unit:string,id:number,draw:number,quantity?:number){
  const [,,initial]=parcoursA2[unit][id]
  const cas=seriesA2[id].cas
  const rows=shuffle(createRng(draw+id*173),cas.map((c,ref)=>({...c,ref})))
  const champs=(Object.keys(libelles) as Champ[]).filter(k=>cas.some(c=>c[k]!=null))
  // Seuls les champs utilisés par ce modèle sont éditables. Les médias restent
  // attachés au cas même après une modification ou un changement d’ordre.
  function ecrire(row:typeof rows[number],values:string[]){
    const c={...row}
    champs.forEach((k,i)=>{
      const v=values[i].trim()
      if(k!=='reponse' && !v){delete c[k];return}
      if(k==='lignes') c.lignes=tableau(v)
      else if(k==='paires') c.paires=tableau(v) as [string,string][]
      else if(k==='cartes'||k==='choix'||k==='indices'||k==='colonnes') c[k]=liste(v)
      else c[k]=k==='reponse' && c.phrase?.includes('…')?liste(v).join(' | '):v
    })
    return c
  }
  function verifier(values:string[]){
    const c=ecrire(rows[0],values)
    const n=c.phrase?.split('…').length??1
    if(!c.reponse || (n>1 && (liste(c.reponse).length!==n-1 || liste(c.reponse).some(v=>!v))))
      return 'Donnez une réponse par blanc en les séparant par |.'
    if(cas[0].phrase?.includes('…') && n===1)return 'Gardez le signe … à la place de la réponse.'
    if(cas[0].choix && (!c.choix || c.choix.length<2 || !c.choix.includes(c.reponse) ||
      new Set(c.choix).size!==c.choix.length || c.choix.includes('')))
      return 'Indiquez des choix différents et reprenez exactement le bon choix dans la réponse.'
    if(cas[0].paires && (!c.paires || c.paires.length<2 || c.paires.some(p=>p.length!==2 || !p[0] || !p[1])))
      return 'Écrivez chaque association sur une ligne avec un signe | entre les deux parties.'
    if(cas[0].lignes && (!c.lignes || !c.colonnes || c.lignes.some(l=>l.length!==c.colonnes?.length)))
      return 'Vérifiez que chaque ligne contient autant de cases que l’en-tête.'
  }
  const resultat=series('cahier-a2/'+unit+'/'+id,rows,quantity??initial,champs.map(k=>libelles[k]),
    c=>champs.map(k=>lire(c,k)),ecrire,1,verifier)
  resultat.pool.optionalFields=champs.flatMap((k,i)=>cas.some(c=>!c[k])?[i]:[])
  resultat.pool.preview=(values,i)=>{
    const c=rows[i]
    return [c.clock,c.alt,...(c.photos??[]).map(photo=>photo.alt),...values].filter(Boolean).join(' · ').replaceAll('**','')
  }
  return resultat
}
