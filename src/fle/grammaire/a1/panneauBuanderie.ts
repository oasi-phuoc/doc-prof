import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import lexique from '../../dossier/banques.json'
import {cap,lines,vowel} from './support'

// Un règlement fictif. Le complément négatif est écrit en entier quand
// l’article change. L’élève le reçoit déjà dans les groupes à réordonner.
export const reglement=lines(`
laisser/laissez/des sacs dans le couloir/de sacs dans le couloir
utiliser/utilisez/la machine avant sept heures
ouvrir/ouvrez/la porte pendant le lavage
prendre/prenez/le linge du voisin
poser/posez/le seau devant la sortie
laver/lavez/des chaussures dans la machine/de chaussures dans la machine
monter/montez/sur le lave-linge
oublier/oubliez/la clé dans la serrure
déposer/déposez/des déchets dans le lavabo/de déchets dans le lavabo
entrer/entrez/avec un vélo
réserver/réservez/deux jours de suite
changer/changez/le programme en cours
sortir/sortez/le balai du local
emporter/emportez/le panier commun
verser/versez/de la lessive sur le sol/de lessive sur le sol
accrocher/accrochez/le linge aux fenêtres
bloquer/bloquez/la porte avec un carton
ranger/rangez/la serpillière sur le radiateur
garder/gardez/la carte après votre tour
manger/mangez/dans la buanderie
écrire/écrivez/sur les machines
prendre/prenez/le tour du voisin
déplacer/déplacez/la poubelle
jeter/jetez/les bouteilles dans le bac à papier
mettre/mettez/le linge mouillé sur la table
effacer/effacez/le nom des autres locataires
étendre/étendez/les draps dans le passage
employer/employez/la lessive d’un autre voisin
faire/faites/du bruit le soir/de bruit le soir
enlever/enlevez/le règlement du mur
allumer/allumez/le sèche-linge après vingt heures
courir/courez/sur le sol mouillé
laisser/laissez/le robinet ouvert
jouer/jouez/avec les boutons de la machine
donner/donnez/le code à des visiteurs
fermer/fermez/la fenêtre pendant le séchage
occuper/occupez/tous les fils à linge
lire/lisez/le courrier des voisins
nettoyer/nettoyez/le sol avec la brosse à linge
charger/chargez/la machine au-dessus du trait
utiliser/utilisez/le lavabo pour les outils
cacher/cachez/la clé sous le tapis
remplir/remplissez/le seau à ras bord
appuyer/appuyez/sur le bouton rouge
apporter/apportez/des meubles dans le local/de meubles dans le local
coller/collez/des annonces sur la porte/d’annonces sur la porte
laver/lavez/le tapis du chien ici
arrêter/arrêtez/la machine du voisin
étaler/étalez/les vêtements par terre
fumer/fumez/près de la porte
`).map((ligne,i)=>{
  const [infinitif,verbe,objet,negatif=objet]=ligne.split('/')
  return {ref:i+1,texte:[infinitif,verbe,objet,negatif]}
})

export const obstacles=[
  [lexique.voisinage[8],'le seau','devant la porte','dans le placard'],
  [lexique.voisinage[2],'le balai','au milieu du couloir','contre le mur'],
  [lexique.voisinage[1],'la poubelle','dans l’entrée','près du garage'],
  [lexique.voisinage[10],'la serpillière','sur les marches','dans le seau'],
  [lexique.voisinage[14],'les déchets','devant le lave-linge','dans la poubelle'],
  [lexique.voisinage[6],'les produits ménagers','sur la chaise','dans l’armoire'],
  [lexique['a1-l06'][5],'la poussette','dans le passage','dans le local à vélos'],
  [lexique['a1-l05'][3],'l’aspirateur','devant l’ascenseur','dans le local de ménage'],
] as const

