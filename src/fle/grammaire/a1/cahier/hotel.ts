import { lecon, liste, modele, distincts } from './modele'

export const objetsHotel=[
  ['chambre','ma','double','au deuxième étage','Quelle chambre avez-vous réservée ?'],
  ['clés','mes','deux clés','à la réception','Quand partez-vous ?'],
  ['valise','ma','rouge','dans le hall','Quelle est la couleur de votre valise ?'],
  ['bagages','mes','trois sacs','dans le local à bagages','Combien de sacs avez-vous ?'],
  ['suite','ma','avec balcon','au dernier étage','Votre suite a un balcon ?'],
  ['taxi','mon','réservé pour 9 h','devant l’hôtel','À quelle heure arrive votre taxi ?'],
  ['serviettes','mes','deux blanches','dans la salle de douche','Combien de serviettes faut-il ?'],
  ['carte','ma','accès à la chambre','dans l’enveloppe','À quoi sert la carte ?'],
  ['chambre simple','ma','une nuit','près de l’ascenseur','Combien de nuits restez-vous ?'],
  ['réservation','ma','pour samedi','sur l’écran de la réception','Pour quel jour avez-vous réservé ?'],
  ['papiers','mes','passeport et carte','dans le coffre','Quels papiers cherchez-vous ?'],
  ['sac','mon','petit sac noir','derrière le comptoir','Comment est votre sac ?'],
  ['facture','ma','120 francs','dans votre boîte mail','Combien coûte votre nuit ?'],
  ['chaussures','mes','chaussures de marche','sous le banc','Vous partez en randonnée ?'],
  ['vélo','mon','vélo de location','au garage','Vous louez un vélo ?'],
  ['billets','mes','pour le bateau','dans votre pochette','Vous prenez le bateau ?'],
]
const objets=objetsHotel.map(([x])=>x)
const question=[liste('Objet à chercher',objets)]
const chambres=['chambre','chambre simple','chambre double','chambre avec balcon','chambre avec douche','chambre familiale','chambre au calme','chambre avec vue','chambre pour deux','chambre avec terrasse']
const reservations=[
  ['chambre simple','une nuit'],['chambre double','deux nuits'],['chambre familiale','le week-end'],
  ['chambre au calme','trois nuits'],['chambre avec vue','une semaine'],['chambre pour deux','ce soir'],
  ['chambre avec balcon','la nuit de samedi'],['chambre avec douche','vendredi soir'],['chambre avec terrasse','quatre nuits'],
  ['chambre double','une nuit'],['chambre simple','la semaine prochaine'],['chambre familiale','cinq nuits'],
]
export const formules=[
  ['le buffet','dans la salle du lac','de 7 h à 9 h','7 h'],['le dîner','sur la terrasse','le soir','19 h'],
  ['le petit-déjeuner','au rez-de-chaussée','le matin','7 h 30'],['le repas du groupe','au restaurant du parc','dimanche','12 h 15'],
  ['la dégustation','dans le jardin','vendredi soir','18 h'],['le goûter','près de la piscine','l’après-midi','16 h'],
  ['la soirée fondue','au chalet','samedi soir','18 h 45'],['le pique-nique','au bord du lac','demain','12 h 30'],
  ['le repas de midi','à la cafétéria','du lundi au vendredi','midi'],['la pause café','dans le salon','vers la fin de la matinée','10 h 45'],
  ['le repas de bienvenue','au camping','le jour de l’arrivée','19 h 30'],['le brunch','au refuge','dimanche matin','10 h'],
  ['le souper','dans la grande salle','tous les soirs','18 h 30'],['la collation','au bar de l’hôtel','après la visite','15 h 15'],
  ['le barbecue','derrière l’auberge','samedi','17 h 30'],['la fête du camping','sur la plage','le dernier soir','20 h'],
]
const evenements=formules.map(([e])=>e)
const choixRepas=[liste('Événement',evenements)]
const offres=[
  ['matin et soir','matin seul'],['petit-déjeuner seul','petit-déjeuner et repas du soir'],['midi et soir','matin et soir'],
  ['demi-pension, matin et soir','nuit seule'],['matin et midi','matin et soir'],['petit-déjeuner et souper','souper seul'],
  ['soir seul','matin et soir'],['buffets du matin et du soir','buffet du matin seul'],
]
export const hotel={
  'a1-l18':lecon('a1-l18',1,{
    id:'ou-chambre',title:'Où est ma chambre ? Où sont mes clés ?',
    scene:['[Où est ma] chambre ?','[Votre] chambre est au premier étage.','Et [où sont mes] clés ?','[Vos] clés sont ici.'],
    rule:'Pour demander le lieu, je dis « où est » pour une chose et « où sont » pour plusieurs.',
    head:['Le client demande','La réception répond'],
    rows:[['Où [est mon] sac ?','[Votre] sac est ici.'],['Où [est ma] clé ?','[Votre] clé est sur le comptoir.'],['Où [sont mes] bagages ?','[Vos] bagages sont en bas.']],
    change:'Nous voyageons en groupe',why:'Quand je parle pour mon groupe, je dis « notre » ou « nos ».',
    pairs:[['Où est [notre] chambre ?','Où sont [nos] chambres ?'],['Où est [notre] clé ?','Où sont [nos] clés ?']],
    remember:'Dans « Où sont mes clés ? », le verbe et le déterminant sont au pluriel.',
  },{
    821:modele('La confirmation','Lisez l’avis. Entourez la question qui porte sur le lieu.',3,'La question avec « où » demande un lieu. L’autre question porte sur une autre information.',
      question,objets.map(x=>[x])),
    822:modele('À vous de demander','Vous êtes le client. Retrouvez votre question avec « où » avant la réponse de la réception.',3,'Réponse possible. Transformez « votre » en « mon » ou « ma », et « vos » en « mes ». Acceptez aussi « Mes clés sont où ? ».',
      question,objets.map(x=>[x])),
    823:modele('Une chambre de plus','Le groupe a maintenant deux chambres. Transformez sa question au pluriel.',3,'« Où est notre chambre ? » devient « Où sont nos chambres ? ». Accordez aussi les adjectifs.',
      [liste('Type de chambre',chambres)],chambres.map(n=>[n])),
    824:modele('L’appel à l’hôtel','Réservez avec « Je voudrais ». Précisez la durée, puis demandez où se trouve la chambre.',3,'Réponse possible. Précisez le type de chambre et la durée du séjour. Posez ensuite une question avec « où ».',
      ['Chambre','Durée'],reservations),
  }),
  pension:lecon('pension',1,{
    id:'interroger-sejour',title:'Où, quand ou à quelle heure ?',
    scene:['[Où] est le buffet ?','Dans la salle du lac.','[Quand] ouvre-t-il ?','Demain matin, à 7 h.'],
    rule:'« Où » demande un lieu. « Quand » demande un moment. « À quelle heure » demande une heure précise.',
    head:['Ce que je demande','La réponse'],rows:[['[Où] est le buffet ?','Près de la piscine.'],['[Quand] est le dîner ?','Ce soir.'],['[À quelle heure] commence le repas ?','À 19 h.']],
    change:'Une heure ou un moment',why:'Une heure peut aussi répondre à « quand ». Pour être précis, je demande « à quelle heure ».',
    pairs:[['[Quand] ouvre le restaurant ?','Le matin.'],['[À quelle heure] ouvre le restaurant ?','À 8 h.']],
    remember:'Un lieu répond à « où ». Une heure ne répond pas à « où ».',
  },{
    831:modele('Le buffet de l’auberge','Reliez chaque question à la bonne réponse.',3,'« Où » demande le lieu et « quand » demande le moment.',
      choixRepas,evenements.map(v=>[v])),
    832:modele('Le mot absent','Complétez chaque question avec « Où », « Quand » ou « À quelle heure ».',3,'« À quelle heure » et « Quand » peuvent introduire la question sur l’heure précise.',
      choixRepas,evenements.map(v=>[v])),
    833:modele('Deux programmes','Séparez les cartes. Chacun demande à son partenaire l’information qui lui manque.',3,'Réponse possible. La personne qui sait où aller demande l’heure. Celle qui connaît l’heure demande le lieu.',
      choixRepas,evenements.map(v=>[v])),
    834:modele('Un repas à organiser','Cochez uniquement l’offre du matin et du soir. Demandez où et à quelle heure manger à midi.',2,'Réponse possible. Choisissez l’offre qui couvre les deux repas, puis posez une question sur le lieu et une sur l’heure.',
      ['Offre A','Offre B',liste('Offre à cocher',['A','B'])],offres.map((v,i)=>[...v,[0,3,5,7].includes(i)?'A':'B']),distincts),
  }),
}
