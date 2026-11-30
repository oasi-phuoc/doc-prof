import type { LogistiqueUnit } from '../approved-banks'
import { addLogistiqueTheoryPhotoRows, illustrateLogistiqueModules, type ModuleExampleSet, type ModulePhotoSet } from './module-photos'

const projectPhotos: readonly ModulePhotoSet[] = [
  {
    module: '901', scope: 'cfc', glossaryRevision: '901-v004', theoryRevision: '901-v004',
    photos: {
      mandat: ['Mandat', 'Deux personnes discutent d’un document intitulé Mandat du projet.', 'Le mandant et le responsable définissent le but, le périmètre et les résultats à remettre.'],
      perimetre: ['Périmètre', 'Un marquage au sol montre la zone du projet au milieu de l’entrepôt.', 'Délimitez les zones et les activités que le projet couvre.'],
      faisabilite: ['Faisabilité', 'Une logisticienne mesure une ouverture. Une palette chargée attend derrière elle.', 'Vérifiez si les moyens et les accès permettent de mettre en œuvre la solution.'],
      livrable: ['Livrable', 'Un poste d’emballage installé fait l’objet d’une réception avec le client.', 'Le poste terminé est un résultat concret. Vérifiez qu’il répond aux critères du mandat.'],
      jalon: ['Jalon', 'Une technicienne tient une fiche de validation près du poste installé.', 'Le jalon fixe un moment pour contrôler un résultat et valider la suite.'],
      reserve: ['Réserve', 'Un bloc orange à la fin du calendrier porte le mot Réserve.', 'Prévoyez une marge de temps ou de budget pour couvrir un aléa.'],
      risque: ['Risque', 'Une fuite est visible près d’une zone de stockage.', 'La fuite peut endommager des cartons. Identifiez cet effet pour décider d’une mesure.'],
      'retour-experience': ["Retour d'expérience", 'L’équipe fait le bilan devant une photo du poste terminé et un carnet de retour d’expérience.', 'Notez les résultats, les écarts et les améliorations qui pourront servir au prochain projet.'],
    },
    course: [
      ['1.1 Étude de faisabilité (Feasibility Study)', 'Vérifier les conditions et repérer les risques', 'faisabilite', 'risque'],
      ['1.2 Planification du projet', 'Cadrer et dater le projet', 'mandat', 'jalon', 'reserve'],
      ['1.3 Exécution du projet', 'Suivre le périmètre et le résultat à remettre', 'perimetre', 'livrable'],
      ['1.4 Évaluation du projet', 'Faire un bilan utilisable', 'retour-experience'],
    ],
    summary: [
      ['1.1 Étude de faisabilité (Feasibility Study)', 'Vérifier les moyens, les risques et le mandat', 'faisabilite', 'risque', 'mandat'],
      ['1.2 Planification du projet', 'Dater les contrôles et la marge', 'jalon', 'reserve'],
      ['1.3 Exécution du projet', 'Suivre le périmètre et le résultat à remettre', 'perimetre', 'livrable'],
      ['1.4 Évaluation du projet', 'Garder les enseignements du projet', 'retour-experience'],
    ],
  },
  {
    module: '902', scope: 'cfc', glossaryRevision: '902-v004', theoryRevision: '902-v004',
    photos: {
      'arrivage-confirme': ['arrivage confirmé', 'Un écran indique un arrivage confirmé alors que le quai est encore vide.', 'Vérifiez le statut, la quantité et la date avant de compter l’arrivage dans la projection.'],
      capacite: ['capacité', 'La plaque d’une balance indique la masse maximale de 300 kg.', 'Contrôlez la charge maximale du matériel ou du véhicule avant de l’utiliser.'],
      'contrainte-imperative': ['contrainte impérative', 'Un panneau limite la hauteur de l’entrée. Un véhicule trop haut attend avant le passage.', 'La hauteur maximale est une condition obligatoire pour accepter le véhicule.'],
      'critere-comparaison': ['critère de comparaison', 'Deux offres sont posées ensemble avec les critères Délai et Coût.', 'Comparez le prix ou le délai des offres qui respectent déjà les exigences obligatoires.'],
      fractionnement: ['fractionnement', 'Des cartons du même type sont répartis sur deux chariots vers deux zones de départ.', 'Un même envoi peut partir en plusieurs lots si le cas et le client l’autorisent.'],
      'lot-fournisseur': ['lot fournisseur', 'Un carton ouvert montre un ensemble de pièces identiques près d’un carton étiqueté Lot fournisseur.', 'La commande porte sur un nombre de lots entiers quand le fournisseur fixe ce conditionnement.'],
      'quantite-admise': ['quantité admise', 'Une boîte intacte rejoint un bac identifié Admis.', 'Comptez les pièces acceptées après le contrôle pour mettre à jour le stock utilisable.'],
      'quantite-attendue': ['quantité attendue', 'Une personne consulte la commande avant l’arrivée de la marchandise au quai.', 'Relevez dans la commande la quantité qui doit arriver. Elle sert de référence au contrôle.'],
      'quantite-ecartee': ['quantité écartée', 'Un colis endommagé est isolé dans un bac signalé Écarté.', 'Relevez la quantité mise de côté, avec le motif et la référence du lot.'],
      'quantite-recue': ['quantité reçue', 'Une personne compte les cartons physiquement arrivés au quai.', 'Le comptage mesure ce qui est arrivé, y compris les pièces qui seront écartées après contrôle.'],
      rapprochement: ['rapprochement', 'La commande, le bon de livraison et le relevé de comptage sont réunis sur le même comptoir.', 'Comparez les documents et le relevé physique pour rechercher la cause d’un écart.'],
      'stock-de-securite': ['stock de sécurité', 'Un ensemble de cartons de réserve est identifié sur une tablette de stockage.', 'Cette quantité aide à couvrir un retard d’approvisionnement ou une hausse de la consommation.'],
      'stock-reserve': ['stock réservé', 'Un chariot portant la mention Réservé est préparé pour une commande.', 'Des unités présentes peuvent déjà être affectées à une commande précise. Retirez-les du disponible si le cas le prévoit.'],
    },
    course: [
      ['1.1 Lire la situation', 'Repérer une condition obligatoire', 'contrainte-imperative'],
      ['1.3 Prendre une décision', 'Comparer les offres réalisables', 'critere-comparaison'],
      ['2.1 Préparer le rapprochement', 'Comparer l’attendu et le reçu', 'quantite-attendue', 'quantite-recue', 'rapprochement'],
      ['2.2 Traiter deux écarts distincts', 'Séparer ce qui est admis et ce qui est écarté', 'quantite-admise', 'quantite-ecartee'],
      ['3.1 Distinguer les quantités', 'Distinguer une entrée future et une réservation actuelle', 'arrivage-confirme', 'stock-reserve'],
      ['3.2 Estimer un besoin', 'Prévoir le stock de sécurité et la commande par lots', 'stock-de-securite', 'lot-fournisseur'],
      ['4.1 Choisir une solution réalisable', 'Vérifier la capacité et la possibilité de fractionner', 'capacite', 'fractionnement'],
    ],
    summary: [
      ['1. Une méthode en quatre étapes', 'Distinguer les conditions et les critères', 'contrainte-imperative', 'critere-comparaison'],
      ['2. Réception et contrôle de quantité', 'Comparer l’attendu et le reçu', 'quantite-attendue', 'quantite-recue', 'rapprochement'],
      ['2. Réception et contrôle de quantité', 'Vérifier ce qui est utilisable', 'quantite-admise', 'quantite-ecartee'],
      ['3. Stock et continuité de service', 'Distinguer l’arrivée future et le stock déjà affecté', 'arrivage-confirme', 'stock-reserve'],
      ['3. Stock et continuité de service', 'Estimer le besoin', 'stock-de-securite', 'lot-fournisseur'],
      ['4. Transport, coût et service', 'Vérifier la capacité et la possibilité de fractionner', 'capacite', 'fractionnement'],
    ],
  },
]

