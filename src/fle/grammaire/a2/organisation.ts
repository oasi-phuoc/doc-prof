import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// Des décisions concrètes pour répartir le travail avant l’ouverture des portes.
// Chaque ligne garde le responsable et la forme verbale de sa propre tâche.
const fete=lines(`
Le thème de la fête est la mer. • Les enfants/découper/découperont/des poissons en papier
Il faut une décoration pour la porte. • Tu/faire/feras/une couronne de fleurs
Il reste une semaine avant la fête. • Nous/envoyer/enverrons/les invitations demain
La salle est sombre. • Le gardien/ouvrir/ouvrira/les volets à midi
Le pâtissier veut connaître nos goûts. • Je/choisir/choisirai/un gâteau au chocolat
Il y a six petites tables. • Vous/mettre/mettrez/un bouquet sur chaque table
Le cadeau est trop grand pour un sac. • Ma sœur/nouer/nouera/un ruban autour de la boîte
Une petite scène est prévue. • Les artistes/venir/viendront/répéter dès le matin
La fenêtre donne sur la cour. • Tu/accrocher/accrocheras/la guirlande devant la fenêtre
Une personne apporte déjà le dessert. • Je/prendre/prendrai/les boissons
Les jeunes veulent chanter. • Nous/organiser/organiserons/un karaoké après le repas
La troupe a besoin de place. • Les bénévoles/déplacer/déplaceront/les chaises avant le spectacle
Il manque les bougies du gâteau. • Le grand frère/acheter/achètera/huit bougies à la boulangerie
La fête a lieu en hiver. • Vous/préparer/préparerez/du chocolat chaud
La fête commence à trois heures. • Je/finir/finirai/la décoration avant midi
Les ballons doivent rester en place. • Nous/attacher/attacherons/les ballons aux dossiers des chaises
Il reste beaucoup de papier coloré. • Les élèves/fabriquer/fabriqueront/des confettis
La musique commence par une chanson douce. • Tu/régler/régleras/le volume du haut-parleur
Les invités viennent en train. • Mon père/aller/ira/à la gare avec la voiture
Les tables ont des tailles différentes. • Vous/mesurer/mesurerez/les tables pour les nappes
Deux acteurs ne connaissent pas les lieux. • Je/montrer/montrerai/la scène aux acteurs
Il fait froid dans la salle. • Le concierge/allumer/allumera/le chauffage une heure avant la fête
Le chocolat doit rester chaud. • Nous/servir/servirons/les boissons dans des tasses épaisses
La carte de vœux est prête. • Les invités/écrire/écriront/un petit mot sur la carte
Un musicien manque à l’appel. • Tu/appeler/appelleras/le guitariste du quartier
Les desserts sont fragiles. • Vous/porter/porterez/les tartes à deux
Les bouquets arrivent sans vase. • Je/remplir/remplirai/des pots en verre avec de l’eau
La porte doit rester libre. • La décoratrice/placer/placera/les fleurs près du mur
Les participants veulent une photo. • Nous/poser/poserons/devant la grande affiche
La surprise est pour une amie. • Tu/garder/garderas/le cadeau dans ton sac
Un premier groupe arrive tôt. • Mes cousins/accueillir/accueilleront/les premiers invités
Le programme a changé. • Vous/lire/lirez/les nouveaux horaires au micro
Il reste un espace vide au centre. • Les danseurs/présenter/présenteront/une danse de groupe
Les voisins ont offert des fruits. • Je/couper/couperai/les pommes pour la tarte
La fête est ouverte au quartier. • Une voisine/tenir/tiendra/le stand des boissons
Le jardin est disponible ce soir. • Nous/manger/mangerons/dehors sous les arbres
Les enfants aiment les histoires. • Tu/raconter/raconteras/une histoire avant le spectacle
La salle se remplit vite. • Les bénévoles/ajouter/ajouteront/deux rangées de sièges
Il manque un morceau de musique. • Vous/chercher/chercherez/une chanson pour la fin
Il y a une surprise après le spectacle. • La classe/offrir/offrira/le cadeau à la professeure
Nous manquons de temps pour les répétitions. • Je/réduire/réduirai/la durée du jeu
La dernière chanson est très connue. • Tous les invités/chanter/chanteront/le refrain ensemble
Les enfants attendent le gâteau. • Tu/apporter/apporteras/le dessert au signal
La fête se termine à vingt heures. • Vous/annoncer/annoncerez/la dernière danse
La nuit tombe tôt. • Nous/installer/installerons/des lampes dans le jardin
Le sol est couvert de confettis. • Le groupe du soir/nettoyer/nettoiera/la salle après le départ des invités
Il reste du gâteau. • Je/distribuer/distribuerai/les dernières parts aux voisins
Les fleurs sont encore belles. • Les résidents/emporter/emporteront/les bouquets chez eux
La décoration peut servir une autre fois. • Tu/ranger/rangeras/les rubans dans une boîte
Chaque bénévole a donné de son temps. • Nous/remercier/remercierons/toute l’équipe par message
`)
const salle=lines(`
Une salle est libre samedi prochain. • Nous/réserver/réserverons/la salle de réunion pour samedi
Le formulaire n’est pas complet. • Tu/indiquer/indiqueras/le nombre de participants
La salle est petite. • Le responsable/vérifier/vérifiera/la capacité de la salle
Le prix dépend de la durée. • Je/demander/demanderai/un devis pour trois heures
Les membres hésitent entre deux salles. • Vous/visiter/visiterez/les deux locaux mercredi
La date est fixée. • Les organisateurs/confirmer/confirmeront/la réservation par écrit
La mairie exige une garantie. • Nous/verser/verserons/la caution avant vendredi
Le planning est disponible en ligne. • La secrétaire/consulter/consultera/les horaires du week-end
La réunion est ouverte à tous. • Tu/laisser/laisseras/une place pour les personnes en fauteuil
Le contrat arrive demain. • Je/signer/signerai/le contrat à la réception
Le matériel est dans la réserve. • Les techniciens/monter/monteront/le projecteur du sous-sol
Le groupe prévoit un film. • Vous/tester/testerez/le vidéoprojecteur avant la séance
Un câble est trop court. • Le technicien/fournir/fournira/une rallonge
La terrasse donne sur les logements. • Nous/fermer/fermerons/la terrasse à vingt et une heures
La porte du vestiaire ne ferme plus. • Je/signaler/signalerai/le problème à la mairie
Les chaises sont empilées. • Tu/compter/compteras/les chaises disponibles
Les intervenants ont besoin de tables. • Vous/disposer/disposerez/trois tables face au public
La salle a deux niveaux. • Les visiteurs/entrer/entreront/par le niveau de la rue
Le son arrive mal au fond. • Le concierge/brancher/branchera/un autre haut-parleur
Le micro sans fil est déchargé. • Nous/changer/changerons/les piles du micro
La répétition commence sans public. • Tu/tirer/tireras/le rideau de la scène
Il manque un instrument pour le concert. • Je/prêter/prêterai/mon tambourin au groupe
Il y a une marche près de la porte. • Les employés/installer/installeront/une petite rampe
La salle accueille aussi des enfants. • Vous/protéger/protégerez/les prises près du sol
Les photos de la salle sont anciennes. • La gérante/envoyer/enverra/un plan à jour
Le règlement demande une personne de contact. • Nous/donner/donnerons/le numéro du secrétariat
La clé est à la loge. • Je/passer/passerai/chez le gardien à huit heures
Les toilettes sont à l’autre étage. • Tu/poser/poseras/une flèche près de l’escalier
Le petit salon sert au personnel. • Les artistes/pouvoir/pourront/se changer dans le salon
La grande table est trop lourde. • Vous/déplacer/déplacerez/la table avec un chariot
La caisse de matériel descend par la trappe. • Un agent/tenir/tiendra/la corde
Les manteaux ne sont pas surveillés. • Nous/choisir/choisirons/un responsable du vestiaire
Le programme comporte une pause. • Tu/prévoir/prévoiras/quinze minutes pour le café
Le règlement interdit les boissons dans la salle. • Je/servir/servirai/le thé dans le hall
La salle doit être calme à dix heures. • Les participants/couper/couperont/leurs téléphones
Les débats sont enregistrés. • Vous/prévenir/préviendrez/le public avant la réunion
La société de location facture le ménage. • Le trésorier/ajouter/ajoutera/ces frais au budget
Le local change de locataire à midi. • Nous/libérer/libérerons/la salle à onze heures et demie
Les rideaux doivent rester ouverts. • Tu/attacher/attacheras/les rideaux sur les côtés
Les sièges ont un numéro. • Les bénévoles/remettre/remettront/les chaises dans l’ordre
Le plan prévoit deux sorties. • Je/montrer/montrerai/les sorties de secours
Un groupe reste pour la remise des clés. • Vous/faire/ferez/le tour des locaux avec le gardien
Une chaise est cassée. • La présidente/noter/notera/les dégâts sur le formulaire
Le gardien repart tôt. • Nous/rendre/rendrons/les clés dans la boîte prévue
Le tarif étudiant est réduit. • Tu/joindre/joindras/une copie de ta carte au dossier
Le paiement se fait par virement. • Je/régler/réglerai/la facture en ligne
La prochaine réunion aura plus de participants. • Les membres/chercher/chercheront/un espace plus grand
La mairie veut un bilan. • Vous/transmettre/transmettrez/le nombre réel de visiteurs
Une date est déjà demandée. • Le comité/décider/décidera/du jour de la prochaine rencontre
La séance a eu lieu sans problème. • Nous/garder/garderons/les coordonnées du propriétaire
`)

