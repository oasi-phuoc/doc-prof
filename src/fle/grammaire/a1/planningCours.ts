import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {ecole} from './renseignements'
import {cap,lines,lower,vowel} from './support'

// Dans l’ordre de l’agenda de l’accueil. Les mentions comme « à la rentrée »
// ont ici un jour précis. Chaque ligne est indépendante des autres.
const activites=lines(`
Le cours de français/lundi/8 h 30/45 min
La matinée de sport/mercredi/9 h/3 h
La grande pause/mardi/10 h/20 min
Le premier cours après les vacances/lundi/9 h/1 h
La réunion du matin/jeudi/8 h 55/15 min
Le cours d’anglais/mardi/13 h 30/1 h 30
Le contrôle des agendas/vendredi/10 h/5 min
Le trajet en bus scolaire/jeudi/7 h 10/30 min
La préparation de la sortie/vendredi/9 h/10 min
La leçon de sport/vendredi/14 h/45 min
La visite de la nouvelle classe/jeudi/11 h 15/30 min
Le changement de places/lundi/8 h/5 min
Le cours du soir/jeudi/18 h 30/2 h
La séance en classe/mardi/8 h/2 h
Le repas à la cantine/mercredi/12 h 30/45 min
La copie des devoirs/mardi/15 h 30/10 min
Le prêt de livres/lundi/15 h/1 h
Le jeu dans la cour/jeudi/7 h 50/10 min
Le rendez-vous avec le professeur/mercredi/13 h/5 min
Le cours de dessin/vendredi/14 h 30/1 h
L’atelier de lecture/mardi/14 h/1 h
La visite du musée/vendredi/9 h 15/2 h
Un entretien avec le directeur/jeudi/16 h/20 min
Le trajet à vélo/lundi/7 h 45/15 min
La rencontre devant l’école/vendredi/8 h/10 min
Le travail sur ordinateur/mardi/10 h 30/1 h
L’accueil de la nouvelle élève/lundi/8 h 15/15 min
Le premier examen/mardi/14 h 30/1 h 30
Le cours de musique/mercredi/10 h 10/50 min
La leçon à distance/samedi/10 h/45 min
L’accueil au lycée/jeudi/7 h 15/30 min
La distribution des horaires/mardi/8 h/10 min
La séance de piscine/mercredi/9 h/1 h
La rédaction du texte/vendredi/10 h 15/30 min
La pause de midi/jeudi/12 h/1 h
La réunion des parents/jeudi/18 h/1 h 30
Le cours de maths/jeudi/10 h/1 h 30
Le retour des clés/lundi/17 h/15 min
Le test oral/mercredi/9 h 45/15 min
Le jeu en plein air/vendredi/14 h/30 min
La première journée de stage/lundi/8 h/7 h
La visite du secrétariat/mardi/10 h 30/20 min
Un échange avec le groupe/jeudi/11 h/15 min
La lecture de la consigne/mardi/13 h 30/2 min
Le travail en groupe/vendredi/9 h 30/45 min
La sortie en montagne/samedi/7 h/6 h
La fête de fin de formation/vendredi/17 h/3 h
Le travail à deux/mercredi/9 h/15 min
La présentation des dessins/mardi/11 h/30 min
Le retour en car/jeudi/16 h 05/40 min
`)
export const questionsAgenda=['Quel jour','À quelle heure','Combien de temps']
export function questionCours(activite:string,mot:string,longue=false){
  const verbe=mot===questionsAgenda[2]?'dure':'commence'
  if(!longue)return activite+' '+verbe+' '+lower(mot)+' ?'
  const lien=vowel(activite)?'est-ce qu’':'est-ce que '
  return mot+' '+lien+lower(activite)+' '+verbe+' ?'
}
export const agendaCours=ecole[0].cases.map(c=>{
  const ref=Number(c.id.split('/')[2])
  const [activite,jour,heure,duree]=activites[ref-1].split('/')
  const precis=c.answer==='Quel jour'||c.answer==='Combien de temps'
  const guichet=precis?[c.gap.slice(2),c.hint!.split(' • ')[1],c.answer]
    :ref%2?[lower(activite)+' commence ?',cap(jour)+'.',questionsAgenda[0]]
    :['dure '+lower(activite)+' ?',duree+'.',questionsAgenda[2]]
  return {ref,activite,jour,heure,duree,guichet}
})
const moment={label:'Information à demander',choices:questionsAgenda}
const champs:Record<number,Field[]>={
  311:['Activité','Jour','Début','Durée'],
  312:['Fin de la question','Réponse du secrétariat',{label:'Information à demander',choices:[questionsAgenda[0],questionsAgenda[2]]}],
  313:['Activité',moment],
  314:['Activité'],
}
export function pratiqueCours(id:number,draw:number,n?:number,start?:number){
  const debut=(start??debutAtelier('a1-l07',id))%agendaCours.length
  const base=shuffle(createRng(draw),agendaCours)
  const ordre=shuffle(createRng(draw+41),questionsAgenda)
  const rangs=base.slice(debut).concat(base.slice(0,debut)).map(({ref,activite,jour,heure,duree,guichet},i)=>{
    const mot=ordre[i%3]
    const texte=id===311?[activite,jour,heure,duree]:id===312?guichet:
      id===313?[activite,mot]:[activite]
    return {ref,texte,ordre:shuffle(createRng(draw+ref),[0,1,2])}
  })
  const resultat=series('a1-l07-g'+id,rangs,n??etape('a1-l07',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,values=>{
      if((id===312||id===313)&&!questionsAgenda.includes(values[values.length-1]))return 'Choisissez le jour, l’heure ou la durée.'
      if(id===312&&values[2]===questionsAgenda[1])return 'Choisissez le jour ou la durée.'
      if(id===311&&new Set(values.slice(1)).size!==3)return 'Les trois indications doivent être distinctes.'
      if(id===312&&!values[0].endsWith('?'))return 'Gardez le point d’interrogation à la fin de la question.'
      if(id!==312&&!/^(Le |La |L[’']|Une? )/i.test(values[0]))return 'Nommez une activité au singulier avec son article.'
    })
  resultat.pool.preview=([a,b,c])=>id===311?a+' · '+b+' · '+c:id===312?c+' '+a:id===313?questionCours(a,b):a
  return resultat
}
