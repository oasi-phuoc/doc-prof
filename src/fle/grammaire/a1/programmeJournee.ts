import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {actionsJour,etapesJour} from './etapesJour'
import {gestes,routinesJour,personnes,pairesToilette,toiletteJour} from './gestesJour'
import {repasJour,plats,heureRepas,horairesRepas} from './repasJour'
import {releves} from './frequenceJour'

const banques:Record<string,string[]>={
  tempsJournee:etapesJour,rituels:routinesJour,'a1-l08':pairesToilette,troisRepas:repasJour,quotidien:releves,
}
export function atelierJournee(unit:string,id:number){
  return !!banques[unit]&&!!etape(unit,id)
}
const infinitifs=Object.keys(actionsJour).map(k=>actionsJour[k][0])
export const cleAction=(terme:string)=>Object.keys(actionsJour).find(k=>actionsJour[k][0]===terme)!
const choix=(label:string,choices:string[]):Field=>({label,choices})
const etapes=(n:number)=>Array.from({length:n},(_,i)=>choix('Étape '+(i+1),infinitifs))
const avant=Object.keys(toiletteJour).filter(k=>toiletteJour[k][0].startsWith('se '))
const apres=Object.keys(toiletteJour).filter(k=>toiletteJour[k][0].startsWith('s’'))
const toilette=[choix('Premier geste',avant),choix('Deuxième geste',apres),'Précision']
const sujet=choix('Sujet',personnes)
const geste=choix('Verbe',Object.keys(gestes))
const contexte=[geste,'Précision']
const activite=['Prénom','Verbe à la 3ᵉ personne','Fin de phrase']
const champs:Record<number,Field[]>={
  361:etapes(4).flatMap((c,i)=>['Heure '+(i+1),c]),
  362:etapes(3),363:['Habitude','Exception du jour'],364:etapes(3),
  371:[...contexte,'Personne seule','Deux personnes'],372:[...contexte,sujet],373:contexte,
  374:[...contexte,'Personne seule','Heure','Deux personnes','Autre heure'],
  381:[...toilette,sujet],382:[...toilette,sujet],383:[...toilette,sujet],384:toilette,
  391:['Déjeuner','Dîner','Souper','Spécialité du jour',choix('Repas demandé',horairesRepas)],
  392:[choix('Verbe',Object.keys(plats)),'Aliment','Moment ou heure'],
  393:[choix('Verbe',Object.keys(plats)),'Aliment','Moment ou heure'],
  394:['Invitation','Heure du rendez-vous'],
  401:[...activite,'Activité recherchée','Autre activité',choix('Relevé',['5','0'])],
  402:['Activité 1','Nombre de fois','Activité 2','Nombre de fois'],
  403:activite,
  404:[...activite,choix('Semaine A',['1','2','5']),choix('Semaine B',['1','2','5'])],
}
const heure=/^([1-9]|1\d|2[0-3]) h( [0-5]\d)?$/
const minutes=(s:string)=>60*parseInt(s)+Number(s.split(' h ')[1]??0)
export function controleJournee(id:number,v:string[]){
  if(champs[id].some((f,i)=>typeof f!=='string'&&!f.choices.includes(v[i])))return 'Choisissez une valeur dans la liste.'
  if(v.some(x=>!x.trim()))return 'Complétez tous les champs.'
  if(id===361||id===391){
    const heures=id===361?v.filter((_,i)=>!(i%2)):v.slice(0,3)
    if(heures.some((h,i)=>!heure.test(h)||i>0&&minutes(h)<=minutes(heures[i-1])))return 'Indiquez les heures dans l’ordre, par exemple 7 h puis 12 h 30.'
  }
  if(id===363&&v[0]===v[1])return 'Le programme d’aujourd’hui doit être différent.'
  if([371,374].includes(id)&&(!v[id===371?3:4].includes(' et ')||v[2].includes(' et ')))return 'Utilisez un prénom puis deux prénoms reliés par « et ».'
  if(id===374&&(!heure.test(v[3])||!heure.test(v[5])))return 'Indiquez les deux heures, par exemple 7 h ou 7 h 30.'
  if((id===392||id===393)&&!heure.test(v[2])&&!['matin','midi','soir'].includes(v[2]))return 'Indiquez matin, midi, soir ou une heure.'
  if(id===394&&!heure.test(v[1]))return 'Écrivez une heure, par exemple 12 h 30.'
  if(id===401&&v[3]===v[4])return 'Les deux activités doivent être différentes.'
  if(id===402&&(!/^[1245]$/.test(v[1])||!/^[1245]$/.test(v[3])||v[0]===v[2]||(+v[1]<3)===(+v[3]<3)))return 'Donnez deux activités distinctes, une à 1 ou 2 reprises, l’autre à 4 ou 5 reprises.'
  if(id===404&&v.slice(3).filter(x=>x==='5').length!==1)return 'Une seule des deux semaines doit comporter cinq jours.'
}
function termes(id:number,row:string,i:number){
  const [a,b,c,d,e,f]=row.split('/')
  switch(id){
    case 361:return a.split(' ').flatMap(h=>[parseInt(h)+' h',actionsJour[h.slice(-1)][0]])
    case 362:case 364:return a.split(' ').slice(0,3).map(h=>actionsJour[h.slice(-1)][0])
    case 363:return [b,c]
    case 371:return [a,b,c,e]
    case 372:return [a,b,personnes[[0,1,2,0,1,4,0,1,3,0,1,5][i%12]]]
    case 373:return [a,b]
    case 374:return [a,b,c,d+' h',e,f+' h']
    case 381:case 382:case 383:return [a,b,c,personnes[i%6]]
    case 384:return [a,b,c]
    case 391:return [...a.split(',').map(heureRepas),b,horairesRepas[i%3]]
    case 392:case 393:return [c,d,e]
    case 394:return ['Venez dîner '+f+' !',heureRepas(row.split('/')[6])]
    case 401:return [a,b,c,d,e,i%2?'0':'5']
    case 402:{
      const autre=releves.filter(x=>x.split('/')[5]!==f)
      const second=autre[(i+8)%autre.length].split('/')[5]
      return [f,String([1,5,2,4][i%4]),second,String([4,1,5,2][i%4])]
    }
    case 403:return [a,b,c]
    default:return [a,b,c,...[['1','5'],['5','2'],['2','5'],['5','1']][i%4]]
  }
}
export function pratiqueJournee(unit:string,id:number,draw:number,n?:number,start?:number){
  const base=banques[unit]
  const debut=(start??debutAtelier(unit,id))%base.length
  const melange=shuffle(createRng(draw),base.map((row,ref)=>({row,ref})))
  const rows=melange.slice(debut).concat(melange.slice(0,debut)).map(({row,ref},j)=>{
    const rang=(j+draw)%60
    return {ref,texte:termes(id,row,rang),rang,ordre:shuffle(createRng(draw+ref),[0,1,2])}
  })
  const resultat=series(unit+'-g'+id,rows,n??etape(unit,id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,v=>controleJournee(id,v))
  resultat.pool.preview=v=>v.join(' · ')
  return resultat
}
