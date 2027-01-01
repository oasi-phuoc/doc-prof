import { lecon, liste, modele, distincts } from './modele'
import { album } from '../album'

const lieux=['le cinéma','le théâtre','le stade','le cirque','le zoo','le parc d’attractions','le musée','le palais']
const quartiers=['la gare','le parc','la mairie','le lac','le marché','la place','la poste','le pont']
const salles=['salle de cinéma','salle de concert','salle de théâtre','salle de danse','salle de répétition','salle d’exposition']
const gestes=['mène au balcon','donne accès au musée','mène à la salle de concert','donne accès au cinéma','mène au théâtre','donne sur le hall']
const gestesGuide=gestes.flatMap(v=>['un escalier','une entrée'].map(n=>[n,v]))
const sallesGuide=salles.flatMap(s=>['A','B'].map(n=>[s,n]))
const plans=lieux.flatMap((s,i)=>[1,3].map(d=>[s,quartiers[i],quartiers[(i+d)%8]]))
const entrees=[
  ['le stade','la gare','le parc','18 h'],['le cinéma','le marché','le pont','20 h'],['le cirque','le lac','la poste','16 h 30'],
  ['le musée','la place','la mairie','10 h'],['le théâtre','le parc','le lac','19 h'],['le zoo','le pont','le parc','9 h 15'],
  ['le parc d’attractions','la gare','la place','10 h 30'],['le palais','la mairie','le pont','17 h 30'],
  ['le musée','le lac','le parc','14 h'],['le stade','le marché','la gare','15 h'],['le cinéma','la poste','la mairie','21 h'],
  ['le théâtre','la gare','le marché','19 h 45'],
]
const plan=[liste('Lieu',lieux),liste('Premier repère',quartiers),liste('Repère choisi',quartiers)]
const verifier=(v:string[])=>distincts(v.slice(1))
export const talents=[
  ['piano','joue du piano','jouent du piano'],['violon','joue du violon','jouent du violon'],['chant','chante','chantent'],
  ['danse','danse','dansent'],['guitare','joue de la guitare','jouent de la guitare'],['flûte','joue de la flûte','jouent de la flûte'],
  ['batterie','joue de la batterie','jouent de la batterie'],['magie','fait de la magie','font de la magie'],
]
const personnes=album.map(v=>v[0])
const arts=talents.map(([n])=>n)
const portraits=personnes.map((n,i)=>[n,arts[(i+2)%arts.length]])
const affiches=personnes.map((n,i)=>[n,arts[i%8],personnes[(i+6)%12],arts[(i+3)%8]])
const groupes=[
  [6,7,1],[0,1,0],[3,6,2],[11,9,3],[8,2,4],[1,4,5],[5,3,6],[10,7,7],[2,0,3],[9,8,0],[4,10,2],[7,5,4],
].map(([a,b,c])=>[personnes[a],personnes[b],arts[c]])
const programmes=[
  ['Sami','danseur','danse','ce soir'],['Yan','musicien','joue','samedi'],['Jules','magicien','fait de la magie','dimanche'],
  ['Idriss','comédien','joue','demain'],['Éric','chanteur','chante','à 20 h'],['Léo','guitariste','joue','cet après-midi'],
  ['Marc','danseur','danse','sur la place'],['Joël','clown','fait rire le public','au cirque'],['Ivo','batteur','joue','à 18 h'],
  ['Nils','pianiste','joue','au théâtre'],['Jin','violoniste','joue','au festival'],['Noé','chanteur','chante','à la fête'],
]
const artiste=(n:string)=>liste(n,personnes)
const talent=(n:string)=>liste(n,arts)
const deuxNoms=([a,b]:string[])=>distincts([a,b])
export const sorties={
  lieuxCulturels:lecon('lieuxCulturels',0,{
    id:'montrer-lieu',title:'Montrer le lieu de la sortie',
    scene:['On se retrouve devant [ce cinéma] ?','Oui, à [cette entrée-ci].','Et [cette entrée-là] ?','Elle est fermée.'],
    rule:'J’utilise « ce », « cet » ou « cette » pour montrer un lieu précis. Avec deux lieux semblables, je peux ajouter « -ci » ou « -là ».',
    head:['Lieu','Lieu montré'],rows:[['le stade','[ce] stade'],['un escalier','[cet] escalier'],['une entrée','[cette] entrée']],
    change:'Deux lieux du même nom',why:'Je montre d’abord le lieu près de moi, puis le lieu plus loin. Je garde le même déterminant.',
    pairs:[['[Cette] salle[-ci]','[Cette] salle[-là]'],['[Ce] cinéma[-ci]','[Ce] cinéma[-là]']],
    remember:'J’écris un trait d’union avant « ci » ou « là ».',
  },{
    901:modele('Le geste du guide','Observez la flèche du guide. Entourez les mots qui nomment le lieu montré.',3,'La flèche désigne soit un escalier, soit une entrée. Accordez le déterminant avec le lieu montré.',
      [liste('Lieu montré',['un escalier','une entrée']),liste('Suite de la phrase',gestes)],gestesGuide),
    902:modele('D’une salle à l’autre','Le guide montre la salle proche, puis l’autre salle. Reliez les bulles aux bonnes salles.',3,'Le premier geste indique la salle proche, avec « -ci ». Le deuxième indique l’autre salle, avec « -là ».',
      [liste('Salle',salles),liste('Salle proche',['A','B'])],sallesGuide),
    903:modele('Le lieu imprécis','Sur le plan, cherchez le lieu étoilé. Remplacez « ici » par un repère avec « ce ».',3,'Réponse possible. Donnez le lieu précis après « devant ce » et ajoutez le repère du plan.',
      plan,plans,verifier),
    904:modele('Le point de rendez-vous','Regardez les deux entrées. Donnez l’heure et montrez l’entrée étoilée avec « cette ».',2,'Réponse possible. Précisez le côté pour éviter une erreur de rendez-vous.',
      [...plan,'Heure'],entrees,verifier),
  }),
  artistes:lecon('artistes',0,{
    id:'montrer-artistes',title:'Présenter les artistes puis les désigner',
    scene:['Tu connais [cette artiste] ?','Oui, [elle] joue du piano.','Et [cet artiste] ?','[Il] chante avec elle.'],
    rule:'Je présente la personne avec « un » ou « une ». Je la montre avec « cet » ou « cette », puis je reprends son nom avec un pronom.',
    head:['Je présente','Je désigne'],rows:[['Un artiste','[Cet] artiste chante. [Il] danse aussi.'],['Une artiste','[Cette] artiste chante. [Elle] danse aussi.']],
    change:'Présenter plusieurs personnes',why:'Pour plusieurs artistes, j’utilise « ces ». Pour un groupe de femmes, je reprends avec « elles ».',
    pairs:[['Deux chanteuses','[Ces] artistes chantent. [Elles] dansent aussi.'],['Deux danseurs','[Ces] artistes dansent. [Ils] chantent aussi.']],
    remember:'« Artiste » a la même forme au masculin et au féminin. Je lis le badge pour choisir « cet » ou « cette ».',
  },{
    911:modele('Les badges de scène','Lisez les badges. Complétez les deux phrases avec « cet » ou « cette ».',3,'« Un artiste » devient « cet artiste ». « Une artiste » devient « cette artiste ».',
      [artiste('Badge A'),talent('Activité A'),artiste('Badge B'),talent('Activité B')],affiches,v=>deuxNoms([v[0],v[2]])),
    912:modele('Une artiste sur scène','Présentez la personne avec « cet artiste » ou « cette artiste ». Reprenez son nom avec « il » ou « elle ».',3,'Réponse possible. Donnez le prénom dans la première phrase et l’activité dans la deuxième.',
      [artiste('Artiste'),talent('Activité')],portraits),
    913:modele('Le duo','Réunissez les deux notices dans une légende. Utilisez « ces artistes » puis un pronom.',3,'Réponse possible. Présentez le duo puis reprenez-le avec « elles » ou « ils » et un verbe au pluriel.',
      [artiste('Premier badge'),artiste('Deuxième badge'),talent('Activité du duo')],groupes,deuxNoms),
    914:modele('L’annonce du spectacle','Présentez la personne puis sa troupe. Utilisez « ce » et « cette ».',3,'Réponse possible. Commencez par le métier au masculin avec « ce ». Montrez ensuite le groupe avec « cette troupe ».',
      ['Prénom','Métier masculin','Verbe de la troupe','Quand ou où ?'],programmes),
  }),
}
