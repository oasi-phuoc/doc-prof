import { withoutWrittenProblemTitle } from './falc-problems'
import { isGeometryStoryProblem } from './geometry-story-problems'
import { shortProblemNormalText } from './short-problems'
import type { MathItem, ProblemTextLevel, ProblemTextPreference } from './types'

export function problemTextLevelFor(domain: string, exerciseType: string, selected?: ProblemTextPreference): ProblemTextLevel {
  if (selected === 'falc') return 'a1'
  if (domain === 'algèbre' || isGeometryStoryProblem(exerciseType)) return 'a2'
  return selected ?? 'a1'
}

export function splitWrittenProblem(prompt: string) {
  const sentences = withoutWrittenProblemTitle(prompt).trim().split(/(?<=[.!?])\s+|\n+/u).filter(Boolean)
  const firstQuestion = sentences.findIndex(sentence => sentence.endsWith('?'))
  return firstQuestion < 0
    ? { facts: sentences, questions: [] }
    : { facts: sentences.slice(0, firstQuestion), questions: sentences.slice(firstQuestion) }
}

type ReadingContext = { introduction: string; detail?: string }

const contextsByProblem: Readonly<Partial<Record<string, ReadingContext>>> = {
  'wp2-bonnets': {
    introduction: 'La classe prépare une exposition pour présenter les bonnets fabriqués par les élèves.',
    detail: 'Les bonnets sont rangés dans deux grands paniers près de l’entrée.',
  },
  'illustration-deux-cartons-a-porter': {
    introduction: 'Au moment de déplacer les fournitures, un employé charge un chariot et consulte les indications sur les cartons.',
    detail: 'Le chariot porte le numéro 7.',
  },
  'illustration-miel-pour-le-stand-du-marche': {
    introduction: 'Avant l’ouverture du marché, les personnes au stand préparent les pots que les visiteurs pourront acheter.',
    detail: 'Le stand se trouve à côté du boulanger.',
  },
  'illustration-les-croissants-du-petit-dejeuner-partage': {
    introduction: 'Yana organise un petit-déjeuner collectif et prépare les assiettes avant de commencer le service.',
    detail: 'Une carafe d’eau est aussi posée sur la table.',
  },
}

