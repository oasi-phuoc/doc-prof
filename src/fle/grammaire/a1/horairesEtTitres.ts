import { makeBank } from '../model'
import { lines, task } from './support'

// À la gare, le voyageur lit une réponse sur un écran ou l’entend au guichet.
// Pour les billets, la carte montre l’option à sélectionner sur l’automate.
const panneau=lines(`
f/voie/est la voie pour Genève/Voie quatre.
m/départ/est le prochain départ pour Sion/À huit heures vingt.
m/train/train arrive avant midi à Bulle/Le direct de Lausanne.
q/voies/sont les voies pour Zurich/Les voies trois et six.
p/quais/quais sont fermés pour les travaux/Les quais côté lac.
f/heure/est l’heure de la correspondance/À neuf heures pile.
m/quai/quai faut-il rejoindre avec les vélos/Le quai du milieu.
p/trains/trains vont à Berne sans arrêt/Les deux express du matin.
f/arrivée/est la première arrivée du jour/Le train de Fribourg à six heures.
m/horaire/est le nouvel horaire de l’omnibus/Il part à sept heures dix.
q/gares/gares sont entre ici et Nyon/Morges et Allaman.
f/direction/direction indique le train bleu/La direction de Neuchâtel.
m/wagon/wagon accueille les familles/Celui avec les dessins.
f/locomotive/locomotive tire le train du musée/La locomotive à vapeur.
p/départs/départs sont en retard/Ceux de midi et de treize heures.
q/correspondances/correspondances restent possibles ce soir/Celles pour Bâle et Olten.
m/express/express part du quai central/L’express de onze heures.
f/voie/voie remplace la voie huit/La voie deux, près du café.
m/omnibus/omnibus dessert les petits villages/Celui de la vallée.
f/gare/est la gare du prochain arrêt/La gare de Vevey.
p/horaires/horaires changent dimanche/Les horaires des trains de nuit.
q/arrivées/arrivées sont affichées en rouge/Celles des deux trains italiens.
m/train/train continue après Montreux/Celui de la voie cinq.
f/heure/heure indique la pendule du quai/Dix heures moins le quart.
p/wagons/wagons sont réservés aux groupes/Les trois derniers.
m/retard/est le retard du train de Paris/Une demi-heure.
f/annonce/annonce concerne notre voie/Celle du changement de quai.
m/numéro/est le numéro du train pour Bienne/Le train quatre cent dix.
q/lignes/lignes circulent après minuit/Les lignes de nuit.
p/arrêts/arrêts précèdent la frontière/Les deux derniers villages suisses.
f/correspondance/correspondance permet de gagner du temps/Celle de midi à Lausanne.
m/passage/passage mène au quai de droite/Le passage sous les voies.
p/jours/jours le train du marché circule-t-il/Le mercredi et le samedi.
f/durée/est la durée du trajet en express/Quarante minutes.
m/tableau/tableau indique les départs du soir/Le tableau jaune du hall.
q/destinations/destinations peut-on lire sur le panneau/Locarno et Lugano.
f/place/place est disponible dans le wagon calme/Celle près de la fenêtre.
p/quais/quais ont un ascenseur/Ceux au bout de la passerelle.
m/terminus/est le terminus de cette ligne/L’aéroport de Genève.
q/heures/heures de départ voyez-vous ici/Sept heures et dix heures.
m/sens/est le sens de la marche/Vers la locomotive.
f/porte/porte donne accès à la première classe/La porte sous la bande jaune.
p/trains/trains partent encore avant le match/Les deux prochains.
m/arrêt/est le dernier arrêt en Suisse/La gare de Chiasso.
f/ligne/ligne longe le lac avant la gare/La ligne régionale.
q/voies/voies sont de ce côté du tunnel/Les voies cinq à huit.
m/côté/côté du quai faut-il choisir/Le côté avec le grand écran.
f/heure/est l’heure du dernier train de nuit/Minuit et quart.
p/rails/rails sont en réparation/Ceux du passage à niveau.
q/portes/portes ouvrent sur le quai de départ/Les portes à gauche.`)

