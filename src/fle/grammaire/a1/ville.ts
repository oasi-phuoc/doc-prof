import { lines, series, task, join, noun, place, cap, quel, definite } from './support'
import { conjugate } from './actions'

const errands = lines(`
f poste*envoyer un colis|m musée*voir les tableaux|f gare*prendre le train|m marché*acheter des pommes|f mairie*annoncer une naissance
m café*retrouver des amis|f piscine*apprendre à nager|m parc*promener le chien|f bibliothèque*emprunter une BD|m cinéma*voir un film suisse
m stade*soutenir le FC Sion|f banque*ouvrir un compte|m guichet*retirer un billet|f boulangerie*commander une tresse|m garage*faire changer les pneus
m kiosque*acheter le journal|f police*signaler un vol|m tribunal*parler au juge|f ferme*chercher du lait frais|m théâtre*voir une comédie
m port*louer un bateau|f patinoire*essayer les patins|m jardin*arroser les fleurs|f papeterie*choisir un cahier|m restaurant*inviter les voisins
f librairie*commander un dictionnaire|m salon de coiffure*couper les pointes|f place du village*écouter la fanfare|m lac*faire un pique-nique|f maison de quartier*suivre un cours
m magasin de sport*essayer des skis|f crèche*chercher le petit|m centre de tri*déposer le papier|f boucherie*demander du poulet|m château*visiter la tour
f pharmacie*retirer un médicament|m camping*monter la tente|f laverie*laver la couette|m bureau de poste*acheter des timbres|f salle de sport*faire du vélo
m centre de langues*passer le test|f fontaine*remplir la gourde|m parking*garer la moto|f fête foraine*faire un tour de manège|m quai*attendre le bateau
f déchèterie*rapporter une lampe|m zoo*observer les singes|f commune*demander une attestation|m salon de thé*goûter la tarte|f station-service*faire le plein`)
const routes = lines(`
m train*va à Brigue|f voie*est libre pour le départ|p bus*passent par la place du Midi|q lignes*desservent la gare|m billet*donne accès au bateau
f route*monte au col|m arrêt*est près de la poste|p chemins*mènent au lac|q places*restent pour le retour|m quai*est couvert
f sortie*mène aux taxis|m horaire*change dimanche|p cars*vont au barrage|q correspondances*sont possibles à Viège|m tarif*comprend le vélo
f ligne*traverse le Rhône|m trajet*évite le tunnel|p trains*acceptent les chiens|q gares*ont des casiers|m réseau*couvre la région
f entrée*est ouverte de nuit|m passage*est fermé pour travaux|p billets*restent valables demain|q zones*comptent pour le trajet|m abonnement*convient aux jeunes
f station*est au pied des pistes|m tram*rejoint le centre|p bateaux*partent de Lausanne|q voitures*ont un espace famille|m sentier*longe la rivière
f piste*est réservée aux vélos|m pont*permet de passer à pied|p départs*sont annulés ce matin|q rues*sont sans voitures|m tunnel*passe sous la montagne
f direction*est indiquée en bleu|m port*accueille le ferry|p villages*ont un bus de nuit|q navettes*attendent les skieurs|m secteur*est près des escaliers
f rampe*convient aux poussettes|m taxi*prend cinq passagers|p autocars*roulent le dimanche|q portes*s’ouvrent à Martigny|m funiculaire*relie les deux quartiers
f cabine*transporte les vélos|m chemin*est le plus court|p contrôles*ont lieu à la frontière|q villes*sont sur la carte|m vol*atterrit à Genève`)
const coach = lines(`
p sièges*se couchent|q valises*vont en bas|p arrêts*sont annoncés|q pauses*durent dix minutes|p bagages*sont gratuits
q prises*fonctionnent|p cars*partent avant midi|q portes*restent fermées|p passagers*montent à Sierre|q places*offrent plus de confort
p billets*portent un numéro|q ceintures*sont trop courtes|p bus*ont des toilettes|q bouteilles*peuvent rester à bord|p enfants*voyagent avec nous
q rangées*sont devant le guide|p documents*sont demandés|q fenêtres*peuvent s’ouvrir|p groupes*descendent au musée|q personnes*ont besoin d’aide
p repas*sont compris|q familles*veulent rester ensemble|p sacs*passent sous le siège|q villes*font partie du circuit|p chauffeurs*font le retour
q routes*sont fermées au car|p départs*ont du retard|q excursions*commencent ici|p horaires*changent en hiver|q lignes*vont en France
p animaux*sont acceptés|q cartes*donnent une réduction|p jours*sont complets|q soutes*sont libres|p voyageurs*attendent le deuxième car
q équipes*viennent au tournoi|p objets*sont interdits|q routes*évitent les virages|p hôtels*proposent une navette|q heures*conviennent au groupe
p guides*parlent français|q dégustations*sont prévues|p villages*ont une aire de repos|q affaires*restent dans le car|p jeux*sont disponibles
q lumières*restent allumées|p parkings*acceptent les grands cars|q visites*sont en option|p retours*passent par Aigle|q valises*portent une étiquette rouge`)
const booking = lines(`
m billet*acheter pour un aller simple|f carte*montrer au contrôle|p tarifs*comparer avant le départ|q zones*choisir pour Lausanne|m forfait*prendre pour skier
f réduction*demander avec le demi-tarif|m guichet*chercher pour un échange|p sièges*réserver pour la famille|q pièces*mettre dans la machine|m prix*payer avec le chien
f date*inscrire sur le bon|m abonnement*renouveler en ligne|p papiers*préparer pour la photo|q places*garder pour les vélos|m bouton*utiliser pour payer
f classe*choisir pour voyager au calme|m code*entrer pour la remise|p billets*imprimer à la maison|q options*ajouter pour les bagages|m ticket*valider dans le bus
f durée*indiquer pour la visite|m trajet*saisir pour le retour|p noms*écrire sur la commande|q gares*cocher sur le plan|m reçu*conserver pour les frais
f application*installer pour le train|m justificatif*joindre à la demande|p numéros*donner pour le groupe|q offres*regarder pour le week-end|m montant*envoyer au club
f monnaie*préparer pour le chauffeur|m train*prendre avec le billet dégriffé|p jours*éviter pour payer moins|q conditions*lire avant de signer|m document*présenter pour le remboursement
f photo*envoyer pour la carte|m bus*utiliser avec le passe|p billets*échanger après une annulation|q dates*modifier sur la réservation|m écran*toucher pour commencer
f adresse*donner pour la facture|m délai*respecter pour annuler|p enfants*inscrire gratuitement|q lignes*emprunter avec le billet de ville|m supplément*régler pour la nuit
f case*remplir pour le vélo|m justificatif*montrer pour le tarif étudiant|p horaires*vérifier avant de réserver|q personnes*ajouter sur le billet collectif|m vendeur*contacter en cas de perte`)
const cars = lines(`
f voiture*transporte les enfants|m camion*livre le bois|f place*est près du mur|m siège*est libre devant|p véhicules*peuvent entrer
f moto*fait du bruit|m coffre*contient les outils|q places*sont à l’ombre|m taxi*attend devant la gare|f roue*est à plat
m parking*ferme à minuit|f voiture*a une prise pour charger|p pneus*servent en hiver|m garage*répare la porte|f porte*est rayée
m modèle*consomme moins|f camionnette*peut porter le canapé|p sièges*sont pour les enfants|f place*est réservée au médecin|m rétroviseur*est cassé
m véhicule*porte une plaque suisse|f voiture*est en location|p vélos*entrent dans le coffre|f sortie*va au parking|m volant*est chauffant
f place*coûte deux francs|m moteur*tourne encore|q voitures*roulent à gauche|f remorque*porte les skis|m feu*est rouge
f voiture*perd de l’huile|m stationnement*est gratuit le soir|q places*sont près de la borne|m bus*bloque le passage|f clé*ouvre le coffre
m siège*avance tout seul|f voiture*part au lavage|p camions*attendent à la douane|f marque*fabrique ce modèle|m scooter*est à vendre
f voiture*a les phares allumés|m véhicule*sort du tunnel|q routes*acceptent les caravanes|f place*est assez large|m conducteur*cherche sa voiture
f portière*ferme mal|m vélo*traverse la route|q voitures*prennent le ferry|f place*est sous le toit|m véhicule*appartient aux pompiers`)
function question(row: string, request = false) {
  const [tag, end] = row.split('*')
  const { name, d, g } = noun(tag)
  const a = cap(quel[g])
  const object = join(definite[d], name)
  return task(
    '[' + a + '] ' + name + ' ' + end + ' ?',
    quel.map(cap).filter((w) => w !== a),
    request ? cap(end) + ' • ' + object : cap(object) + ' ' + end + '.',
    'Posez la question avec une forme de quel.',
    (request ? cap(end) + ' • ' + object : cap(object) + ' ' + end) + '. Quelle question commence par une forme de « quel » ?',
    undefined,
    'Avec « ' + object + ' », dites « ' + a + ' ' + name + ' ».',
  )
}
export const town = [
  series(
    'a1-l15',
    'Je vais, tu vas, il va, nous allons, vous allez, elles vont.',
    'Expliquez votre déplacement en ville.',
    errands,
    (s, i) => {
      const [tag, action] = s.split('*')
      const { name, d } = noun(tag)
      return conjugate('vais vas va allons allez vont', 'aller', join(place[d], name) + ' ' + action, i)
    },
  ),
  series('lieuxVille', 'Dites au parc et à la gare.', 'Dites où vous allez pour faire cela.', errands, (s, i) => {
    const [tag, action] = s.split('*')
    const { name, d } = noun(tag)
    const person = ['je vais', 'vous allez', 'on va', 'nous allons', 'tu vas', 'elle va'][i % 6]
    const start = 'Pour ' + action + ', ' + person + ' '
    return task(
      start + '[' + place[d] + '] ' + name + '.',
      [d ? 'au' : 'à la', 'à les'],
      cap(action) + ' • ' + join(definite[d], name),
      'Indiquez la destination avec aller.',
      cap(action) + ' • ' + join(definite[d], name) + '. Comment préciser le lieu avec « ' + person + ' » ?',
      undefined,
      'On dit « ' + join(place[d], name) + ' ».',
    )
  }),
  ...(
    [
      ['a1-l16', routes, 'le trajet'],
      ['billets', booking, 'le billet'],
      ['voiture', cars, 'la voiture'],
      ['autocar', coach, 'le car'],
    ] as const
  ).map(([unit, items, topic]) =>
    series(
      unit,
      unit === 'autocar'
        ? 'Dites quels sièges et quelles places.'
        : 'Dites quel train, quelle ligne, quels bus ou quelles places.',
      'Posez une question sur ' + topic + '.',
      items,
      (s) => question(s, unit === 'billets'),
    ),
  ),
]
