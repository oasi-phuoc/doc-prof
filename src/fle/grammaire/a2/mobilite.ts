import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// Le lieu et l’indice de temps servent de départ à la réplique. Chaque ligne
// indique le vrai sujet et son verbe, sans déduire la personne du numéro du cas.
const route=lines(`
Au parking, plus de moteur. • Je/viens/couper le contact
Ton passager est prêt. • Tu/viens/attacher ta ceinture de sécurité
Un bruit fort dans le tunnel. • Un pneu/vient/éclater
Le moteur tourne à nouveau. • Nous/venons/retirer la voiture du garage
Au péage, la barrière se lève. • Vous/venez/payer le péage
Le passage piéton est maintenant libre. • Les enfants/viennent/traverser la rue
Près de l’école, la rue se vide. • Les élèves/viennent/rejoindre le trottoir
Dans le virage, la voiture a glissé. • Mon frère/vient/reprendre le volant
La voiture change de voie. • La conductrice/vient/mettre son clignotant
Au carrefour, tout le monde attend. • Le feu/vient/passer au rouge
Le bus est devant nous. • Nous/venons/sortir du rond-point
Attention à droite. • Un vélo/vient/apparaître au carrefour
On entend un signal devant la maison. • Tu/viens/utiliser le klaxon
La police fait un signe au chauffeur. • Il/vient/franchir le stop sans ralentir
La dépanneuse est en route. • Je/viens/appeler le garage
Au bord de la route, une roue est à plat. • Vous/venez/crever sur l’autoroute
Le pare-brise est mouillé. • La pluie/vient/commencer
Un accident bloque la chaussée. • Deux voitures/viennent/entrer en collision
Le véhicule derrière moi a ralenti. • Je/viens/allumer les feux de détresse
Près de la gare, une place se libère. • La camionnette/vient/quitter le parking
Les passagers sont sur le trottoir. • Nous/venons/évacuer la voiture
Le réservoir est plein. • Tu/viens/faire le plein de carburant
La roue tient de nouveau. • Les mécaniciens/viennent/serrer les écrous
Devant le garage, votre moteur cale. • Vous/venez/relâcher le frein à main
Sur le pont, la circulation ralentit. • Un camion/vient/perdre une caisse
Le moteur sent le chaud. • Je/viens/ouvrir le capot
La voie de gauche est fermée. • Les agents/viennent/installer des panneaux
Le conducteur est à pied. • Sa voiture/vient/tomber en panne
L’ambulance arrive au croisement. • Nous/venons/entendre la sirène
Le coffre est grand ouvert. • Ton ami/vient/décharger les valises
Un voyant rouge reste allumé. • Tu/viens/vérifier le niveau d’huile
Devant l’immeuble, deux places sont vides. • Mes voisins/viennent/partir en vacances
Le premier véhicule nous laisse passer. • Son conducteur/vient/faire un signe
La roue de secours est dans la voiture. • Je/viens/acheter un cric
Un détour est maintenant obligatoire. • La police/vient/interdire le passage
On voit les sommets enneigés. • Vous/venez/traverser le tunnel
Le parking est fermé pour la nuit. • Le gardien/vient/baisser la barrière
Ma portière est rayée. • Une moto/vient/heurter ma voiture
Le pare-brise est propre. • Je/viens/retirer la neige avec une brosse
Des cônes orange sont sur la route. • Les ouvriers/viennent/délimiter le chantier
La voie est enfin dégagée. • Nous/venons/déplacer le véhicule en panne
La voiture démarre sans bruit. • Tu/viens/recharger la batterie
Le conducteur attend le constat. • Vous/venez/noter son numéro de plaque
Votre assurance a reçu la photo. • Le garagiste/vient/envoyer le devis
Un morceau de verre est au sol. • Une pierre/vient/briser la vitre droite
Les phares éclairent enfin la route. • Les conducteurs/viennent/allumer les feux
Le conducteur est devant la pompe. • Il/vient/enlever le bouchon du réservoir
La gêne est signalée sur la carte. • Je/viens/indiquer le lieu de l’accident
Sur la route de montagne, tout est blanc. • La neige/vient/recouvrir la chaussée
Les pneus adhèrent mieux. • Nous/venons/poser les chaînes
`)
const transports=lines(`
Les portes se ferment. • Le tram/vient/quitter la place centrale
Le distributeur imprime un reçu. • Je/viens/acheter un billet à l’automate
Ton titre de transport porte une heure. • Tu/viens/valider ton ticket de bus
Le quai est presque vide. • Les voyageurs/viennent/monter dans le métro
Le terminal est tout proche. • Nous/venons/descendre de la navette
Votre groupe a dix minutes de pause. • Vous/venez/arriver en autocar
La rive est derrière nous. • Le ferry/vient/quitter le port
Le train démarre. • Les contrôleurs/viennent/fermer les portes du wagon
La voie numéro deux est libre. • La locomotive/vient/changer de voie
Le voyant est vert. • Mon fils/vient/passer sa carte sur le valideur
Une annonce résonne dans la gare. • Je/viens/entendre le numéro de ma voie
Le guichet a délivré nos titres de transport. • Nous/venons/obtenir deux cartes journalières
La vendeuse rend la monnaie. • Vous/venez/payer au guichet de la gare
Ton sac est ouvert sur le banc. • Tu/viens/retrouver ton billet
Les portes du métro s’ouvrent. • On/vient/atteindre la dernière station
Un agent fait un signe au conducteur. • Il/vient/contrôler le dernier billet
Devant l’hôpital, deux personnes attendent. • Elles/viennent/manquer le bus de huit heures
Le quai indiqué a changé. • Nous/venons/consulter le tableau des départs
Ton vélo est dans le dernier wagon. • Tu/viens/accrocher ton vélo au support
À la gare routière, les portes restent ouvertes. • Le chauffeur/vient/abaisser la rampe
Dans l’escalier, on entend une voix. • Une voyageuse/vient/appeler son ami
Le train est à quai. • Je/viens/prendre place près de la fenêtre
Votre valise est dans le coffre. • Vous/venez/confier les bagages au chauffeur
Le départ est annoncé dans dix minutes. • Les touristes/viennent/acheter des sandwichs pour le voyage
Le téléphone vibre. • Ma fille/vient/recevoir son billet électronique
Des lettres rouges clignotent à l’écran. • La compagnie/vient/annoncer un retard
Les enfants se tiennent à la barre. • Le métro/vient/repartir
Le téléphone affiche une nouvelle heure. • Je/viens/modifier ma réservation
Le train de Genève est parti. • Tu/viens/rater ta correspondance
Nous sommes sur le quai du lac. • Nous/venons/descendre du bateau
Une place est libre pour la poussette. • Deux passagers/viennent/plier leurs sièges
Le bus de nuit se rapproche. • Vous/venez/lever la main pour demander l’arrêt
La gare est de l’autre côté du pont. • Mon frère/vient/traverser la passerelle
Le trajet s’affiche sur mon écran. • Je/viens/ouvrir le plan des lignes
Les voyageurs quittent la file. • Le guichet/vient/fermer pour la pause
Un bruit de frein retentit. • Le bus/vient/freiner près de l’école
Votre nom figure sur la liste des voyageurs. • Vous/venez/réserver la dernière place
La ligne reprend son trajet habituel. • Les techniciens/viennent/réparer les rails
Le groupe découvre la vieille ville. • Nous/venons/emprunter le funiculaire
Ton abonnement est valable six mois de plus. • Tu/viens/renouveler ton abonnement de train
Le quai est plus calme. • Le dernier car/vient/partir pour la montagne
La roue de ma valise est cassée. • Je/viens/demander de l’aide au contrôleur
Nous avons trouvé le bon numéro. • Nous/venons/lire le nom de notre arrêt
Le conducteur reçoit un signal. • Une passagère/vient/appuyer sur le bouton rouge
Le pont est ouvert aux vélos. • Les cyclistes/viennent/quitter le ferry
Le train avance plus lentement. • Vous/venez/entrer dans la gare de Sion
Le plan de la ville est dans ton sac. • Tu/viens/prendre une brochure à l’accueil
La salle se remplit de voyageurs. • Le personnel/vient/ouvrir la salle d’attente
Mon billet est rangé dans mon portefeuille. • Je/viens/terminer le contrôle
Le conducteur fait signe de patienter. • Les pompiers/viennent/interrompre le trafic
`)
const location=lines(`
La clé est dans ma main. • Je/viens/récupérer la clé du véhicule
La borne attend ton paiement. • Tu/vas/insérer ta carte de crédit
Nos bagages sont dans le coffre. • Nous/venons/charger les valises
L’employée attend votre document. • Vous/allez/présenter votre permis de conduire
Paul vérifie les sangles. • Il/vient/installer le siège auto
Le mécanicien prépare la pompe. • Le mécanicien/va/gonfler le pneu avant
La station-service est derrière vous. • Vous/venez/faire le plein
Le casque est prêt sur la table. • Ma sœur/va/essayer une moto
Ils roulent déjà au bord du lac. • Les touristes/viennent/louer deux scooters
Le contrat attend ma signature. • Je/vais/lire les conditions de location
Tu as la facture dans les mains. • Tu/viens/payer les kilomètres en plus
La voiture de location ne démarre plus. Le téléphone est prêt. • Nous/allons/appeler une dépanneuse
La caravane est maintenant bien attachée. • Mon oncle/vient/fixer la caravane à la voiture
Le propriétaire sort les outils pour la remorque. • Il/va/changer la roue de la remorque
Le compteur est à zéro. • L’employée/vient/remettre le compteur à zéro
Votre réservation débute demain. • Vous/allez/prendre la camionnette à neuf heures
La boîte à clés est maintenant fermée. • Je/viens/déposer les clés dans la boîte
Le départ est prévu après le contrôle. • Les chauffeurs/vont/inspecter le véhicule
Une photo de la rayure apparaît sur ton écran. • Tu/viens/photographier la portière
Le trajet vers le garage est programmé pour lundi. • Nous/allons/rendre le minibus lundi
Notre carte est dans le lecteur. • Nous/venons/verser la caution
Le fournisseur prépare un modèle plus grand pour demain. • La cliente/va/échanger sa petite voiture
Votre réservation apparaît sur le site. • Vous/venez/confirmer la date de départ
Tu attends le devis de la compagnie. • Tu/vas/comparer les prix des assurances
Le contrat porte deux signatures. • Les deux conducteurs/viennent/signer le contrat de location
Il pleut et le siège est mouillé. • Je/vais/demander un autre scooter
La famille a reçu la clé de la remorque. • La loueuse/vient/ouvrir le local des remorques
Vous avez rendez-vous à l’agence cet après-midi. • Vous/allez/ajouter un deuxième conducteur
Je vois les frais sur mon relevé. • L’agence/vient/débiter le montant du trajet
Nos amis arrivent ce soir. • Ils/vont/choisir un véhicule à sept places
La confirmation est dans notre boîte de réception. • Nous/venons/recevoir le courriel de l’agence
La route sera enneigée demain. • Tu/vas/réserver les chaînes pour les pneus
Le casque serre trop. • Tu/viens/essayer le plus petit casque
Mon rendez-vous est à dix heures. • Je/vais/rencontrer le responsable du garage
Les vélos de location sont attachés devant la gare. • Les amis/viennent/rendre leurs vélos
La valise est trop grande pour le coffre. • Mon père/va/rabattre la banquette
Je suis déjà au comptoir de l’aéroport. • Je/viens/montrer mon passeport au loueur
Le propriétaire arrive dans cinq minutes. • Nous/allons/vérifier les feux avec lui
Votre téléphone affiche une nouvelle adresse. • Vous/venez/modifier le lieu du retour
La location se termine ce soir. • Elle/va/prolonger le contrat de deux jours
Une alerte de sécurité clignote. • Le voyant/vient/indiquer un problème de frein
Le réservoir est presque vide. • Je/vais/m’arrêter à la station-service
Le pare-brise est propre. • L’employé/vient/nettoyer le pare-brise du minibus
Vous avez prévu une pause à la gare. • Vous/allez/déposer votre passagère
Le prix réduit apparaît sur le reçu. • La société/vient/appliquer la remise de groupe
La location de ski commence samedi. • Les parents/vont/louer une voiture avec un porte-skis
Le trajet est inscrit dans ton carnet. • Tu/viens/noter la distance parcourue
Le train arrive demain à midi. • Nous/allons/chercher le véhicule près de la gare
Le client a maintenant la facture originale. • Le vendeur/vient/imprimer la facture de location
Le rendez-vous au garage est demain matin. • Les mécaniciens/vont/remplacer le rétroviseur
`)
function circulation(unit:string,rows:string[]) {
  const mix=unit==='locationAutoA2'
  return makeBank(unit,mix?'Pour une action terminée à l’instant, utilisez venir de. Pour un projet, utilisez aller au présent. Ajoutez ensuite l’infinitif.':
    'Pour dire ce qui vient de se passer, utilisez venir au présent et de ou d’ devant l’infinitif.',
    mix?'Écrivez une phrase au passé récent ou au futur proche.':'Annoncez ce qui vient de se passer en une phrase au passé récent.',
    rows.map(row=>{
      const [lieu,action]=row.split(' • ')
      const [sujet,verbe,infinitif]=action.split('/')
      const recent=verbe.startsWith('vi') || verbe.startsWith('ven')
      const venir=['viens','viens','vient','venons','venez','viennent']
      const aller=['vais','vas','va','allons','allez','vont']
      const point=recent?venir:aller
      const personne=verbe==='viens' && sujet==='Tu'?1:point.indexOf(verbe)
      const lien=/^[aàâeéèêiîoôuûœ]/i.test(infinitif)?' d’':' de'
      const prep=recent?lien:''
      const temps=recent?'À l’instant':'Action prévue'
      const fin=(prep===' d’'?'':' ')+infinitif+'.'
      const autre=point.filter(v=>v!==verbe).map(v=>v+prep)
      autre[1]=mix?(recent?aller[personne]:venir[personne]+lien):verbe+(lien===' d’'?' de':' d’')
      return task(sujet+' ['+verbe+prep+']'+fin,autre,sujet+' • '+infinitif,
        recent?'Annoncez un fait tout récent.':'Présentez le projet.',lieu+' '+temps+' • '+sujet+' • '+infinitif+'. Quelle phrase écrivez-vous ?',
        lieu+' '+temps,'Avec « '+sujet+' », écrivez « '+verbe+' ». '+
          (recent?prep===' d’'?'Devant une voyelle, de devient d’.':'Placez « de » avant l’infinitif.':'L’infinitif vient directement après le verbe aller.'))
    }),2)
}
export const mobilite=[circulation('autoA2',route),circulation('a2-l02',transports),circulation('locationAutoA2',location)]
