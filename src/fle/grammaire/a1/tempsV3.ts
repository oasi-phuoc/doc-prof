import { makeBank, type ExerciseCase } from '../model'
import { lines } from './support'

// Une ligne correspond à une entrée réelle d’agenda. Le dernier élément
// indique la répétition, la visite de cette semaine ou la date sur le mois.
const agenda=lines(`
Le marché a lieu/mercredi/chaque semaine
Je commence mon stage/lundi/cette semaine
La crèche ferme/vendredi/21
Nina joue aux cartes/mardi/chaque semaine
On fête la fin du cours/jeudi/cette semaine
Le club change de salle/samedi/1er
Mes voisins vont à la piscine/dimanche/chaque semaine
Tu signes ton contrat/mardi/14
La nouvelle collègue arrive/jeudi/cette semaine
Le médecin reçoit les enfants/lundi/chaque semaine
Nous partons à Fribourg/samedi/cette semaine
La collecte de papier tombe/mercredi/9
Le dernier tram circule plus tard/vendredi/chaque semaine
Le centre propose un brunch/dimanche/17
Vous gardez les petits/mercredi/cette semaine
Ma tante chante à la chorale/jeudi/chaque semaine
La commune répare la route/lundi/23
La neige revient/mardi/cette semaine
Je range mon bureau/vendredi/chaque semaine
Les cousins dorment ici/samedi/12
Le film passe au cinéma/dimanche/cette semaine
Notre groupe étudie le français/mardi/chaque semaine
On rend les clés/jeudi/6
La famille déménage/lundi/cette semaine
Ma sœur vend des légumes/samedi/chaque semaine
Le festival finit/dimanche/30
Paul passe son examen/vendredi/cette semaine
Les ouvriers nettoient la place/mercredi/chaque semaine
Le photographe vient/mardi/8
Le nouveau bus entre en service/jeudi/cette semaine
La librairie reste fermée/lundi/chaque semaine
Le mariage est prévu/samedi/25
Elle rencontre son médecin/mercredi/cette semaine
Nous marchons au bord du lac/dimanche/chaque semaine
Je retire mon passeport/vendredi/10
Une amie arrive du Jura/mardi/cette semaine
Le boulanger prépare des tresses/jeudi/chaque semaine
La bibliothèque ouvre ses portes/lundi/3
Le facteur apporte le colis/samedi/cette semaine
Les familles visitent le musée/dimanche/chaque semaine
Le dentiste enlève ma dent/mercredi/16
Le train part plus tôt/vendredi/cette semaine
Vous jouez aux échecs/mardi/chaque semaine
La réunion des parents commence/jeudi/18
La poste livre mon vélo/lundi/cette semaine
Je fais mes courses/samedi/chaque semaine
Le tournoi de tennis débute/dimanche/5
On peint le salon/mercredi/cette semaine
Tu appelles tes parents/vendredi/chaque semaine
La classe visite le château/mardi/22
`)

function jour(ligne:string):ExerciseCase {
  const [action,nom,repere]=ligne.split('/')
  const date=/^\d/.test(repere)
  const uneFois=repere==='cette semaine'
  const valeur=nom+(date?' '+repere:'')
  const indice=date ? 'Date précise · '+valeur : (uneFois?'Cette semaine':'Chaque semaine')+' · '+nom
  const forme=uneFois ? valeur : 'le '+valeur
  const raison=date?'Avec le numéro, on peut écrire « le '+valeur+' » ou « '+valeur+' ».':uneFois?
    'Cette semaine, une seule fois. Écrivez « '+nom+' » sans article.':
    'L’activité se répète chaque semaine. Écrivez « le '+nom+' ».'
  const depart=uneFois?'le '+nom:nom
  return [action+'. '+indice+'. Comment le noter sur le calendrier ?',action+' ['+forme+'].',
    date?'en '+valeur:uneFois?'le '+nom:valeur,date?'au '+valeur:'en '+valeur,action+' '+depart+'.',
    date?'Précisez le jour avec son numéro, '+repere+'.':uneFois?'Cette fois, l’activité a lieu une seule fois.':'Cette activité a lieu chaque semaine.',indice,raison]
}
export const calendrier=makeBank('dateInvitation',
  'Lundi indique un jour de cette semaine. Le lundi indique une habitude. Le lundi 3 précise la date.',
  'Écrivez la phrase de l’agenda avec le jour indiqué.',agenda.map(jour),3)

