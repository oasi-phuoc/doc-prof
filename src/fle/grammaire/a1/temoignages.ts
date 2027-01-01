import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Le témoin ou le groupe est toujours identifié, y compris pour nous et vous.
// Les récits portent sur une chute. Aucun diagnostic n’est demandé.
const chutes=lines(`
un garçon/Je/0/sur le chemin de l’école
une voisine/Je/1/à vélo en rentrant du travail
deux sœurs/Nous/3/sur le trottoir devant la pharmacie
un père et sa fille/Nous/2/à ski pendant les vacances
une collègue/Tu/1/à la sortie de la patinoire
un joueur de tennis/Tu/0/sur le bras droit au début du match
un enfant en béquilles/Il/0/dans la cour à midi
une fille avec un plâtre/Elle/1/du mur de son jardin
deux frères/Vous/2/dans le sable avec vos vélos
deux joueuses de foot/Vous/3/en même temps près du but
un homme avec un bandage/Je/0/dans les marches du métro
la cycliste au casque bleu/Elle/1/au rond-point hier soir
trois garçons/Ils/2/du banc au bord du terrain
une dame avec une bosse/Je/1/dans la salle de bains ce matin
les deux voisines/Elles/3/en sortant du bus sous la pluie
un livreur/Vous/0/avec votre vélo devant l’entrée
une cliente/Vous/1/à côté de la caisse du magasin
une mère et son fils/Nous/2/sur la glace en allant au marché
deux étudiantes/Nous/3/près du pont après le cours
un collègue blessé/Il/0/d’une échelle au dépôt
une monitrice de sport/Je/1/sur le genou gauche au gymnase
ma cousine/Tu/1/du lit pendant la nuit
mon frère et ma sœur/Ils/2/sur des feuilles mouillées
deux garçons du quartier/Nous/2/en trottinette au parc
la professeure/Elle/1/à la gare avec sa valise
un petit garçon/Tu/0/de ta chaise au petit déjeuner
une amie en béquilles/Elle/1/dans un trou sur le sentier
un homme avec une coupure/Je/0/près de la porte en verre
des amies en vacances/Elles/3/dans la neige hier après-midi
deux hommes à vélo/Vous/2/au milieu de la piste cyclable
une passante/Vous/1/en traversant la rue du Lac
un patient avec un plâtre/Il/0/sur la main pendant une promenade
trois apprenties/Nous/3/dans les escaliers de l’atelier
un jeune skieur/Tu/0/sur le dos à la fin de la piste
une infirmière/Je/1/à l’arrêt du tram lundi dernier
un homme et une femme/Vous/2/à l’entrée du parking à vélos
une fille blessée/Tu/1/près de la balançoire à la récréation
une grand-mère/Elle/1/dans la cuisine avec son panier
les deux danseuses/Elles/3/pendant la répétition du spectacle
le concierge/Il/0/à la cave en portant un carton
un père de famille/Je/0/dans la rue en courant derrière le bus
une livreuse/Vous/1/avec le colis devant l’ascenseur
deux amies du club/Vous/3/en descendant du bateau
le frère et la sœur/Ils/2/sur le sol du vestiaire
une joueuse blessée/Je/1/sur le terrain de basket dimanche
mon grand-père/Tu/0/au jardin en ramassant les pommes
un homme et sa voisine/Nous/2/en déplaçant un meuble lourd
les deux filles au casque rouge/Elles/3/près du lac en faisant du vélo
deux campeurs/Ils/2/dans la forêt à la tombée de la nuit
deux employées de bureau/Nous/3/sur le quai en sortant du train`)

const accords=['tombé','tombée','tombés','tombées']
const personnes=['Je','Tu','Il','Elle','Nous','Vous','Ils','Elles']
const etre=['suis','es','est','est','sommes','êtes','sont','sont']
const accordOppose=[1,0,3,2]
const recits=makeBank('blessures',
  'Au passé composé, tomber se construit avec être. Écrivez tombé, tombée, tombés ou tombées selon la personne ou le groupe.',
  'Racontez la chute au passé composé.',
  chutes.map(row=>{
    const [temoin,sujet,code,detail]=row.split('/')
    const accord=Number(code)
    const personne=personnes.indexOf(sujet)
    const auxiliaire=etre[personne]
    const cible=auxiliaire+' '+accords[accord]
    const fautes=[auxiliaire+' '+accords[accordOppose[accord]],auxiliaire+' '+accords[(accord+2)%4]]
    const message=sujet+' (tomber) '+detail+'.'
    const titre='Qui tombe ? '+temoin
    return task(sujet+' ['+cible+'] '+detail+'.',fautes,
      titre+' • '+message,'Racontez la chute avec être au passé composé.',
      'Chute • '+temoin+' · '+message+' Comment raconter la chute ?',titre,
      'Avec « '+sujet+' », utilisez « '+auxiliaire+' ». Pour '+temoin+', écrivez « '+accords[accord]+' ».')
  }),2)