export const intentions=[
  ['C’est permis','peux'],['C’est obligatoire','dois'],['C’est mon souhait','veux'],
]
const lessives=[
  ['Le gardien me donne son accord.','utiliser la machine ce soir',0],
  ['Le règlement impose une réservation.','noter mon nom sur la liste',1],
  ['J’aimerais un programme court.','finir le lavage en trente minutes',2],
  ['Ma voisine accepte de me prêter sa carte.','laver mes habits avec sa carte',0],
  ['Sans carte, la machine ne démarre pas.','mettre ma carte dans le lecteur',1],
  ['Je préfère faire une seule lessive.','laver tous mes draps ensemble',2],
  ['Le gardien autorise les lavages du week-end.','faire ma lessive samedi',0],
  ['À la fin du lavage, le nettoyage est obligatoire.','nettoyer la machine',1],
  ['J’ai envie de changer mes habitudes.','essayer une nouvelle lessive',2],
  ['La régie autorise les couvertures dans la grande machine.','laver ma couverture',0],
  ['La clé est à rendre après le lavage.','rapporter la clé au bureau',1],
  ['La machine est prise mais j’aimerais laver mon pull.','demander un autre horaire',2],
  ['C’est écrit « Tapis autorisés ».','laver le tapis de l’entrée',0],
  ['Le règlement impose de libérer la machine à l’heure.','retirer mon linge à temps',1],
  ['Je préfère une heure calme.','réserver la machine le matin',2],
  ['La concierge m’autorise à finir après dix-huit heures.','terminer le programme en cours',0],
  ['Le paiement se fait toujours avant la lessive.','payer avant de commencer',1],
  ['J’aimerais économiser de l’eau.','choisir le programme économique',2],
  ['Mon voisin est d’accord pour partager son tour.','lancer une petite lessive avant lui',0],
  ['Le filtre est à nettoyer après chaque lavage.','nettoyer le filtre',1],
  ['Ce pull est très fragile. J’aimerais le garder longtemps.','le laver à froid',2],
  ['La régie autorise les locataires à laver le linge du club.','laver les maillots de mon équipe',0],
  ['Après chaque lessive, il faut laisser le hublot ouvert.','ouvrir le hublot',1],
  ['Le bruit du lave-linge me gêne. Je préfère une lessive silencieuse.','réduire la vitesse de la machine',2],
  ['La concierge me permet de prendre le panier de la buanderie.','porter mes draps dans ce panier',0],
  ['Le concierge demande à tous de respecter les quantités.','mesurer la lessive',1],
  ['J’aimerais avoir du linge propre pour le voyage.','laver mes habits avant mon départ',2],
  ['La voisine me permet de prendre sa lessive.','utiliser son produit',0],
  ['Il faut signer le registre à la fin du programme.','signer après le lavage',1],
  ['Je préfère garder le mercredi pour mon cours.','déplacer ma lessive au jeudi',2],
  ['La régie autorise les échanges de créneaux.','échanger mon tour avec mon voisin',0],
  ['La régie exige de signaler chaque panne.','annoncer la panne du lave-linge',1],
  ['Mon rêve est de vivre sans horaire de lessive.','acheter mon propre lave-linge',2],
  ['Le gardien permet de garder les produits sur place.','laisser ma lessive dans le placard',0],
  ['Avant de lancer la machine, le contrôle des poches est obligatoire.','vider les poches',1],
  ['J’aimerais garder ce pantalon bien noir.','séparer les couleurs',2],
  ['La concierge autorise mon frère à venir avec moi.','lui montrer le lave-linge',0],
  ['Le règlement exige une carte par famille.','partager ma carte avec mon frère',1],
  ['Je préfère un lavage sans parfum.','changer de lessive',2],
  ['Le gardien me donne le droit de peser mon linge ici.','utiliser la balance du local',0],
  ['Le mode d’emploi demande de fermer le hublot avant le départ.','bien fermer la machine',1],
  ['J’aimerais comprendre les symboles.','apprendre à lire les boutons du lave-linge',2],
  ['Les locataires ont le droit de consulter le planning.','regarder les tours disponibles',0],
  ['La facture du lave-linge est à régler dans les dix jours.','payer la facture à temps',1],
  ['Ce tissu me gratte. Je souhaite enlever tout le savon.','rincer mon linge une deuxième fois',2],
  ['La régie permet les lavages à basse température.','choisir vingt degrés',0],
  ['Si je renonce à mon tour, il faut prévenir la voisine.','lui annoncer que je ne viens pas',1],
  ['J’aimerais une machine plus simple.','proposer un autre modèle à la régie',2],
  ['Le règlement permet le lavage des rideaux.','mettre mes rideaux dans le lave-linge',0],
  ['La consigne impose de vérifier le tambour après le lavage.','regarder si la machine est vide',1],
  ['Mon souhait est de pouvoir laver les gros duvets.','demander une machine plus grande',2],
] as const
export const interdiction=(verbe:string,fin:string)=>(vowel(verbe)?'N’':'Ne ')+verbe+' pas '+fin+'.'
const champs:Record<number,Field[]>={
  281:['Impératif (vous)','Suite à la forme négative'],
  282:['Infinitif','Impératif (vous)','Suite à la forme affirmative','Suite à la forme négative'],
  283:['Impératif (vous)','Suite à la forme négative'],
  284:['Objet illustré','Lieu interdit','Lieu autorisé'],
  285:['Infinitif','Impératif (vous)','Suite à la forme négative'],
  286:['Situation','Action à l’infinitif',{label:'Intention',choices:intentions.map(t=>t[0])}],
}
export type LigneBuanderie={ref:number,texte:string[],image?:string}
function fiches(id:number,draw:number,start?:number):LigneBuanderie[]{
  const rng=createRng(draw)
  if(id===284)return shuffle(rng,obstacles.map(([carte,...texte],i)=>({ref:i+1,image:carte.image,texte})))
  if(id===286){
    // Une permission, une obligation et un souhait dans chaque série de trois.
    const lots=intentions.map((_,k)=>shuffle(rng,lessives.map(([situation,action,index],i)=>({
      ref:i+1,texte:[situation,action,intentions[index][0]],
    })).filter(t=>t.texte[2]===intentions[k][0])))
    return lots[0].flatMap((_,i)=>shuffle(rng,lots.map(lot=>lot[i])))
  }
  const liste=shuffle(rng,reglement)
  const debut=(start??debutAtelier('voisinage',id))%liste.length
  return liste.slice(debut).concat(liste.slice(0,debut)).map(({ref,texte})=>{
    const [infinitif,verbe,,negatif]=texte
    return {ref,texte:id===282?texte:id===285?[infinitif,verbe,negatif]:[verbe,negatif]}
  })
}
export function pratiqueBuanderie(id:number,draw:number,n?:number,start?:number){
  const resultat=series('voisinage-g'+id,fiches(id,draw,start),n??etape('voisinage',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b,c])=>{
      if(id===284){
        if(b===c)return 'Indiquez deux lieux différents.'
      } else if(id===286){
        if(!intentions.some(i=>i[0]===c))return 'Choisissez une intention dans la liste.'
      } else if(!/^[a-zà-ÿ]+$/iu.test(id===282||id===285?b:a))return 'Écrivez seulement le verbe à l’impératif sans sujet ni négation.'
    })
  resultat.pool.preview=([a,b,c])=>id===282?cap(a)+' '+c:id===285?interdiction(b,c):id===284?a+' · '+b:id===286?a:interdiction(a,b)
  return resultat
}