// Le complément change de précision dans les deux sens. Une date avec « 1er »
// a la même construction qu’une date avec un autre numéro.
const annonces=lines(`
La patinoire accueille les écoles/janvier/10
Les voisins préparent le carnaval/février/7
Mon cours de cuisine finit/mars/21
La ferme ouvre son magasin/avril/1er
Tu rapportes les livres/mai/18
La chorale donne un concert/juin/14
Notre train traverse les Alpes/juillet/3
On célèbre la fête nationale suisse/août/1er
La classe découvre le jardin/septembre/12
Ma fille commence la danse/octobre/4
Le magasin change ses horaires/novembre/20
Nous achetons le sapin/décembre/9
Vous reprenez le travail/janvier/6
Le club organise un bal/février/15
Le bateau revient au port/mars/25
Mes amis partent à vélo/avril/13
Les élèves jouent une pièce/mai/23
Le refuge reçoit les marcheurs/juin/11
La famille campe au Tessin/juillet/27
Un cousin vient de Genève/août/8
Je visite mon futur appartement/septembre/16
La forêt change de couleur/octobre/19
Le mécanicien pose les pneus/novembre/2
Le village illumine la rue/décembre/1er
Les soldes commencent/janvier/3
Elle fête ses trente ans/février/28
La jardinerie propose des graines/mars/8
On peint les murs/avril/22
Le camping prépare la saison/mai/1er
Le bus dessert la piscine/juin/28
Nous voyons un film en plein air/juillet/19
Le facteur prend ses vacances/août/11
Je reçois ma carte de séjour/septembre/6
La fête du quartier rassemble les familles/octobre/13
Les ouvriers terminent le pont/novembre/25
La boulangerie vend des biscuits/décembre/17
Le centre de langues lance un atelier/janvier/14
Nos voisins rénovent leur cuisine/février/20
Le zoo présente ses animaux/mars/3
Notre équipe joue à Lausanne/avril/16
La commune change les panneaux/mai/7
Ma sœur passe son permis/juin/30
Le théâtre ferme pour les vacances/juillet/15
Les amis louent un chalet/août/26
Le vigneron coupe le raisin/septembre/29
Les enfants décorent des citrouilles/octobre/31
Tu commandes un nouveau four/novembre/12
Le dernier marché a lieu/décembre/24
Le car des skieurs part/février/1er
La foire attire les visiteurs/mai/12
`)
function date(ligne:string,i:number):ExerciseCase {
  const [action,mois,jour]=ligne.split('/')
  const precis=(i+Math.floor(i/12))%2===1
  const date=jour+' '+mois
  const quoi=precis?date:mois
  const forme=precis?'le':'en'
  const raison=precis?'Le jour est précisé. Écrivez « le '+date+' ».':'Seul le mois est indiqué. Écrivez « en '+mois+' ».'
  return [action+'. '+quoi+'. Comment annoncer ce moment ?',action+' ['+forme+'] '+quoi+'.',
    precis?'en':'le','au',action+(precis?' en '+mois:' le '+date)+'.',
    precis?'Précisez la date du '+date+'.':'Gardez seulement le mois.',precis?'Date précise':'Mois seul',raison]
}
export const moisDates=makeBank('mois','Pour un mois seul, dites « en juin ». Pour une date, dites « le 3 juin ».',
  'Annoncez le mois ou la date dans une phrase.',annonces.map(date),3)

const moments=lines(`
La neige couvre le village/hiver/automne
Les terrasses ouvrent/printemps/été
Le lac attire les baigneurs/été/printemps
Les feuilles deviennent jaunes/automne/été
Mes cousins arrivent/Noël/Pâques
Nous cherchons les œufs/Pâques/Noël
Ma voisine reçoit des roses/la Saint-Valentin/Noël
Les enfants se déguisent/Halloween/Noël
Je reste au chalet/hiver/printemps
Le jardin se réveille/printemps/hiver
Les bateaux transportent les touristes/été/automne
On ramasse des châtaignes/automne/printemps
Mon frère offre un livre/Noël/la Saint-Valentin
La famille partage un gâteau/Pâques/Noël
Le restaurant propose un menu pour deux/la Saint-Valentin/Pâques
On allume les citrouilles/Halloween/Noël
Le club organise des sorties à ski/hiver/été
Les hirondelles reviennent/printemps/été
Vous dormez sous la tente/été/printemps
Le raisin arrive sur les marchés/automne/été
Tu prépares les biscuits/Noël/Pâques
Ma tante décore des œufs/Pâques/Noël
Sofia écrit un mot doux/la Saint-Valentin/Noël
Le cinéma passe un film de fantômes/Halloween/Pâques
Le carnaval anime les rues/hiver/printemps
La classe plante des salades/printemps/automne
La fête nationale suisse a lieu/été/automne
Nous cueillons des pommes/automne/été
Les voisins échangent des cadeaux/Noël/Pâques
La confiserie vend des lapins en chocolat/Pâques/Noël
Le fleuriste livre des bouquets/la Saint-Valentin/Pâques
Mes amis portent des masques/Halloween/Noël
On fête le Nouvel An/hiver/automne
Les premiers arbres fleurissent/printemps/été
La plage est pleine/été/automne
Le vent emporte les feuilles/automne/hiver
Je rentre chez mes parents/Noël/Pâques
Le train du chocolat circule/Pâques/Noël
Nora invite son mari au théâtre/la Saint-Valentin/Noël
Les petits demandent des bonbons/Halloween/Pâques
Le lac gèle parfois/hiver/automne
Le parc retrouve ses couleurs/printemps/été
Tu nages dans la rivière/été/printemps
Les jours raccourcissent/automne/hiver
Le village chante devant le sapin/Noël/Pâques
La boulangerie ferme deux jours/Pâques/Noël
Le couple sort au restaurant/la Saint-Valentin/Noël
Mon fils choisit un costume de vampire/Halloween/Pâques
Les marmottes sortent de leur abri/printemps/été
Nous prenons le bateau/été/printemps
`)
function repere(ligne:string):ExerciseCase {
  const [action,temps,autre]=ligne.split('/')
  const mot=(nom:string)=>nom==='printemps'?'au':['hiver','été','automne'].includes(nom)?'en':'à'
  const juste=mot(temps)
  const faux=['au','en','à'].filter(v=>v!==juste)
  const raison=juste==='à'?'Pour cette fête, on dit « à '+temps+' ».':
    juste==='au'?'Le printemps est la seule saison avec « au ».':'Pour l’été, l’automne et l’hiver, utilisez « en ».'
  return [action+'. '+temps+'. Comment situer cette activité ?',action+' ['+juste+'] '+temps+'.',faux[0],faux[1],
    action+' '+mot(autre)+' '+autre+'.','Remplacez le moment par « '+temps+' ».',juste==='à'?'Fête':'Saison',raison]
}
export const prepositions=makeBank('saisons','On dit au printemps, en été, en automne, en hiver, à Noël et à Pâques.',
  'Situez la scène dans l’année.',moments.map(repere),3)

