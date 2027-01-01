import { lines } from './support'

export const jours=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
// Deux événements nommés pour l’agenda. Le premier peut changer de jour
// exceptionnellement. La dernière action correspond à une date isolée.
export const visites=lines(`
Cours/Le cours a lieu/lundi/Sortie/La classe sort/mercredi
Marché/Le marché ouvre/mardi/Concert/Le concert a lieu/jeudi
Piscine/Je vais à la piscine/mercredi/Examen/Je passe mon examen/vendredi
Football/On joue au football/jeudi/Match/Notre équipe joue la finale/samedi
Bibliothèque/Nous allons à la bibliothèque/vendredi/Rencontre/Nous rencontrons une autrice/mardi
Courses/Ma sœur fait les courses/samedi/Voyage/Ma sœur part à Sion/mercredi
Promenade/Je me promène au parc/dimanche/Pique-nique/Nous faisons un pique-nique/samedi
Réunion/L’équipe se réunit/lundi/Formation/Le groupe commence sa formation/jeudi
Piano/J’ai un cours de piano/mardi/Spectacle/Je joue sur scène/dimanche
Repas/Je mange chez ma mère/mercredi/Anniversaire/Nous fêtons son anniversaire/lundi
Yoga/Nous faisons du yoga/jeudi/Visite/Mon amie arrive/mardi
Livraison/Le camion vient/vendredi/Commande/Je commande des cartons/lundi
Atelier/Le centre propose un atelier/samedi/Exposition/L’exposition commence/jeudi
Vélo/Nous roulons à vélo/dimanche/Réparation/Le garage répare mon vélo/vendredi
Français/J’étudie le français/lundi/Entretien/Je rencontre la directrice/mardi
Lecture/Je lis à la crèche/mardi/Fête/La crèche fait une fête/vendredi
Café/Je bois un café avec Jo/mercredi/Retour/Jo rentre de voyage/dimanche
Danse/Le groupe danse/jeudi/Départ/Le groupe part pour Berne/lundi
Ménage/Je fais le ménage/vendredi/Clés/Je rends les clés/mercredi
Boulangerie/Mon père achète le pain/samedi/Brunch/La famille organise un brunch/dimanche
Bus/Le bus passe à midi/dimanche/Travaux/La ville ferme la route/jeudi
Jardin/Les enfants vont au jardin/lundi/Plantation/Les élèves plantent un arbre/vendredi
Théâtre/Nous répétons la pièce/mardi/Première/Nous jouons devant le public/samedi
Jeux/Le club organise des jeux/mercredi/Tournoi/Le tournoi commence/jeudi
Tennis/Je joue au tennis/jeudi/Inscription/Je m’inscris au club/mercredi
Pêche/Les amis vont au lac/vendredi/Bateau/Le bateau arrive/samedi
Cuisine/Je prépare le repas/samedi/Dîner/Je reçois mes voisins/jeudi
Famille/Mon frère vient chez moi/dimanche/Mariage/Mon frère se marie/vendredi
Chorale/La chorale répète/lundi/Enregistrement/La chorale enregistre une chanson/samedi
Dessin/Les élèves dessinent/mardi/Visite/La classe visite le musée/lundi
Volley/Les jeunes jouent au volley/mercredi/Stage/Le stage de sport finit/mardi
Tri/Nous trions le papier/jeudi/Collecte/La commune ramasse les cartons/vendredi
Cinéma/Elle va au cinéma/vendredi/Film/Le film sort/mercredi
Travail/Je travaille au café/samedi/Contrat/Je signe mon contrat/lundi
Cartes/Les voisins jouent aux cartes/dimanche/Accueil/Le nouveau voisin arrive/mardi
Courrier/Je distribue le courrier/lundi/Cadeau/Je reçois un colis/mercredi
Peinture/Nous peignons ensemble/mardi/Achat/Nous achetons les couleurs/jeudi
Escalade/On fait de l’escalade/mercredi/Marche/On monte au refuge/samedi
Garage/Ma fille apprend à conduire/jeudi/Permis/Elle passe son permis/mardi
Restaurant/Mon oncle sert les clients/vendredi/Fermeture/Le restaurant ferme pour les vacances/dimanche
Couture/Nous cousons des sacs/samedi/Vente/Nous vendons nos sacs/mardi
Course/Je cours au bord du lac/dimanche/Défi/Je participe à la course du quartier/samedi
Devoirs/Je fais mes devoirs/lundi/Test/La classe écrit le test/vendredi
Garde/Je garde mon neveu/mardi/École/Mon neveu entre à l’école/jeudi
Ski/Les enfants vont skier/mercredi/Séjour/Les enfants reviennent du camp/vendredi
Permanence/L’association répond aux questions/jeudi/Séance/La présidente présente le projet/lundi
Chant/Je prends une leçon de chant/vendredi/Audition/Nina chante devant le jury/mardi
Photo/Je prends des photos/samedi/Album/Je donne l’album à mon père/dimanche
Train/Mes parents prennent le train/dimanche/Hôtel/Mes parents quittent l’hôtel/samedi
Rangement/Le club range la salle/lundi/Clôture/Le club ferme ses portes pour l’été/jeudi
`).map((t,i)=>{
  const [habitude,action,jour,occasion,autre,exception]=t.split('/')
  const semaine=Math.floor(i/7)%3
  const date=semaine*7+jours.indexOf(exception)+1
  return {ref:i+1,habitude,action,jour,occasion,autre,exception,date}
})
