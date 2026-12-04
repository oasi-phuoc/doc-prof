import { diagram, type ReviewBlock, type TheoryAdditions } from './revue-pdf-100-200-v143'

const lotSizes = ['26–40', '41–65', '66–110', '111–180', '181–300', '301–500', '501–800', '801–1 300', '1 301–3 200']
const samplePlans = {
  'Contrôle approfondi': [
    ['Tout / 0', '15 / 0', '10 / 0'], ['35 / 0', '15 / 0', '10 / 0'], ['35 / 0', '15 / 0', '10 / 0'],
    ['35 / 0', '15 / 0', '35 / 1'], ['35 / 0', '50 / 1', '35 / 1'], ['35 / 0', '50 / 1', '50 / 2'],
    ['110 / 1', '75 / 2', '75 / 3'], ['110 / 1', '110 / 3', '110 / 4'], ['150 / 2', '150 / 4', '150 / 5'],
  ],
  'Contrôle normal': [
    ['25 / 0', '10 / 0', '7 / 1'], ['25 / 0', '10 / 0', '7 / 1'], ['25 / 0', '10 / 0', '25 / 1'],
    ['25 / 0', '35 / 1', '25 / 1'], ['25 / 0', '35 / 1', '35 / 1'], ['75 / 1', '50 / 2', '50 / 2'],
    ['75 / 1', '75 / 3', '75 / 2'], ['110 / 2', '110 / 4', '110 / 3'], ['150 / 3', '150 / 5', '150 / 4'],
  ],
  'Contrôle sommaire': [
    ['5 / 0', '2 / 0', '5 / 1'], ['5 / 0', '2 / 0', '5 / 1'], ['5 / 0', '2 / 0', '5 / 1'],
    ['5 / 0', '7 / 1', '5 / 1'], ['5 / 0', '7 / 1', '7 / 1'], ['15 / 1', '10 / 1', '10 / 2'],
    ['15 / 1', '15 / 2', '15 / 2'], ['22 / 1', '22 / 2', '22 / 3'], ['30 / 2', '30 / 3', '30 / 4'],
  ],
}

const samplePlanHeaders = ['Taille du lot', '0,65 · n / Tol n', '1,50 · n / Tol n', '2,50 · n / Tol n']
const completeSamplePlan: ReviewBlock[] = Object.entries(samplePlans).flatMap(([text, values]) => [
  { kind: 'heading', sub: true, text },
  { kind: 'table', headers: samplePlanHeaders, rows: values.map((cells, index) => [lotSizes[index]!, ...cells]) },
])

const sampleProgress: ReviewBlock = {
  kind: 'table', headers: ['Étape', 'Contrôlées au total', 'Défauts au total', 'Décision dans l’exemple'],
  rows: [
    ['1', '30', '1', 'Poursuivre'], ['2', '60', '1', 'Poursuivre'], ['3', '90', '2', 'Poursuivre'],
    ['4', '120', '3', 'Poursuivre'], ['5', '150', '3', 'Accepter'],
  ],
}

export const procurementAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '303': {
    '3.3.1': [{
      kind: 'table', headers: ['Avant l’arrivée', 'Au quai', 'Après le contrôle'],
      rows: [
        ['Réserver le quai, préparer les documents et vérifier l’espace.', 'Vérifier la commande, les unités livrées, leur état et les écarts.', 'Saisir les unités acceptées et préciser leur emplacement ou leur statut.'],
      ],
    }],
  },
  '304': {
    '4.3.4': [{
      kind: 'paragraph',
      text: 'Sur une ligne du bulletin, rapprocher le {g}numéro d’article{/g}, la désignation et l’unité de mesure. Comparer la quantité annoncée et la quantité reçue. Si le bon mentionne 6 cartons de 12 pièces, préciser si le système attend 6 cartons ou 72 pièces.',
    }],
  },
  '305': {
    '5.2.1': [diagram('305', 'securiser-quai', 'Organiser l’accès au quai avant de décharger',
      'Vérifier la zone, immobiliser le véhicule selon la procédure, séparer la circulation des engins et des piétons, puis attendre l’autorisation de décharger.')],
  },
  '306': {
    '6.4.4': [{
      kind: 'table', headers: ['Échange', 'Nombre à restituer au transporteur'], rows: [
        ['Réception de 8 palettes échangeables. 5 palettes équivalentes sont remises immédiatement.', '3'],
        ['Lors du retour suivant, 3 palettes sont remises et inscrites au compte.', '0'],
      ],
    }],
  },
  '307': {
    '7.2.2': [diagram('307', 'indicateurs-de-transport', 'Choisir le témoin selon l’écart à surveiller',
      'Un témoin d’inclinaison signale un changement d’orientation, un témoin de choc signale un dépassement du seuil d’impact et un témoin thermique signale un écart selon son modèle.')],
  },
  '308': {
    '8.2': [{
      kind: 'paragraph',
      text: 'Pour compter par couches, vérifiez que les couches sont complètes et que les unités par couche sont identiques. Un carton contenant 4 couches de 8 pièces contient {g}32 pièces{/g}. Comptez à part les couches incomplètes et les pièces isolées.',
    }],
  },
  '309': {
    '9.6': [diagram('309', 'techniques-de-controle', 'Les techniques de contrôle à la réception',
      'Le contrôle est total ou par échantillonnage. L’échantillonnage peut être improvisé ou planifié. Un plan prévoit un contrôle simple ou multiple.')],
    '9.6.2': [
      { kind: 'paragraph', text: '{g}Lire un plan d’échantillonnage{/g} — trouvez la taille du lot, puis le niveau de contrôle et le niveau de qualité prévus. Dans chaque cellule, {g}n{/g} indique la quantité prélevée et {g}Tol n{/g} le maximum de pièces défectueuses accepté dans cet exemple de plan.' },
      {
        kind: 'table', headers: samplePlanHeaders, rows: [
          ['111–180 · approfondi', '35 / 0', '15 / 0', '35 / 1'],
          ['111–180 · normal', '25 / 0', '35 / 1', '25 / 1'],
          ['111–180 · sommaire', '5 / 0', '7 / 1', '5 / 1'],
        ],
      },
      { kind: 'paragraph', text: 'Exemple de lecture : pour 150 pièces, en contrôle normal au niveau 1,50, prélever 35 pièces. Le lot est accepté dans cet exemple jusqu’à un défaut constaté. Au travail, appliquez le plan validé pour l’article et le lot.' },
      diagram('309', 'suivi-echantillonnage-multiple', 'Échantillonnage multiple — cinq prélèvements de 30 pièces',
        'Sur 30, 60, 90, 120 et 150 pièces contrôlées, les nombres cumulés de défauts sont 1, 1, 2, 3 et 3. Dans l’exemple, le contrôle se poursuit après les quatre premiers prélèvements et le lot est accepté après le cinquième.'),
      sampleProgress,
    ],
  },
  '310': {
    '10.2': [{
      kind: 'paragraph',
      text: 'Si la réception n’était pas annoncée, faire retrouver ou créer le dossier selon la procédure. Enregistrer les quantités physiquement reçues, l’état du lot et son emplacement avant de confirmer sa disponibilité.',
    }],
  },
}

