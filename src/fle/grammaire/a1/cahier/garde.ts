import { lecon, liste, modele } from './modele'

const reperes=['au feu','devant la gare','après le pont','près du parc','avant le marché','à la fontaine','au bout de la rue','devant la poste']
const sens=['à droite','à gauche']
const avis=reperes.flatMap(x=>sens.map(s=>[x,s]))
const itineraire=[
  'tourner ici','suivre la croix verte','traverser la place','prendre la première rue','passer sous le pont','aller tout droit',
  'revenir vers la gare','contourner le bâtiment','chercher l’entrée de nuit','longer le parc','sonner à la porte',
  'suivre cette flèche','avancer jusqu’au feu','passer devant le cabinet','attendre au comptoir','monter ces marches',
  'entrer par la cour','continuer jusqu’à la pharmacie','traverser cette rue','lire l’avis sur la vitre',
]
export const portes=['tourner','passer','prendre la porte','chercher la sonnette','utiliser l’entrée','choisir le guichet']
const passages=portes.flatMap(v=>sens.map(s=>[v,s]))
export const garde={
  garde:lecon('garde',6,{
    id:'devoir-itineraire',title:'Devoir et l’itinéraire',
    scene:['Je [dois] tourner ici ?','Oui, vous [devez] tourner ici.','Nous [devons] traverser ?','Non, la pharmacie est de ce côté.'],
    rule:'Pour demander ou donner un chemin avec « devoir », je conjugue « devoir » et je garde l’action à l’infinitif.',
    head:['Sujet et verbe','Action'],rows:[['Je [dois]','tourner ici ?'],['Vous [devez]','tourner à gauche.'],['Nous [devons]','traverser la place ?']],
    change:'Quand je parle pour le groupe',why:'Je remplace « je » par « nous ». Seul le premier verbe change de forme.',
    pairs:[['Je [dois] passer devant la gare ?','Nous [devons] passer devant la gare ?'],['Je [dois] suivre la flèche ?','Nous [devons] suivre la flèche ?']],
    remember:'J’écris « vous devez tourner ». La terminaison ez est sur « devez », pas sur « tourner ».',
  },{
    711:modele('L’avis de garde','Partez dans le sens de la flèche. Entourez la forme correcte pour demander votre chemin.',3,'Après « je dois », gardez « tourner » à l’infinitif.',
      [liste('Repère',reperes),liste('Direction',sens)],avis),
    712:modele('Au carrefour','Complétez la réponse avec « devoir » au présent.',3,'Dans la réponse, « vous » est le sujet de « devez ». Le verbe qui indique le chemin reste à l’infinitif.',
      ['Indication à l’infinitif'],itineraire.map(s=>[s])),
    713:modele('Deux visiteurs','Posez la question pour les deux visiteurs. Commencez par « Nous ».',3,'Gardez le même chemin et le point d’interrogation. Avec « nous », utilisez « devons ».',
      ['Action à l’infinitif'],itineraire.map(s=>[s])),
    714:modele('La bonne entrée','Regardez les deux portes de face. Corrigez la direction donnée. Réécrivez la phrase entière.',3,'Réponse possible. Dirigez le visiteur vers la porte ouverte. Conservez « vous devez » suivi de l’infinitif.',
      [liste('Consigne',portes),liste('Porte ouverte',sens)],passages),
  }),
}
