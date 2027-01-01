import { lecon, liste, modele, distincts } from './modele'
import { nom } from './cabinet'
import { vowel } from '../support'
import lexique from '../../../dossier/banques.json'

export function montrer(n:string){
  if(n.startsWith('les ')||n.startsWith('des '))return 'ces '+n.slice(4)
  if(n.startsWith('une ')||n.startsWith('la '))return 'cette '+n.slice(n.indexOf(' ')+1)
  const m=nom(n.replace(/^un /,''))
  return (vowel(m)?'cet ':'ce ')+m
}
const affiche=lexique['a1-l20']
const images:Record<string,string>=Object.fromEntries([...affiche,...lexique.musees,...lexique.artistes,...lexique.lieuxCulturels].map(v=>[v.word,v.image]))
images['un orchestre']=affiche[7].image
images['une affiche']=lexique.garde[7].image
export const photoCulture=(n:string)=>images[n]??images[n.replace(/^une? (?=[aeiou])/,'l’').replace(/^une /,'la ').replace(/^un /,'le ')]
const sujets=['un orchestre','le spectacle','le festival','la scène','les billets de spectacle','le concert','la guitare','le groupe de rock','la batterie','la flûte','le micro','la fanfare']
const publicFLE=[
  ['un orchestre','la chanson','les billets','le concert'],['le groupe','la danse','les places','le spectacle'],
  ['les musiciens','le piano','la place','un événement'],['la chanteuse','un orchestre','les billets','le festival'],
  ['le pianiste','les chansons','un billet','la soirée'],['la fanfare','le tambour','les places','un événement'],
  ['un artiste','la guitare','les billets','la fête'],['les danseuses','la musique','une entrée','le spectacle'],
  ['le violoniste','la flûte','les invitations','le concert'],['la troupe','le ballet','un billet','la première'],
  ['les artistes','le rock','les entrées','le festival'],['un acteur','le théâtre','la place','la représentation'],
]
const rectifier=[
  ['le spectacle','la scène'],['la guitare','le micro'],['la chanteuse','les musiciens'],['un orchestre','la fanfare'],
  ['les billets','un artiste'],['la danseuse','le groupe'],['un artiste','les artistes'],['le concert','un événement'],
  ['le pianiste','la chanteuse'],['les violons','la flûte'],['un acteur','les danseuses'],['les places','la date'],
  ['la scène','un orchestre'],['la fanfare','les musiciens'],['la batterie','le tambour'],['la troupe','un acteur'],
]
const evenements=['le concert','le festival','le spectacle','la danse','un orchestre','la fanfare','le groupe de rock']
const soirees=[
  [0,3,'19 h','20 h'],[4,0,'16 h','19 h 30'],[1,2,'17 h','20 h'],[5,4,'14 h','16 h 30'],[2,6,'18 h','21 h'],
  [3,5,'15 h 15','17 h'],[6,1,'20 h','22 h'],[4,3,'12 h','14 h'],[1,0,'10 h','15 h'],[6,2,'17 h 30','20 h 15'],
  [5,0,'11 h','13 h'],[2,3,'13 h 45','16 h'],
].map(([a,b,x,y],i)=>[evenements[+a],String(x),evenements[+b],String(y),i%2?'B':'A'])
const oeuvres=['un portrait','une aquarelle','une mosaïque','un dessin','une peinture','une statue','une photographie','une statuette','une céramique']
export const oeuvre=(n:string)=>n.slice(n.indexOf(' ')+1)
const salle=['ici','dans la salle 2','à l’entrée','à gauche','au rez-de-chaussée','au premier étage','près de la fenêtre','au fond de la salle','dans le hall']
const panneaux=oeuvres.flatMap((n,i)=>[0,3].map(k=>[n,salle[(i+k)%salle.length]]))
const feminine=oeuvres.filter(n=>n.startsWith('une '))
const parcours=feminine.flatMap(n=>[1,2].map(k=>[n,oeuvres[(oeuvres.indexOf(n)+k)%oeuvres.length]]))
const groupe=(v:string[][],i:number)=>[...new Set(v.map(r=>r[i]))]
const afficheChoix=liste('Événement',evenements)
const etiquettes=[liste('Œuvre',oeuvres),liste('Position',salle)]
export const spectacles={
  'a1-l20':lecon('a1-l20',0,{
    id:'montrer-spectacle',title:'Ce, cet, cette ou ces pour montrer',
    scene:['Tu connais [cet orchestre] ?','Oui. Je vais à [ce concert] samedi.','Tu as déjà [ces billets] ?'],
    rule:'Pour montrer quelque chose, je choisis un déterminant selon le genre et le nombre du nom.',
    head:['Nom','Ce que je montre'],rows:[['un concert','[ce] concert'],['un orchestre','[cet] orchestre'],['une affiche','[cette] affiche'],['des billets','[ces] billets']],
    change:'Devant une voyelle ou un h muet',why:'Au masculin singulier, « ce » devient « cet ». Au féminin, je garde « cette ».',
    pairs:[['un artiste','[cet] artiste'],['une artiste','[cette] artiste']],
    remember:'Au pluriel, j’utilise « ces » au masculin et au féminin.',
  },{
    881:modele('L’affiche montrée','Reliez chaque flèche au groupe de mots qui correspond.',2,'Une flèche désigne le cadre de l’affiche. L’autre désigne ce qui est représenté sur l’affiche.',
      [liste('Sur l’affiche',sujets)],sujets.map(n=>[n])),
    882:modele('Les bulles du public','Complétez avec « ce », « cet », « cette » ou « ces ».',2,'Regardez le nom qui suit chaque trait. Au masculin singulier, choisissez « cet » devant une voyelle.',
      ['Vous connaissez','Vous aimez','Vous avez','Pour'].map((s,i)=>liste(s,groupe(publicFLE,i))),publicFLE),
    883:modele('Le message à rectifier','Remplacez les mots en gras par le nom indiqué. Accordez le déterminant démonstratif.',4,'Choisissez le déterminant du nouveau nom. La question garde le même sens.',
      [liste('Avant',groupe(rectifier,0)),liste('Après',groupe(rectifier,1))],rectifier,distincts),
    884:modele('L’invitation','Montrez l’événement indiqué et invitez un ami. Utilisez un déterminant démonstratif et précisez l’heure.',2,'Réponse possible. Invitez un ami à voir l’événement choisi avec le bon déterminant et la bonne heure.',
      [afficheChoix,'Heure A',liste('Autre événement',evenements),'Heure B',liste('Affiche choisie',['A','B'])],soirees,v=>distincts([v[0],v[2]])),
  }),
  musees:lecon('musees',10,{
    id:'nombre-oeuvres',title:'D’une œuvre à plusieurs au musée',
    scene:['Où est [cette statue] ?','Elle est ici.','Et [ces statues] ?','Elles sont dans la salle 2.'],
    rule:'Pour montrer plusieurs œuvres, j’utilise « ces ». Je change aussi le nom et le verbe.',
    head:['Une œuvre','Plusieurs œuvres'],rows:[['[Ce] dessin [est] ici.','[Ces] dessins [sont] ici.'],['[Cette] statue [est] là.','[Ces] statues [sont] là.']],
    change:'Accorder aussi l’adjectif',why:'Si je décris les œuvres, l’adjectif s’accorde avec leur nom.',
    pairs:[['Ce portrait est [ancien].','Ces portraits sont [anciens].'],['Cette mosaïque est [ancienne].','Ces mosaïques sont [anciennes].']],
    remember:'Au pluriel, « ce », « cet » et « cette » deviennent « ces ». Pour une seule œuvre, je vérifie son genre.',
  },{
    891:modele('Les cartels mélangés','Reliez chaque dessin à la bonne légende.',2,'Comptez les œuvres. « Ces » va avec « sont ». Pour une seule œuvre, vérifiez aussi le genre.',
      [liste('Œuvre',oeuvres)],oeuvres.map(n=>[n])),
    892:modele('Une série d’œuvres','Regardez les dessins. Mettez toute la phrase au pluriel.',3,'Le déterminant devient « ces », le nom prend un s et « est » devient « sont ».',
      etiquettes,panneaux),
    893:modele('Une seule aquarelle','Lisez le cartel. Réécrivez la phrase pour une seule œuvre.',4,'Le cartel donne le genre du nom. Écrivez « ce » ou « cette » puis le nom au singulier et « est ».',
      etiquettes,panneaux),
    894:modele('Le parcours du guide','Donnez une consigne par salle. Montrez les œuvres avec « cette » puis « ces ».',3,'Réponse possible. Indiquez les salles, montrez la première œuvre au singulier et les suivantes au pluriel.',
      [liste('Salle 1',feminine),liste('Salle 2',oeuvres)],parcours,distincts),
  }),
}
