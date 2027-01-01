import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Chaque paire porte sur la même caractéristique et deux logements.
// Ne pas confondre le loyer seul et le prix avec charges.
const rentals = lines(`
Le chauffage/La chambre comprend le chauffage/le studio le facture à part
Le trajet/Le bus passe au pied du premier immeuble/la seconde adresse impose dix minutes de marche
Les repas/Les colocataires de Lausanne partagent la cuisine/les locataires de Renens ont une cuisine privée
Les charges/Le studio inclut les charges/la chambre revient à 90 francs de plus que le loyer annoncé
Le dépôt de garantie/Le propriétaire du studio demande deux mois de garantie/la régie exige un mois pour la chambre
La durée du bail/La première location dure un an/la seconde se termine après trois mois
Le voisinage/La fenêtre du studio donne sur une voie ferrée/la chambre donne sur une cour calme
La buanderie/La résidence dispose de deux machines/la colocation impose un tour de lessive le mardi
La date d’entrée/Le premier appartement est libre tout de suite/le deuxième sera disponible après les travaux
Les travaux/La chambre vient d’être repeinte/le studio a besoin de peinture
La salle de bains/La douche est commune dans la pension/chaque studio possède sa propre douche
Le vélo/La maison fournit un local fermé/la résidence propose un abri ouvert
Les visiteurs/La résidence interdit les visites après dix heures/la colocation laisse chacun inviter ses amis
La lumière/Le studio du nord reçoit peu de soleil/le logement du sud reste lumineux toute la journée
Le déménagement/La concierge de Lausanne prête un chariot/le concierge de Renens loue le sien
L’étage/Le studio occupe les combles/la chambre se situe au rez-de-chaussée
Les meubles/La chambre est déjà meublée/le studio se loue vide
Les animaux/La pension accepte les chats/la régie refuse tout animal dans le studio
La taille/La grande chambre mesure seize mètres carrés/le studio offre dix mètres carrés de plus
Le rangement/La première cuisine a des armoires murales/la seconde manque de placards
Le stationnement/La place de parc est gratuite au chalet/le garage du centre coûte cent francs par mois
La connexion/Le premier loyer inclut Internet/les locataires du second bâtiment paient leur abonnement
Le jardin/Les enfants du village jouent dans un jardin privé/les enfants de la résidence partagent la pelouse
La terrasse/La maison dispose d’une terrasse de plain-pied/le studio donne sur un petit balcon
Le jour de visite/Le propriétaire du chalet reçoit le samedi/la gérante du studio propose le mercredi matin
Le ménage/Le premier bail comprend le ménage des communs/les voisins du deuxième immeuble nettoient le hall
Les escaliers/La chambre se trouve au troisième sans ascenseur/le studio est accessible de plain-pied
La cave/La régie réserve une cave à chaque ménage/les colocataires ont un seul espace au sous-sol
La sécurité/La résidence est équipée d’un interphone/le portail du chalet reste ouvert
Les frais d’eau/La première annonce prévoit un forfait/le second bail dépend de la consommation réelle
Les clés/La concierge remet deux jeux de clés aux colocataires/le propriétaire fournit une seule clé pour le studio
Le règlement/Les habitants du premier immeuble peuvent jouer du piano/les voisins du second demandent le silence
Le tri des déchets/Les conteneurs se trouvent devant la maison/le studio dépend du point de collecte de la gare
Le dossier/La coopérative demande un formulaire/la propriétaire du studio veut une lettre de motivation
Le délai de réponse/Le premier propriétaire donne sa décision le soir même/la deuxième régie répond sous huit jours
La réservation/La chambre peut se réserver en ligne/le studio exige une visite sur place
Le canapé/Le salon de la colocation offre un canapé-lit/le séjour du studio comporte deux fauteuils
La température/L’appartement du haut reste chaud en hiver/le logement du bas donne sur un garage froid
La gare/Le train est à deux pas de la résidence/le chalet se trouve à trois kilomètres de la gare
Les commerces/Le quartier du studio compte une épicerie/la maison la plus proche du lac est loin des commerces
Le paiement/Le bail de la chambre prévoit un virement mensuel/la pension demande le paiement à la semaine
Les fenêtres/Le studio a du double vitrage/les fenêtres de la chambre laissent entrer le bruit
La sous-location/La régie demande une autorisation écrite/le contrat de la pension exclut la sous-location
Les ordures/Le loyer du studio inclut la taxe sur les déchets/la commune facture cette taxe aux colocataires
L’accueil/Le gardien de la résidence accueille les nouveaux venus/la maison de campagne se loue avec une boîte à clés
L’entretien du jardin/Le jardinier passe chaque semaine dans la résidence/les locataires de la maison tondent la pelouse
La vue/Le balcon de la chambre domine le port/le balcon du studio donne sur la montagne
Le partage des frais/Les premiers colocataires partagent les dépenses à parts égales/le second groupe tient compte de la taille des chambres
Les repas du soir/La pension propose la demi-pension/le foyer offre seulement le petit déjeuner
Le matériel/La cuisine du chalet comporte un four/le studio ne dispose que de deux plaques
`).map((row,i):ExerciseCase=>{
  const [feature,a,b]=row.split('/')
  const link=i%2 ? 'tandis que' : 'alors que'
  const source=a+'. '+cap(b)+'.'
  return [feature+' · Quel contraste ressort des deux annonces ?',
    a+' ['+link+'] '+b+'.',
    'malgré','contrairement à',source,
    'Réunissez les deux faits avec « '+link+' ».',link.split(' ')[0],
    'Les deux faits ont un verbe conjugué. « Malgré » et « contrairement à » introduiraient un groupe nominal.']
})
const advert=makeBank('b1-l07-1',
  'Opposez deux informations de même nature. Alors que et tandis que relient deux propositions.',
  'Opposez les deux faits dans une phrase.',rentals,2)
export const annonces={
  ...advert,
  cases:advert.cases.map(c=>({
    ...c,
    production:c.source+' Expliquez cette différence à un colocataire avec « alors que » ou « tandis que ».',
  })),
}