const projectExamples: readonly ModuleExampleSet[] = [
  {
    module: '901', scope: 'cfc', glossaryRevision: '901-v005', theoryRevision: '901-v005',
    examples: {
      dependance: ['Dépendance', 'Une flèche va de l’installation au contrôle du poste.', 'La fin de l’installation est une condition pour commencer le contrôle.'],
      'chemin-critique': ['Chemin critique', 'Les blocs du diagnostic, de l’installation et du contrôle sont mis en évidence. Ils forment un parcours de 10 jours.', 'Le contrôle attend la fin des deux tâches parallèles. L’installation dure le plus longtemps et fixe le délai.'],
      'ecart-budgetaire': ['Écart budgétaire', 'Le coût de 12 450 CHF dépasse de 450 CHF le budget de 12 000 CHF.', 'Comparez le coût et le budget du même périmètre. Un écart positif indique ici un dépassement.'],
    },
    course: [
      ['1.2 Planification du projet', 'Repérer la dépendance et le chemin critique', 'dependance', 'chemin-critique'],
      ['1.4 Évaluation du projet', 'Comparer le coût réel au budget', 'ecart-budgetaire'],
    ],
    summary: [
      ['1.2 Planification du projet', 'Repérer la dépendance et le chemin critique', 'dependance', 'chemin-critique'],
      ['1.4 Évaluation du projet', 'Comparer le coût réel au budget', 'ecart-budgetaire'],
    ],
  },
  {
    module: '902', scope: 'cfc', glossaryRevision: '902-v005', theoryRevision: '902-v005',
    examples: {
      'cout-moyen-par-colis': ['coût moyen par colis', 'L’exemple divise 240 CHF par 60 colis et trouve 4 CHF par colis.', 'Utilisez les coûts et le nombre de colis du même service.'],
      'ecart-de-quantite': ['écart de quantité', 'Le tableau compare 116 pièces reçues à 120 attendues. Le résultat est moins 4 pièces.', 'Pour cette convention, calculez la quantité reçue moins la quantité attendue. Un résultat négatif montre un manque.'],
      'projection-de-stock': ['projection de stock', 'L’exemple soustrait 28 sorties et ajoute 40 entrées à 90 pièces. Le résultat est de 102 pièces.', 'Comptez les entrées et sorties attendues sur la période retenue.'],
      'taux-de-ponctualite': ['taux de ponctualité', 'Sur 50 livraisons, 48 sont à l’heure. Le taux est de 96 %.', 'Gardez la même période, le même périmètre et la même définition du délai pour comparer.'],
    },
    course: [
      ['1.2 Calculer et comparer', 'Calculer l’écart dans le sens annoncé', 'ecart-de-quantite'],
      ['3.2 Estimer un besoin', 'Projeter le stock après les mouvements', 'projection-de-stock'],
      ['4.1 Choisir une solution réalisable', 'Comparer le coût du même service', 'cout-moyen-par-colis'],
      ['4.2 Suivre l’écart de service', 'Calculer le taux de ponctualité', 'taux-de-ponctualite'],
    ],
    summary: [
      ['2. Réception et contrôle de quantité', 'Calculer l’écart de réception', 'ecart-de-quantite'],
      ['3. Stock et continuité de service', 'Estimer le stock futur', 'projection-de-stock'],
      ['4. Transport, coût et service', 'Mesurer le coût et la ponctualité', 'cout-moyen-par-colis', 'taux-de-ponctualite'],
    ],
  },
]