// La seconde phrase donne le contexte. À la différence de la leçon de
// vocabulaire, l’heure est déjà écrite et aucune lecture de cadran n’est requise.
const horaires=lines(`
Le réveil sonne/six heures
Le premier bus passe/six heures et quart
Je prépare le café/sept heures
La boulangerie ouvre/sept heures et demie
Les enfants quittent la maison/huit heures moins le quart
Le train démarre/huit heures
Mon cours commence/huit heures et quart
La pharmacie ouvre ses portes/neuf heures
Tu apportes les croissants/neuf heures et demie
Le facteur distribue le courrier/dix heures moins le quart
Nous faisons une pause/dix heures
Le médecin reçoit Nina/dix heures et quart
La classe va au marché/onze heures
Mon collègue téléphone/onze heures et demie
La soupe est prête/midi moins le quart
Le restaurant sert le repas/midi
Vous retournez au bureau/une heure
Le car arrive à Sion/une heure et quart
La visite du musée commence/deux heures
Les voisins prennent le bateau/deux heures et demie
Le bébé se réveille/trois heures
Ma sœur finit son travail/trois heures et quart
On mange un fruit/quatre heures moins le quart
Le club accueille les élèves/quatre heures
Les magasins ferment/cinq heures
Le film commence/cinq heures et demie
Je quitte mon bureau/six heures moins le quart
Le dernier bateau part/six heures
La famille passe à table/sept heures et quart
Mes amis viennent dîner/sept heures et demie
La ville allume les lampes/huit heures
Le match débute/huit heures et demie
La nuit tombe/neuf heures
La chorale termine sa répétition/neuf heures et quart
On ferme la porte/dix heures
Le concert finit/dix heures et demie
Ma fille rentre du théâtre/onze heures moins le quart
Le train de nuit part/onze heures
La fête continue/minuit
La radio annonce les nouvelles/minuit et quart
Le boulanger prépare la pâte/quatre heures du matin
Les agents nettoient la gare/cinq heures et quart
La garderie accueille les familles/sept heures moins le quart
Le livreur dépose les colis/huit heures et demie
Une cliente attend devant la caisse/neuf heures et quart
Le guide retrouve le groupe/onze heures moins le quart
Le serveur apporte le dessert/midi et demi
La banque reçoit les clients/une heure et demie
Les enfants sortent de l’école/quatre heures et quart
Ma mère écoute son émission/huit heures du soir
`)
function instant(ligne:string,i:number):ExerciseCase {
  const [activite,heure]=ligne.split('/')
  const maintenant=i%2===0
  const phrase=maintenant?'[Il est] '+heure+'. '+activite+'.':activite+' [à] '+heure+'.'
  const source=maintenant?activite+' à '+heure+'.':'Il est '+heure+'. '+activite+'.'
  const indice=maintenant?'Maintenant':'Horaire'
  return [activite+'. '+heure+'. '+(maintenant?'Comment dire l’heure actuelle ?':'Comment préciser l’horaire ?'),
    phrase,maintenant?'À':'il est',maintenant?'Il est à':'est',source,
    maintenant?'Dites d’abord l’heure actuelle, puis indiquez l’action en une deuxième phrase.':'Réunissez les deux informations en une phrase. Commencez par l’action.',
    indice,maintenant?'Pour donner l’heure actuelle, commencez par « Il est ».':'Pour préciser l’heure de cette action, écrivez « à » devant « '+heure+' ».']
}
export const heure=makeBank('heureInvitation','Il est huit heures. Le bus passe à huit heures.',
  'Écrivez les informations dans l’ordre demandé.',horaires.map(instant),3)

export const tempsV3=[calendrier,moisDates,prepositions,heure]
