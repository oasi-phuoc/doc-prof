import { explainGlossaryPhoto as photo, theoryListImage, type ModuleListIllustrations } from './theory-list-illustrations'

const example = (module: string, slug: string, caption: string, alt: string, description: string) =>
  theoryListImage(module, slug, 'exemple', caption, alt, description)

export const foundationListIllustrations: ModuleListIllustrations = {
  '100': [
    ['3. Organiser votre révision', '3. Organiser votre révision', 'Planifier une courte séance de révision',
      example('100', 'plan-revision', 'Du module au corrigé', 'Un parcours relie la tâche choisie, les modules, le temps et le bilan.',
        'Prévoyez du temps pour lire, vous exercer et vérifier votre réponse.')],
  ],
  '102': [
    ['2.1.7 Avantages et inconvénients de la mondialisation', '2.1 Mondialisation', 'Des échanges et des débouchés',
      photo('102', 'mondialisation', 'Des réseaux reliés', 'Des entreprises et des clients éloignés peuvent échanger grâce aux réseaux de transport.'),
      example('102', 'debouches', 'Exemple d’un nouveau débouché', 'Une entreprise trouve un client dans un autre pays. Le trajet et l’offre commerciale se prolongent au-delà du marché local.',
        'La possibilité de vendre ailleurs élargit le marché de départ.')],
    ['2.1.7 Avantages et inconvénients de la mondialisation', '2.1 Mondialisation', 'Des effets et des dépendances à examiner',
      photo('108', 'gaz à effet de serre', 'Pression sur l’environnement', 'Le choix du trajet et du mode de transport influence les émissions.'),
      example('102', 'dependance', 'Exemple d’une rupture d’approvisionnement', 'Le seul fournisseur du site n’expédie plus. Le stock diminue puis l’atelier manque de pièces.',
        'Repérez les articles qui dépendent d’un seul pays, d’un seul trajet ou d’un seul fournisseur.')],
  ],
  '103': [
    ['3. Tâches et objectifs de la logistique', 'Efficacité et efficience', 'Deux questions sur le même résultat',
      photo('103', 'efficacité', 'Efficacité', 'Vérifier le résultat demandé. Tous les colis prévus doivent être prêts.'),
      photo('103', 'efficience', 'Efficience', 'Relier le résultat aux ressources utilisées, par exemple au temps ou au calage consommé.')],
  ],
  '104': [
    ['4.7 Tailles logistiques', '4.6 et 4.7 Acteurs et échelles', 'Les trois échelles de la logistique',
      photo('104', 'intralogistique', 'Intralogistique', 'La marchandise circule à l’intérieur du même site.'),
      photo('104', 'métalogistique', 'Métalogistique', 'Plusieurs entreprises coordonnent la circulation des marchandises.'),
      photo('104', 'macrologistique', 'Macrologistique', 'Un réseau étendu relie des régions ou des pays.')],
  ],
  '106': [
    ["6.1 Qu'est-ce qu'un déchet ?", '6.1 et 6.2 Reconnaître un déchet', 'Observer et identifier avant de trier',
      example('106', 'reconnaitre-dechet', 'Identifier le déchet', 'Une caisse de carton sec et un liquide de nettoyage non identifié sont distingués selon leur état, leur danger et leur filière.',
        'Cherchez la composition et les consignes de tri avant de choisir un contenant.'),
      photo('106', 'déchet spécial', 'Déchet spécial', 'Suivez la procédure prévue pour cette catégorie et conservez les indications nécessaires à la prise en charge.'),
      photo('106', 'valorisation', 'Matière valorisable', 'Le verre trié peut retrouver un usage comme matière première.')],
    ['6.2 Importance et rôle des déchets', undefined, 'Relier prévention, coûts et obligations',
      photo('106', 'tri à la source', 'Prévenir les mélanges', 'Séparer le carton et le métal facilite leur traitement.'),
      example('106', 'cout-tri', 'Coût et organisation du tri', 'Le carton trié passe vers une filière matière. Les déchets mélangés entraînent un traitement séparé.',
        'Comparez les coûts de traitement et respectez les règles de collecte applicables.')],
    ['6.2 Importance et rôle des déchets', undefined, 'Passer de l’idée au résultat',
      photo('108', 'objectif environnemental', 'Rechercher une solution', 'Remplacer une partie du film jetable par des bacs repris et réutilisés.'),
      example('106', 'bilan-dechets', 'Présenter un résultat', 'Un exemple compare le nombre de sacs de déchets résiduels par semaine avant et après un essai.',
        'Présentez la mesure de départ, l’action et le résultat en gardant la même unité.')],
    ['6.4.2 Incinération — UIOM', "6.4 Les modes d'élimination des déchets en Suisse", 'Traitement des déchets et récupération d’énergie',
      photo('106', 'UIOM', 'Réception des déchets', 'L’installation reçoit les déchets résiduels prévus pour ce traitement.'),
      example('106', 'traiter-en-uiom', 'Suivre trois sorties', 'Une vue de flux relie l’incinération aux mâchefers, au traitement des fumées et à la valorisation d’énergie.',
        'Le volume de déchets diminue. Les fumées sont traitées et l’énergie peut être récupérée selon l’installation.')],
  ],
  '108': [
    ["8.1.1 Contenu d'un SME", '8.1 Les systèmes de management environnemental (SME)', 'Fixer un objectif, mesurer et vérifier',
      photo('108', 'objectif environnemental', 'Objectif et moyens', 'L’équipe fixe une action et désigne qui doit la mettre en œuvre.'),
      photo('108', 'audit environnemental', 'Audit environnemental', 'Vérifiez la pratique réelle et les documents utilisés au poste.'),
      example('108', 'cycle-sme', 'Un exemple de SME au dépôt', 'Un cycle relie le repérage de l’impact et des obligations, l’objectif, les moyens, la vérification et le bilan.',
        'Rendez compte des écarts et choisissez la suite à donner.')],
  ],
  '110': [
    ['10.1 Que comprend la gestion des marchandises ?', '10.1 et 10.2 Les tâches de l’entrepôt', 'Du besoin à la livraison',
      example('110', 'gestion-marchandises', 'Parcours d’un lot', 'Quatre étapes montrent l’achat et le stockage, la préparation interne, la production avec les rebuts et la distribution.',
        'Situez le mouvement des marchandises et l’information associée à chaque étape.'),
      photo('110', 'intralogistique', 'Préparation interne', 'Associez la pièce et le bon au moment de préparer la commande.')],
    ['10.1 Que comprend la gestion des marchandises ?', '10.5 Domaines de la gestion des matières', 'Élargir le périmètre de la gestion intégrée',
      example('110', 'gestion-integree', 'Les périmètres de gestion', 'Trois niveaux emboîtent les articles de production, l’approvisionnement, puis la livraison au marché.',
        'Repérez jusqu’où les personnes et les données sont coordonnées.'),
      photo('110', 'ERP', 'Relier les données', 'Un ERP met à disposition des données partagées pour plusieurs opérations.')],
  ],
}
