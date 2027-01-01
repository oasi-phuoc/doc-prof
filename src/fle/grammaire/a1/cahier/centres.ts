import { lecon, liste, modele, distincts } from './modele'

export const annuaire=[
  ['Mme Rey','la dentiste','le cabinet du Centre'],['M. Ali','le pharmacien','la pharmacie du Lac'],
  ['Mme Blanc','la pédiatre','l’hôpital des enfants'],['M. Diallo','le médecin','la clinique du Parc'],
  ['Mme Martin','la chirurgienne','l’hôpital cantonal'],['M. Vu','le radiologue','le centre de radiologie'],
  ['Mme Clerc','la sage-femme','la maternité des Lilas'],['M. Russo','le physiothérapeute','le cabinet des Sports'],
  ['Mme Rossi','la pharmacienne','la pharmacie de la Gare'],['M. Nguyen','le dentiste','la clinique dentaire'],
  ['Mme Weber','la psychologue','le centre de santé'],['M. Cohen','le médecin de garde','les urgences'],
  ['Mme Muller','la physiothérapeute','la salle de soins'],['M. Simon','le médecin scolaire','l’infirmerie'],
]
const personnes=annuaire.map(([nom])=>nom)
export const soignant=(nom:string)=>annuaire[personnes.indexOf(nom)]
const lieux=[
  ['la dentiste','la pharmacie'],['le dentiste','la clinique'],['le médecin','la maternité'],['la pharmacienne','la salle de soins'],
  ['la pédiatre','la réception'],['la sage-femme','la consultation'],['le chirurgien','la clinique du Parc'],['la psychologue','la maison de santé'],
  ['le radiologue','la clinique du Lac'],['le médecin de garde','la pharmacie de garde'],['la physiothérapeute','la piscine de rééducation'],
  ['le pédiatre','la salle d’attente'],['le pharmacien','la pharmacie du quartier'],['la médecin','la consultation de garde'],
]
const adresses=[
  ['le docteur Morel','la clinique du Parc'],['la dentiste','le cabinet dentaire'],['le pharmacien','la pharmacie du Lac'],
  ['la pédiatre','le service de pédiatrie'],['le médecin scolaire','l’infirmerie'],['la psychologue','le centre médical'],
  ['le docteur Martin','les urgences'],['la sage-femme','la maternité'],['le radiologue','le centre de radiologie'],
  ['la docteure Pinto','l’hôpital de jour'],['le dentiste','la clinique dentaire'],['la pharmacienne','la pharmacie de la Gare'],
  ['la physiothérapeute','la salle de soins'],['la médecin de famille','le cabinet du quartier'],['le docteur Saïd','l’hôpital cantonal'],
]
const paires=personnes.flatMap((a,i)=>[1,3].map(k=>[a,personnes[(i+k)%personnes.length]]))
const membres=(lignes:string[][],i:number)=>[...new Set(lignes.map(v=>v[i]))]
const services=['le laboratoire','la maternité','l’accueil','les urgences','le bloc opératoire','la salle d’attente','l’infirmerie','les consultations',
  'le service de pédiatrie','la cafétéria','l’entrée','les caisses','le secrétariat','la radiologie','l’hôpital de jour','les soins intensifs']
