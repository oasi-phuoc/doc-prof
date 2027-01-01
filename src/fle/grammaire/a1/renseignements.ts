import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Un renseignement de l’agenda donne la mesure attendue. Pour un jour ou
// une heure précise, la consigne écarte la question plus générale « Quand ? ».
const emploi=lines(`
À quelle heure/commence le cours de français/À huit heures et demie.
Quel jour/on finit à midi/Le mercredi.
Combien de temps/dure la grande pause/Vingt minutes.
Quand/les cours reprennent/Après les vacances.
À quelle heure/sonne la cloche du matin/À neuf heures moins cinq.
Quel jour/avons-nous anglais/Le mardi.
Quand/je dois montrer mon agenda/Avant la récréation.
À quelle heure/le bus scolaire arrive/À sept heures dix.
Combien de temps/il reste avant la sortie/Dix minutes.
Quel jour/a lieu la leçon de sport/Chaque vendredi.
À quelle heure/tu sors de la classe/À onze heures et quart.
Quand/le professeur change les places/Au début du mois.
Quel jour/est-ce que tu vas au cours du soir/Le jeudi.
Combien de temps/les élèves restent en classe/Deux heures.
À quelle heure/nous allons à la cantine/À midi et demi.
Quand/tu notes tes devoirs/Dès la fin du cours.
Quel jour/la bibliothèque ferme plus tôt/Le lundi.
À quelle heure/je peux entrer dans la cour/À sept heures cinquante.
Combien de temps/il faut attendre le professeur/Cinq minutes.
Quand/commencent les cours de dessin/En septembre.
À quelle heure/l’atelier de lecture se termine/À quinze heures.
Quel jour/est-ce que la classe visite le musée/Vendredi.
Quand/peut-on parler au directeur/Après la dernière leçon.
Combien de temps/prend le trajet à vélo/Un quart d’heure.
À quelle heure/vous avez rendez-vous devant l’école/À huit heures pile.
Quel jour/tu apportes ton ordinateur/Le mardi.
Quand/la nouvelle élève arrive/La semaine prochaine.
À quelle heure/est le premier examen/À quatorze heures trente.
Combien de temps/dure le cours de musique/Cinquante minutes.
Quel jour/on peut rester à la maison/Le samedi.
À quelle heure/les portes du lycée ouvrent/À sept heures et quart.
Quand/est-ce que je reçois mon emploi du temps/À la rentrée.
Quel jour/les enfants vont à la piscine/Le mercredi.
Combien de temps/tu as pour écrire le texte/Une demi-heure.
À quelle heure/est-ce que la pause de midi finit/À treize heures.
Quand/les parents viennent à l’école/La veille des vacances.
Quel jour/est-ce que vous avez deux leçons de maths/Le jeudi.
À quelle heure/on doit rendre les clés/À dix-sept heures.
Quand/le groupe passe son test oral/Demain matin.
Combien de temps/les enfants jouent dehors/Une demi-heure.
Quel jour/commence la semaine de stage/Lundi.
À quelle heure/dois-je passer au secrétariat/À dix heures et demie.
Quand/on peut poser des questions/À la fin de la présentation.
Combien de temps/il faut pour lire la consigne/Deux minutes.
Quel jour/les deux groupes travaillent ensemble/Le vendredi.
À quelle heure/tu mets le réveil/À six heures vingt.
Quand/la formation se termine/En juin.
Combien de temps/on travaille par deux/Un quart d’heure.
Quel jour/on présente les dessins au tableau blanc/Mardi.
À quelle heure/est-ce que le car repart du gymnase/À seize heures cinq.
`)

