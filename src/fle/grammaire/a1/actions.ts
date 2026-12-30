import { lines, series, task, cap, forms, people, person } from './support'

// Infinitif, forme avec tu, forme avec vous. Les compléments font partie de la situation.
const endings: Record<string, string> = {
  salir: 'salis salissez',
  prendre: 'prends prenez',
  mettre: 'mets mettez',
  ouvrir: 'ouvre ouvrez',
  faire: 'fais faites',
  lire: 'lis lisez',
  écrire: 'écris écrivez',
  dire: 'dis dites',
  suivre: 'suis suivez',
  tenir: 'tiens tenez',
  sortir: 'sors sortez',
  éteindre: 'éteins éteignez',
  laisser: 'laisse laissez',
  remplir: 'remplis remplissez',
  attendre: 'attends attendez',
  aller: 'va allez',
  choisir: 'choisis choisissez',
  rendre: 'rends rendez',
  partir: 'pars partez',
  courir: 'cours courez',
  venir: 'viens venez',
  finir: 'finis finissez',
  descendre: 'descends descendez',
  conduire: 'conduis conduisez',
  boire: 'bois buvez',
  interdire: 'interdis interdisez',
  vendre: 'vends vendez',
  nourrir: 'nourris nourrissez',
  nettoyer: 'nettoie nettoyez',
  jeter: 'jette jetez',
  appeler: 'appelle appelez',
  envoyer: 'envoie envoyez',
  acheter: 'achète achetez',
  essuyer: 'essuie essuyez',
  fermer: 'ferme fermez',
  lever: 'lève levez',
  traduire: 'traduis traduisez',
  rejoindre: 'rejoins rejoignez',
  offrir: 'offre offrez',
  découvrir: 'découvre découvrez',
  protéger: 'protège protégez',
  ramener: 'ramène ramenez',
  relire: 'relis relisez',
  prévenir: 'préviens prévenez',
  longer: 'longe longez',
  traverser: 'traverse traversez',
  répondre: 'réponds répondez',
  retourner: 'retourne retournez',
}
function verbs(text: string) {
  const [inf, ...rest] = text.split(' ')
  const stem = inf.slice(0, -2)
  if (!endings[inf] && !inf.endsWith('er')) throw Error('Impératif • ' + inf)
  const [tu, vous] = (endings[inf] ?? stem + 'e ' + stem + 'ez').split(' ')
  return { inf, tu, vous, tail: rest.join(' ') }
}
function order(text: string, plural: boolean) {
  const { inf, tu, vous, tail } = verbs(text)
  const [a, b] = plural ? [vous, tu] : [tu, vous]
  const who = plural ? 'au groupe' : 'à ton ami'
  return task(
    '[' + cap(a) + '] ' + tail + ' !',
    [cap(b), cap(inf)],
    cap(b) + ' ' + tail + ' !',
    'Donnez la consigne ' + who + '.',
    'Il faut ' + text + '. Que dis-tu ' + who + ' ?',
    (plural ? 'Vous' : 'Tu') + ' • ' + inf,
    'Pour parler ' + who + ', dites « ' + a + ' ».',
  )
}