const automate=lines(`
m/billet/billet dois-je acheter pour deux zones/Deux zones · un voyage
f/carte/carte permet de voyager toute la journée/Offre à la journée
p/tarifs/tarifs sont proposés aux jeunes/Jeune · plusieurs prix
q/zones/zones sont comprises dans ce billet/Plan du réseau
m/guichet/guichet vend encore des billets ce soir/Gare · ouvert le soir
f/classe/classe coûte le moins cher/Choix de la classe
p/billets/billets faut-il montrer au contrôle/Deux adultes et un enfant
q/réductions/réductions puis-je demander avec ma carte/Avantages de la carte
m/aller-retour/aller-retour est valable trois jours/Durée de validité
f/date/date dois-je choisir pour le retour/Calendrier de voyage
m/ticket/ticket faut-il valider dans le bus/Validation
p/documents/documents faut-il apporter au guichet/Premier abonnement
f/monnaie/monnaie accepte cet automate/Paiement en espèces
q/options/options sont disponibles pour le vélo/Bagages spéciaux
m/automate/automate rend la monnaie/Pièces et billets
f/caisse/caisse automatique accepte la carte/Paiement sans espèces
p/abonnements/abonnements couvrent tout le canton/Carte du canton
q/lignes/lignes de tram puis-je prendre sans supplément/Réseau urbain
f/photo/photo dois-je fournir pour l’abonnement/Identité
m/prix/est le prix du billet de groupe/Total du voyage
q/pièces/pièces dois-je glisser dans le distributeur/Montant exact
m/délai/est le délai pour changer ce billet/Modification
p/justificatifs/justificatifs demande le vendeur pour le tarif étudiant/Tarif étudiant
f/rubrique/rubrique permet d’ajouter un chien/Animaux de compagnie
m/écran/écran affiche le prix en francs/Monnaie suisse
f/zone/zone couvre le trajet jusqu’au port/Trajet du lac
p/trajets/trajets peut-on faire avec un seul ticket/Correspondances
q/dates/dates sont encore au tarif réduit/Calendrier des offres
m/code/code puis-je utiliser pour cette remise/Bon de réduction
f/adresse/adresse faut-il écrire sur la facture/Coordonnées
p/guichets/guichets acceptent les retours de billets/Remboursement au guichet
q/cartes/cartes donnent droit au demi-tarif/Justificatifs de réduction
m/supplément/supplément faut-il payer dans le train de nuit/Service de nuit
f/heure/heure marque la fin de validité/Expiration du ticket
p/enfants/enfants doivent avoir un billet individuel/Âge des voyageurs
q/cases/cases dois-je cocher pour deux vélos/Réservation de vélos
m/reçu/reçu faut-il garder pour le travail/Preuve du paiement
f/destination/destination dois-je saisir pour l’aéroport/Recherche de gare
m/valideur/valideur fonctionne dans le métro/Contrôle à l’entrée
q/offres/offres sont réservées aux familles/Carte famille
p/moyens/moyens de paiement sont possibles ici/Carte ou monnaie
f/application/application permet d’acheter un billet en ligne/Achat sur le téléphone
m/bouton/bouton faut-il toucher pour imprimer/Impression
p/noms/noms faut-il inscrire sur le billet collectif/Liste du groupe
f/langue/langue puis-je choisir sur l’automate/Menu de départ
q/conditions/conditions faut-il lire avant de payer/Confirmation de commande
m/distributeur/distributeur vend les cartes journalières/Vente à emporter
p/bus/bus sont compris dans le forfait de ski/Transport en montagne
f/option/option permet de prendre un aller simple/Trajet sans retour
q/places/places peut-on encore réserver dans le car/Choix des sièges`)

const accords=['Quel','Quelle','Quels','Quelles']
function demandes(rows:string[],unit:string,action:string) {
  return makeBank(unit,
    'Quel et quelle sont au singulier. Quels et quelles sont au pluriel. Vérifiez le nom demandé dans la question.',
    action,
    rows.map((row,i)=>{
      const [code,nom,fin,indication]=row.split('/')
      const rang='mfpq'.indexOf(code)
      const forme=accords[rang]
      const autres=accords.filter(mot=>mot!==forme)
      const source=indication+' • '+fin+' ?'
      const lieu=unit==='a1-l16'?'À la gare':'À l’automate'
      return task('['+forme+'] '+fin+' ?',[autres[i%3],autres[(i+1)%3]],
        source,'Demandez une précision sur « '+nom+' » avec la bonne forme de quel.',
        lieu+' • '+indication+' Comment demander « '+fin+' » ?',indication,
        '« '+nom+' » est '+(rang%2?'féminin':'masculin')+(rang<2?' singulier.':' pluriel.'))
    }),2)
}
export const horaires=demandes(panneau,'a1-l16','Posez la question qui correspond à la réponse lue en gare.')
const titres=demandes(automate,'billets','Formulez la question du voyageur devant l’automate.')
export const trains=[horaires,titres]