// Les questions des visiteurs alternent avec les indications des passants.
// L’indice décrit le lieu, la réplique cible contient le verbe de déplacement.
const trajets=lines(`
La pharmacie de garde est près de la gare./Où est-ce que je/tourner après la poste ?
La croix verte se voit de loin./Vous/aller tout droit vers la lumière.
Le trottoir est fermé./Où est-ce que nous/traverser la rue ?
Le passage est derrière la fontaine./Tu/contourner le bassin par la gauche.
Le service de nuit commence à vingt heures./Est-ce que je/sonner à la porte vitrée ?
L’entrée principale est fermée./Vous/passer par la cour de la pharmacie.
La place du Marché est en travaux./Quel chemin est-ce que nous/prendre à vélo ?
Le plan indique une rue piétonne./Vous/laisser la voiture au parking du centre.
Il y a deux portes./Par où est-ce que je/entrer avec la poussette ?
Une affiche est sur la vitrine./Tu/lire l’avis à côté des horaires.
Le plan de garde est dans le hall./À quel étage est-ce que nous/monter ?
Le comptoir de nuit est au rez-de-chaussée./Vous/suivre les flèches sur le mur.
Le chemin est très sombre./Est-ce que je/sortir ma lampe de poche ?
Un lampadaire éclaire le chemin./Tu/marcher jusqu’au prochain banc.
La pharmacie est de l’autre côté du lac./Quel bus est-ce que nous/prendre depuis la gare ?
La croix verte est au bout du pont./Vous/descendre à l’arrêt du Musée.
Le numéro de garde est sur le plan./Est-ce que je/appeler avant de partir ?
L’adresse est tout en bas de l’affiche./Tu/noter le nom de la rue.
Un panneau montre deux directions./Quelle rue est-ce que nous/suivre pour la pharmacie ?
Vous voyez le kiosque éclairé ?/Vous/tourner à droite juste après le kiosque.
Le portail est fermé./Comment est-ce que je/rejoindre le comptoir de nuit ?
Il y a une petite grille sur le côté./Tu/entrer par la ruelle du Port.
La pharmacie est en face de la banque./Est-ce que nous/descendre avant le carrefour ?
On voit déjà la croix verte./Vous/rester dans le tram encore un arrêt.
La rue monte vers l’hôpital./De quel côté est-ce que je/chercher la pharmacie ?
La vitrine est juste avant le pont./Tu/regarder à gauche après la boulangerie.
Le passage souterrain est fermé./Comment est-ce que nous/arriver à la gare à pied ?
Un escalier part du quai./Vous/remonter vers la sortie du centre.
La file d’attente part du trottoir./Où est-ce que je/attendre mon tour ?
Le comptoir est au fond de la salle./Tu/avancer jusqu’à la ligne jaune.
Le refuge est loin de la pharmacie./À quelle heure est-ce que nous/partir pour le dernier bus ?
Le bus passe à vingt et une heures./Vous/quitter le chalet avant vingt heures.
Une affiche indique un changement de garde./Est-ce que je/retourner à la pharmacie du Lac ?
Le nouveau comptoir est plus proche./Tu/revenir vers le rond-point.
Le taxi nous dépose sur la place./Combien de minutes est-ce que nous/marcher encore ?
Vous êtes presque à la pharmacie./Vous/longer la terrasse du café.
Le tram s’arrête près des écoles./Où est-ce que je/changer de ligne ?
Il y a un deuxième arrêt près du parc./Tu/reprendre le bus devant le cinéma.
On entend la sonnette de nuit./Est-ce que nous/pousser la porte maintenant ?
La pharmacie vient d’ouvrir./Vous/tirer la poignée de la porte bleue.
Le plan indique un autre quartier./Quel pont est-ce que je/traverser pour aller à la pharmacie ?
Une grande horloge marque l’entrée./Tu/continuer jusqu’à la tour.
Nous sommes sur le parking de l’hôpital./Est-ce que nous/sortir par la barrière du bas ?
La croix verte est derrière vous./Vous/faire demi-tour au distributeur.
La nuit, le magasin est fermé./À quelle fenêtre est-ce que je/présenter mon ordonnance ?
Le guichet est près de la porte de service./Tu/faire le tour du bâtiment.
La route de la pharmacie est barrée./Quel détour est-ce que nous/faire en voiture ?
Le panneau de déviation est à droite./Vous/prendre la première sortie après le tunnel.
La vitrine donne sur deux rues./Sur quelle porte est-ce que je/lire les horaires de garde ?
Le nom est en grand sur l’affiche./Tu/chercher le cadre rouge près de la porte.`)

const chemin=makeBank('garde',
  'Pour demander le chemin ou guider, accordez devoir avec la personne. Après devoir, gardez le second verbe à l’infinitif.',
  'Posez la question ou indiquez le trajet avec devoir au présent.',
  trajets.map(row=>{
    const [lieu,debut,fin]=row.split('/')
    const sujet=debut.split(' ').pop()!
    const verbe=sujet==='nous'?'devons':sujet==='Vous'?'devez':'dois'
    const action=fin.split(' ')[0]
    const demande=fin.endsWith('?')
    const source=debut+' (devoir) '+fin
    const hint=(demande?'Visiteur':'Passant')+' • '+lieu
    return task(debut+' ['+verbe+'] '+fin,['dois','doit','devons','devez'].filter(s=>s!==verbe),
      hint+' '+source,'Complétez la réplique avec devoir au présent.',
      lieu+' '+debut+' • '+fin+' Quel mot manque dans la réplique ?',hint,
      'Avec « '+sujet+' », écrivez « '+verbe+' ». Gardez « '+action+' » à l’infinitif.')
  }),2)

export const temoignages=[recits,chemin]
