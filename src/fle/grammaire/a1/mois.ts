import { makeBank, type ExerciseCase } from '../model'

// Un calendrier annonce soit le mois seul, soit un jour précis. L’élève
// doit aussi pouvoir retirer ou rétablir la date à partir d’une annonce.
type Agenda=[debut:string,mois:string,jour:number,operation:'mois'|'date'|'apres'|'avant']
const annonces:Agenda[]=[
  ['Je commence le ski','janvier',7,'mois'],
  ['Le carnaval traverse la ville','février',21,'date'],
  ['Les oiseaux reviennent','mars',0,'apres'],
  ['Tu plantes des tulipes','avril',0,'avant'],
  ['Ma sœur termine son stage','mai',28,'date'],
  ['Nous partons au Tessin','juin',18,'mois'],
  ['Le camping ouvre ses portes','juillet',3,'date'],
  ['Le village fête la Suisse','août',1,'mois'],
  ['Nos voisins déménagent','septembre',0,'apres'],
  ['Vous changez les pneus','octobre',0,'avant'],
  ['La patinoire accueille les classes','novembre',9,'mois'],
  ['Les enfants préparent Noël','décembre',15,'date'],
  ['Le magasin propose des soldes','janvier',0,'apres'],
  ['On défile en costume','février',14,'mois'],
  ['Les jours deviennent plus longs','mars',0,'avant'],
  ['Je reprends le vélo','avril',4,'date'],
  ['Notre équipe joue la finale','mai',31,'mois'],
  ['Le festival commence','juin',0,'apres'],
  ['Lina travaille à la piscine','juillet',0,'avant'],
  ['Les élèves rentrent à l’école','août',19,'date'],
  ['Mon oncle récolte le raisin','septembre',27,'mois'],
  ['Les feuilles changent de couleur','octobre',0,'apres'],
  ['Le chauffage démarre','novembre',0,'avant'],
  ['La commune installe les lumières','décembre',2,'date'],
  ['Le lac gèle','janvier',0,'avant'],
  ['Tu réserves un chalet','février',6,'mois'],
  ['Le club organise une balade','mars',16,'date'],
  ['Les trains reprennent cet itinéraire','avril',0,'apres'],
  ['Je rends les clés','mai',0,'avant'],
  ['Les voisins se réunissent','juin',20,'date'],
  ['Elle garde le chien','juillet',0,'apres'],
  ['Mon cours de français finit','août',17,'mois'],
  ['Le bébé arrive','septembre',0,'avant'],
  ['Les pommiers donnent des fruits','octobre',11,'mois'],
  ['Les moutons descendent de la montagne','septembre',22,'date'],
  ['Nous visitons le salon du livre','mars',0,'apres'],
  ['Le marché de Noël ouvre','novembre',26,'date'],
  ['Les cours de danse reprennent','février',0,'avant'],
  ['L’hôtel ferme pour travaux','mars',14,'mois'],
  ['Nous achetons une voiture','avril',0,'apres'],
  ['La famille va au musée','mai',12,'date'],
  ['Les fleurs poussent sur le balcon','juin',0,'avant'],
  ['Le théâtre présente un spectacle','juillet',24,'mois'],
  ['Les magasins ferment pour les vacances','août',0,'apres'],
  ['Mes amis voyagent en bateau','septembre',8,'date'],
  ['Le nouveau médecin arrive','octobre',0,'avant'],
  ['Tu fais de la soupe à la courge','novembre',0,'apres'],
  ['Papa fête son anniversaire','décembre',30,'mois'],
  ['Les trains de nuit circulent','janvier',0,'apres'],
  ['On commence la formation','février',23,'date'],
]
const calendrier='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')

function affiche([debut,mois,jour,operation]:Agenda):ExerciseCase {
  const date=(jour===1?'premier':String(jour))+' '+mois
  if(operation==='mois')return [
    debut+' • '+date+'. Comment annoncer le mois sans le jour ?',debut+' [en] '+mois+'.','le','au',
    debut+' le '+date+'.','Retirez le jour. Indiquez seulement le mois.',undefined,
    'Le numéro du jour disparaît. Pour le mois seul, écrivez « en '+mois+' ».']
  if(operation==='date')return [
    debut+' • '+date+'. Comment indiquer la date précise ?',debut+' [le] '+date+'.','en','au',
    debut+' en '+mois+'.','Précisez le jour du mois. Jour prévu • '+jour+'.',undefined,
    'Devant le numéro du jour, écrivez « le ». Le mois garde sa minuscule.']
  const suivant=operation==='apres'
  const voisin=calendrier[(calendrier.indexOf(mois)+(suivant?-1:1)+12)%12]
  const indice=(suivant?'Un mois après ':'Un mois avant ')+voisin
  return [
    debut+' • '+indice+'. Quel mois faut-il annoncer ?',debut+' [en '+mois+'].','le '+mois,'en '+voisin,
    debut+' en '+voisin+'.',suivant?'Décalez la date au mois suivant.':'Avancez la date d’un mois.',indice,
    indice+', on est en '+mois+'. Le nom du mois suit « en ».']
}

export const mois=makeBank('mois',
  'Le mois seul se dit avec en. Pour la date précise, écrivez « le » avant le numéro du jour.',
  'Écrivez le mois ou la date dans une phrase.',annonces.map(affiche),2)
