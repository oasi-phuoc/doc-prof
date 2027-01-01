import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {ecole} from './renseignements'
import {lines} from './support'

// Activités de l’accueil. Chaque visite est indépendante. La dernière colonne
// situe le rendez-vous sans imposer d’utiliser le numéro comme un étage.
const demandes=lines(`
le cours d’italien/salle douze
le prêt de livres/salle 22
la séance de gym/salle de sport
le cours de biologie/salle 24
la copie des dossiers/salle informatique
le rendez-vous avec le professeur/salle cinq
le repas des élèves/salle 27
la réunion de direction/salle 28
la leçon de français/salle bleue
le cours de chimie/salle 30
la distribution des clés du garage/salle 31
le goûter de la classe/salle 32
la projection du film/salle vingt
la séance sur les bourses/salle verte
la vente des tickets de repas/salle jaune
le cours de sciences/salle dix
l’inscription à l’école/salle 37
la réunion des parents/salle de musique
le déjeuner des étudiants/salle à manger
la rencontre des sportifs/salle de sport
le retour des badges/salle 41
le test oral/salle huit
la leçon de Nina/salle trois
la présentation de l’école/salle 44
le cours d’informatique/salle informatique
la réunion de rentrée/salle onze
le départ de la sortie/salle des groupes
le cours de conduite/salle quinze
la répétition de musique/salle de concert
la visite médicale/salle 50
la lecture en silence/salle 51
la remise des livres/salle 52
l’installation des tables/salle neuf
le rendez-vous avec le directeur/salle 54
le prêt des ballons/salle 55
la fête de l’école/salle des fêtes
la rencontre avec la conseillère/salle 57
le club de lecture/salle de dessin
le cours de sécurité/salle quatre
l’atelier de construction/salle des projets
la distribution des chaises/salle deux
le repas des professeurs/salle du personnel
le retrait des cartes/salle 63
le cours de sport/salle 64
la préparation de la fête/salle de danse
la rencontre avec le guide/salle six
le tri du courrier/salle 67
la formation aux premiers secours/salle sept
la pièce de théâtre/salle de spectacle
le test de sciences/salle des examens
`)
const reponses:Record<number,string>={
  3:'Derrière l’école.',5:'Au premier étage, à côté des livres.',10:'Au troisième étage, à droite.',
  14:'Au quatrième étage, à gauche.',21:'Au deuxième étage, en face de l’escalier.',
  25:'Au dernier étage, près des fenêtres.',30:'Au premier étage, au fond du couloir.',
  32:'Montez par le grand escalier.',37:'Au deuxième étage, près de l’entrée.',
  43:'Au secrétariat de l’école.',48:'Prenez l’escalier près de la cour.',50:'Au quatrième étage, près du laboratoire.',
}
export const accueils=ecole[1].cases.map(c=>{
  const ref=Number(c.id.split('/')[2])
  const [activite,salle]=demandes[ref-1].split('/')
  const repere=reponses[ref]??c.hint!.split(' • ')[1]
  return {ref,activite,salle,repere,nature:c.answer==='Comment'?'Comment':'Où'}
})

// Onze destinations distinctes du lexique. Le plan se lit du bas vers le
// haut. L’entrée est le seul départ. Le point d’interrogation marque le but.
export const destinations=['la bibliothèque','la cantine','le gymnase','la cour','le couloir de musique','l’accueil',
  'le secrétariat','la salle de sport','le laboratoire','le préau','la salle de classe']
const accord=['étage','salle']
const nature=['Où','Comment']
const champs:Record<number,Field[]>={
  321:['Réponse de l’accueil',{label:'Question',choices:nature}],
  322:['Activité',{label:'Lieu demandé',choices:accord}],
  323:['Activité','Réponse de l’accueil'],
  324:['Lieu recherché','Repère près de l’entrée','Repère au fond'],
}
export function pratiqueAccueil(id:number,draw:number,n?:number,start?:number){
  const debut=(start??debutAtelier('campus',id))%accueils.length
  const groupes=shuffle(createRng(draw),accueils)
  const chemins=groupes.filter(r=>r.nature==='Comment')
  const base=groupes.filter(r=>r.nature==='Où')
  chemins.forEach((r,i)=>base.splice(i*4+draw%4,0,r))
  const lieux=[destinations[0],...shuffle(createRng(draw),destinations.slice(1))]
  const rangs=id===324?lieux.map((lieu,i)=>({
    ref:destinations.indexOf(lieu)+1,texte:[lieu,lieux[(i+1)%lieux.length],lieux[(i+2)%lieux.length]],
  })):base.slice(debut).concat(base.slice(0,debut)).map(({ref,activite,repere,nature,salle},i)=>{
    const reponse='Dans la '+salle+'.'
    const texte=id===321?[repere,nature]:id===322?[activite,accord[(draw+i)%2]]:[activite,reponse]
    return {ref,texte}
  })
  const resultat=series('campus-g'+id,rangs,n??etape('campus',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b,c])=>{
      if(id===321&&!nature.includes(b))return 'Choisissez « Où » ou « Comment ».'
      if(id===322&&!accord.includes(b))return 'Choisissez un étage ou une salle.'
      if(id===323&&!/salle/i.test(b))return 'La réponse doit indiquer la salle.'
      if(id===324&&new Set([a,b,c]).size<3)return 'Choisissez trois lieux différents.'
    })
  resultat.pool.preview=([a,b])=>id===322?a+' · '+b:a
  return resultat
}