const classroom = lines(`
ouvrir le livre|lire le titre|lever la main|écrire la date|montrer le tableau
écouter la question|attendre la pause|remplir la ligne|souligner le verbe|compter les points
observer la photo|donner un exemple|prendre un crayon|comparer les réponses|répondre au message
fermer la trousse|couper le papier|choisir une image|faire le calcul|tourner la page
dire le mot lentement|traduire la consigne|classer les cartes|tracer une flèche|noter le devoir
mettre une croix|lancer la vidéo|ajouter une phrase|rendre le cahier|dessiner un plan
corriger le texte|signer la feuille|nommer les objets|regarder la carte|poser une question
chercher la différence|garder une copie|effacer la ligne du haut|envoyer le document|changer de place
coller la fiche|ranger la règle|éteindre la tablette|parler moins fort|travailler en groupe
cocher la case|finir le dessin|distribuer les feuilles|entourer le nom|relire le dialogue`)
const building = lines(`
ouvrir le portail|prendre les escaliers|laisser le passage libre|ranger les vélos|fermer la porte de la cave
lire la nouvelle affiche|nettoyer le filtre|vider la boîte aux lettres|mettre le nom sur la porte|appeler la régie
respecter les horaires|garder le reçu|sortir les poubelles|changer la lampe|vérifier le numéro
descendre au garage|couper la musique|tenir la rampe|trier les déchets|rendre la clé
utiliser le parking|prévenir le concierge|éteindre le four|déposer les cartons|attendre la cabine
signer le contrat|faire le ménage|arroser les plantes|balayer la terrasse|noter la date du départ
aider la nouvelle famille|déplacer la voiture|installer la table|réserver la machine|poser le tapis
aérer la cuisine|enlever les chaussures|essuyer les pieds|signaler une fuite|laver le sol
protéger le parquet|monter au dernier étage|libérer la place|payer le loyer|plier les cartons de la cave
débrancher la prise|porter le colis|coller une étiquette|vérifier la fenêtre|ramasser les feuilles`)
const banned = lines(`
bloquer la porte|prendre le courrier du voisin|courir dans le couloir|laisser les sacs ici|jouer dans le garage
ouvrir le local privé|faire du bruit la nuit|jeter du verre ici|garder la clé commune|mettre des pots sur le bord
fumer dans le hall|salir les murs|fermer le passage|vendre des objets ici|utiliser le gril sur le balcon
laver le vélo dans le hall|entrer sans prévenir|déplacer les poubelles|marcher sur les fleurs|poser le linge ici
couper les arbres|laisser le robinet ouvert|dessiner sur la porte|monter sur le toit|garer la voiture sur le trottoir
allumer un feu|toucher le tableau électrique|manger dans la piscine|changer la serrure|secouer les tapis par la fenêtre
crier dans la cour|laisser le chien seul ici|prendre le dernier chariot|oublier la lumière|ranger les outils dehors
nourrir les pigeons|coller des affiches ici|occuper deux places|utiliser la perceuse le dimanche|arracher les plantes
cacher la sortie|déposer les meubles ici|rentrer avec des patins|sonner après minuit|prendre cet ascenseur en cas de feu
nettoyer avec ce produit|enlever la barrière|abîmer la pelouse|monter dans la cabine pleine|bloquer le portail du garage`)
const pets = lines(`
nourrir le lapin|sortir le chien|brosser le chat|remplir le bol|changer l’eau
ouvrir la cage|attacher la laisse|fermer le portail|ramasser les poils|nettoyer le panier
appeler le vétérinaire|donner du foin|mettre le collier|laver la gamelle|tenir le cheval
regarder les poissons|acheter des graines|laisser dormir le chiot|préparer la caisse|lire le carnet
peser le chaton|chercher la tortue|enlever la boue|ranger les croquettes|prendre un sac
caresser le poney|observer les oiseaux|choisir un jouet|ramener le chien|séparer les chats
vider le bac|protéger les pattes|garder le lapin au frais|jouer avec le chiot|visiter le refuge
vérifier la clôture|suivre le sentier|prévenir la voisine|porter la caisse du chat|montrer la photo du chat
poser une couverture|respecter la distance|écrire le nom du chien|attendre le maître|faire une pause avec le chien
installer le coussin|lancer la balle|marcher au pas|essuyer les pattes|noter le numéro du refuge`)
const roads = lines(`
traverser au feu|prendre la deuxième rue|tourner à gauche|suivre la ligne jaune|passer derrière la gare
descendre du bus|aller au pont|longer le mur|monter les marches|attendre le tram
continuer tout droit|suivre la rivière|traverser la place|rejoindre le groupe|entrer par le jardin
chercher la pharmacie|prendre le passage sous la voie|marcher vers la tour|regarder le panneau|tourner après la banque
sortir côté lac|couper par le parc|aller jusqu’au rond-point|demander le chemin|partir du centre
monter dans le car|changer de train|traverser sur les bandes jaunes|suivre les flèches rouges|faire demi-tour
prendre la route du col|rester sur le trottoir|lire le plan du quartier|viser la porte verte|laisser le musée à droite
éviter le tunnel|rejoindre le quai trois|passer sous le pont|entrer dans la cour|attendre devant la poste
marcher sur le chemin piéton|quitter la piste cyclable|descendre à la mairie|choisir la sortie nord|suivre le chemin du lac
repérer la fontaine|contourner le chantier|prendre le petit escalier|retourner au départ|appeler un taxi`)

