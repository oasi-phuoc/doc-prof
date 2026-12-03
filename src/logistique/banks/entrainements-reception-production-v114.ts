import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes, questionEvaluee } from './ancienne-banque-formats'
import { rediger, selectionner } from './ancienne-banque-formats-v098'
import { etapeCalcul } from './ancienne-banque-calculs-v101'

const revision = 'entrainements-reception-production-v114'
const cfc = ['CFC'] as const
const dossierEmballage = '/assets/logistique/600/602/commun'

type Marquage = readonly [code: string, image: string, alt: string, contexte: string, falc: string, reponse: string]

const marquages: readonly Marquage[] = [
  ['sec', 'log-602-rail-pluie-schema-v091.webp', 'Un parapluie sous des gouttes.',
    'Des cartons attendent sur un quai extérieur alors qu’il commence à pleuvoir.',
    'Il pleut sur le quai. Que faites-vous de ce carton ?',
    'Le colis doit rester au sec. Mettez-le à l’abri de la pluie et de l’humidité.'],
  ['fragile', 'log-602-rail-fragile-schema-v091.webp', 'Un verre à pied avec une fissure.',
    'Une caisse doit être transférée du quai vers le véhicule.',
    'Vous déplacez cette caisse vers le camion. Quelle précaution prenez-vous ?',
    'Le contenu est fragile. Manipulez la caisse sans choc et posez-la doucement.'],
  ['haut', 'log-602-marque-sens-photo-v080.webp', 'Deux flèches verticales au-dessus d’un trait.',
    'Un colis a été couché sur le côté lors de la préparation de la palette.',
    'Le colis est couché. Quel côté doit être en haut ?',
    'Les pointes des flèches désignent le haut. Remettez le colis debout, dans le sens indiqué.'],
  ['soleil', 'log-602-rail-soleil-schema-v091.webp', 'Un soleil au-dessus d’un abri qui couvre un colis.',
    'Vous devez choisir où placer une caisse en attente sur un quai ensoleillé.',
    'Cette caisse attend dehors. Où la placez-vous ?',
    'Protégez la caisse de la lumière directe du soleil. Placez-la à l’ombre ou dans une zone couverte.'],
  ['nombre-empilage', 'log-602-marquage-empilage-nombre-schema-v111.webp', 'Trois colis dessinés en pile. Le colis supérieur est barré et celui du milieu porte le chiffre 7.',
    'Vous formez une pile avec des colis identiques. Indiquez la limite totale.',
    'Vous empilez ces colis. Combien pouvez-vous avoir en tout dans une pile ?',
    'Le signe autorise sept colis au-dessus de celui du bas. La pile peut donc contenir huit colis au total.'],
  ['charge-empilage', 'log-602-marquage-empilage-masse-schema-v111.webp', 'Une flèche descend vers un rectangle. Au-dessus, on lit « 500 kg max ».',
    'Deux charges de 260 kg doivent être posées sur la même caisse. Vérifiez le marquage.',
    'Deux charges pèsent 260 kg chacune. Pouvez-vous poser les deux sur la caisse ? Pourquoi ?',
    'La masse superposée est limitée à 500 kg. Les deux charges pèsent 520 kg ensemble et dépassent la limite de 20 kg.'],
  ['centre-gravite', 'log-602-marquage-centre-gravite-schema-v111.webp', 'Un cercle partagé en quatre quartiers par deux axes.',
    'La charge d’une caisse est inégalement répartie. Identifiez le point que le marquage aide à repérer.',
    'La caisse est plus lourde d’un côté. Quel point ce signe permet-il de repérer ?',
    'Le signe situe le centre de gravité. Il aide à tenir compte de la répartition du poids lors de la manutention.'],
  ['prise-pinces', 'log-602-marquage-pinces-autorisees-schema-v111.webp', 'Deux flèches se font face, de part et d’autre d’un rectangle.',
    'L’opérateur doit repérer les faces prévues pour une prise par pinces.',
    'Sur quelles faces les pinces sont-elles prévues ? Regardez les flèches.',
    'Les flèches désignent les faces prévues pour la prise par pinces. Utilisez les faces repérées selon la consigne du colis.'],
  ['pinces-interdites', 'log-602-marquage-pinces-interdites-schema-v111.webp', 'Deux flèches entourent un rectangle barré.',
    'Un collègue propose de prendre la caisse avec des pinces sur les côtés marqués.',
    'Un collègue veut saisir ce colis avec des pinces à cet endroit. Que lui dites-vous ?',
    'La prise par pinces est interdite aux endroits marqués. Choisissez une méthode autorisée par le site.'],
  ['elingues', 'log-602-marquage-elingues-schema-v111.webp', 'Trois maillons alignés verticalement.',
    'Le personnel chargé du levage cherche les emplacements repérés sur la caisse.',
    'À quoi sert ce signe pour l’équipe chargée de soulever la caisse ?',
    'Le signe indique un emplacement prévu pour les élingues de levage. L’équipe suit le plan de manutention prévu.'],
  ['diable-interdit', 'log-602-marquage-diable-interdit-schema-v111.webp', 'Un diable et une caisse traversés par une croix.',
    'Le passage est étroit et un diable serait commode du côté marqué.',
    'Pouvez-vous placer le diable du côté de ce signe ? Expliquez.',
    'Le signe interdit la prise au diable sur cette face. Utilisez un côté ou une méthode autorisés.'],
  ['ouverture-sans-lame', 'log-602-marquage-outil-coupant-interdit-schema-v111.webp', 'Une lame au-dessus d’un colis, barrée par une croix.',
    'Le repère d’atelier est placé sur le haut d’un carton à ouvrir.',
    'Vous devez ouvrir le carton. Quel outil ce signe vous demande-t-il d’éviter ?',
    'Ce repère d’atelier demande une ouverture sans lame ni outil coupant pour protéger le contenu.'],
  ['cote-diable', 'log-602-diable-cote-schema-v112.webp', 'Une caisse à gauche, un diable à droite et une flèche pointant vers la caisse.',
    'Ce repère d’atelier montre où approcher le diable pour prendre la caisse.',
    'Regardez la caisse et le diable. De quel côté faut-il approcher ?',
    'Approchez le diable du côté droit de la caisse, comme le montre le dessin.'],
]

