import { months } from '../../vocabulaire/temps'
import { lines } from './support'

// Une ligne décrit un événement et l’annonce qui l’accompagne. Le mois
// seul et la date précise ne comptent pas comme deux cas indépendants.
const avis=lines(`
Stage de français/Le stage commence/mars/17/Inscriptions/Les inscriptions ouvrent/février/1er
Marché aux fleurs/Le marché revient/mai/12/Installation/Les vendeurs arrivent/mai/11
Cours de dessin/Le cours finit/juin/26/Exposition/Les élèves montrent leurs dessins/juin/28
Nouvelle bibliothèque/La bibliothèque ouvre/octobre/3/Visite des locaux/On visite les locaux/septembre/30
Voyage de classe/La classe part/avril/1er/Paiement/Nous payons le voyage/mars/18
Sortie en bateau/Le bateau part/juillet/14/Achat des billets/Les élèves achètent les billets/juin/20
Fête de l’école/Nous fêtons la fin des cours/juin/30/Répétition/La classe répète/juin/27
Nouveau bureau/Le bureau déménage/août/8/Fermeture/Le bureau ferme/juillet/31
Arrivée en Suisse/Mon frère arrive/janvier/21/Cours de français/Il commence le français/février/2
Vacances/Nous partons en vacances/décembre/19/Retour/Nous rentrons/décembre/28
Visite du musée/Le groupe visite le musée/novembre/6/Réservation/Je réserve les places/octobre/22
Tournoi de tennis/Le tournoi commence/septembre/5/Finale/La finale a lieu/septembre/19
Fête du village/Le village organise une fête/août/1er/Préparation/Les voisins préparent la place/juillet/30
Nouveau café/Le café ouvre/avril/17/Travaux/Les travaux commencent/février/13
Rencontre sportive/Les équipes se rencontrent/mai/22/Entraînement/Le club commence les entraînements/avril/7
Spectacle de danse/La troupe donne un spectacle/mars/9/Vente des places/La vente commence/janvier/30
Achat du vélo/Je commande un vélo/février/11/Livraison/Le vélo arrive/mars/1er
Nettoyage du parc/Les voisins nettoient le parc/avril/20/Réunion/Le groupe se réunit/avril/8
Semaine du livre/La semaine du livre commence/novembre/15/Lecture publique/Une autrice lit son livre/novembre/19
Nouveau logement/Nous changeons de logement/juillet/1er/Remise des clés/Nous recevons les clés/juin/29
Cours de natation/Les enfants apprennent à nager/août/13/Ouverture de la piscine/La piscine ouvre/juin/8
Nouvel emploi/Je commence mon travail/janvier/5/Premier salaire/Je reçois mon salaire/janvier/25
Photos de classe/Le photographe vient/septembre/24/Distribution/Les élèves reçoivent les photos/octobre/16
Cuisine du monde/Nous préparons un repas/décembre/14/Choix du menu/Nous choisissons le menu/novembre/28
Balade à vélo/Nous faisons une balade/juin/8/Réparation/Je fais réparer mon vélo/mai/25
Cours de musique/La chorale reprend/septembre/2/Concert/Nous chantons devant les parents/décembre/15
Réouverture du pont/Le pont ouvre à nouveau/février/28/Contrôle/La commune vérifie le pont/février/20
Marché de Noël/Le marché de Noël commence/novembre/29/Fin du marché/Les stands ferment/décembre/24
Film de la classe/Nous tournons un film/mars/23/Projection/La classe présente son film/mai/7
Repas des voisins/Les voisins mangent ensemble/juillet/19/Réponse/Je confirme ma présence/juillet/2
Train miniature/Le club achète un train miniature/octobre/7/Présentation/Le public découvre la maquette/novembre/11
Visite des parents/Mes parents viennent me voir/mai/1er/Retour/Mes parents repartent/mai/9
Voyage à Berne/Mon amie va à Berne/avril/4/Visite du zoo/Elle visite le zoo/avril/5
Camp de ski/Les jeunes partent à la montagne/février/17/Location des skis/Les jeunes louent les skis/février/16
Anniversaire/Je fête mon anniversaire/janvier/14/Invitation/J’envoie les invitations/janvier/3
Potager/Les enfants plantent des tomates/mai/15/Récolte/Ils cueillent les tomates/août/10
Ouverture du camping/Le camping ouvre/avril/12/Fermeture/Il ferme/octobre/1er
Transport scolaire/Le bus change de trajet/août/25/Information/Les parents reçoivent une lettre/juillet/5
Journée du sport/L’école organise une journée de sport/juin/11/Choix des équipes/Les enfants forment les équipes/juin/1er
Bourse aux habits/Les familles vendent leurs habits/octobre/10/Collecte/On apporte les vêtements/septembre/29
Achat des cahiers/Nous achetons les cahiers/août/16/Rentrée/Les cours reprennent/août/22
Vacances du garage/Le garage ferme/juillet/20/Réouverture/Le garage ouvre à nouveau/août/6
Examen de conduite/Je passe mon examen/mars/10/Résultat/Je reçois la réponse/mars/12
Voyage en car/Le car part pour Sion/novembre/14/Inscription/Nous réservons nos sièges/novembre/1er
Vitrine du magasin/Le magasin change sa vitrine/décembre/1er/Lumières/La rue s’allume/décembre/6
Cours du soir/Mon cours du soir commence/janvier/12/Achat du livre/Je prends mon livre à la librairie/janvier/8
Rencontre des familles/La crèche accueille les parents/septembre/17/Invitation/La crèche envoie les invitations/septembre/1er
Salle de sport/La salle de sport ferme/octobre/24/Nouveau sol/Les travaux finissent/novembre/18
Séjour à Genève/Je vais à Genève/février/7/Réservation de l’hôtel/Je réserve une chambre/janvier/11
Envoi des cartes/Nous envoyons les cartes de vœux/décembre/18/Photos/Nous choisissons une photo/décembre/9
`)

export const calendrierMois=months.map(({word},i)=>({
  nom:word, fin:[31,28,31,30,31,30,31,31,30,31,30,31][i],
}))

export const evenements=avis.map((ligne,i)=>{
  const [titre,action,mois,numero,annexe,autre,periode,date]=ligne.split('/')
  return {ref:i+1,titre,action,mois,numero,annexe,autre,periode,date}
})