const readingContexts: readonly [context: RegExp, introduction: string, detail?: string][] = [
  [/billet|ticket|concert|théâtre|spectacle|tombola|séance|projection|musée/iu, 'Avant l’événement, les organisateurs vérifient les informations qui leur permettront de préparer l’accueil.', 'Une affiche est installée près de l’entrée.'],
  [/train|navette|voiture|fourgon|camion|véhicule|gare|car\b|bus\b|trajet|sentier|parcours|distance|étages|ascenseur/iu, 'Pour préparer le déplacement, les personnes concernées comparent les renseignements dont elles disposent.', 'Le point de rendez-vous est indiqué sur une petite affiche verte.'],
  [/banque|prix|coût|franc|chf|commande|ticket de caisse|achat|budget|monnaie|caisse|achèt|reçu/iu, 'Au moment de vérifier les dépenses, les personnes concernées consultent les indications qu’elles ont notées.', 'Le ticket est glissé dans une enveloppe bleue.'],
  [/livre|lecture|brochure|cahier|album|pages?|bandes dessinées|dictionnaire|bibliothèque|affiches?|vignettes?/iu, 'Pendant la préparation de l’activité, le matériel a été rassemblé et les informations utiles ont été relevées.', 'Les documents de suivi sont gardés dans une chemise bleue.'],
  [/pain|biscuits?|pât|cantine|croissant|repas|collation|gâteau|chocolat|praline|confiture|cuisine|jus|tomates?|salade|pommes?|poires?|sandwich|buvette/iu, 'Avant le service ou la distribution, les participants vérifient ce qu’ils ont à disposition.', 'Les serviettes sont déjà déposées au bout de la table.'],
  [/graines?|terreau|jardin|serre|fleurs?|tulipes?|plant|récolte|arbre|arrosage|tuyau/iu, 'Le groupe prépare le matériel nécessaire et consigne ses observations pour pouvoir organiser la suite du travail.', 'Les outils sont rangés près du point d’eau.'],
  [/ficelle|corde|ruban|tissu|foulards?|laine|perles?|bracelets?|colliers?|couture|fresque|peinture|mosaïque|carreaux|cadres?|cubes?|planches?|clochettes?|potier/iu, 'Pour avancer dans le travail, les personnes qui participent observent le matériel préparé et relèvent les données de la situation.', 'Le matériel de réserve est laissé sur une autre table.'],
  [/classe|écol|élèves?|ateliers?|crayons?|feutres?|craies|papier|gommettes?|feuilles?|pupitres?|cartes?/iu, 'Avant de poursuivre l’activité, le groupe rassemble ses informations sur une fiche commune.', 'Cette fiche est rangée dans une pochette jaune.'],
  [/entraînement|séquences? de danse|jeux?|sport|course|saut|fléchettes?|piste|joueurs?|ballons?|partie|score|équipe|tournoi/iu, 'Au cours de l’activité, les participants prennent le temps de faire le point sur leur progression.', 'Le matériel de rechange reste près du banc.'],
  [/carton|boîte|casiers?|sacs?|sachets?|coffret|colis|paniers?|réserves?|emballage|caisses?|stocks?/iu, 'Pendant la préparation, les participants vérifient les quantités de matériel avant de poursuivre le rangement ou la distribution.', 'La caisse de réserve est posée sur une étagère.'],
  [/robinet|bouteilles?|bacs?|fontaine|verres?|eau|liquide|bidon/iu, 'Les personnes qui s’occupent du matériel observent la situation et vérifient les quantités dont elles disposent.', 'Le matériel de nettoyage a déjà été rangé.'],
  [/présentoir|guichet|stand|vitrine|rayon|boutique|magasin/iu, 'Pour que la préparation se déroule correctement, les personnes concernées font le point sur le matériel et les quantités.', 'Le matériel de réserve est laissé dans l’arrière-boutique.'],
  [/entretien|réunion|bénévolat|horaire|personnes?|groupe|places?|salle|table|centre|accueil/iu, 'Pour organiser cette activité, les participants examinent ensemble les renseignements qu’ils ont recueillis.', 'Une personne a préparé une feuille de suivi.'],
  [/photo|pellicule|film|enregistrement|traduction|langues?|dessin/iu, 'Les personnes chargées du projet préparent leur travail et relisent leurs notes avant de continuer.', 'Le reste du matériel est rangé dans une pochette.'],
]

const generalContext = 'Les personnes concernées reprennent leurs notes pour expliquer la situation et vérifier les informations dont elles disposent.'

function contextFor(item: MathItem, facts: string[]) {
  const id = item.problemTemplateId
  if (id && Object.hasOwn(contextsByProblem, id)) return contextsByProblem[id]!
  const context = readingContexts.find(([pattern]) => pattern.test(facts.join(' ')))
  if (!context) return { introduction: generalContext }
  const [, introduction, detail] = context
  // A stable part of the bank includes a secondary detail so the data selection varies by problem.
  const last = id?.charCodeAt(id.length - 1) ?? 1
  return { introduction, detail: last % 3 === 0 ? detail : undefined }
}

export function problemReadingText(item: MathItem, level: ProblemTextLevel) {
  const { facts, questions } = splitWrittenProblem(item.prompt ?? '')
  if (level === 'a1' || !facts.length) return { text: facts.join('\n'), question: questions.join('\n') }
  if (item.shortProblem) return { text: shortProblemNormalText(item) ?? facts.join(' '), question: questions.join(' ') }
  const order = item.menuPrices && /^Commande de Camille\s*:\s*(.+) × (\d+) et (.+) × (\d+)\.$/u.exec(facts[0] ?? '')
  if (order) {
    const [, first, firstCount, second, secondCount] = order
    const text = [`Camille choisit deux articles du menu. Pour « ${first} », elle en prend ${firstCount}. Pour « ${second} », elle en prend ${secondCount}.`,
      ...facts.slice(1)].join(' ')
    return { text, question: questions.join(' ') }
  }
  const { introduction, detail } = contextFor(item, facts)
  const text = [introduction, ...facts, detail].filter(Boolean).join(' ')
  return { text, question: questions.join(' ') }
}
