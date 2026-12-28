import { lines, series, task, vowel } from '../a1/support'

// Forme en contexte et infinitif. Le sujet et la terminaison sont liés.
const doctor = lines(`
je/prendre/prenne/rendez-vous|tu/dire/dises/où tu as mal|il/pouvoir/puisse/entrer en fauteuil|nous/appeler/appelions/le service de garde|vous/venir/veniez/avec votre carte
elles/faire/fassent/la liste des médicaments|je/être/sois/à jeun pour la prise de sang|tu/avoir/aies/le numéro du cabinet|elle/aller/aille/à la pharmacie|nous/savoir/sachions/qui est de garde
vous/préciser/précisiez/le début des douleurs|ils/rester/restent/avec leur enfant|je/montrer/montre/mon ordonnance|tu/écrire/écrives/ton adresse|il/mettre/mette/un masque
nous/vérifier/vérifiions/le nom du médecin|vous/attendre/attendiez/votre tour|elles/partir/partent/avant la fermeture|je/pouvoir/puisse/expliquer mon allergie|tu/lire/lises/les instructions reçues par texto
elle/remplir/remplisse/la fiche|nous/trouver/trouvions/un interprète|vous/signaler/signaliez/votre fièvre|ils/chercher/cherchent/un taxi|je/recevoir/reçoive/les résultats
tu/apporter/apportes/ton carnet de santé|il/voir/voie/un spécialiste|nous/partir/partions/maintenant|vous/tenir/teniez/le bras droit|elles/comprendre/comprennent/la consigne
je/faire/fasse/contrôler ma vue|tu/prévenir/préviennes/ton employeur|elle/obtenir/obtienne/un certificat|nous/donner/donnions/notre accord|vous/décrire/décriviez/la chute
ils/être/soient/à l’heure|je/choisir/choisisse/un médecin de famille|tu/poser/poses/ta question|il/retirer/retire/sa veste|nous/organiser/organisions/le retour
vous/noter/notiez/le prochain contrôle|elles/savoir/sachent/lire le thermomètre|je/rendre/rende/les béquilles|tu/expliquer/expliques/comment tu dors|elle/prendre/prenne/sa température
nous/demander/demandions/le prix du trajet|vous/joindre/joigniez/la facture|ils/parler/parlent/au médecin|je/revenir/revienne/pour le pansement|tu/être/sois/avec un adulte
`)
const dentist = lines(`
tu/ouvrir/ouvres/la bouche|elle/faire/fasse/une radio|nous/prévoir/prévoyions/le paiement|vous/indiquer/indiquiez/la dent sensible|ils/confirmer/confirment/la date
je/venir/vienne/pour le contrôle|tu/retirer/retires/ton appareil|il/choisir/choisisse/une brosse souple|nous/être/soyons/dans la bonne salle|vous/apporter/apportiez/l’ancien devis
elles/prendre/prennent/une pause|je/savoir/sache/combien coûte la couronne|tu/mettre/mettes/tes lunettes de protection|elle/avoir/ait/le temps de poser ses questions|nous/traduire/traduisions/le formulaire
vous/signaler/signaliez/votre peur des soins|ils/pouvoir/puissent/joindre la clinique|je/aller/aille/chez le dentiste|tu/dire/dises/si ça fait mal|il/rincer/rince/le verre
nous/remplir/remplissions/le dossier|vous/apprendre/appreniez/le bon geste|elles/chercher/cherchent/un cabinet pour enfants|je/demander/demande/un autre horaire|tu/montrer/montres/la dent cassée
elle/comprendre/comprenne/le traitement|nous/prendre/prenions/le train de huit heures|vous/avoir/ayez/la carte de votre assurance|ils/lire/lisent/la lettre du dentiste|je/parler/parle/de mes gencives
tu/attendre/attendes/la fin du soin|il/faire/fasse/réparer sa prothèse|nous/comparer/comparions/deux offres|vous/écrire/écriviez/votre nom de famille|elles/accompagner/accompagnent/leur père
je/pouvoir/puisse/manger sans douleur|tu/prévenir/préviennes/le secrétariat|elle/déplacer/déplace/sa visite|nous/voir/voyions/le résultat|vous/expliquer/expliquiez/le problème à l’assistante
ils/revenir/reviennent/dans six mois|je/garder/garde/la preuve de paiement|tu/lever/lèves/la main pour une pause|il/obtenir/obtienne/une réponse écrite|nous/réserver/réservions/un créneau
vous/être/soyez/près de la fenêtre|elles/donner/donnent/leur numéro de téléphone|je/signer/signe/le devis|tu/penser/penses/à ton protège-dents|elle/recevoir/reçoive/la facture détaillée
`)
function care(unit: string, items: string[]) {
  return series(
    unit,
    'Après « il faut que », mettez le verbe au subjonctif. Il faut que tu viennes.',
    'Dites ce qui est nécessaire. Commencez par « Il faut ».',
    items,
    (row) => {
      const [who, inf, answer, end] = row.split('/')
      const start =
        'Il faut qu' + (vowel(who) ? '’' : 'e ') + (who === 'je' && vowel(answer) ? 'j’' : who + ' ')
      const source = who + ' • ' + inf + ' ' + end
      const error = answer.endsWith('s') ? answer.slice(0, -1) : answer + 's'
      return task(
        start + '[' + answer + '] ' + end + '.',
        [inf, error],
        source,
        'Commencez par « Il faut que ».',
        source + '. Quelle est la consigne ?',
        inf,
        'Après « il faut que », avec « ' + who + ' », écrivez « ' + answer + ' ».',
      )
    },
  )
}
const breakTime = lines(`
respirer lentement|boire un peu d’eau|demander une minute|nommer le problème|écouter sans couper la parole
écrire les idées|compter jusqu’à dix|relire le message|parler moins vite|regarder la personne
faire une courte marche|baisser la voix|détendre les épaules|attendre la fin de la réunion|préparer une réponse
choisir le bon moment|sortir prendre l’air|garder une distance|poser une seule question|trouver les mots justes
vérifier les faits|revenir sur la dispute|éviter les reproches|raconter la journée|décrire la peur
chercher une solution|fermer les yeux un instant|répéter la première phrase|reconnaître une erreur|ranger le téléphone
changer de sujet|reprendre des forces|expliquer le retard|prendre des notes|remercier pour l’aide
faire une pause avant le rendez-vous|lire la lettre en silence|demander un exemple|finir le travail en cours|préciser les besoins
prendre du recul|comparer les deux avis|réfléchir au ton du message|noter les questions|préparer une excuse
accepter le silence|attendre le retour du calme|dire les choses simplement|garder le contact|partager une inquiétude
`)
const quiet = lines(`
fermer la fenêtre|réserver un bureau|afficher un mot sur la porte|déplacer la rencontre|éteindre la radio
quitter le couloir|chercher un banc libre|ouvrir la petite salle|proposer une promenade|baisser la musique
choisir une table au fond|demander la clé du local|monter à la bibliothèque|isoler le coin lecture|parler en privé
trouver une salle vide|regarder le plan|sortir dans la cour|installer une chaise|prévenir les collègues
fixer une heure calme|poser un rideau|changer de place|organiser un entretien|couper le son du téléphone
réduire le bruit|prendre une pause au jardin|inviter une personne de confiance|attendre la fin des travaux|éloigner le groupe
éviter les heures de pointe|réserver une cabine|créer une zone de repos|prévoir un moment seul|déplacer les tables
reporter la visite|utiliser le casque|rejoindre le parc|libérer le salon|indiquer le chemin du foyer
obtenir un espace pour parler|mettre les enfants à l’abri du bruit|contacter la médiatrice|aller sous les arbres|garder la porte fermée
organiser une pause dehors|traverser la rue|installer un tapis|séparer les deux activités|respecter le silence
`)
function preposition(unit: string, items: string[]) {
  const starts = [
    'Je pense',
    'Tu proposes',
    'Elle cherche',
    'Nous décidons',
    'Vous pensez',
    'Ils essaient',
    'On cherche',
    'Je suggère',
    'Nous arrivons',
    'Il accepte',
    'Tu apprends',
    'Elle décide',
  ]
  return series(
    unit,
    'Regardez le premier verbe. Je pense à venir. Je décide de rester. Devant une voyelle, de devient d’.',
    'Formez la phrase. Reliez les deux verbes.',
    items,
    (action, i) => {
      const lead = starts[i % starts.length]
      const prep = i % 2 === 0 ? 'à' : vowel(action) ? 'd’' : 'de'
      const source = lead + ' • ' + action
      return task(
        lead + ' [' + prep + ']' + (prep === 'd’' ? '' : ' ') + action + '.',
        [i % 2 ? 'à' : vowel(action) ? 'd’' : 'de', 'pour'],
        source,
        'Reliez les verbes avec à ou de.',
        source + '. Comment relier les deux parties ?',
        undefined,
        'On dit « ' +
          lead.toLowerCase() +
          (i % 2 ? ' de' : ' à') +
          ' » avant un verbe.' +
          (prep === 'd’' ? ' Ici, de devient d’.' : ''),
      )
    },
  )
}
export const health = [
  care('gardeA2', doctor),
  care('a2-l15', dentist),
  preposition('pauseA2', breakTime),
  preposition('a2-l19', quiet),
]
