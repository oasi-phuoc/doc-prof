import type { LogistiqueDocumentQuestion } from '../tables'
import { etapeEvaluee, questionEvaluee } from './ancienne-banque-formats'
import { rediger, selectionner } from './ancienne-banque-formats-v098'
import { activite, juger, formats, notions } from './ancienne-banque-formats-v100'

const qualite = notions('309')
const stock = notions('310')
const client = notions('209')
const achats = notions('302')

type Regime = 'Approfondi' | 'Normal' | 'Sommaire'
type Prelevement = [Regime, number, '0,65' | '1,50' | '2,50', number]
type LignePlan = [Regime, string, Prelevement[2], number, number]
const planSimple: LignePlan[] = [
  ['Approfondi', '501–800', '1,50', 75, 2],
  ['Normal', '181–300', '2,50', 35, 1],
  ['Sommaire', '301–500', '0,65', 15, 1],
  ['Sommaire', '1 301–3 200', '2,50', 30, 4],
  ['Approfondi', '801–1 300', '0,65', 110, 1],
  ['Normal', '301–500', '1,50', 50, 2],
  ['Normal', '66–110', '0,65', 25, 0],
  ['Sommaire', '801–1 300', '1,50', 22, 2],
  ['Approfondi', '801–1 300', '2,50', 110, 4],
  ['Approfondi', '801–1 300', '1,50', 110, 3],
  ['Sommaire', '301–500', '2,50', 10, 2],
  ['Normal', '1 301–3 200', '0,65', 150, 3],
]

const lotsA: Prelevement[] = [['Approfondi', 550, '1,50', 3], ['Normal', 295, '2,50', 1], ['Sommaire', 445, '0,65', 2]]
const lotsB: Prelevement[] = [['Sommaire', 2580, '2,50', 4], ['Approfondi', 895, '0,65', 1], ['Normal', 395, '1,50', 3]]
const lotsC: Prelevement[] = [['Normal', 106, '0,65', 1], ['Sommaire', 966, '1,50', 2], ['Approfondi', 1106, '2,50', 2]]
const lotsD: Prelevement[] = [['Approfondi', 1227, '1,50', 4], ['Sommaire', 348, '2,50', 2], ['Normal', 2548, '0,65', 2]]

function planPour([regime, taille, nqa]: Prelevement) {
  const entree = planSimple.find(([type, plage, niveau]) => {
    const [min, max] = plage.replaceAll(' ', '').split('–').map(Number)
    return type === regime && niveau === nqa && min <= taille && taille <= max
  })
  if (!entree) throw new Error(`Seuil manquant pour ${regime}, ${taille}, ${nqa}`)
  return entree
}

function extraitDuPlan(lots: Prelevement[]) {
  return lots.map(planPour).map(([type, plage, niveau, taille, seuil]) =>
    `${type} · ${plage} · ${niveau} → n ${taille}, Ac ${seuil}`).join('\n')
}

function decisionsSimples(lots: Prelevement[]): [string, string][] {
  return lots.map((lot) => {
    const [type, quantite, niveau, defauts] = lot
    const [, , , taille, seuil] = planPour(lot)
    return [`${type} · ${quantite} · ${niveau} · ${defauts}`, `${taille} · ${defauts <= seuil ? 'Accepté' : 'Refusé'}`]
  })
}

function controleSimple(ref: number, lots: Prelevement[]) {
  const plan = extraitDuPlan(lots)
  return questionEvaluee(formats.classement(ref, '309', 'Type · lot · NQA · non-conformes',
    `Indiquez n et la décision. Ac = maximum admis.\n${plan}`,
    `Donnez le nombre à contrôler (n) et la décision. Ac = maximum accepté.\n${plan}`,
    decisionsSimples(lots)), 'appliquer', [3, 'la lecture du plan, 0,5 point par effectif et par décision'])
}

const premiereSerie = [1, 0, 1, 1, 0]
const deuxiemeSerie = [0, 1, 1, 2, 0]
const troisiemeSerie = [0, 0, 3, 1, 0]
const quatriemeSerie = [1, 0, 2, 0, 0]
const accepter = [-1, 0, 1, 2, 3]
const refuser = [2, 2, 3, 4, 5]
const figurePlan = {
  src: '/assets/logistique/300/309/commun/log-309-plan-sondage-cumul-schema-v100.webp',
  alt: 'À 30, 60, 90, 120 et 150 pièces, accepter au plus à −, 0, 1, 2, 3 pièces non conformes. Refuser dès 2, 2, 3, 4, 5 pièces. Entre les seuils, continuer.',
  caption: '',
}
const modeEmploi = 'Seuils d’acceptation par étape : aucun, puis 0 / 1 / 2 / 3. Seuils de refus : 2 / 2 / 3 / 4 / 5.'
const deroulement = (serie: number[]) => serie.join(' / ')

