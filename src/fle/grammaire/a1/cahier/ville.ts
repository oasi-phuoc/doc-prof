import { lecon, liste, modele, distincts } from './modele'


const arrets=['la gare','le marché','la piscine','le centre-ville','le parc','l’école','l’hôpital','les bains','le musée','la poste','l’université','le stade']
const numeros=Array.from({length:12},(_,i)=>String(i+1))
const plans=[
  [8,2,4,1],[1,12,2,0],[2,7,3,4],[3,8,5,2],[4,11,1,6],[5,1,4,0],[6,9,7,3],[7,10,8,9],[8,6,9,5],[9,4,10,7],
  [10,5,11,8],[11,1,3,10],[12,3,6,11],[5,2,0,1],[7,1,3,2],[11,6,5,8],[2,10,11,4],[1,4,1,10],[3,9,7,6],[12,8,10,7],
].map(([a,b,c,d])=>[String(a),String(b),arrets[c],arrets[d]])
const lignes=[liste('Ligne 1',numeros),liste('Ligne 2',numeros)]
const arret=liste('Arrêt',arrets)
const modifier=plans.map(([a,b,,d])=>[a,b,d])
const directions=plans.map(([a,,c])=>[a,c])
const bulles=[
  [1,0,4],[6,5,7],[9,2,0],[10,8,1],[7,4,11],[2,5,3],[0,11,6],[11,7,1],[8,10,2],[3,1,5],[5,4,8],[4,9,3],[1,11,7],[9,0,10],[8,5,6],[11,6,9],
].map(v=>v.map(n=>arrets[n]))
const distinctsTrois=(t:string[])=>new Set(t).size===3?undefined:'Choisissez trois destinations différentes.'