const exercicesMarquages = marquages.map(([code, image, alt, contexte, falc, answer]) => {
  const normal = `${contexte} Interprétez le repère et indiquez la conduite à tenir.`
  return questionEvaluee({
    id: `log-602-verification-marquage-${code}-v114`,
    module: '602',
    revision,
    kind: 'verification',
    approvedFor: deuxDiplomes,
    prompt: normal,
    wording: { normal, falc },
    answer,
    photoTask: {
      presentation: 'identifier-photo',
      lines: 2,
      image: { src: `${dossierEmballage}/${image}`, alt, caption: '', width: 100, placement: 'droite', visibility: 'both' },
    },
  }, 'appliquer', [1, 'la lecture correcte du repère et la décision qui en découle'])
})

function casPratique(module: string, code: string, titre: string, normal: string, falc: string,
  headers: [string, string], rows: [string, string][], questions: LogistiqueDocumentQuestion[],
  approvedFor: LogistiqueUnit['approvedFor'] = deuxDiplomes): Extract<LogistiqueUnit, { kind: 'situation' }> {
  return {
    id: `log-${module}-cas-${code}-v114`, module, revision, kind: 'situation', approvedFor,
    prompt: normal, wording: { normal, falc }, answer: '',
    table: { presentation: 'cas-mixte', title: titre, supportOnce: true, headers, rows, questions },
  }
}

const reception = casPratique('303', 'reception-papeterie', 'Contrôler une livraison de papeterie',
  'Rapprochez le comptage physique du bulletin de livraison avant d’enregistrer la réception.',
  'Le camion vient d’arriver. Comparez ce que dit le bulletin et ce que vous avez compté.',
  ['Document ou observation', 'Donnée'],
  [['Commande', 'OC-145'], ['Bulletin BL-802', '40 boîtes A4 et 12 rouleaux d’étiquettes'],
    ['Comptage au quai', '36 boîtes A4 et 12 rouleaux. Un carton des rouleaux est mouillé.']],
  [
    selectionner('appliquer', 'Relevez le numéro du bulletin à reporter sur le constat.',
      'Vous notez un écart sur le bulletin reçu. Quel est le numéro de ce bulletin ?',
      'BL-802', ['OC-145', 'A4-036']),
    etapeCalcul('Calculez l’écart sur les boîtes A4.',
      '40 boîtes sont annoncées. Vous en comptez 36. Combien de boîtes manquent ?',
      '40 − 36 = 4.', '4 boîtes manquent.'),
    rediger('appliquer', 2, 'Rédigez le constat factuel sur le bulletin.',
      'Écrivez ce qui manque et ce que vous voyez sur le carton des rouleaux.',
      'BL-802, commande OC-145. 36 boîtes A4 reçues sur 40, soit 4 manquantes. Un carton des rouleaux est mouillé.',
      [1, 'l’écart de quantité'], [1, 'l’état visible du carton']),
    rediger('appliquer', 2, 'Quelle suite donnez-vous au carton mouillé avant la mise en stock ?',
      'Le carton des rouleaux est mouillé. Que faites-vous avant de ranger les rouleaux en stock ?',
      'Mettre le carton à part selon la procédure et avertir le responsable de réception pour décider du contrôle et du traitement.',
      [1, 'la séparation ou la mise en attente'], [1, 'le signalement au responsable']),
  ])

