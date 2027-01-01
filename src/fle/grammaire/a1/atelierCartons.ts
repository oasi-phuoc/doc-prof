import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {cartons} from './cartons'
import {debutAtelier,etape} from './parcours'

export const courtes=['Je peux venir.','Je ne peux pas venir.']
const champs:Record<number,Field[]>={
  171:['Signature A','Signature B','Invitation A','Invitation B'],
  172:['Qui invite ?','Occasion','Lieu et horaire'],
  173:['Invitation','Agenda',{label:'Réponse possible',choices:courtes}],
  174:['Invitation','Nouvelle information',{label:'Réponse corrigée',choices:courtes}],
  175:['Événement','Jour et heure'],
  176:['Invitation','Jour impossible','Premier jour libre','Autre jour libre'],
}
export type Echange={ref:number,inverse:boolean,texte:string[]}

function echanges(id:number,draw:number,start?:number):Echange[]{
  const ordre=shuffle(createRng(draw),cartons)
  const debut=(start??debutAtelier('a1-l03',id))%ordre.length
  const rng=createRng(draw+id)
  return ordre.slice(debut).concat(ordre.slice(0,debut)).map((c,index)=>{
    const {ref,auteur,destinataire,occasion,lieu,jour,h,autre,encore}=c
    const moment=jour+' à '+h+' h'
    const invite=occasion+' · '+lieu+' · '+moment
    const inverse=rng()<.5
    if(id===171){
      const retour=ordre[(debut+index+25)%ordre.length]
      return {ref,inverse,texte:[auteur,destinataire,invite,retour.occasion+' · '+retour.lieu+' · '+retour.jour+' à '+retour.h+' h']}
    }
    if(id===172)return {ref,inverse,texte:[auteur,occasion,lieu+' · '+moment]}
    if(id===175)return {ref,inverse,texte:[occasion+' · '+lieu,moment]}
    // On peut déplacer les préparatifs, même pour une fête à date fixe.
    if(id===176)return {ref,inverse,texte:['On se voit '+moment+' pour préparer '+occasion+' ?',jour,autre,encore]}
    const libre=(index+Math.abs(draw))%2===0
    const travail='Je travaille ailleurs de '+(h-1)+' h à '+(h+2)+' h.'
    const dispo='Je suis libre de '+(h-1)+' h à '+(h+2)+' h.'
    const note=id===173 ? libre?dispo:travail : libre?'Mon cours est annulé. '+dispo:'Mon horaire change. '+travail
    return {ref,inverse,texte:[invite,note,courtes[+!libre]]}
  })
}

export function pratiqueCartons(id:number,draw:number,n?:number,start?:number){
  return series('a1-l03-g'+id,echanges(id,draw,start),n??etape('a1-l03',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b,c,d])=>{
      if(id===171 && (a===b || c===d))return 'Choisissez deux personnes et deux invitations différentes.'
      if((id===173||id===174) && !courtes.includes(c))return 'Choisissez une des deux réponses.'
      if(id===176 && (!a.includes(b)||new Set([b,c,d]).size!==3))return 'Gardez le jour de l’invitation et proposez deux autres jours différents.'
    })
}
