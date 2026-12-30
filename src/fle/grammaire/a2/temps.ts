import { forms, lines, people, series, task, vowel } from '../a1/support'

// Chaque action porte son propre complément. Les séries ne se croisent pas.
const road = lines(`
crever sur le pont|rater la sortie de Sierre|éviter un renard|découvrir une griffe sur la portière|tomber en panne
perdre le ticket du parking|trouver une place libre|recevoir une amende|casser le rétroviseur|mettre le mauvais carburant
passer la frontière|oublier les clés au garage|voir un accident|entendre un bruit bizarre|dépasser un tracteur
aider un piéton à traverser|quitter le tunnel|remarquer une fuite|bloquer la sortie du garage|toucher le trottoir en reculant
croiser une ambulance|doubler le camion|suivre une déviation|reculer dans une barrière|faire un constat
retrouver la voiture volée|déraper sur la neige|allumer les feux|freiner devant un vélo|arrêter le moteur
prendre le mauvais sens dans une rue|abîmer le coffre|perdre une plaque|rouler sur du verre|appeler la police
changer une roue|pousser la voiture en panne|monter les chaînes|signaler un danger|aider un conducteur
manquer le dernier ferry|renverser le café sur le siège|repérer un radar|constater un retard|céder le passage au bus
passer au feu orange|laisser passer un troupeau|sortir du bouchon|traverser une zone de travaux|vider la batterie
`)
const transit = lines(`
valider le billet|signaler un sac oublié|prendre le bus de nuit|attraper le dernier train|recharger la carte
descendre au mauvais arrêt|manquer le tram|récupérer un parapluie|réserver le compartiment vélo|céder une place
monter dans le train direct|changer de quai|attendre longtemps au froid|lire une annonce|obtenir un remboursement
plier la poussette|montrer un abonnement|chercher un siège libre|commander un café à bord|fermer la fenêtre
acheter une carte journalière|indiquer le chemin du métro|voir le contrôleur|entendre le signal de départ|repérer une valise seule
retrouver le groupe à la gare|passer le contrôle|choisir le tarif enfant|ouvrir la porte du wagon|ranger les skis
demander une rampe|recevoir une alerte des CFF|rejoindre le car postal|consulter les horaires|aider un voyageur perdu
traverser les voies par le passage souterrain|perdre le dernier billet|monter les bagages|accompagner une classe|tester la navette
laisser un message au chauffeur|confirmer une réservation de groupe|prendre la ligne du lac|quitter la salle d’attente|changer de zone
découvrir le bateau gratuit|retrouver un ami dans le train|demander un plan du réseau|arriver au terminus|vérifier le numéro du car
`)
const rental = lines(`
choisir un petit modèle|refuser une option|ajouter un conducteur|réserver le siège bébé|lire les conditions
remplir le réservoir|examiner les pneus|prolonger la location|payer la caution|rendre le fourgon
photographier une bosse|comparer les tarifs|montrer le permis|signer le contrat|retirer la clé du boîtier
tester les freins|charger les cartons|demander une facture|annuler la commande|chercher une borne
noter le kilométrage|brancher la voiture|appeler le dépanneur|réclamer le double des clés|prendre une assurance
vérifier la hauteur du garage|fixer le porte-vélos|vider le coffre|changer le lieu de retour|louer une remorque
régler le siège|essayer la boîte automatique|programmer le trajet|nettoyer les vitres|faire le tour du véhicule
déclarer un choc|recevoir le code de la porte|demander un véhicule adapté|contacter le service de garde|localiser la camionnette
peser les bagages|déplacer le rendez-vous|contester un supplément|prendre un abonnement de partage|répartir les frais
retrouver une carte dans le vide-poche|enlever les sangles|acheter une vignette|prévoir une pause|déposer les clés dans la boîte
`)
const search = lines(`
lire les petites annonces|répondre au propriétaire|imprimer un extrait du registre|contacter la régie|fixer une visite
calculer le loyer maximum|chercher une colocation|mettre une annonce en ligne|visiter un studio|changer de quartier
préparer le dossier|demander une attestation de salaire|envoyer les références|réserver un logement provisoire|comparer les charges
aller au service du logement|ouvrir un compte de garantie|signer le bail|vérifier la durée du contrat|remplir une demande
choisir un quartier calme|revoir les photos|rejoindre une coopérative|faire une demande d’aide|parler au concierge
demander un jardin partagé|retirer la candidature|attendre la réponse du bailleur|appeler une agence|négocier la date d’entrée
prévenir les voisins|chercher un immeuble avec ascenseur|lire le règlement|souscrire une assurance|proposer un échange
consulter la carte des bus|rencontrer les colocataires|dresser la liste des meubles|mesurer la distance au collège|photocopier le permis
préciser le nombre de pièces|joindre une lettre à la demande|refuser le rez-de-chaussée|signaler la présence du chat|rédiger un message de présentation
vérifier les frais de chauffage|annuler la visite de vendredi|retenir deux offres|réunir les documents manquants|donner une réponse demain
`)
const visit = lines(`
tester la sonnette|mesurer la chambre pour le lit|ouvrir les volets|regarder sous le lavabo|prendre des photos
visiter la cave|vérifier le chauffage|demander le prix du garage|montrer le balcon|essayer la clé de la cave
allumer la lumière du couloir|compter les prises près du bureau|inspecter les murs|écouter le bruit de la rue|lire le nom sur la boîte
regarder la vue|tester la douche|contrôler les fenêtres avant de partir|faire le tour du jardin|descendre au local à vélos
ouvrir les placards de la cuisine|parler au locataire actuel|examiner le parquet|repérer le local à poubelles|vérifier la taille du frigo
demander une deuxième visite|prendre les mesures du four|essayer l’ascenseur|chercher des traces d’humidité|noter les défauts sur la fiche
observer la lumière du matin|visiter la buanderie|indiquer la place de parc|monter au grenier|faire un dessin du salon
essayer les stores du séjour|vérifier la connexion internet|ouvrir le garage|comparer les deux chambres|chercher une place pour le bureau
regarder le plan de l’étage|faire venir un ami|mesurer la largeur de la porte|examiner les joints|demander la date des travaux
tester le débit sous la douche|compter les marches|tester la plaque de cuisson|repérer la sortie de secours|refermer la porte à clé
`)
const moving = lines(`
emballer les verres|jeter les livres|prévenir la poste|transporter le lit à pied|louer un camion
peindre le plafond|garder les vieux journaux|écrire sur les cartons|déplacer le piano sans aide|protéger les miroirs
démonter la table|bloquer l’entrée|rendre les clés|oublier le relevé du compteur|réserver le monte-meubles
débrancher le frigo|laisser les plantes dehors|vider la cave|déranger les voisins le soir|porter le canapé à deux
ranger les outils|charger les meubles fragiles en premier|nettoyer la cuisine|payer un deuxième transport|trier les habits
organiser une pause|prendre la grande armoire|changer le nom sur la porte|mélanger les vis|préparer un goûter
reboucher les trous|laisser la porte ouverte|installer les lampes|tirer les meubles sur le parquet|faire suivre le courrier
remonter les étagères|remplir les cartons à ras bord|balayer le garage|conduire de nuit|emprunter un chariot
recycler les piles|déplacer la machine sans sangles|envelopper les assiettes|oublier de dégivrer le congélateur|donner les jouets
vérifier le dernier placard|monter le buffet par la fenêtre|demander un congé|laisser le chien seul|remercier les amis
`)
function event(unit: string, actions: string[], recent: boolean) {
  const rule =
    unit === 'demenagementA2'
      ? 'Je vais faire les cartons. Pour dire non, écrivez « Je ne vais pas faire les cartons ».'
      : unit === 'locationAutoA2'
        ? 'C’est fait ? Je viens de payer. C’est prévu ? Je vais payer.'
        : recent
          ? 'Le fait est tout récent. Utilisez venir de et le verbe. Je viens de partir.'
          : 'Pour un projet, utilisez aller au présent et le verbe. Je vais partir.'
  return series(unit, rule, 'Écrivez une phrase. Respectez le moment indiqué.', actions, (action, i) => {
    const past = recent && (unit !== 'locationAutoA2' || i % 2 === 0)
    const no = unit === 'demenagementA2' && [1, 3].includes(i % 5)
    const question = unit === 'visiteA2' || (unit !== 'autoA2' && !no && i % 6 !== 0 && i % 7 === 1)
    const subject = people[i % 6]
    const [verb, b, c] = forms(
      past ? 'viens viens vient venons venez viennent' : 'vais vas va allons allez vont',
      i % 6,
    )
    const de = vowel(action) ? ' d’' : ' de '
    const before =
      question && i % 2
        ? 'Est-ce qu' + (['Il', 'Elles'].includes(subject) ? '’' : 'e ') + subject.toLowerCase()
        : subject
    const end = action + (question ? ' ?' : '.')
    const phrase = (v: string) => (no ? (vowel(v) ? 'n’' : 'ne ') + v + ' pas' : v)
    const answer = phrase(verb) + (past ? de.trimEnd() : '')
    const marked = before + ' [' + answer + ']' + (answer.endsWith('’') ? '' : ' ') + end
    const hint = past ? 'Il y a un instant' : no ? 'À éviter' : 'Projet'
    const change = past
      ? 'Utilisez « venir de ».'
      : no
        ? 'Utilisez le futur proche avec « ne … pas ».'
        : 'Utilisez le futur proche.'
    const wrong = (v: string) => phrase(v) + (past ? de.trimEnd() : '')
    const alternative =
      unit === 'locationAutoA2'
        ? past
          ? forms('vais vas va allons allez vont', i % 6)[0]
          : forms('viens viens vient venons venez viennent', i % 6)[0] + de.trimEnd()
        : wrong(c)
    return task(
      marked,
      [wrong(b), alternative],
      subject + ' • ' + action,
      change + (question ? ' Posez une question.' : ''),
      hint +
        ' • ' +
        subject.toLowerCase() +
        ' • ' +
        action +
        '. ' +
        (question ? 'Quelle question poser sur cette action ?'
          : past ? 'Comment annoncer cette action toute récente ?'
            : no ? 'Comment confirmer que cette action est exclue ?' : 'Comment annoncer ce projet ?'),
      hint,
      'Avec « ' +
        subject.toLowerCase() +
        ' », écrivez « ' +
        answer +
        ' ». ' +
        (past ? 'C’est tout récent.' : no ? 'On évite cette action.' : 'C’est prévu.'),
    )
  })
}
export const events = [
  event('autoA2', road, true),
  event('a2-l02', transit, true),
  event('locationAutoA2', rental, true),
  event('a2-l03', search, false),
  event('visiteA2', visit, false),
  event('demenagementA2', moving, false),
]