export const procurementCompleteAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '309': {
    '9.6.2': [
      { kind: 'heading', sub: true, text: 'Exemple de plan complet · quantités et tolérances' },
      ...completeSamplePlan,
    ],
  },
}

export const storageOptionProcurement: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '311': {
    '11.5': [{
      kind: 'table', headers: ['Mode choisi', 'Exemple chiffré'], rows: [
        ['Seuil avec quantité fixe', 'Au seuil de 120 pièces, commander 200 pièces. La prochaine date dépend de la consommation.'],
        ['Seuil avec quantité variable', 'Au seuil de 120 pièces, viser 320 pièces. S’il en reste 110, commander 210 pièces dans cet exemple sans livraison en cours.'],
        ['Date fixe avec quantité variable', 'Chaque lundi, calculer la quantité nécessaire pour atteindre le niveau fixé.'],
        ['Date fixe avec quantité fixe', 'Commander 200 pièces chaque lundi si les besoins et les conditions restent compatibles.'],
      ],
    }],
    '11.6.2': [diagram('311', 'couts-quantite-optimale', 'Quantité économique selon le calcul d’Andler',
      'Pour 30 000 pièces par an, 1 250 CHF par commande, 4,50 CHF par pièce et un coût de stockage annuel de 28 %, le coût total annuel est minimal autour de 7 715 pièces par commande.')],
    '11.7.3': [{
      kind: 'paragraph',
      text: 'Pour choisir les emplacements, classez les articles selon la fréquence des prélèvements si l’objectif est de réduire les trajets. Rapprochez les prélèvements fréquents de la production ou de l’expédition, sous réserve des contraintes de charge, de sécurité et de volume. Comparez les distances avant et après.',
    }],
  },
  '312': {
    '12.2': [{
      kind: 'table', headers: ['Lot', 'Arrivée', 'Échéance'], rows: [
        ['A', '2 septembre', '28 septembre'], ['B', '5 septembre', '21 septembre'],
      ],
    }, {
      kind: 'paragraph',
      text: 'Si les deux lots sont disponibles et conformes, {g}FEFO{/g} fait sortir le lot B, dont l’échéance est la plus proche. Avec {g}FIFO{/g}, le lot A partirait d’abord, puisqu’il est arrivé le premier. Appliquez la règle fixée pour l’article.',
    }],
    '12.5.5': [{
      kind: 'table', headers: ['Opération', 'Disponible', 'Réservé', 'AQ', 'Bloqué', 'Total'], rows: [
        ['Stock de départ', '500', '0', '0', '0', '500'],
        ['Réception de 600 en AQ', '500', '0', '600', '0', '1 100'],
        ['400 validées, 200 bloquées', '900', '0', '0', '200', '1 100'],
        ['Retour de 200 au fournisseur', '900', '0', '0', '0', '900'],
        ['Réservation de 150', '750', '150', '0', '0', '900'],
        ['Sortie des 150 réservées', '750', '0', '0', '0', '750'],
      ],
    }, {
      kind: 'paragraph',
      text: 'Un transfert vers le stock disponible, réservé, AQ ou bloqué change le statut. Une sortie physique change le total. Vérifiez les soldes après chaque opération.',
    }],
  },
}
