import { makeBank } from '../model'
import { lines, task } from './support'

// Une question de covoiturage à partir d’une messagerie entre amis.
// Chaque message pose un choix différent, sans indiquer la réponse.
const route=lines(`
f/voiture/prends-tu pour le week-end/Nous pouvons partir dans ma voiture ou dans la tienne.
m/parking/est gratuit le dimanche/Il y a deux parkings près du marché.
f/ceinture de sécurité/dois-je attacher/Je suis assis au milieu, derrière.
m/clignotant/ne fonctionne plus/Le garagiste doit remplacer une ampoule.
m/pneu/est à plat/La voiture penche d’un côté.
f/station-service/vend encore de l’essence/Il est tard. Mon réservoir est presque vide.
m/embouteillage/annonce la radio/Il y a des bouchons autour de la ville.
m/volant/correspond à ce modèle/Je cherche une pièce pour ma vieille voiture.
m/siège auto/convient à ma fille/Nous voyageons avec une enfant de trois ans.
m/klaxon/entends-tu dans la rue/Un taxi et un camion attendent dehors.
m/parcmètre/accepte les cartes/Je n’ai pas de pièces sur moi.
f/dépanneuse/vient nous chercher/Le garage envoie un camion à notre adresse.
m/péage/peut-on payer en euros/Nous passons la frontière en voiture.
f/camionnette/peut transporter le canapé/On déménage samedi. Il faut un grand coffre.
f/moto/appartient à ta sœur/Deux motos nous attendent devant le café.
m/garage/répare les freins le samedi/Je travaille du lundi au vendredi.
f/place/est prévue pour les enfants/Je dois fixer le siège du bébé.
m/coffre/contient nos sacs/On charge les bagages dans deux véhicules.
f/clé/ouvre la petite voiture rouge/Il y a trois clés sur le meuble.
m/chemin/évite le centre-ville/Le marché bloque la rue principale.
f/heure/te convient pour partir/Je suis libre à six heures ou à sept heures.
m/pont/traverse la rivière/Nous devons rejoindre l’autre rive en voiture.
f/porte/fait du bruit dans les virages/On entend un bruit à droite.
m/arrêt/préfères-tu pour le rendez-vous/Je peux te prendre à ton arrêt de bus.
f/direction/faut-il suivre après le rond-point/Les panneaux indiquent le port et la gare.
m/tarif/paie-t-on pour une journée/Le parking propose trois prix.
f/bouteille/est restée dans le coffre/Il manque une bouteille dans le panier du pique-nique.
m/sac/dois-je mettre sur la banquette/Le coffre est plein. Donne-moi le plus léger.
f/sortie/mène à la piscine/Le rond-point a cinq sorties.
m/bouton/allume les phares/Je découvre les commandes du véhicule.
f/prise/peut charger notre voiture/Il y a deux prises à la borne.
m/itinéraire/choisissons-nous pour le retour/On peut passer par le col ou par le lac.
f/rue/est fermée demain/Un défilé passe en ville.
m/ami/vient avec toi/Il reste une place derrière.
f/valise/peut tenir sur la banquette/Les gros bagages restent dans le coffre.
m/véhicule/attend devant chez toi/Je ne connais pas la voiture de notre conducteur.
f/plaque/dois-je inscrire sur le ticket/Le parking demande un numéro.
m/côté de la rue/est libre/Il faut trouver une place à l’ombre.
f/couleur/a la voiture de location/Je cherche notre véhicule dans le parking.
m/modèle/consomme le moins/Le vendeur nous montre deux voitures.
f/voisine/part aussi pour Lausanne/Je cherche une personne pour partager les frais.
m/conducteur/passe à la gare/Deux amis proposent un trajet.
f/voiture/possède un grand toit ouvrant/Je voudrais profiter du soleil.
m/emplacement/est près de la sortie/Nous devons repartir rapidement.
f/place/reste libre à l’arrière/Il y a déjà un siège pour le bébé.
m/collègue/conduit ce matin/Nous changeons de conducteur chaque jour.
f/aire de repos/est ouverte/Nous voulons faire une pause après le tunnel.
m/billet/faut-il garder pour sortir/Le parking donne un ticket et un reçu.
f/route/est la plus courte pour rentrer/Le téléphone propose trois itinéraires.
m/village/est juste après la station-service/Nous arrivons bientôt chez toi.`)