function decisionSequentielle(serie: number[]) {
  let cumul = 0
  const controles: string[] = []
  for (const [i, defauts] of serie.entries()) {
    cumul += defauts
    controles.push(`${30 * (i + 1)} pièces → ${cumul} non conforme(s)`)
    const verdict = cumul <= accepter[i] ? 'accepté' : cumul >= refuser[i] ? 'refusé' : undefined
    if (verdict) return { calculation: controles.join(' · '), answer: `Lot ${verdict} après ${30 * (i + 1)} pièces contrôlées.` }
  }
  return { calculation: controles.join(' · '), answer: 'Le plan ne permet pas de décider. Appliquer la consigne prévue pour ce cas.' }
}

function controleSequentiel(ref: number, serie: number[]) {
  const { calculation, answer } = decisionSequentielle(serie)
  return qualite.calculer(ref,
    `À chaque prélèvement de 30 pièces, cumulez les non-conformes et arrêtez au premier seuil atteint. Décomptes successifs : ${deroulement(serie)}. ${modeEmploi}`,
    `Les groupes de 30 pièces contiennent ces nombres de pièces avec un défaut : ${deroulement(serie)}. Additionnez-les au fur et à mesure. Arrêtez dès que le plan dit « accepté » ou « refusé ». ${modeEmploi}`,
    calculation, answer, [1, 'cumuls successifs jusqu’au seuil'], [1, 'décision et nombre de pièces au moment de l’arrêt'])
}

function etapeSequentielle(serie: number[], normal: string, falc: string, avecPlan = false): LogistiqueDocumentQuestion {
  const { calculation, answer } = decisionSequentielle(serie)
  return { ...etapeEvaluee('appliquer',
    `${normal} Décomptes par groupe de 30 : ${deroulement(serie)}. Calculez les cumuls et décidez au premier seuil atteint.`,
    `${falc} Les groupes de 30 ont ${deroulement(serie)} défauts. Additionnez ces nombres. Quand pouvez-vous décider ?`,
    answer, [1, 'cumuls jusqu’au seuil'], [1, 'décision et effectif au moment de l’arrêt']),
    kind: 'calcul', calculation, ...(avecPlan && { figure: figurePlan }) }
}

export const casControleLotsV100 = activite(1953, '309', 'controle-de-lots', 'Contrôler les arrivages du dépôt',
  'Contrôlez deux lots par prélèvements successifs, puis trois lots par prélèvement simple.',
  'Contrôlez deux lots par groupes de 30 pièces. Pour les trois autres lots, prenez un seul groupe par lot.',
  ['Prélèvements successifs', 'Échantillons simples'],
  [['Deux lots', 'Trois lots']], [
    selectionner('appliquer', 'Quelle donnée notez-vous avant le prélèvement pour garder la trace de son origine ?',
      'Vous allez prélever des pièces. Que notez-vous pour retrouver d’où elles viennent ?',
      'Le numéro du lot.', ['Le prix de vente.', 'Le numéro du quai voisin.']),
    etapeSequentielle(premiereSerie, 'Traitez le premier lot en utilisant le plan ci-dessous.', 'Contrôlez le premier lot avec le tableau ci-dessous.', true),
    etapeSequentielle(quatriemeSerie, 'Appliquez le même plan au deuxième lot.', 'Utilisez le même plan pour le deuxième lot.'),
    ...lotsB.map((lot) => {
      const [type, quantite, , defauts] = lot
      const [, , , taille, seuil] = planPour(lot)
      const accepte = defauts <= seuil
      return rediger('appliquer', 3, `${type}, lot de ${quantite}. Sur ${taille} pièces contrôlées, ${defauts} sont non conformes. Ac = ${seuil}. Décidez et justifiez.`,
        `${type}. Vous trouvez ${defauts} pièces avec un défaut sur ${taille}. Le plan permet au plus ${seuil} pièces avec un défaut. Décidez et expliquez.`,
        `Lot ${accepte ? 'accepté' : 'refusé'}. ${defauts} ${accepte ? '≤' : '>'} Ac = ${seuil}.`,
        [1, 'comparaison avec le seuil Ac'], [1, 'décision correcte'])
    }),
    selectionner('appliquer', 'Quel statut appliquez-vous à un lot refusé en attendant la décision du service qualité ?',
      'Le lot est refusé. Que faites-vous pendant que vous attendez la décision du service qualité ?', 'Bloquer le lot',
      ['Le rendre disponible pour les commandes', 'L’expédier immédiatement']),
  ])