// Le lieu, le trajet, l’étage et la salle se distinguent par la réponse
// donnée à l’accueil. Une salle numérotée exige le nom « salle ».
const campus=lines(`
Dans quelle salle/on a italien/En salle douze.
À quel étage/est la bibliothèque/Au deuxième étage.
Où/se trouve le gymnase/Derrière le lycée.
Comment/je vais au laboratoire/Prenez le couloir de gauche.
À quel étage/on peut faire des photocopies/Au premier.
Dans quelle salle/le professeur nous attend/En salle cinq.
Comment/aller de la cour à la cantine/Passez sous le préau.
Où/est le bureau du directeur/À côté du secrétariat.
Dans quelle salle/est-ce que le groupe de français travaille/Dans la salle bleue.
À quel étage/les élèves apprennent la chimie/Au troisième.
Où/je peux laisser mon vélo/Devant l’entrée de l’école.
Comment/est-ce que j’arrive à la cafétéria/Suivez les flèches vertes.
Dans quelle salle/il y a un projecteur/En salle vingt.
À quel étage/se trouve le service des bourses/Au quatrième.
Où/on achète les tickets de repas/À l’accueil.
Comment/entrer dans le bâtiment de sciences/Passez par la porte vitrée.
À quel étage/est le bureau des inscriptions/Au premier étage.
Dans quelle salle/les parents se réunissent/Dans la salle de musique.
Où/est-ce que les étudiants déjeunent/Sur la terrasse de la cantine.
Comment/je rejoins les vestiaires/Descendez les marches derrière vous.
À quel étage/je dois rendre mon badge/Au deuxième.
Dans quelle salle/le test oral a lieu/En salle huit.
Où/est le pupitre de Nina/Près de la fenêtre.
Comment/traverser le campus à pied/Prenez le chemin au bord du lac.
À quel étage/on trouve la salle informatique/Au dernier étage.
Dans quelle salle/nous avons la réunion de rentrée/En salle onze.
Où/attendre la classe/Sur le banc dans la cour.
Comment/est-ce que je sors du parking/Tournez à droite après la rampe.
Dans quelle salle/les élèves posent les instruments/Dans la salle de concert.
À quel étage/travaille l’infirmière/Au premier.
Où/on peut lire au calme/À la bibliothèque.
Comment/revenir vers le hall de l’université/Montez par le grand escalier.
Dans quelle salle/vous installez les tables/En salle neuf.
À quel étage/vous avez rendez-vous avec le directeur/Au cinquième.
Où/la professeure range les ballons/Dans le local près du gymnase.
Comment/je retrouve le préau/Sortez par la porte du fond.
À quel étage/je rencontre la conseillère/Au deuxième.
Dans quelle salle/le club de lecture se retrouve/Dans la salle de dessin.
Où/est la sortie de secours/Au fond du couloir.
Comment/rejoindre la passerelle sans escaliers/Prenez le petit ascenseur.
Dans quelle salle/faut-il apporter les chaises/En salle deux.
À quel étage/est-ce que l’on mange/Au dernier étage.
Où/les nouveaux vont chercher leur carte/Au secrétariat du lycée.
Comment/aller jusqu’au terrain de sport/Longez le mur de l’école.
Dans quelle salle/on prépare la fête/Dans la salle de danse.
À quel étage/la classe attend le guide/Au troisième étage.
Où/se trouve la boîte aux lettres/À droite de la grille.
Comment/accéder au toit du bâtiment/Montez par l’escalier extérieur.
Dans quelle salle/on joue la pièce de théâtre/Dans la salle de spectacle.
À quel étage/vous avez cours de sciences/Au quatrième.
`)

// L’élève prépare une question à adresser au secrétariat. Les informations
// portent sur des démarches différentes, du prix au délai de retrait.
const demandes=lines(`
Où/puis-je obtenir un formulaire/Au comptoir de l’accueil.
Combien/coûte la carte d’étudiant/Dix francs.
Quand/les inscriptions ouvrent/Le premier mai.
Comment/envoyer les pièces du dossier/Par courriel.
Qui/doit signer pour un élève mineur/Un parent.
À quelle heure/le guichet ferme/À seize heures trente.
Où/déposer la copie du passeport/Dans la boîte rouge.
Comment/je peux payer les frais/Par carte bancaire.
Quand/ma photo sera prête/Vendredi prochain.
Combien/je dois payer pour une attestation/Cinq francs.
Qui/peut retirer le badge à ma place/Une personne avec votre autorisation.
Où/on prend un numéro/À la borne près de la porte.
À quelle heure/vous ouvrez demain/À huit heures.
Comment/corriger une erreur sur ma carte/Remplissez cette demande de correction.
Quand/faut-il rendre la clé du casier/À la fin de la formation.
Où/est-ce que je signe le document/En bas de la dernière page.
Qui/va vérifier mon adresse/La secrétaire.
Combien/demandez-vous pour remplacer un badge perdu/Quinze francs.
Comment/indiquer ma date de naissance/Écrivez le jour puis le mois et l’année.
À quelle heure/est mon rendez-vous pour la photo/À dix heures et quart.
Quand/je peux choisir mes options/Dès lundi.
Où/joindre ma photo/Dans le cadre en haut à droite.
Qui/peut traduire mon diplôme/Un traducteur reconnu.
Comment/on confirme sa place/Répondez au courriel de bienvenue.
Combien/coûte une copie du certificat/Deux francs.
Où/est le guichet de la commune/En face du bureau de poste.
Quand/est-ce que je reçois mon code/Au début du cours.
À quelle heure/on vient chercher les cartes/À treize heures quinze.
Comment/faire une photocopie ici/Posez le document sur la vitre et appuyez ici.
Qui/m’envoie la facture/Le service des finances.
Où/je peux demander une carte de bibliothèque/À l’entrée de la médiathèque.
Combien/coûte le cours du soir/Cent francs.
Quand/est-ce que je dois apporter les originaux/Le jour de l’entretien.
Comment/prendre un rendez-vous avec la direction/Par téléphone.
À quelle heure/commence la séance d’accueil/À dix-huit heures.
Qui/reçoit les demandes de stage/La responsable du bureau.
Où/trouver la liste des documents/Sur la porte du secrétariat.
Quand/on peut renouveler sa carte/En janvier.
Comment/activer le badge de la cantine/Passez-le devant le lecteur.
Combien/faut-il verser pour réserver sa place/Cinquante francs.
Qui/remplit la partie réservée à l’école/Le directeur.
Où/je note mon nom de famille/Sur la première ligne.
À quelle heure/est-ce que la permanence finit/À dix-sept heures.
Quand/dois-je présenter mon permis de séjour/Lors de votre première visite.
Comment/conserver une copie de la demande/Téléchargez le fichier sur votre ordinateur.
Qui/garde mon dossier après la rentrée/Le service des élèves.
Où/faut-il mettre cette feuille/Dans votre porte-documents.
Combien/coûte l’envoi du diplôme à domicile/Sept francs.
Quand/la nouvelle carte remplace l’ancienne/Dès demain.
Comment/annuler mon inscription/Écrivez au secrétariat avant lundi.
`)