const terminaisons=['ai','as','a','ons','ez','ont']
function organiser(unit:string,rows:string[]) {
  return makeBank(unit,'Au futur simple, ajoutez au radical du futur la terminaison qui correspond au sujet. Je finirai, tu finiras, il finira, nous finirons, vous finirez, elles finiront.',
    unit==='preparatifsA2'?'Annoncez la tâche au futur simple.':'Écrivez la décision au futur simple.',
    rows.map((row,i)=>{
      const [indice,plan]=row.split(' • ')
      const [sujet,verbe,futur,fin]=plan.split('/')
      const personne=['Je','Tu','','Nous','Vous'].indexOf(sujet)
      const p=personne!==-1?personne:/^(Les |Mes |Tous )/.test(sujet)?5:2
      const terminaison=terminaisons[p]
      const radical=futur.slice(0,-terminaison.length)
      if(!futur.endsWith(terminaison) || !radical.endsWith('r')) throw Error(row)
      const autres=terminaisons.filter(t=>t!==terminaison)
      const debut=sujet==='Je' && /^[aeiouéh]/i.test(futur)?'J’':sujet+' '
      const notes=sujet+' • '+verbe+' '+fin
      const question=unit==='preparatifsA2'?'Qui fera quoi ?':'Quelle décision annoncez-vous ?'
      return task(debut+'['+futur+'] '+fin+'.',[radical+autres[i%5],radical+autres[(i+1)%5]],notes,
        'Conjuguez le verbe au futur simple.',indice+' '+notes+'. '+question,verbe,
        'Avec « '+sujet+' », ajoutez « '+terminaison+' » au radical « '+radical+' ».')
    }),2)
}
export const organisation=[organiser('preparatifsA2',fete),organiser('a2-l08',salle)]
