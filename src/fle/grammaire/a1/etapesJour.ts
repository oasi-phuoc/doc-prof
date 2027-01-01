import {lines} from './support'
import lexique from '../../dossier/banques.json'

const action=(i:number)=>lexique.quotidien[i].image
const geste=(slug:string)=>'/lib/images/gattegno/verbe-'+slug+'.webp'
// Intitulé, phrase avec « je », illustration commune aux légendes et au récit.
export const actionsJour:Record<string,[string,string,string]>={
  l:['se lever','je me lève',geste('se-lever')],
  p:['partir','je pars',geste('partir')],
  r:['rentrer à pied','je rentre à pied',action(11)],
  c:['se coucher','je me couche',geste('se-coucher')],
  m:['manger','je mange',action(6)],
  a:['aller au cours','je vais au cours',action(1)],
  b:['aller à la bibliothèque','je vais à la bibliothèque',action(13)],
  v:['faire du vélo','je fais du vélo',action(10)],
  t:['téléphoner','je téléphone',action(4)],
  d:['faire ses devoirs','je fais mes devoirs',action(2)],
  e:['écrire','j’écris',action(9)],
  s:['lire','je lis',action(12)],
  o:['marcher','je marche',action(0)],
  q:['courir','je cours',action(8)],
  f:['cuisiner','je cuisine',action(3)],
  i:['se reposer','je me repose',geste('se-reposer')],
  n:['nager','je nage','/lib/images/vocabulaire/actions/nager-a-la-piscine.webp'],
  j:['dessiner','je dessine',geste('dessiner')],
  g:['travailler','je travaille',geste('travailler')],
  y:['danser','je danse',geste('danser')],
}
// Quatre étapes dans l’ordre, puis deux entrées du matin dans la même journée.
// L’exception remplace l’habitude. Elle est rédigée indépendamment de la frise.
export const etapesJour=lines(`
7l 8p 16r 22c/je pars au travail/je suis en congé
8m 9a 17r 19f/je marche jusqu’au cours/je prends le bus
9a 12m 18s 22c/je lis dans le train/je révise mon français
6q 8m 10g 21i/je cours au parc/je reste à la maison
7l 9g 17t 20s/je vais au bureau/je travaille chez moi
8p 10b 14d 18r/je vais à la bibliothèque/je rends mes livres en classe
7o 10v 12m 14i/je fais une promenade/je fais du vélo
6l 7f 8m 9p/je bois du lait/je prépare du thé
8s 10e 12m 15b/je lis mon courrier/je réponds aux messages
9n 11r 14t 17o/je nage seul/je nage avec mon groupe
7m 8p 9g 13r/je commande une tartine/je mange à la maison
6l 8a 12m 15d/je vais en cours/je passe un examen
8v 11t 15s 19y/je roule au bord du lac/je fais du vélo en ville
9o 12f 13m 20s/je fais les courses/je prépare le repas
7q 9p 10g 19r/je me lève tôt/je dors une heure de plus
8p 10n 13r 21c/je vais à la piscine/je vais au lac
9t 11f 13m 16o/je téléphone à ma sœur/je lui écris une carte
7l 8t 10g 17e/je commence à huit heures/je commence plus tard
8p 10a 13b 18d/je prends le tram/je vais au cours à pied
7e 9g 14m 20i/je note mes rendez-vous/je change mon planning
8a 11d 12m 16v/je fais mes devoirs seul/je travaille à deux
6l 7q 8m 10i/je me repose après le repas/je pars en randonnée
7p 9b 11e 13r/je vais lire en ville/je reste au foyer
9m 11o 16j 20t/je déjeune à la maison/je retrouve une amie au café
8j 10f 13m 15o/je cuisine pour moi/je prépare un buffet
7s 9d 12m 18y/je fais mes devoirs/je prépare un exposé
9q 11n 14i 19f/je vais au stade/je vais au bassin couvert
7m 8g 17r 21s/je quitte la maison en voiture/je pars à vélo
6l 9v 13o 20i/je retrouve le groupe au parc/je vais à la gare
8t 9p 11a 17d/je lis mes messages/je passe un appel urgent
7o 8a 14e 20r/je vais au centre de formation/je visite une école
9b 12r 14s 19f/je rapporte les livres/je choisis un roman
7l 8e 9p 14g/je travaille en équipe/je remplace un collègue
8v 10r 12f 20y/je rentre pour le déjeuner/je reste au club
7m 9n 11t 13i/je mange avec les enfants/je mange avec mes voisins
8s 9p 10a 18r/je pars après le petit-déjeuner/je pars avant le repas
6l 7g 15r 19v/je finis le travail à midi/je termine à onze heures
8a 12m 16b 20e/je suis un cours de français/je visite la bibliothèque
9p 11o 13n 17r/je marche dans mon quartier/je visite le centre-ville
7q 8r 10f 12m/je cours avec mes amis/je marche avec mon père
8g 12t 16r 19m/je prends une pause à dix heures/je prends une pause à neuf heures
7l 8s 11j 18o/je regarde le journal/je dessine sur la terrasse
8m 10d 14b 21c/je vais en classe/je révise à la maison
9p 12m 16y 20r/je fais du sport/je prépare la salle des fêtes
8j 10e 15t 19s/je dessine au crayon/je commence une peinture
7l 8o 11r 13m/je sors avec le chien/je le laisse au voisin
7v 9a 14t 20d/je vais au cours de maths/je participe à un atelier
9f 11m 13p 18y/je prépare une salade/je fais une soupe
8n 10i 12m 17v/je nage à la piscine/je me repose
9o 11s 13f 19t/je lis sur le banc du parc/je cherche une nouvelle adresse`)