const enquete = casPratique('204', 'enquete-clients-emballage', 'Vérifier la demande avant de changer un emballage',
  'Un distributeur envisage un nouvel emballage. Analysez les informations collectées pour orienter son choix.',
  'Une entreprise veut changer d’emballage. Utilisez le dossier pour comprendre ce que souhaitent les clients.',
  ['Source', 'Information disponible'],
  [['Données internes', 'Retours des douze derniers mois'], ['Enquête nouvelle', '60 clients interrogés. 42 demandent une ouverture plus simple.']],
  [
    selectionner('comprendre', 'Quelle information constitue une donnée primaire pour ce projet ?',
      'Quelle information a été recueillie exprès pour cette étude ?',
      'Les réponses à la nouvelle enquête.', ['Les anciens retours.', 'Le catalogue déjà édité.']),
    etapeCalcul('Calculez la part des clients interrogés qui demandent une ouverture plus simple.',
      '42 clients sur 60 veulent une ouverture plus simple. Calculez leur part en pourcentage.',
      '42 ÷ 60 × 100 = 70.', '70 % des clients interrogés.'),
    rediger('analyser', 2, 'Quel contrôle faites-vous avant de généraliser le résultat à l’ensemble des clients ?',
      'Avant de dire que 70 % de tous les clients pensent ainsi, que vérifiez-vous sur les personnes interrogées ?',
      'Vérifier que le groupe représente les catégories de clients concernées et que la sélection ou les non-réponses n’ont pas favorisé certains avis.',
      [1, 'la représentativité du groupe'], [1, 'un biais possible de sélection ou de réponse']),
  ])

const flux = casPratique('504', 'deux-bacs-reserve', 'Réapprovisionner un poste à deux bacs',
  'Un poste de montage s’alimente en vis selon le principe des deux bacs. Vérifiez si la réserve couvre le délai de réapprovisionnement.',
  'Le premier bac de vis est vide. Le deuxième sert de réserve pendant l’attente. Vérifiez si la réserve suffit.',
  ['Repère', 'Donnée'],
  [['Bac de réserve', '24 vis utilisables'], ['Consommation prévue', '6 vis par jour'], ['Délai après signal', '3 jours']],
  [
    selectionner('appliquer', 'À quel moment faut-il envoyer le signal de réapprovisionnement ?',
      'Quand faut-il prévenir le stock qu’il doit remplir un bac ?',
      'Dès que le premier bac est vide.', ['Quand les deux bacs sont vides.', 'À chaque vis utilisée.']),
    etapeCalcul('Calculez la quantité utilisée pendant le délai normal.',
      'On utilise 6 vis par jour. La livraison prend 3 jours. Combien de vis seront utilisées ?',
      '6 × 3 = 18.', '18 vis.'),
    etapeCalcul('Calculez le solde qui restera dans la réserve à la livraison.',
      'Le bac de réserve contient 24 vis. On en utilise 18. Combien reste-t-il de vis ?',
      '24 − 18 = 6.', '6 vis.'),
    rediger('analyser', 2, 'Le fournisseur annonce deux jours de retard. Chiffrez le manque et proposez une action.',
      'Le bac a 24 vis. Le poste en utilise 6 par jour. Il faut maintenant attendre 5 jours. Combien de vis manqueront ? Que faites-vous ?',
      'Cinq jours demandent 30 vis, soit un manque de 6. Signaler le risque et obtenir une livraison intermédiaire ou une réserve autorisée avant la rupture.',
      [1, 'le manque de 6 vis'], [1, 'une action cohérente avant la rupture']),
  ], cfc)

const nomenclature = casPratique('505', 'nomenclature-adaptateur', 'Pièces pour 24 adaptateurs B',
  'Suivez la nomenclature v3. Un seul stock de vis alimente les deux montages.',
  'Utilisez la liste v3. Toutes les vis viennent du même stock.',
  ['Élément', 'Donnée'],
  [['Adaptateur B', '2 modules M et 2 vis V4 directes'],
    ['Module M', '3 vis V4'], ['Stock utilisable', '160 vis V4']],
  [
    selectionner('appliquer', 'Vous trouvez aussi la version 2 de la nomenclature. Quelle liste utilisez-vous ?',
      'La liste v2 est aussi au poste. Laquelle utilisez-vous ?',
      'La version 3 indiquée sur l’ordre.', ['La version 2 trouvée au poste.', 'Les deux versions mélangées.']),
    etapeCalcul('Calculez le nombre de modules M à préparer.',
      'Un adaptateur utilise 2 modules M. Combien de modules faut-il pour 24 adaptateurs ?',
      '24 × 2 = 48.', '48 modules M.'),
    etapeCalcul('Calculez le besoin brut en vis V4, vis directes et vis des modules comprises.',
      'Un adaptateur utilise 2 vis directes et 2 modules de 3 vis. Combien de vis faut-il pour 24 adaptateurs ?',
      'Un adaptateur nécessite 2 + 2 × 3 = 8 vis. 24 × 8 = 192.', '192 vis V4.'),
    etapeCalcul('Calculez le besoin net en vis V4 et indiquez si vous pouvez lancer la série complète.',
      'Il faut 192 vis. Le stock en a 160. Combien en manque-t-il ? Pouvez-vous monter les 24 adaptateurs ?',
      '192 − 160 = 32.', '32 vis V4 manquent. Le stock ne couvre pas la série complète.'),
  ], cfc)

export const entrainementsReceptionProductionV114 = [...exercicesMarquages, reception, enquete, flux, nomenclature]
