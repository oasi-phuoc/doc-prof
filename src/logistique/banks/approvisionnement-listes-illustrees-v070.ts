import { explainGlossaryPhoto as photo, theoryListImage, type ModuleListIllustrations } from './theory-list-illustrations'

const example = (module: string, slug: string, caption: string, alt: string, description: string) =>
  theoryListImage(module, slug, 'exemple', caption, alt, description)

const pallet = (slug: string, caption: string, alt: string, description: string) =>
  theoryListImage('306', slug, 'photo', caption, alt, description)

const instrument = (slug: string, caption: string, alt: string, description: string) =>
  theoryListImage('308', slug, 'photo', caption, alt, description)

export const procurementListIllustrations: ModuleListIllustrations = {
  '301': [
    ['Missions stratégiques (planification)', "1.1 La procédure d'approvisionnement", 'Préparer les achats sur la durée',
      photo('301', 'Sourcing', 'S’assurer des sources', 'Identifiez les fournisseurs qui peuvent assurer un approvisionnement dans la durée.'),
      example('301', 'achats-strategiques', 'Organiser un achat récurrent', 'Un tableau relie les conditions, le produit, le savoir-faire, le processus et la continuité à des décisions d’achat.',
        'Définissez les conditions de livraison et la manière de gérer les difficultés avant de passer les commandes.')],
    ['Missions opérationnelles (exécution)', "1.1 La procédure d'approvisionnement", 'De la commande au contrôle à la réception',
      photo('301', 'Commande', 'Passer la commande', 'Transmettez la référence, les quantités et les conditions au fournisseur.'),
      photo('902', 'arrivage confirmé', 'Suivre le délai', 'Confirmez la date attendue et notez un éventuel changement.'),
      photo('902', 'rapprochement', 'Contrôler la livraison', 'Comparez le bon de livraison, la commande et le comptage à la réception.')],
    ['1.2 Make or Buy (faire ou acheter)', '1.2 Make or Buy (faire ou acheter)', 'Comparer la fabrication et l’achat',
      photo('104', 'production', 'Make — fabriquer', 'L’entreprise utilise ses moyens et ses compétences pour fabriquer.'),
      photo('301', 'Approvisionnement', 'Buy — acheter', 'L’entreprise compare les fournisseurs et leurs conditions de livraison.')],
  ],
  '306': [
    ['6.3.1 Normes de qualité (repères)', '6.3 EPAL et le circuit ouvert', 'Repérer les marquages et l’état de la palette',
      photo('306', 'Palette EUR / EPAL 1', 'Identifier le type de palette', 'Repérez les marques correspondant au support et appliquez les conditions du pool.'),
      photo('306', 'Déclassement', 'Examiner l’état de la palette', 'Un défaut visible doit être traité selon les critères d’échange applicables.'),
      example('306', 'reperes-palette', 'Les zones à contrôler', 'Une fiche distingue le marquage, les planches et fixations, et les signes de réparation ou de détérioration.',
        'Vérifiez les repères avec les critères d’échange et de réparation applicables au support.')],
    ["6.4.1 Pools d'engins échangeables", '6.4 Échange de palettes EUR', 'Comparer un circuit ouvert et un circuit fermé',
      photo('306', 'Circuit ouvert', 'Circuit ouvert', 'L’échange suit la convention et les critères d’équivalence du pool.'),
      photo('306', 'Circuit fermé', 'Circuit fermé', 'Les supports repartent vers le gestionnaire selon les dispositions du circuit.')],
    ['6.7 Supports de charge sur roulettes', '6.7 Les supports sur roulettes', 'Reconnaître trois supports roulants',
      pallet('palette-roulettes', 'Palette à roulettes', 'Une plateforme métallique basse porte des roulettes à une extrémité.', 'Ce modèle se déplace en soulevant l’extrémité opposée aux roues.'),
      photo('306', 'Rollbox', 'Rollcontainer', 'Le chariot grillagé regroupe de petits lots sur un trajet court.'),
      pallet('conteneur-collecte', 'Conteneur de collecte', 'Un grand conteneur roulant contient des bacs de courrier.', 'Le centre regroupe le courrier avant le tri et le transfert.')],
  ],
  '308': [
    ['8. Les contrôles de quantités', '8. Les contrôles de quantités', 'Repérer les unités selon leur usage',
      example('308', 'unites-volume', 'Volumes', 'Le tableau convertit un baril, les gallons américain et britannique, et une pinte impériale.',
        'Précisez le système de mesure avant de convertir un gallon.'),
      example('308', 'unites-articles', 'Quantité, longueur et masse', 'Le tableau indique les valeurs d’une paire, d’une douzaine, d’une grosse, d’un pouce et d’un carat.',
        'Notez la grandeur et l’unité avant de rapprocher les résultats.'),
      example('308', 'unites-transport', 'Repères du transport maritime', 'Le tableau sépare le shipping ton, la jauge brute et l’équivalent vingt pieds.',
        'Ces trois repères désignent des grandeurs ou usages différents.')],
    ['8.2.3 Accessoires de mesure des longueurs (précision)', '8.2 Techniques de comptage', 'Choisir un instrument de mesure de longueur',
      photo('308', 'pied à coulisse', 'Pied à coulisse', 'Mesurez le diamètre, une épaisseur ou une profondeur selon le modèle.'),
      photo('308', 'micromètre', 'Micromètre', 'Placez la petite pièce entre les touches et respectez le mode d’emploi.'),
      photo('308', 'gabarit', 'Gabarit', 'Vérifiez si la pièce ou l’enveloppe correspond au format à contrôler.')],
    ['8.2.4 Mesure des volumes', undefined, 'Mesurer un volume selon le produit',
      instrument('pompe-piston', 'Pompe à piston', 'Un modèle de banc montre le piston à l’intérieur d’un cylindre transparent.', 'Le volume par cycle et le nombre de cycles permettent d’estimer le volume déplacé.'),
      photo('308', 'débitmètre', 'Débitmètre', 'Il mesure le débit d’un fluide dans la conduite. Suivez les caractéristiques du modèle.'),
      instrument('scanner-volumetrique', 'Scanner volumétrique', 'Un capteur au-dessus d’une plateforme mesure les dimensions d’un colis.', 'Les dimensions aident à estimer la place nécessaire au stockage ou au transport.')],
    ['8.2.5 Mesure du poids', undefined, 'Comparer la masse et mesurer une force',
      instrument('balance-bras-egaux', 'Comparer les masses', 'Une balance à deux plateaux compare une pièce avec des masses connues.', 'À l’équilibre, des bras égaux permettent de comparer les masses.'),
      photo('308', 'dynamomètre', 'Mesurer une force', 'Un dynamomètre mesure une force. L’indication de force se lit en newtons.')],
    ['8.2.5 Mesure du poids', undefined, 'Deux balances à levier',
      instrument('balance-bras-egaux', 'Balance à bras égaux', 'Deux plateaux sont suspendus à la même distance du pivot central.', 'Réglez la comparaison à l’aide de masses connues.'),
      instrument('balance-romaine', 'Balance romaine', 'Le pivot est près du plateau. Le contrepoids se déplace sur le bras plus long.', 'Faites la lecture sur le bras gradué à la position d’équilibre.')],
    ['8.2.5 Mesure du poids', undefined, 'Du ressort au pesage suspendu',
      example('308', 'ressort-force', 'Déformation d’un ressort', 'Deux longueurs de ressort illustrent l’effet d’une force sur l’allongement.',
        'L’usure peut fausser l’indication. Une graduation en masse dépend de la gravité locale.'),
      instrument('dynamometre-traction', 'Dynamomètre de traction', 'L’appareil est fixé au bâti au-dessus d’une masse d’essai suspendue.', 'Utilisez un dispositif prévu pour le pesage suspendu et suivez les consignes de levage.')],
    ['8.3 Utilisation des balances', '8.3 Utilisation des balances', 'Vérifier la balance avant la mesure',
      photo('308', 'pont-bascule', 'Choisir la balance adaptée', 'Vérifiez la plage de charge et que l’instrument est prévu pour le véhicule ou l’objet.'),
      example('308', 'preparer-balance', 'Trois contrôles avant de peser', 'Une fiche montre le contrôle de la propreté, de la plage de mesure et du temps de stabilisation.',
        'Respectez le mode d’emploi. Faites entretenir l’instrument selon les consignes.')],
    ['8.3.1 Tarer et calibrer', '8.3 Utilisation des balances', 'Distinguer quatre opérations',
      example('308', 'tare-et-controle', 'Tare, zéro, étalonnage et ajustage', 'Quatre cartes expliquent le récipient vide, le plateau vide, la masse de référence et l’intervention sur l’instrument.',
        'L’étalonnage constate un écart. L’ajustage intervient sur l’instrument.'),
      photo('308', 'tare', 'Peser sans l’emballage', 'Tarez avec le récipient vide si la procédure le prévoit.')],
  ],
  '309': [
    ['9.3 Critères de qualité', '9.1 à 9.4 La qualité et ses critères', 'Distinguer un avis et une mesure',
      example('309', 'qualite-criteres', 'Deux critères pour le même bac', 'Une personne donne son avis sur la poignée. Un opérateur mesure la largeur et la compare à la tolérance.',
        'Un jugement personnel et un résultat mesuré apportent des informations différentes. On peut quantifier les réponses à un sondage.'),
      photo('309', 'Mesure', 'Contrôler une caractéristique', 'Comparez la mesure à l’exigence définie pour le produit.')],
  ],
  '312': [
    ['12.5.5–12.5.7 Comptabilisations', '12.5 Gestion des stocks', 'Comparer les effets des mouvements en stock',
      example('312', 'mouvements-stock', 'Stock total et stock disponible', 'Un tableau compare une entrée physique disponible, une entrée en assurance qualité, sa libération et une réservation.',
        'Distinguez le mouvement physique et le changement de statut. Le stock total peut rester identique si seule la réservation change.'),
      photo('312', 'Stock réservé', 'Pièces réservées', 'La quantité reste physiquement présente jusqu’à la sortie, mais elle est déjà affectée.')],
  ],
}