const panneaux=services.flatMap((x,i)=>[1,2].map(k=>[x,services[(i+k)%services.length]]))
const etapes=[
  [2,3],[10,7],[6,11],[14,15],[3,2],[7,6],[11,10],[15,14],[2,11],[7,14],[10,3],[11,2],[6,15],[14,7],[2,7],[3,6],
].map(v=>v.map(n=>services[n]))
export const niveaux=['rez-de-chaussée','premier étage','deuxième étage','troisième étage']
const rendezVous=[
  [2,0,2],[3,5,1],[7,1,3],[11,12,0],[9,14,1],[13,8,2],[10,6,0],[6,7,1],[12,0,3],[2,8,0],
  [13,9,1],[11,1,2],[5,6,0],[14,7,3],[8,13,1],[10,5,2],[3,12,1],[2,1,0],[5,9,3],[11,8,2],
].map(([bas,haut,n])=>[services[bas],services[haut],niveaux[n||2],n?'en haut':'en bas'])
const caseAnnuaire=[liste('Personne 1',personnes),liste('Personne 2',personnes)]
const carte=[liste('Professionnel',membres(adresses,0)),liste('Lieu',membres(adresses,1))]
export const centres={
  soignants:lecon('soignants',1,{
    id:'chez-soignant',title:'Chez une personne ou à un endroit',
    scene:['Vous allez [chez qui] ?','[Chez la dentiste].','Elle travaille [où] ?','[Au cabinet dentaire].'],
    rule:'Je dis « chez » devant une personne. Pour indiquer son lieu de travail, je choisis une forme de « à ».',
    head:['Chez qui ?','Où ?'],rows:[['[Chez] la dentiste','[Au] cabinet'],['[Chez] le pharmacien','[À la] pharmacie'],['[Chez] la pédiatre','[À l’]hôpital']],
    change:'Un rendez-vous, deux façons de le dire',why:'Le rendez-vous reste le même. Je peux donner le nom de la personne ou le nom du lieu.',
    pairs:[['Je vais [chez le docteur] Morel.','Je vais [à la clinique] du Parc.'],['Je vais [chez Mme] Rey.','Je vais [au cabinet] du Centre.']],
    remember:'Devant un nom propre, je dis « chez Mme Rey ». Avec la profession, je garde l’article, « chez la dentiste ».',
  },{
    651:modele('Lire un annuaire','Reliez chaque professionnel à son lieu de travail.',3,'Relisez la ligne de chaque personne dans l’annuaire pour retrouver le nom du lieu.',
      caseAnnuaire,paires,distincts),
    652:modele('Indiquer le rendez-vous','Ajoutez « chez » ou « à la ».',4,'« Chez » indique la personne. « À la » introduit le nom féminin du lieu.',
      [liste('Personne',membres(lieux,0)),liste('Lieu',membres(lieux,1))],lieux),
    653:modele('Changer de repère','Remplacez la personne par son lieu de travail. Réécrivez toute la phrase.',3,'Le lieu est sur la carte. Choisissez « au », « à la », « à l’ » ou « aux » selon son article.',
      [liste('Carte de visite',personnes)],personnes.map(n=>[n])),
    654:modele('Renseigner un proche','Répondez aux deux questions de votre proche.',3,'Donnez d’abord la personne avec « chez », puis le lieu avec la forme de « à » qui convient.',
      carte,adresses),
  }),
  centres:lecon('centres',10,{
    id:'service-soins',title:'Se rendre au bon service',
    scene:['Je vais [au laboratoire]. C’est où ?','Passez [à l’accueil], puis montez au premier étage.'],
    rule:'Pour indiquer une direction dans un centre de soins, je choisis la préposition selon l’article du service.',
    head:['Sur le panneau','Je vais…'],rows:[['le laboratoire','[au] laboratoire'],['la maternité','[à la] maternité'],['l’accueil','[à l’]accueil'],['les urgences','[aux] urgences']],
    change:'Donner aussi l’étage',why:'Après le nom du service, je peux préciser le numéro de l’étage.',
    pairs:[['L’accueil est en bas.','On se retrouve [à l’accueil], [au rez-de-chaussée].'],['La maternité est en haut.','On se retrouve [à la maternité], [au deuxième étage].']],
    remember:'Je lis l’article du panneau. À et le donnent « au ». À et les donnent « aux ».',
  },{
    661:modele('Lire les panneaux','Reliez chaque service à la bonne direction.',3,'Cherchez le même nom dans les deux colonnes. L’article détermine la forme de « à ».',
      [liste('Panneau A',services),liste('Panneau B',services)],panneaux,distincts),
    662:modele('Compléter le trajet','Suivez les flèches du plan. Ajoutez « à l’ » ou « aux ».',3,'Devant un nom au pluriel, écrivez « aux ». Devant ces noms au singulier, écrivez « à l’ ».',
      [liste('Premier service',membres(etapes,0)),liste('Deuxième service',membres(etapes,1))],etapes,distincts),
    663:modele('Rectifier une annonce','Observez le panneau. Corrigez l’annonce et écrivez la phrase complète.',4,'Reprenez le service indiqué sur le panneau en vérifiant son article.',
      [liste('Service',services)],services.map(x=>[x])),
    664:modele('Fixer un point de rencontre','Lisez le plan des étages. Proposez un point de rencontre au service marqué d’une étoile. Précisez l’étage.',3,'Réponse possible. Votre message indique le service étoilé et son étage.',
      [liste('En bas',services),liste('En haut',services),liste('Étage',niveaux.slice(1)),liste('Point de rencontre',['en haut','en bas'])],rendezVous,distincts),
  }),
}