const reperes=['le pont','le feu','le rond-point','la fontaine','la gare','la poste','la mairie','l’école','le parc','la place','le carrefour','le marché']
const carrefours=[
  [0,9,3],[1,2,0],[2,6,8],[3,4,5],[4,8,10],[5,0,6],[6,7,1],[7,1,9],[8,11,7],[9,3,11],[10,5,2],[11,6,4],
  [1,8,4],[3,11,7],[5,9,2],[7,3,0],[9,6,5],[2,7,3],[4,5,0],[0,11,4],
].map((v,i)=>[...v.map(n=>reperes[n]),i%3===1||i%5===2?'à gauche':'à droite'])
export const conseils=[
  ['traverser le pont','aller tout droit'],['tourner au feu','continuer jusqu’à la place'],['aller jusqu’au rond-point','tourner à droite'],
  ['suivre le trottoir','traverser au feu'],['longer le parc','aller jusqu’à la fontaine'],['passer devant la mairie','tourner à gauche'],
  ['prendre la première rue','continuer tout droit'],['traverser la place','suivre le chemin piéton'],
  ['aller au carrefour','prendre la rue du Lac'],['continuer après la banque','traverser au passage piéton'],['descendre la rue','tourner devant la poste'],
  ['aller sous le pont','longer la rivière'],['monter les escaliers','passer devant la gare'],['traverser l’avenue','aller vers l’école'],
  ['tourner au coin de la rue','continuer jusqu’au banc'],['passer la fontaine','prendre le petit chemin'],['longer la place','monter vers la mairie'],
  ['suivre les panneaux','descendre jusqu’au parc'],['aller jusqu’au marché','traverser devant la banque'],['continuer sur le trottoir','tourner après le kiosque'],
]
export function guider(s:string,mode:'tu'|'ami'|'vous'){
  const [verbe,...reste]=s.split(' ')
  const forme=({aller:['vas','va','allez'],prendre:['prends','prends','prenez'],suivre:['suis','suis','suivez'],descendre:['descends','descends','descendez']} as Record<string,string[]>)[verbe]
  const v=forme?forme[mode==='tu'?0:mode==='ami'?1:2]:verbe.slice(0,-2)+(mode==='tu'?'es':mode==='ami'?'e':'ez')
  return (mode==='tu'?'Tu ':'')+v+' '+reste.join(' ')+'.'
}
const parcours=[['le pont','à gauche'],['la place','à droite'],['la rue','à gauche'],['le parc','à droite'],['le pont','à droite'],['la rue','à droite'],['la place','à gauche'],['le parc','à gauche']]
const uniques=(v:string[])=>Array.from(new Set(v))
const commande=[liste('Départ',uniques(conseils.map(v=>v[0]))),liste('Suite',uniques(conseils.map(v=>v[1])))]
const demarches=[
  ['Envoyer un colis','la poste'],['Acheter un livre','la librairie'],['Retirer de l’argent','la banque'],['Acheter du poisson','la poissonnerie'],
  ['Prendre du poulet','la boucherie'],['Demander une attestation de domicile','la mairie'],['Acheter un cahier','la papeterie'],['Porter plainte','le commissariat'],
  ['Faire couper mes cheveux','le salon de coiffure'],['Acheter du pain','la boulangerie'],['Choisir des légumes','le marché'],['Acheter du sel','l’épicerie'],
  ['Acheter un journal','le kiosque'],['Rendre un livre','la bibliothèque'],['Acheter un manteau','la boutique'],['Faire les courses de la semaine','le supermarché'],
  ['Prendre un bus','l’arrêt de bus'],['Acheter mes médicaments','la pharmacie'],['Trouver des toilettes en ville','les toilettes publiques'],['Monter dans le train','la gare'],
]
const ville=demarches.map(([,n])=>n)
const associer=[
  [0,1],[2,3],[4,5],[6,7],[8,9],[10,12],[11,13],[14,16],[17,6],[18,19],[1,8],[16,4],[7,0],[13,2],[3,14],[5,12],[19,6],[17,9],[15,18],[11,19],
]
export const raison=(lieu:string)=>demarches[ville.indexOf(lieu)][0]
const etapes=associer.map(v=>v.map(i=>ville[i]))
const panneaux=ville.flatMap((n,i)=>[1,4].map(k=>[n,ville[(i+k)%ville.length]]))
const fermetures=[
  [14,10],[11,15],[15,10],[12,0],[6,15],[10,11],[1,13],[4,15],[9,11],[15,14],[10,4],[3,10],[13,1],[11,9],[14,15],[0,12],
].map(v=>v.map(i=>ville[i]))
const deuxLieux=[liste('Premier lieu',ville),liste('Deuxième lieu',ville)]
export const villeA1={
  'a1-l15':lecon('a1-l15',0,{
    id:'aller-bus',title:'Aller au présent dans les transports',
    scene:['Tu [vas] où ?','Je [vais] à la gare. La ligne 2 y [va] ?','Oui. Les lignes 2 et 6 y [vont].'],
    rule:'Le verbe « aller » change avec le sujet. Le numéro du bus ne change pas le verbe.',
    head:['Une personne, une ligne','Plusieurs personnes ou lignes'],
    rows:[['Je [vais] au marché.','Nous [allons] au marché.'],['Tu [vas] au parc.','Vous [allez] au parc.'],['La ligne 5 [va] à la gare.','Les lignes 2 et 5 [vont] à la gare.']],
    change:'Lire le sujet en entier',why:'Un grand numéro peut désigner une seule ligne. Quand deux bus font le même trajet, le sujet est au pluriel.',
    pairs:[['Le bus 12 [va] au parc.','Les bus 3 et 4 [vont] au parc.'],['Il [va] au stade.','Ils [vont] au stade.']],
    remember:'Au singulier, la ligne va. Au pluriel, les lignes vont.',
  },{
    721:modele('Le plan du réseau','Lisez le plan et entourez « va » ou « vont » dans chaque phrase.',3,'Comptez les lignes du sujet. Le numéro seul ne donne pas le nombre de lignes.',
      [...lignes,liste('Arrêt de la ligne 1',arrets),liste('Arrêt commun',arrets)],plans,v=>distincts(v)||distincts(v.slice(2))),
    722:modele('Sur le quai','Complétez les bulles avec « aller » au présent.',3,'Vérifiez qui parle. On dit « je vais », « nous allons » et « tu vas ».',
      ['Je','Nous','Tu'].map(x=>liste(x,arrets)),bulles,distinctsTrois),
    723:modele('Le nouveau trajet','Lisez les deux plans. Ajoutez la nouvelle ligne à l’annonce.',3,'Écrivez « les lignes » avec les deux numéros et « vont » au pluriel.',
      [...lignes,arret],modifier,distincts),
    724:modele('Le renseignement','Confirmez la destination du voyageur avec « vous ». Indiquez le trajet avec « ce bus ». Utilisez « aller ».',3,'Réponse possible. Utilisez « vous allez » pour vérifier la destination et « ce bus va » pour confirmer le trajet.',
      [liste('Numéro du bus',numeros),arret],directions),
  }),
  itineraire:lecon('itineraire',0,{
    id:'imperatif-pieton',title:'L’impératif pour guider un piéton',
    scene:['Comment aller au pont ?','[Va] tout droit. [Tourne] après la fontaine.','Et pour le groupe ?','[Allez] tout droit. [Tournez] après la fontaine.'],
    rule:'Pour donner une indication, je peux utiliser l’impératif. Je commence directement par le verbe.',
    head:['À un ami','À plusieurs visiteurs'],
    rows:[['[Va] tout droit.','[Allez] tout droit.'],['[Tourne] à droite.','[Tournez] à droite.'],['[Traverse] le pont.','[Traversez] le pont.']],
    change:'Du présent à l’impératif',why:'Avec « aller » et les verbes en -er, je retire le s du présent avec « tu ».',
    pairs:[['Tu [vas] au parc.','[Va] au parc.'],['Tu [tournes] ici.','[Tourne] ici.']],
    remember:'Je garde la même direction. Je change le verbe selon la personne à qui je parle.',
  },{
    731:modele('Suivre les flèches','Tracez le chemin depuis la flèche et nommez l’arrivée.',2,'Regardez dans le sens de la flèche. Au carrefour, tournez du côté demandé.',
      [...['Carrefour','À gauche','À droite'].map(n=>liste(n,reperes)),liste('Direction',['à droite','à gauche'])],carrefours,v=>distinctsTrois(v.slice(0,3))),
    732:modele('Un conseil à un ami','Donnez les deux consignes à un ami sans utiliser « tu ».',3,'À l’impératif, écrivez « va » et non « vas ». Les verbes en -er perdent aussi le s avec « tu ».',
      commande,conseils,distincts),
    733:modele('Les visiteurs','Adressez les mêmes indications à un groupe. Gardez les deux étapes.',3,'Avec un groupe, on dit « allez », « tournez » et « continuez ». Le trajet ne change pas.',
      commande,conseils,distincts),
    734:modele('Le chemin de la fontaine','Guidez un ami jusqu’à la fontaine en trois étapes. Utilisez « traverser », « tourner » et « aller ».',2,'Réponse possible. Indiquez le passage à traverser, le bon côté puis la destination. Adressez-vous à un ami.',
      [liste('À traverser',uniques(parcours.map(v=>v[0]))),liste('Direction',['à droite','à gauche'])],parcours),
  }),
  lieuxVille:lecon('lieuxVille',1,{
    id:'destination-ville',title:'Au, à la, à l’ ou aux pour la destination',
    scene:['Tu vas où ?','Je vais [à la poste] pour un colis.','Et pour les légumes ?','Je vais [au marché].'],
    rule:'Pour dire où je vais, je regarde l’article du nom du lieu.',
    head:['Le lieu','Ma destination'],rows:[['Le marché','Je vais [au marché].'],['La poste','Je vais [à la poste].'],['L’épicerie','Je vais [à l’épicerie].'],['Les toilettes publiques','Je vais [aux toilettes publiques].']],
    change:'Un autre lieu pour la même démarche',why:'Si le lieu change, je vérifie aussi sa préposition.',
    pairs:[['Je vais [au supermarché].','Je vais [à l’épicerie].'],['Je vais [à la boutique].','Je vais [au marché].']],
    remember:'Je dis « au » pour le, « à la » pour la, « à l’ » pour l’ et « aux » pour les.',
  },{
    741:modele('La bonne enseigne','Reliez chaque démarche à la destination qui convient.',3,'Repérez le lieu qui propose le service demandé. L’article du lieu détermine la préposition.',
      deuxLieux,etapes,distincts),
    742:modele('Les panneaux','Complétez chaque destination avec « au », « à la », « à l’ » ou « aux ».',4,'L’article est sur le panneau. Gardez le nom et choisissez la bonne préposition.',
      deuxLieux,panneaux,distincts),
    743:modele('Tournée modifiée','Le premier lieu est fermé. Remplacez-le par le lieu ouvert et réécrivez la phrase.',3,'Choisissez la forme de « à » qui correspond au nouveau lieu.',
      deuxLieux,fermetures,distincts),
    744:modele('Les arrêts en ville','Pour chaque étape, dites où vous allez et pourquoi. Faites deux phrases avec « je vais » et « pour ».',3,'Réponse possible. Dans chaque phrase, indiquez le lieu et la raison de votre déplacement.',
      deuxLieux,etapes,distincts),
  }),
}