const excursion=lines(`
p/arrêts/sont prévus avant midi/Deux pauses le matin
q/villes/allons-nous visiter en Italie/Excursion au bord des lacs
p/voyageurs/montent à la gare routière/Groupe du quai trois
q/destinations/propose cette compagnie/Affiche des voyages d’été
p/autocars/partent de Lausanne/Point de départ en Suisse
q/autoroutes/prend le chauffeur/Grandes routes du parcours
p/tunnels/traversons-nous dans les Alpes/Passage sous les montagnes
q/routes/sont fermées à cause de la neige/Changement de trajet
p/sièges/sont libres au premier rang/Places près du chauffeur
q/aires de repos/ont des tables/Repas de midi en plein air
p/paysages/peut-on voir à gauche/Photos depuis le car
q/frontières/passe le car de nuit/Trajet à travers trois pays
p/documents/faut-il montrer au départ/Contrôle des voyageurs
q/cartes routières/donnent le trajet complet/Préparation de la sortie
p/travaux/ralentissent la circulation/Retard sur la route
q/gares routières/ouvrent le dimanche/Information pour le retour
p/camions/bloquent le passage/Attente devant le pont
q/valises/doivent rester dans la soute/Bagages volumineux
p/abris/protègent les voyageurs de la pluie/Attente en cas d’orage
q/places/sont réservées au groupe/Une classe de douze élèves
p/villages/voit-on depuis le col/Panorama à la montagne
q/heures de départ/annonce le guide/Deux départs possibles
p/sacs/peuvent entrer dans le car/Petits bagages des passagers
q/portes/s’ouvrent à l’arrivée/Sortie à la fin du voyage
p/hôtels/accueillent les voyageurs ce soir/Première nuit de la visite
q/pauses/durent vingt minutes/Temps libre pendant la route
p/repas/sont compris dans le prix/Menu de la journée
q/visites/commencent après le déjeuner/Programme de l’après-midi
p/ponts/mènent à la vieille ville/Arrivée près de la rivière
q/régions/traversons-nous entre les deux lacs/Carte de la Suisse
p/chauffeurs/parlent français/Équipe du voyage
q/activités/sont possibles pendant la pause/Loisirs près du lac
p/numéros/correspondent aux sièges du fond/Plan de l’autocar
q/fenêtres/peut-on ouvrir/Ventilation en été
p/enfants/voyagent avec leurs parents/Sortie de l’école
q/affaires/dois-je prendre pour la promenade/Préparation du sac à dos
p/objets/attendent leur propriétaire/Bureau des objets perdus
q/affaires/peut-on laisser sur son siège/Descente pour la visite
p/billets/sont valables pour le retour/Contrôle des titres de transport
q/compagnies/organisent des voyages en hiver/Choix du voyage
p/jours/le car passe-t-il dans cette vallée/Service du matin
q/dates/restent libres en juillet/Calendrier de réservation
p/horaires/changent pendant les vacances/Information aux familles
q/étapes/sont près d’un lac/Parcours au bord de l’eau
p/monuments/peut-on admirer à droite/Arrivée dans la capitale
q/montagnes/entourent le village de départ/Première photo du parcours
p/musées/acceptent notre groupe le lundi/Visite par temps de pluie
q/boissons/vend le kiosque de l’arrêt/Pause à la station-service
p/pays/font partie du circuit/Voyage en Europe
q/lignes/desservent encore ce village/Correspondance du soir`)

function trajet(rows:string[],unit:string){
  const car=unit==='autocar'
  return makeBank(unit,
    car?'Au pluriel, utilisez quels avec un nom masculin et quelles avec un nom féminin.':
      'Au singulier, utilisez quel avec un nom masculin et quelle avec un nom féminin.',
    car?'Demandez une précision sur le voyage en car.':'Posez la question pour organiser le trajet en voiture.',
    rows.map(row=>{
      const [genre,nom,suite,repere]=row.split('/')
      const feminin=genre==='f'||genre==='q'
      const reponse=feminin?'Quelle':'Quel'
      const inverse=feminin?'Quel':'Quelle'
      const fin=nom+' '+suite
      return task('['+reponse+(car?'s':'')+'] '+fin+' ?',[inverse+(car?'s':''),reponse+(car?'':'s')],
        repere+' • '+fin,'Demandez une précision sur « '+nom+' » avec une forme de quel.',
        repere+' • Comment commencer la question « … '+fin+' » ?',repere,
        '« '+nom+' » est '+(feminin?'féminin':'masculin')+(car?' pluriel.':' singulier.'))
    }),2)
}
export const covoiturage=[trajet(route,'voiture'),trajet(excursion,'autocar')]