const secteurs = ['Agroalimentaire', 'Industrie pharmaceutique', 'Aéronautique']
const raisons = ['Nouveau fournisseur ou nouveau produit', 'Défauts répétés lors de livraisons précédentes',
  'Risque important pour la sécurité ou la conformité', 'Conséquences élevées en cas de défaut non détecté']
const pratiques = ['Compter une partie de la livraison', 'Examiner une unité ouverte au hasard', 'Peser quelques unités', 'Vérifier la partie masquée d’une palette']
const methodes = ['Contrôle complet', 'Contrôle par échantillonnage', 'Contrôle fonctionnel']

export const qualiteV100 = [
  qualite.lister(1840, 'Citez deux secteurs qui utilisent couramment l’échantillonnage pour vérifier la qualité.',
    'Donnez deux secteurs où l’on contrôle souvent une partie d’un lot.', secteurs.slice(0, 2), { note: '0,5 point par secteur pertinent. Accepter aussi l’aéronautique.' }),
  juger(1841, '309', 'Cochez les propositions exactes sur le contrôle qualité à la réception.',
    'Lisez les phrases sur le contrôle qualité à la réception. Cochez celles qui sont vraies.', [
      ['Un contrôle complet demande des moyens.', true],
      ['Le prix élevé suffit pour choisir un sondage rapide.', false],
      ['Un lot bloqué est disponible pour la production.', false],
      ['Un essai peut révéler des défauts de fonctionnement.', true],
      ['Un contrôle visuel teste toutes les fonctions.', false],
      ['Le dossier doit relier l’échantillon au lot.', true],
    ]),
  controleSequentiel(1842, premiereSerie),
  qualite.lister(1843, 'Citez quatre situations qui peuvent justifier un contrôle intégral à la réception, selon le plan qualité.',
    'Dans quels cas peut-on décider de contrôler toutes les pièces ? Donnez quatre exemples.', raisons),
  achats.choisir(1844, 'Que signifie « onéreux » dans une offre d’achat ?', 'Que veut dire « onéreux » quand on parle d’un achat ?',
    'Coûteux', ['Gratuit', 'De faible valeur']),
  qualite.lister(1845, 'En dehors de l’aéronautique, citez deux secteurs où les contrôles qualité sont essentiels.',
    'Vous connaissez l’exemple des avions. Donnez deux autres secteurs où l’on contrôle beaucoup la qualité.', secteurs.slice(0, 2)),
  qualite.lister(1846, 'Citez trois vérifications ponctuelles faisables selon la procédure à la réception.',
    'Vous faites un contrôle rapide autorisé. Donnez trois façons de vérifier une partie de la livraison.', pratiques.slice(0, 3)),
  qualite.expliquer(1847, 'Que faites-vous du lot prélevé si la procédure impose d’attendre le résultat avant libération ?',
    'Un contrôle est en cours. La procédure demande d’attendre le résultat. Que faites-vous du lot ?', 'Bloquer et identifier le lot en attente. Le garder séparé ou indisponible jusqu’à la décision de libération.',
    'statut bloqué ou mise à l’écart', 'libération après décision qualité', 'appliquer'),
  qualite.definir(1848, 'Définissez l’assurance qualité.',
    'Que veut dire « assurance qualité » ?', 'Ensemble des dispositions prévues et appliquées pour donner confiance que les exigences de qualité seront respectées.'),
  controleSimple(1849, lotsA),
  qualite.definir(1850, 'Définissez un échantillonnage lors d’un contrôle de livraison.',
    'Vous contrôlez seulement quelques pièces d’un lot. Comment s’appelle le choix de ces pièces et pourquoi le fait-on ?',
    'Un prélèvement d’échantillon consiste à choisir une partie d’un lot selon un plan pour vérifier les caractéristiques demandées et prendre une décision.'),
  controleSequentiel(1851, deuxiemeSerie),
  qualite.lister(1852, 'Citez trois techniques de contrôle utilisées dans ce cours.',
    'Nommez les trois façons de vérifier des pièces présentées dans le cours.', methodes),
  qualite.lister(1853, 'Selon le nombre d’unités vérifiées, quelles deux méthodes distinguez-vous à la réception ?',
    'Nommez le contrôle de toutes les pièces et celui d’une partie des pièces.', methodes.slice(0, 2)),
  qualite.lister(1854, 'En dehors de l’agroalimentaire, donnez deux secteurs où les contrôles qualité sont essentiels.',
    'Donnez deux domaines qui contrôlent beaucoup la qualité, en plus de l’industrie alimentaire.', secteurs.slice(1)),
  controleSimple(1855, lotsB),
  qualite.expliquer(1857, 'Indiquez les deux informations qui assurent la traçabilité d’un échantillon de réception.',
    'Vous prélevez une pièce. Que notez-vous pour reconnaître la pièce et retrouver sa livraison ?',
    'Attribuer un identifiant à l’échantillon et l’associer au lot et, si nécessaire, à l’unité de conditionnement d’origine.',
    'identifiant de l’échantillon', 'lien documenté avec le lot ou l’emballage', 'appliquer'),
  qualite.lister(1858, 'Distinguez les deux formes de sondage déclinées dans ce cours.',
    'Nommez le contrôle rapide sur quelques pièces et le contrôle réalisé avec un plan.',
    ['Contrôle ponctuel selon procédure', 'Contrôle par échantillonnage planifié']),
  qualite.definir(1859, 'Qui fixe les exigences et les seuils du plan de contrôle qualité ?',
    'Qui décide des règles à suivre pour accepter une livraison ?', 'La fonction compétente de l’entreprise, avec les exigences convenues du client, de la réglementation et des procédures applicables.'),
  qualite.lister(1860, 'Citez deux coûts ou contraintes liés à un contrôle à 100 %.',
    'Si vous contrôlez toutes les pièces, quelles deux difficultés peuvent apparaître ?', ['Temps de contrôle élevé', 'Mobilisation de personnel ou d’équipements']),
  qualite.definir(1861, 'Que vérifie un contrôle fonctionnel ?',
    'À quoi sert un essai de fonctionnement ?', 'Il vérifie que le produit réalise les fonctions attendues dans les conditions d’essai définies.'),
  stock.definir(1862, 'Sous quel statut enregistrez-vous les pièces non conformes en attente d’une décision ?',
    'Vous trouvez des pièces défectueuses. Quel statut utilisez-vous pour que personne ne les prenne ?', 'En stock bloqué ou en quarantaine selon la procédure. Elles sont indisponibles à l’usage.'),
  qualite.lister(1863, 'Donnez trois raisons de contrôler toutes les unités d’une livraison selon le risque.',
    'Dans quels trois cas peut-on décider de vérifier tout le lot ?', raisons.slice(0, 3)),
  controleSimple(1864, lotsC),
  qualite.expliquer(1865, 'Décrivez le contrôle intégral du contenu d’un kit de meuble.',
    'Vous ouvrez un meuble en kit. Comment vérifiez-vous que toutes les pièces sont présentes ?',
    'Comparer le contenu à la nomenclature de montage. Identifier et compter chaque type de pièce et relever les écarts.',
    'comparaison avec la nomenclature', 'comptage de chaque référence et constat des écarts', 'appliquer'),
  stock.definir(1866, 'Que signifie le statut « AQ » lorsque l’entreprise l’utilise pour son stock en attente de contrôle ?',
    'L’entreprise écrit « AQ » sur un lot en attente de contrôle. Que veulent dire ces lettres ?', 'Assurance qualité. Dans ce système, le lot attend une vérification ou une décision.'),
  controleSequentiel(1867, troisiemeSerie),
  qualite.lister(1868, 'Citez trois caractéristiques que l’on peut vérifier sur des échantillons.',
    'Vous prenez quelques pièces d’un lot. Donnez trois éléments que vous pourriez contrôler.', ['Épaisseur', 'Couleur', 'Dureté']),
  qualite.lister(1869, 'En dehors de l’industrie pharmaceutique, indiquez deux secteurs où les contrôles qualité sont essentiels.',
    'Donnez deux secteurs, en plus des médicaments, où il faut bien contrôler la qualité.', [secteurs[0], secteurs[2]]),
  controleSequentiel(1870, quatriemeSerie),
  stock.definir(1871, 'Définissez la mise en quarantaine d’un lot à la réception.',
    'Que veut dire « mettre une livraison en quarantaine » ?', 'Bloquer et identifier le lot, éventuellement le séparer physiquement, jusqu’à la décision autorisée sur son utilisation.'),
  qualite.lister(1872, 'Citez quatre vérifications ponctuelles que la procédure peut prévoir.',
    'Donnez quatre façons de vérifier rapidement une partie de la livraison, si la procédure le permet.', pratiques),
  client.expliquer(1873, 'Quelles actions entreprend l’acheteur professionnel devant une livraison non conforme ?',
    'Le produit reçu ne correspond pas à ce que vous avez commandé. Quelles deux démarches faites-vous ?',
    'Constater et signaler rapidement l’écart au fournisseur selon le contrat. Demander une solution adaptée, par exemple remplacement, réduction ou retour convenu.',
    'réserve documentée et signalement', 'solution selon le contrat et le défaut', 'appliquer'),
  controleSimple(1874, lotsD),
]