export function illustrateLogistiqueProjects(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  const withPhotos = illustrateLogistiqueModules(units, projectPhotos)
  const withExamples = illustrateLogistiqueModules(withPhotos, projectExamples)
  const caseGlossary = withExamples.find(unit => unit.module === '902' && unit.kind === 'glossaire')
  if (caseGlossary?.kind !== 'glossaire') return withExamples
  const proof = caseGlossary.illustrations?.['preuve de livraison']
  const trace = caseGlossary.illustrations?.traçabilité
  if (!proof || !trace) return withExamples

  const delivery = { ...proof, caption: 'Preuve de livraison', description: 'Vérifiez la remise de l’envoi avant de clore le suivi.' }
  const tracking = { ...trace, caption: 'Traçabilité', description: 'Notez la référence du dossier ou du lot pour retrouver les actions effectuées.' }
  const handover = ['5. Présenter votre réponse professionnelle', 'Transmettre le dossier et vérifier la suite', tracking, delivery] as const
  return withExamples.map(unit => unit.module === '902' && unit.kind === 'theorie' ? {
    ...unit,
    blocks: addLogistiqueTheoryPhotoRows(unit.blocks, [
      ['1.4 Transmettre et contrôler', 'Vérifier la remise de l’envoi', delivery],
      handover,
    ]),
    summaryBlocks: unit.summaryBlocks && addLogistiqueTheoryPhotoRows(unit.summaryBlocks, [handover]),
  } : unit)
}
