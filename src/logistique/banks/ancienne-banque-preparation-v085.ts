import type { LogistiqueUnit } from '../approved-banks'
import { formatsBanqueHistorique } from './ancienne-banque-formats'

const { calcul, classement, question } = formatsBanqueHistorique('v085')

type Formulation = [reference: number, module: string, normal: string, falc: string, answer: string]
const questions: Formulation[] = [
  [682, '405', 'Donnez trois moyens de réduire la sollicitation du dos lors de la préparation de commandes.',
    'Vous préparez des commandes avec des colis lourds. Quelles trois mesures réduisent l’effort pour votre dos ?',
    'Employer une aide mécanique adaptée, régler la hauteur de travail et organiser les prises pour limiter la manutention au sol, les trajets et les torsions. Suivre la technique prévue et la formation.'],
  [683, '601', 'Décrivez quatre phases du flux de préparation suivi par une personne qui se rend aux articles.',
    'Vous commencez une commande et vous devez marcher jusqu’aux articles. Nommez quatre étapes jusqu’à la remise de la commande.',
    'Organiser le départ, se déplacer jusqu’aux emplacements, prélever les unités, puis remettre les articles regroupés au poste ou à la zone de sortie prévue.'],
  [684, '601', 'Décrivez le Pick-and-Pack et indiquez les conditions nécessaires pour privilégier ce mode de préparation.',
    'Vous placez les articles directement dans le colis d’envoi. Quel est le nom de cette méthode ? Quelles conditions la rendent possible ?',
    'Prélever directement dans l’emballage d’expédition. Choisir un colis adapté, prévoir les protections et vérifier le contenu et l’étiquette. Le conditionnement doit pouvoir être effectué pendant la préparation.'],
  [685, '611', 'Quelles opérations font partie du temps d’organisation avant le parcours ? Donnez deux exemples.',
    'Avant d’aller chercher les articles, que préparez-vous ? Donnez deux exemples.',
    'Réunir et ordonner les bons de prélèvement. Préparer les bacs, cartons ou autres contenants nécessaires.'],
  [686, '611', 'Citez trois mesures pour réduire le temps d’organisation des tournées de préparation.',
    'Comment pouvez-vous commencer la tournée plus vite, sans perdre les informations utiles ? Donnez trois mesures.',
    'Présenter une liste lisible et prête à l’emploi, placer les contenants nécessaires au point de départ et organiser le poste de manière à limiter les allers-retours.'],
  [687, '611', 'Proposez quatre leviers pour réduire les déplacements dans la préparation de commandes.',
    'Vous marchez longtemps entre les produits. Donnez quatre idées pour réduire les trajets.',
    'Optimiser l’ordre des emplacements, rapprocher les références à forte rotation, regrouper les parcours des commandes compatibles et répartir les opérations par zones avec consolidation.'],
  [688, '611', 'Où commence et où s’arrête le temps de prélèvement dans cette mesure ?',
    'Vous prenez un article sur l’étagère et vous le mettez dans un bac. Quel moment marque le début ? Quel moment marque la fin ?',
    'Le temps de prélèvement comprend ici la prise de l’article à son emplacement et se termine à sa dépose dans le contenant.'],
  [689, '611', 'Citez quatre activités annexes nécessaires qui sont mesurées à part du déplacement et du prélèvement proprement dit.',
    'Pendant la tournée, certaines tâches aident à bien préparer la commande. Donnez quatre exemples de tâches autres que marcher et prendre un article.',
    'Par exemple repérer une case, contrôler une référence, compter des unités et apposer une étiquette. Le cours les regroupe sous « temps mort » ou temps annexe, selon le périmètre retenu.'],
  [690, '611', 'Citez trois causes d’attentes évitables dans le parcours de préparation.',
    'Vous êtes prêt à poursuivre, mais vous devez attendre. Donnez trois causes d’attente que l’on peut réduire en organisant le travail.',
    'Par exemple un réapprovisionnement tardif, l’absence d’un équipement prévu ou une information de commande manquante.'],
  [691, '611', 'Quelles mesures réduisent les interruptions évitables tout en préservant les contrôles et les pauses prévues ?',
    'Le travail est souvent arrêté par des problèmes au dépôt. Donnez trois façons d’éviter ces arrêts.',
    'Anticiper le réapprovisionnement, réserver les moyens nécessaires et transmettre les consignes complètes avant le départ. Maintenir les pauses et les vérifications de sécurité.'],
  [692, '611', 'Citez trois moyens d’accélérer les opérations annexes sans dégrader la fiabilité du prélèvement.',
    'Pendant la tournée, vous cherchez, comptez et vérifiez. Donnez trois façons de rendre ces tâches plus rapides en gardant le contrôle.',
    'Marquer clairement les emplacements, afficher des consignes fiables et employer un moyen de comptage adapté ou des unités de prélèvement normalisées.'],
]

function scene(reference: number, alt: string, normal: string, falc: string, answer: string) {
  return question(reference, '611', normal, falc, answer, {
    photoTask: { presentation: 'decrire-photo', lines: 2, image: {
      src: `/assets/logistique/600/611/commun/log-611-temps-${reference}-photo-v085.webp`,
      alt, caption: '', width: 180, placement: 'droite', visibility: 'both',
    } },
  })
}

