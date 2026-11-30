import { explainGlossaryPhoto as photo, theoryListImage, type ModuleListIllustrations } from './theory-list-illustrations'

const example = (module: string, slug: string, caption: string, alt: string, description: string) =>
  theoryListImage(module, slug, 'exemple', caption, alt, description)

export const serviceListIllustrations: ModuleListIllustrations = {
  '202': [
    ['2.3 Mes vêtements', '2.3 Mes vêtements', 'Choisir la tenue adaptée à la situation',
      photo('202', 'tenue de travail', 'Tenue de travail', 'Les vêtements doivent être adaptés aux tâches et aux équipements du site.'),
      photo('202', 'équipement de protection individuelle', 'Protection prescrite', 'Portez les équipements imposés pour la tâche ou la zone.'),
      photo('208', 'conseil de vente', 'Tenue au contact du client', 'Au comptoir, portez une tenue propre et conforme aux consignes d’accueil.')],
  ],
  '203': [
    ['3.1 Se connaître — la fenêtre de Johari', '3.1 Se connaître — la fenêtre de Johari', 'Ce que chacun connaît de mon comportement',
      example('203', 'fenetre-johari', 'Les quatre zones de Johari', 'Un tableau croise ce que je connais de moi et ce que les autres connaissent de moi.',
        'Un retour précis peut éclairer un comportement qui se trouve dans la zone aveugle.'),
      photo('203', 'retour factuel', 'Donner un exemple précis', 'Décrivez un fait observé et la situation où vous l’avez remarqué.')],
    ["3.1.1 Les cinq piliers de l'identité (Hilarion Petzold)", '3.1 Se connaître — la fenêtre de Johari', 'Cinq repères pour parler de son identité',
      example('203', 'piliers-identite', 'Un exemple pour chaque pilier', 'Cinq cartes illustrent le corps, les relations, le travail, la sécurité matérielle et les valeurs.',
        'Les cinq piliers sont des repères de réflexion. Un exemple peut concerner plusieurs piliers.')],
    ['3.4 Six étapes de gestion des conflits', '3.3 et 3.4 Résoudre un conflit', 'Construire un accord à la réception',
      example('203', 'resoudre-conflit', 'Une discussion en six étapes', 'Deux collègues clarifient leurs objectifs, recherchent un terrain commun et essaient une solution datée.',
        'Précisez le problème, écoutez l’autre et convenez d’un contrôle pour vérifier l’accord.'),
      photo('203', 'accord', 'Noter l’accord', 'Consignez qui fait quoi et quand on en vérifie le résultat.')],
  ],
  '204': [
    ['4.1.1 Pourquoi est-elle devenue nécessaire ?', "4.1 L'étude de marché", 'Ce qui déclenche une étude de marché',
      photo('204', 'concurrence', 'Comparer les offres', 'Le développement de la concurrence invite à examiner les prix et les services.'),
      photo('204', 'bien de substitution', 'Chercher une autre solution', 'Si un autre produit peut répondre au même besoin, comparez son usage et ses conditions.'),
      example('204', 'declencheurs-etude', 'Préparer les questions de l’étude', 'Trois situations relient un nouveau marché, un produit de remplacement et une hausse de coûts à une question d’étude.',
        'Formulez ce que l’étude doit vérifier avant de récolter les données.')],
    ['4.2.2 Formes de marché (offre / demande)', '4.2 Types et formes de marché', 'Compter les offreurs et les demandeurs',
      example('204', 'formes-marche', 'Quatre formes de marché', 'Le tableau compare le monopole, l’oligopole, le polypole et le monopsone selon la répartition des acteurs.',
        'Délimitez d’abord le marché étudié. Le monopole concerne l’offre et le monopsone la demande.')],
    ['4.3.1 Taille géographique', "4.3 Taille d'un marché", 'Changer d’échelle géographique',
      example('204', 'echelles-marche', 'Du local au mondial', 'Des exemples relient les échelles locale, régionale, nationale, internationale et mondiale à leurs périmètres.',
        'Le périmètre décrit la zone où les échanges et la concurrence sont étudiés.')],
  ],
  '205': [
    ['5.5.1 Éléments qui composent les annonces', '5.5 La publicité', 'Repérer les éléments d’une annonce',
      example('205', 'anatomie-annonce', 'L’annonce d’un bac fictif', 'Une annonce fictive sépare le logo, le nom du produit, le titre, l’image, les informations et le slogan.',
        'Le titre capte l’attention. Les caractéristiques aident à reconnaître le produit et à comparer.')],
    ['5.5.2 Le concept AIDA', '5.5 La publicité', 'Suivre les quatre étapes du modèle AIDA',
      example('205', 'parcours-aida', 'De l’attention à l’action', 'Quatre cartes associent l’attention, l’intérêt, le désir et l’action à une annonce de bac.',
        'Chaque étape décrit une intention de la publicité. L’achat reste une décision du client.')],
    ['5.5.3 Publicité informative et suggestive', '5.5 La publicité', 'Comparer deux annonces pour le même produit',
      example('205', 'annonce-informative', 'Publicité informative', 'L’annonce indique les dimensions et le volume nominal d’un bac fictif.',
        'La publicité met en avant des caractéristiques que le client peut comparer.'),
      example('205', 'annonce-suggestive', 'Publicité suggestive', 'L’annonce montre un bac dans une ambiance lumineuse et évoque un atelier plus serein.',
        'La publicité cherche une association d’idées ou une émotion.')],
  ],
  '206': [
    ['6.2.1 Un modèle de communication — émetteur-récepteur', '6.2 Fonctionnement de la communication', 'Suivre un message et sa confirmation',
      example('206', 'message-et-feedback', 'Un changement de quai', 'Un émetteur transmet Quai B par radio. Le récepteur répète Quai B pour confirmer malgré le bruit.',
        'Utilisez des mots compris des deux côtés. Demandez une confirmation sur l’information importante.'),
      photo('206', 'interférence', 'Interférence', 'Lorsque le bruit gêne la réception, reprenez le message et vérifiez la compréhension.')],
  ],
  '207': [
    ["7.3 Motifs d'achat", "7.3 Motifs d'achat", 'Reconnaître plusieurs motifs d’achat',
      photo('207', 'motif d’achat', 'Un besoin concret', 'Le choix dépend de l’usage, du budget et de la date à respecter.'),
      example('207', 'motifs-achat', 'Autres raisons de choisir', 'Des exemples distinguent la curiosité, l’image de soi, la passion et l’achat d’impulsion.',
        'Posez une question au client pour comprendre ce qui compte pour lui.')],
  ],
  '208': [
    ['8.4.2 Exemple — conseil au comptoir', '8.4 et 8.5 Vente directe et à distance', 'Conseiller un bac en quatre étapes',
      photo('208', 'conseil de vente', 'Clarifier le besoin au comptoir', 'Demandez ce que la personne doit transporter avant de conseiller un produit.'),
      example('208', 'conseil-comptoir', 'Du besoin à la référence', 'Le parcours part de la demande de la cliente et se termine par la référence à transmettre au dépôt.',
        'Vérifiez dimensions, masse, disponibilité, prix et délai avant de confirmer le choix.')],
    ['8.8.3 Exemples actuels (liens support)', '8.8 Conditions générales de vente (CGV)', 'Savoir quoi chercher dans des CGV',
      example('208', 'reperes-cgv', 'Trois dossiers à vérifier', 'Un tableau associe des prestations postales, un abonnement de transport et des télécommunications à des questions à vérifier.',
        'Utilisez le document applicable à la prestation. Les liens du cours renvoient aux textes des prestataires.')],
  ],
  '209': [
    ["9.3.1 Qu'entend-on par bonne volonté ?", '9.3 Tolérance et geste commercial', 'Distinguer le geste commercial et la garantie',
      photo('209', 'geste commercial', 'Geste commercial', 'Appliquez les règles d’autorisation et notez l’avantage, les conditions et l’échéance.'),
      photo('209', 'garantie commerciale', 'Garantie', 'Vérifiez les droits et les engagements applicables au dossier de défaut.')],
  ],
}
