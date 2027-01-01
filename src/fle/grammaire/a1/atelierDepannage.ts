import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {appareils,messages,ordres,usages} from './interventionsDomicile'

export const etats=['En service','En panne']
export const possibilites=['peux','ne peux pas']
export const demarches=['Je prends rendez-vous','Je prends note','Je prends une photo']
export const classe=(action:string)=>action.startsWith('rendez-vous')?0:action.startsWith('note ')?1:2
export const vient=(qui:string)=>/^(Les|Deux) /.test(qui)?'viennent':'vient'
const sujets=['Je','Tu','On','Nous','Vous','Ils']
export const pouvoir=(sujet:string)=>['peux','peux','peut','pouvons','pouvez','peuvent'][sujets.indexOf(sujet)]
export const equipe=(sujet:string)=>sujet==='Je'?['Nous','prenons']:sujet==='Tu'?['Vous','prenez']:sujet==='Elle'?['Elles','prennent']:['Ils','prennent']
const liste=(label:string,choices:string[])=>({label,choices})
const but='Travail à réaliser'
const champs:Record<number,Field[]>={
  231:[liste('État de l’appareil',etats),'Action'],
  232:[liste('Personne',sujets),'Action'],
  233:['Action avant la panne','Changement'],
  234:['Message reçu','Aide à demander'],
  241:['Planning','Personne ou équipe','Heure'],
  242:['Objet de l’appel',but,liste('Qui parle en premier ?',['Accueil','Artisan'])],
  243:['Ordre de travail','Personne ou équipe',but,liste('Deuxième intervention',ordres.map(o=>o.action))],
  244:['Personne ou équipe','Heure',but],
  251:['Message reçu','Suite de prendre'],
  252:['Message reçu','Suite de prendre',liste('Locataire',['Je','Nous'])],
  253:['Message reçu','Suite de prendre',liste('Sujet au singulier',['Je','Tu','Il','Elle'])],
  254:['Demande du concierge','Suite de prendre','Personnes qui répondent'],
}

export type Incident={ref:number,texte:string[],image?:string,nom?:string}
function decaler<T>(ordre:T[],start:number){
  const i=start%ordre.length
  return ordre.slice(i).concat(ordre.slice(0,i))
}
function listeCas(unit:string,id:number,draw:number,start?:number):Incident[]{
  const rng=createRng(draw)
  const base=start??debutAtelier(unit,id)
  if(id===231)return shuffle(rng,appareils).map(({image,word,action},i)=>({
    ref:appareils.findIndex(a=>a.word===word)+1,nom:word,image,texte:[etats[(i+draw)%2],action],
  }))
  if(id<240)return decaler(shuffle(rng,usages),start??base-etape('a1-l05',231)![2]).map(({ref,appareil,action,panne,demande},i)=>{
    const texte=id===232?[sujets[(i+draw)%6],action]:id===233?[action,panne]:[panne,demande]
    return {ref,nom:appareil.word,texte}
  })
  if(id<250){
    // Répartir les sujets des deux nombres dans tout le planning.
    const seuls=shuffle(rng,ordres.filter(o=>vient(o.sujet)==='vient'))
    const plusieurs=shuffle(rng,ordres.filter(o=>vient(o.sujet)==='viennent'))
    if(seuls.length!==plusieurs.length)throw Error('Planning incomplet')
    const planning=seuls.flatMap((s,i)=>rng()<.5?[s,plusieurs[i]]:[plusieurs[i],s])
    return decaler(planning,base).map(({ref,motif,sujet,heure,action},i)=>{
      const texte=id===241?[motif,sujet,heure]:id===242?[motif,action,(i+draw)%2?'Accueil':'Artisan']
        :id===243?[motif,sujet,action,ordres[(ref+18)%ordres.length].action]:[sujet,heure,action]
      return {ref,texte}
    })
  }
  const groupes=demarches.map((_,i)=>shuffle(rng,messages.filter(m=>classe(m.action)===i)))
  const ordre=Array.from({length:Math.max(...groupes.map(g=>g.length))},(_,i)=>
    shuffle(rng,groupes).flatMap(g=>g[i]?[g[i]]:[])).flat()
  return decaler(ordre,base).map(({ref,message,action},i)=>{
    const role=id===252?['Je','Nous']:id===253?['Je','Tu','Elle','Il']:['Mon voisin et moi','Ma sœur et moi','Mon colocataire et moi','Ma voisine et moi']
    return {ref,texte:[message,action,...id===251?[]:[role[(draw+i)%role.length]]]}
  })
}
export function atelierDepannage(unit:string,id:number,draw:number,n?:number,start?:number){
  const donnees=listeCas(unit,id,draw,start)
  const resultat=series(unit+'-g'+id,donnees,n??etape(unit,id)![2],champs[id],r=>r.texte,(r,texte)=>({...r,texte}),1,
    (v)=>{
      for(const [i,c] of champs[id].entries())if(typeof c!=='string'&&!c.choices.includes(v[i]))return 'Choisissez une valeur de la liste.'
      if(id===241||id===243||id===244){
        const nom=v[id===244?0:1]
        if(!/^(Le |La |L’|Un |Une |Deux |Les )/.test(nom))return 'Commencez par « Le », « La », « L’ », « Un », « Une », « Les » ou « Deux ».'
      }
      if(id===254&&!/ et moi$/i.test(v[2]))return 'Désignez deux personnes, par exemple « Lina et moi ».'
      if(id===243&&v[2]===v[3])return 'Les deux actions doivent être différentes.'
      if(id>=251&&!/^(rendez-vous |note |une photo )/.test(v[1]))return 'Commencez par « rendez-vous », « note » ou « une photo ».'
    })
  resultat.pool.preview=(v,i)=>id===231||id===232?donnees[i].nom+' · '+v[0]+' · '+v[1]:id===244?v.join(' · '):id===233?v[1]:v[0]
  return resultat
}