export function conjugate(form: string, inf: string, tail: string, i: number, cue?: string) {
  const p = i % 6
  const [a, b, c] = forms(form, p)
  const target = person(p, a).replace(new RegExp(a + '$'), '[' + a + ']') + ' ' + tail + '.'
  const subject = people[p]
  return task(
    target,
    [b, c],
    subject + ' • ' + inf + ' ' + tail,
    'Mettez « ' + inf + ' » au présent.',
    cue ?? 'Action • ' + inf + ' ' + tail + '. Que dis-tu avec « ' + subject.toLowerCase() + ' » ?',
    inf,
    'Avec « ' + subject.toLowerCase() + ' », écrivez « ' + a + ' ».',
  )
}
const repairs = lines(`
régler la température|réparer le lave-linge|changer le joint|vérifier le chauffage|installer la cuisinière
remettre le courant|enlever le calcaire|débloquer la fenêtre|tester la sonnette|vider le chauffe-eau
nettoyer le filtre|déplacer le congélateur|faire un devis|monter un meuble|brancher le four
fixer une étagère|chercher la fuite|remplacer une prise|peindre la porte|mesurer la vitre
changer la serrure|poser un robinet|contrôler le compteur|réparer la hotte|installer le réseau
faire une clé|isoler le toit|poser le carrelage|régler les stores|ouvrir la cave
déboucher la douche|lire le compteur|réparer le portail|couper l’eau|nettoyer la cheminée
essayer la machine|livrer le frigo|remplacer le tuyau|vérifier la chaudière|réparer l’aspirateur
voir les dégâts|poser une lampe|tester la connexion|réparer le volet|remplacer le câble du modem
laver le mur|enlever le vieux radiateur|protéger le sol|réparer les marches|remettre la poignée`)
const incident = lines(`
rendez-vous pour la fuite|une photo du mur|le numéro de la régie|un seau pour l’eau|les mesures du store
un outil dans la cave|le manuel du four|la clé de secours|un jour de congé pour les travaux|la panne au sérieux
une lampe de poche|un autre câble|le bus pendant la réparation|un chiffon sec|des nouvelles du dépannage
un deuxième avis|le temps de lire la notice|le devis le moins cher|un tournevis plat|le modèle en photo
la facture pour la régie|un escabeau stable|la référence du joint|le message du concierge|la température de la chambre
une pile neuve|un taxi avec les outils|la garantie dans le tiroir|le relais du voisin|une éponge pour le sol
une copie du contrat|des notes sur les dégâts|la perceuse de l’atelier|le bon fusible|le premier créneau libre
un mètre pour la porte|une vidéo du bruit|la commande de pièces|des gants pour le verre|la voiture de service
le nom du technicien|une boîte pour les vis|une rallonge électrique|la première sortie à droite|la liste des pannes
un balai pour les débris|la pièce cassée comme exemple|un radiateur de secours|la mauvaise télécommande|une décision sur les frais`)

export const instructions = [
  series(
    'a1-l06',
    'Vous dites « Entre ». Avec vous, dites « Entrez ». Ne mettez pas le mot vous.',
    'Donnez une consigne aux habitants.',
    building,
    (s) => order(s, true),
  ),
  series(
    'animaux',
    'À un ami, dites « Donne ». Au groupe, dites « Donnez ».',
    'Donnez une consigne pour un animal.',
    pets,
    (s, i) => order(s, !!(i % 2)),
  ),
  series(
    'vieClasse',
    'À un élève, dites « Lis ». À la classe, dites « Lisez ».',
    'Donnez une consigne à la classe.',
    classroom,
    (s) => order(s, true),
  ),
  series(
    'itineraire',
    'Dites « Tourne » à un ami. Dites « Tournez » à plusieurs personnes.',
    'Expliquez le chemin.',
    roads,
    (s, i) => order(s, i % 2 === 0),
  ),
  series(
    'voisinage',
    'Pour interdire, mettez ne ou n’ avant le verbe. Mettez pas après. Exemple • Ne criez pas !',
    'Dites ce qui est interdit.',
    banned,
    (s) => {
      const { vous, tail, inf } = verbs(s)
      const ne = /^[aeioué]/.test(vous) ? 'N’' : 'Ne '
      return task(
        '[' + ne + vous + ' pas] ' + tail + ' !',
        [cap(vous) + ' ne pas', 'Ne pas ' + vous],
        cap(vous) + ' ' + tail + ' !',
        'Dites le contraire avec ne et pas.',
        'Règlement • ' + inf + ' ' + tail + ' est interdit. Que dis-tu au groupe ?',
      )
    },
  ),
  series(
    'a1-l05',
    'Je peux ouvrir. Nous pouvons ouvrir. Après pouvoir, gardez le deuxième verbe à l’infinitif.',
    'Expliquez ce que vous pouvez faire à la maison.',
    repairs,
    (s, i) => conjugate('peux peux peut pouvons pouvez peuvent', 'pouvoir', s, i),
  ),
  series(
    'reparateurs',
    'Il vient changer une prise. Ils viennent changer une prise.',
    'Dites qui vient pour la réparation.',
    repairs,
    (s, i) => conjugate('viens viens vient venons venez viennent', 'venir', s, i + 2),
  ),
  series(
    'pannes',
    'Je prends une photo. Nous prenons des notes.',
    'Dites ce que vous prenez quand il y a un problème.',
    incident,
    (s, i) => conjugate('prends prends prend prenons prenez prennent', 'prendre', s, i),
  ),
]
export const classOrders = classroom
export const routes = roads