const temps = [
  ['Répartir les tournées au début de la journée', 'Organisation'],
  ['Attendre un réapprovisionnement en retard', 'Attente évitable'],
  ['Aller au regroupement avec un bac plein', 'Déplacement'],
  ['Prendre la pièce et la placer dans le bac', 'Prélèvement'],
  ['Marcher vers le premier emplacement', 'Déplacement'],
  ['Chercher le code de la case', 'Opération annexe'],
  ['Lire le bon au poste avant le départ', 'Organisation'],
  ['Attendre parce que la consigne manque', 'Attente évitable'],
  ['Rassembler les bacs vides avant le départ', 'Organisation'],
  ['Aller déposer le premier bac plein', 'Déplacement'],
  ['Attendre un chariot promis', 'Attente évitable'],
  ['Étiqueter un carton pendant la tournée', 'Opération annexe'],
  ['Compter des pièces avec une balance compteuse', 'Opération annexe'],
]
const choixTemps = 'Organisation, déplacement, prélèvement, opération annexe ou attente évitable.'

export const ancienneBanquePreparationV085: LogistiqueUnit[] = [
  ...questions.map(([ref, module, normal, falc, answer]) => question(ref, module, normal, falc, answer)),
  question(679, '611', `Classez chaque activité selon le temps partiel mesuré. Choix : ${choixTemps}`,
    `Lisez les activités. Pour chacune, utilisez un de ces cinq mots ou groupes de mots : ${choixTemps}`,
    'Les catégories figurent en face des activités dans le corrigé.', {
      table: { presentation: 'tableau-donnees', headers: ['Activité observée', 'Catégorie'], rows: temps.map(([activite, categorie]) => [activite!, { answer: categorie! }]) },
    }),
  calcul(680, '611', 'Une équipe de 15 personnes prépare chacune 312 positions par jour, 6 jours par semaine. Chaque poste dure 8,5 h et le prélèvement représente 13 % du temps. Calculez les quatre résultats du tableau.',
    '15 personnes préparent chacune 312 lignes par jour, pendant 6 jours. Chaque journée dure 8,5 h. Le prélèvement prend 13 % de ce temps. Complétez le tableau.',
    '8,5 × 0,13 × 15 = 16,575 h/jour.',
    '16,575 h = 16 h 34 min 30 s.', {
      presentation: 'tableau-donnees',
      headers: ['Mesure demandée', 'Résultat'],
      rows: [
        ['Positions de l’équipe par jour', { answer: '4 680 positions' }],
        ['Positions de l’équipe sur six jours', { answer: '28 080 positions' }],
        ['Prélèvement par personne et par jour', { answer: '66,3 min' }],
        ['Prélèvement cumulé de l’équipe par jour', { answer: '16,575 h' }],
      ],
    }),
  classement(681, '601', 'Description', 'Nommez le mode de préparation, de prélèvement ou de transfert dans chaque situation.',
    'Lisez chaque situation. Écrivez le nom de la méthode utilisée.', [
      ['La personne va vers l’article', 'Préparation statique.'],
      ['L’article arrive au poste', 'Préparation dynamique.'],
      ['Une personne retire et dépose les pièces', 'Prélèvement manuel.'],
      ['Un appareil retire et dépose les pièces', 'Prélèvement automatique.'],
      ['Les lots sont remis au même point de collecte', 'Transfert centralisé.'],
      ['Chaque zone a son point de remise', 'Transfert décentralisé.'],
    ]),
  scene(693, 'Une personne compare les informations d’un document et de cartons au poste.',
    'Classez le contrôle d’étiquette représenté et justifiez sa place dans le chronométrage.',
    'La personne vérifie le carton et la liste. Dans quelle catégorie de temps mettez-vous ce contrôle ? Pourquoi ?',
    'Opération annexe, appelée temps mort dans le cours. Le contrôle est nécessaire à la qualité du prélèvement.'),
  scene(694, 'Une personne prend un carton qui se trouve sur l’étagère.',
    'Nommez le temps partiel lié à cette manipulation et précisez son terme.',
    'La personne prend le carton. Quel temps mesure-t-on jusqu’à la dépose dans son bac ?',
    'Le temps de prélèvement. Il va de la prise de l’article à sa mise dans le contenant de préparation.'),
  scene(695, 'Une personne pousse un chariot chargé et suit la flèche le long des emplacements.',
    'Quel temps partiel mesure le trajet illustré entre des emplacements ?',
    'La personne avance avec son chariot. Comment s’appelle le temps qu’elle passe à aller vers la prochaine place ?',
    'Le temps de déplacement. Il correspond au trajet entre les lieux utiles à la préparation.'),
  scene(696, 'Une personne rassemble des bacs vides et lit la liste avant de quitter le poste.',
    'Classez la préparation des contenants et de la liste avant le parcours.',
    'La personne prépare des bacs et la liste de la commande avant de partir. Quel temps mesure-t-on ?',
    'Le temps d’organisation. La personne prépare les informations et les contenants nécessaires au départ.'),
  scene(697, 'La personne attend devant un rayon vide. Une horloge est visible.',
    'Quel temps non productif mesure l’attente d’un réapprovisionnement absent ? Donnez une cause possible.',
    'Le rayon est vide et la personne attend le réapprovisionnement. Quel type de temps mesure-t-on ? Donnez une raison possible du retard.',
    'Une attente évitable si le réapprovisionnement peut être organisé en amont. Par exemple, le seuil de réapprovisionnement de la case a été transmis trop tard.'),
]
