import { lecon, liste, modele, distincts } from './modele'

// Seuls des horaires de démonstration sont affichés.
export const trains=[
  ['Sion','532','4','8 h','9 h','636'],['Nyon','302','2','7 h 10','7 h 40','318'],['Vevey','180','1','11 h 02','11 h 32','194'],
  ['Lausanne','713','6','6 h 45','7 h 15','725'],['Neuchâtel','405','3','12 h','13 h','417'],['Fribourg','920','5','9 h 15','10 h 15','944'],
  ['Martigny','622','2','13 h 20','14 h 20','634'],['Berne','171','6','8 h 50','9 h 20','185'],['Bulle','259','1','16 h 50','17 h 20','267'],
  ['Genève','824','7','17 h 15','17 h 45','838'],['Aigle','319','3','14 h 35','15 h 05','337'],['Bâle','993','5','18 h','19 h','999'],
  ['Morges','291','2','19 h 40','20 h 10','297'],['Montreux','844','4','10 h 15','10 h 45','854'],['Delémont','316','3','14 h','16 h','326'],
  ['Zurich','778','8','5 h 50','6 h 20','798'],['Olten','219','5','8 h 10','8 h 40','237'],['Yverdon','504','1','10 h 10','11 h 10','514'],
]
const expressions=[
  ['Le train part de la voie 4.','Le train part de quelle voie ?'],
  ['Le train pour Nyon arrive sur la voie 2.','Le train pour Nyon arrive sur quelle voie ?'],
  ['Le train régional attend sur la voie 1.','Le train régional attend sur quelle voie ?'],
  ['Vous devez aller à la voie 6.','Je dois aller à quelle voie ?'],
  ['La correspondance est sur la voie 3.','La correspondance est sur quelle voie ?'],
  ['La voie 5 est fermée.','Quelle voie est fermée ?'],
  ['Pour Martigny, prenez le train sur la voie 2.','Pour Martigny, je prends le train sur quelle voie ?'],
  ['Le train de Berne s’arrête sur la voie 6.','Le train de Berne s’arrête sur quelle voie ?'],
  ['La voie 1 est libre.','Quelle voie est libre ?'],
  ['Le prochain départ se fait de la voie 7.','Le prochain départ se fait de quelle voie ?'],
  ['Votre train vient d’entrer sur la voie 3.','Mon train vient d’entrer sur quelle voie ?'],
  ['Le train pour Bâle circule sur la voie 5.','Le train pour Bâle circule sur quelle voie ?'],
]
const demandes=[
  ['voie','heure'],['voie','train'],['train','heure'],['destination','voie'],['heure','destination'],['train','destination'],
]
export const questions:Record<string,string>={voie:'De quelle voie part le train ?',heure:'À quelle heure part le train ?',train:'Quel train dois-je prendre ?',destination:'Quelle est la destination du train ?'}
export const titres=[
  ['le billet','les billets','6'],['la carte journalière','les cartes journalières','18'],['le ticket de bus','les tickets de bus','3'],
  ['le billet de train','les billets de train','12'],['la place assise','les places assises','8'],['le ticket de tram','les tickets de tram','4'],
  ['le billet à tarif réduit','les billets à tarif réduit','5'],['la réservation','les réservations','7'],['la carte de transport','les cartes de transport','10'],
  ['le billet enfant','les billets enfant','2'],['le ticket de métro','les tickets de métro','3'],['le billet de groupe','les billets de groupe','30'],
]
const produits=titres.map(([a])=>a)
const nombres=['deux','trois','quatre','cinq','six']
const achats=titres.flatMap(([s],i)=>[1,3].map(k=>[s,nombres[(i+k)%5]]))
const vente=[liste('Produit',produits),liste('Quantité',nombres)]
const signaler=(v:string)=>/quelle /i.test(v)
const verifier=([a,b]:string[])=>!a.endsWith('.')||!b.endsWith('?')||!signaler(b)||!b.includes('voie')?'Gardez la réponse et une question avec « quelle » et « voie ».':undefined
export const transport={
  'a1-l16':lecon('a1-l16',12,{
    id:'quel-train',title:'Quel train, quelle voie, quels départs ?',
    scene:['[Quel] train va à Sion ?','Le train 532.','Et [quelle] voie ?','La voie 4.'],
    rule:'J’accorde « quel » avec le nom de la rubrique que je cherche sur le panneau.',
    head:['Une donnée','Plusieurs données'],rows:[['[Quel] train ?','[Quels] trains ?'],['[Quelle] voie ?','[Quelles] voies ?'],['[Quel] départ ?','[Quels] départs ?']],
    change:'Le chiffre et le nombre',why:'Un numéro de voie peut être élevé, mais il désigne une seule voie. C’est le nom qui commande l’accord.',
    pairs:[['Voie 4','[Quelle] voie ?'],['Voies 1 et 4','[Quelles] voies ?']],
    remember:'Pour une heure de départ, je demande « À quelle heure part le train ? ».',
  },{
    751:modele('Le panneau de la gare','Reliez chaque question à la bonne information de l’écran.',3,'Repérez le numéro du train, le numéro de la voie et les deux heures de départ.',
      ['Numéro du train','Voie','Premier départ','Deuxième départ'],trains.map(([,n,v,a,b])=>[n,v,a,b]),t=>distincts(t.slice(2))),
    752:modele('La question oubliée','Lisez la réponse du guichet. Posez la question avec « voie » et la bonne forme de « quel ».',3,'Réponse possible. La question porte sur une seule voie. Utilisez « quelle » et terminez par un point d’interrogation.',
      ['Réponse du guichet','Question possible'],expressions,verifier),
    753:modele('Un départ ajouté','Un deuxième train va à cette destination. Posez la question au pluriel.',3,'Accordez le mot interrogatif, le nom et le verbe. « Quel train va » devient « Quels trains vont ».',
      ['Destination','Premier train','Premier départ','Deuxième train','Deuxième départ'],trains.map(([ville,t,,h,h2,t2])=>[ville,t,h,t2,h2]),([,t,h,v,k])=>t===v||h===k?'Indiquez deux trains différents avec deux départs distincts.':undefined),
    754:modele('La correspondance','Posez une question pour chaque information manquante. Utilisez « quel » ou « quelle ».',2,'Réponse possible. La voie, la destination et l’heure sont féminines. Le train est masculin.',
      ['Ville','Train','Voie','Heure',liste('Carte A',Object.keys(questions)),liste('Carte B',Object.keys(questions))],trains.map(([v,t,w,h],i)=>[v,t,w,h,...demandes[i%demandes.length]]),v=>distincts(v.slice(4))),
  }),
  billets:lecon('billets',1,{
    id:'combien-billets',title:'Combien de billets et combien ça coûte ?',
    scene:['[Combien de] billets voulez-vous ?','Deux billets. [Combien coûtent] les deux billets ?','Seize francs.'],
    rule:'Je demande la quantité avec « combien de ». Pour le prix, j’utilise le verbe « coûter ».',
    head:['Question','Réponse'],rows:[['[Combien de] billets ?','Trois billets.'],['[Combien coûte] un billet ?','Six francs.'],['[Combien coûtent] les trois billets ?','Dix-huit francs.']],
    change:'Le prix d’un article ou du lot',why:'Le verbe s’accorde avec le nom, même quand ce nom est après le verbe.',
    pairs:[['Combien [coûte] la carte ?','Combien [coûtent] les cartes ?'],['Combien [coûte] le billet ?','Combien [coûtent] les billets ?']],
    remember:'Je distingue un nombre de billets et une somme en francs.',
  },{
    761:modele('L’écran de l’automate','Reliez chaque question à la bonne valeur de l’écran.',3,'Les francs indiquent le prix. L’autre nombre indique la quantité de titres.',
      vente,achats),
    762:modele('Au guichet','Complétez avec « Combien de » ou « Combien coûte ».',3,'La réponse en francs donne le prix d’un titre. L’autre réponse donne la quantité.',
      vente,achats),
    763:modele('Le prix du lot','Demandez le prix des deux titres ensemble. Transformez la question au pluriel.',4,'Avec « les deux », le nom est au pluriel et « coûte » devient « coûtent ».',
      [liste('Titre',produits)],produits.map(s=>[s])),
    764:modele('Avant le paiement','Demandez au client combien de titres il veut. Demandez ensuite au vendeur le prix du lot.',2,'Réponse possible. Une question porte sur la quantité. L’autre porte sur le prix total, avec « coûtent ».',
      vente,achats),
  }),
}