const demandesTypes:Record<string,[string,string,string,string]>={
  'À quelle heure':['l’heure précise','Quel jour','Combien de temps','Une heure précise se lit sur l’horloge. Heure est féminin.'],
  'Quel jour':['le jour de la semaine','À quelle heure','Combien de temps','Le jour demandé est un jour de la semaine. Jour est masculin.'],
  'Combien de temps':['la durée','Quel jour','À quelle heure','Une durée indique un nombre de minutes ou d’heures.'],
  Quand:['le moment','Où','Comment','La réponse situe un événement dans le temps.'],
  Où:['le lieu','Quand','Comment','La réponse indique un endroit. Où prend un accent.'],
  Comment:['la façon de faire','Où','Quand','La réponse explique les étapes ou le moyen utilisé.'],
  'Dans quelle salle':['la salle','À quel étage','Comment','Salle est féminin. On écrit « quelle ».'],
  'À quel étage':['l’étage','Dans quelle salle','Comment','Étage est masculin. On écrit « quel ».'],
  Combien:['le prix','Comment','Quand','La réponse indique un montant en francs. On demande le prix.'],
  Qui:['la personne','Où','Quand','La réponse désigne une personne ou un service.'],
}

function questions(unit:string,rule:string,action:string,items:string[]){
  return makeBank(unit,rule,action,items.map(row=>{
    const [mot,fin,reponse]=row.split('/')
    const [cible,erreur,autre,raison]=demandesTypes[mot]
    const objet=unit==='campus' && mot==='Comment'?'le chemin':cible
    const source='… '+fin+' ? → '+reponse
    const indice=(mot==='Quel jour'?'Jour de la semaine':mot==='À quelle heure'?'Heure précise':
      mot==='Dans quelle salle'?'Salle':mot==='À quel étage'?'Étage':'Réponse')+' • '+reponse
    return task('['+mot+'] '+fin+' ?',[erreur,autre],source,'Complétez la question pour demander '+objet+'.',
      'On vous répond « '+reponse+' » Vous cherchez '+objet+'. Comment compléter « … '+fin+' » ?',
      indice,raison)
  }),2)
}
export const inscription=questions('inscription','Pour une personne, demandez « Qui ? ». Pour un lieu, un moment ou une manière, choisissez où, quand ou comment. Pour un prix, utilisez combien.',
  'Posez une question au secrétariat.',demandes)
export const ecole=[
  questions('a1-l07','Distinguez le jour, l’heure précise et la durée. Pour un autre moment, utilisez quand.','Demandez un renseignement sur les horaires de la classe.',emploi),
  questions('campus','Demandez le chemin avec comment, un lieu avec où. On dit « dans quelle salle » et « à quel étage ».','Retrouvez votre chemin sur le campus.',campus),
  inscription,
]
