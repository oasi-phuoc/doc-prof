import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import lexique from '../../dossier/banques.json'
import {cap,lines} from './support'

const animaux=lexique.animaux
export const animauxIllustres:Record<string,string>={
  chien:animaux[0].image,chat:animaux[1].image,lapin:animaux[2].image,oiseau:animaux[3].image,
  hamster:animaux[4].image,tortue:animaux[5].image,chaton:animaux[6].image,souris:animaux[7].image,
  aquarium:animaux[14].image,poisson:'/lib/images/vocabulaire/animaux-aquatiques/poisson.webp',
}
// Chaque ligne est un règlement local fictif. Le premier lieu autorise l’action,
// le second l’interdit. À l’impression, l’ordre des deux lieux varie.
export const jardins=lines(`
chien/entrer avec un chien en laisse/dans le jardin/dans le hall
chat/laisser un panier pour le chat/sur le balcon/dans le couloir
lapin/installer une cage pour le lapin/dans un appartement/dans la buanderie
oiseau/suspendre une cage à oiseaux/sous le balcon/sous le porche
chien/jouer au ballon avec un chien/sur la pelouse/dans la cour
chat/donner à manger au chat/dans la cuisine/dans l’entrée
aquarium/installer un aquarium/dans le salon/dans la salle commune
hamster/apporter un hamster en cage/à la fête du jardin/au repas des voisins
chien/laver un chien/dans la douche extérieure/dans la buanderie
lapin/laisser courir un lapin/dans le jardin fermé/sur le terrain de jeux
poisson/nourrir les poissons/dans le petit bassin/dans le grand bassin
chaton/venir avec un chaton dans un panier/au bureau du gardien/à la bibliothèque
chien/attacher la laisse du chien/près du banc/devant la porte
oiseau/mettre des graines pour les oiseaux/dans la cour/sur le toit
tortue/construire un abri pour la tortue/dans le jardin privé/dans le potager commun
chat/attendre avec un chat/dans le hall/dans la salle des fêtes
chien/courir avec un chien en laisse/au bord du lac/sur la piste de sport
lapin/couper de l’herbe pour un lapin/près du mur/sur la pelouse du parc
poisson/vendre des poissons/au marché du quartier/dans le local des voisins
hamster/ranger la nourriture du hamster/dans le placard privé/dans la cuisine commune
chat/poser un arbre à chat/dans la véranda/dans le hall
chien/monter avec un chien/par l’escalier/dans le petit ascenseur
oiseau/observer les oiseaux/depuis le jardin/depuis la terrasse privée
souris/laver la cage des souris/dans le local de lavage/dans la salle de bains commune
chien/enlever la laisse du chien/dans le parc fermé/près du bac à sable
lapin/venir voir les lapins/à la ferme du quartier/dans la salle de réunion
aquarium/vider l’eau de l’aquarium/dans le grand évier/dans la fontaine
chat/installer une petite porte pour chat/sur la porte du jardin/sur la porte commune
tortue/faire une place à la tortue/dans la serre/dans le jardin commun
chien/donner de l’eau à un chien/sous le préau/dans le magasin
oiseau/prendre des photos des oiseaux/au bord de la mare/dans le refuge
chaton/afficher une annonce pour un chaton/sur le panneau du hall/sur la vitre de la porte
chien/faire dormir un chien/dans la chambre/dans la cuisine commune
lapin/mettre du foin pour le lapin/dans la cabane/dans le garage
poisson/acheter un poisson/au magasin du club/à la fête des voisins
chat/brosser un chat/sur la terrasse/dans la cage d’escalier
chien/voyager avec un chien/dans le bus du quartier/dans le minibus scolaire
oiseau/installer une maison pour les oiseaux/dans un arbre/sur le mur du garage
chat/poser la boîte du chat/dans le local du bas/sur le palier
chien/nager avec un chien/au bord du lac/dans la piscine
tortue/laisser marcher une tortue/dans le petit enclos/dans la serre
lapin/présenter un lapin aux enfants/dans la cour de l’école/dans la cantine
chien/organiser un cours pour chiens/sur le terrain du club/dans le jardin public
hamster/montrer un hamster aux élèves/à la maison de quartier/dans le réfectoire
aquarium/brancher la lampe de l’aquarium/dans la salle de classe/dans le couloir
chat/garder un chat sur les genoux/dans le train/au restaurant de la gare
chien/retrouver les autres chiens/sur le chemin du bois/dans la réserve
oiseau/laver le bac des oiseaux/au robinet extérieur/au lavabo du hall
lapin/garder un lapin pendant les vacances/dans le studio/dans la chambre d’amis
chien/traverser avec un chien/près du pont/près des jeux
`).map((ligne,i)=>{
  const [animal,action,oui,non]=ligne.split('/')
  return {ref:i+1,animal,action,oui,non}
})
export const permis='Autorisé',interdit='Interdit'
export const formule=(statut:string)=>statut===permis?'Vous pouvez':'Vous ne pouvez pas'
const lieu='Lieu',regle={label:'Règle',choices:[permis,interdit]}
const champs:Record<number,Field[]>={
  291:['Action à l’infinitif',lieu,regle],
  292:['Action à l’infinitif','Lieu autorisé','Lieu interdit'],
  293:['Action à l’infinitif',lieu,regle],
  294:['Action à l’infinitif',lieu,{...regle,label:'Nouvelle règle'}],
}
export type PanneauAnimal={ref:number,texte:string[],image:string,animal:string}
export function pratiqueAnimal(id:number,draw:number,n?:number,start?:number){
  const debut=(start??debutAtelier('animaux',id))%jardins.length
  const ensemble=shuffle(createRng(draw),jardins)
  // Le même dessin peut illustrer deux actes différents. Espacer les dessins
  // identiques avant de partager le tirage entre les quatre exercices.
  for(let i=1;i<ensemble.length;i++){
    const recents=ensemble.slice(Math.max(0,i-2),i).map(c=>c.animal)
    if(!recents.includes(ensemble[i].animal))continue
    const j=ensemble.findIndex((c,k)=>k>i&&!recents.includes(c.animal))
    if(j!==-1)[ensemble[i],ensemble[j]]=[ensemble[j],ensemble[i]]
  }
  const base=ensemble.slice(debut).concat(ensemble.slice(0,debut))
  const rangs=base.map(({ref,animal,action,oui,non},i)=>{
    const autorise=(i+draw)%2===0
    const lieu=(id===294?!autorise:autorise)?oui:non
    const texte=id===292?[action,oui,non]:[action,lieu,autorise?permis:interdit]
    return {ref,animal,image:animauxIllustres[animal],texte}
  })
  const resultat=series('animaux-g'+id,rangs,n??etape('animaux',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([action,lieu,suite])=>{
      if(id===292 && lieu===suite)return 'Choisissez deux lieux différents.'
      if(id!==292 && !regle.choices.includes(suite))return 'Choisissez la règle du panneau.'
      if(/^(vous|je|nous) /i.test(action))return 'Commencez par un infinitif.'
    })
  resultat.pool.preview=([action,lieu,suite])=>cap(action)+' · '+lieu+' · '+suite
  return resultat
}
