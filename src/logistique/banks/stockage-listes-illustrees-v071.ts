import { explainGlossaryPhoto as photo, theoryListImage, type ModuleListIllustrations } from './theory-list-illustrations'

const example = (module: string, slug: string, caption: string, alt: string, description: string) =>
  theoryListImage(module, slug, 'exemple', caption, alt, description)

const scene = (module: string, slug: string, caption: string, alt: string, description: string) =>
  theoryListImage(module, slug, 'photo', caption, alt, description)

export const storageListIllustrations: ModuleListIllustrations = {
  '401': [
    ['1.2.1 Fonction de sécurité', '1.2 Aperçu des fonctions de stockage', 'Trois aléas couverts par le stock de sécurité',
      photo('902', 'arrivage confirmé', 'Retard de livraison', 'Une livraison peut être confirmée et arriver plus tard que prévu.'),
      photo('401', 'Réassort', 'Variation de la demande', 'Une hausse de consommation peut vider l’emplacement plus vite.'),
      photo('902', 'non-conformité', 'Marchandise inutilisable', 'Un dommage peut réduire la quantité effectivement utilisable après contrôle.')],
  ],
  '403': [
    ['3.1.4 Lignes ou rangées', '3.1 à 3.3 Stockage au sol et rayonnages', 'Comparer les accès vus de dessus',
      example('403', 'stockage-en-lignes', 'Unités l’une derrière l’autre', 'Deux files de trois unités sont visibles derrière deux accès à l’allée.',
        'Depuis l’allée, on atteint la première unité de chaque file. Retirer la première rend la suivante accessible.'),
      example('403', 'stockage-en-rangees', 'Unités côte à côte', 'Une allée longe deux rangées et donne accès à chaque emplacement.',
        'Le long de l’allée, on peut atteindre chaque emplacement séparément.')],
    ['3.9 Rayonnage mobile', '3.8 à 3.12 Autres installations', 'Ouvrir une allée dans un rayonnage mobile',
      scene('403', 'archives-mobiles', 'Compartiments mobiles', 'Des rayonnages d’archives sur rails libèrent une allée entre deux unités.', 'Les compartiments mobiles peuvent libérer de la place pour des dossiers et des archives.'),
      photo('403', 'Rayonnage mobile', 'Palettiers mobiles', 'Une allée s’ouvre à la demande. Le choix dépend entre autres des besoins d’accès et de la rotation.')],
  ],
  '404': [
    ['4.4.3 Netteté (clarté)', '4.4 Conditions pour un stockage optimal', 'Identifier une marchandise et son emplacement',
      photo('404', 'Zone de stockage', 'Délimiter les zones', 'Séparez réception, stockage et départ. Attribuez les zones suivant les contraintes des produits.'),
      photo('404', 'Marquage', 'Rendre le parcours visible', 'Les signes et le marquage aident à repérer les zones sans recherche inutile.'),
      example('404', 'adresse-entrepot', 'Référence et adresse de stockage', 'L’exemple distingue un numéro d’article et une adresse décomposée en zone, travée et niveau.',
        'La référence identifie l’article. L’adresse indique où le trouver.')],
  ],
  '407': [
    ['7.4 Diagrammes de capacité de charge', '7.4 Diagramme de capacité de charge', 'Lire les paramètres du diagramme',
      example('407', 'capacite-distance', 'Lecture par distance', 'Un tableau fictif relie la distance horizontale du centre de gravité à une capacité.',
        'Repérez la distance de charge avant la lecture. Utilisez les valeurs affichées sur l’engin réel.'),
      example('407', 'capacite-hauteur', 'Lecture par distance et hauteur', 'Un tableau fictif croise deux distances de charge et deux hauteurs.',
        'Quand la hauteur figure sur le document, sélectionnez la combinaison applicable à la manœuvre.')],
  ],
  '408': [
    ['Exemples', '8.5 Charge au sol', 'Distinguer charge moyenne et charge ponctuelle',
      example('408', 'charge-moyenne', 'Moyenne sur une surface', 'Le calcul répartit 68 000 kg sur 130 mètres carrés et obtient environ 523 kg par mètre carré.',
        'Le résultat est une moyenne. Les charges ponctuelles et les données du bâtiment restent à vérifier.'),
      photo('408', 'Charge ponctuelle', 'Pression sur une petite surface', 'La platine d’un rayonnage reporte une charge sur une zone beaucoup plus petite que l’entrepôt.')],
  ],
  '409': [
    ['Porte-à-faux vs bras porteurs', '9.2 Reconnaître les engins au sol', 'Regarder la position de la charge par rapport aux appuis',
      photo('409', 'Porte-à-faux', 'Porte-à-faux', 'La charge avance à l’extérieur de la base des appuis.'),
      photo('409', 'Bras porteurs', 'Bras porteurs', 'Les bras bas passent de chaque côté de la zone de prise et soutiennent l’engin.')],
    ['9.4.2 Types de courses', '9.4 Parties de l’engin', 'Comparer les trois types de levée',
      example('409', 'types-levee', 'Le mât change-t-il de hauteur ?', 'Trois vues d’un mât distinguent levée libre absente, partielle et complète.',
        'Vérifiez la course réelle de l’engin avant de travailler sous une hauteur limitée.')],
    ['9.6.1 Guidage', '9.6 FTS / AGV', 'Comparer guidage par induction et guidage optique',
      example('409', 'guidage-inductif', 'Guidage par induction', 'Une coupe situe un câble noyé sous le sol et un capteur au-dessus du sol.',
        'Le capteur suit le signal du câble enterré.'),
      scene('409', 'guidage-optique', 'Guidage optique', 'Un capteur fixé bas suit une bande visible sur le sol.', 'Le capteur optique détecte la bande de guidage.')],
    ['9.8.1 Fonctionnement', '9.8 AutoStore', 'Associer la grille, les robots et les caisses',
      photo('409', 'AutoStore', 'Grille et robots', 'Les robots circulent sur la grille et accèdent aux colonnes de caisses.'),
      scene('409', 'caisse-robotisee', 'Caisse compartimentée', 'Un bac à séparations rigides arrive au poste de prélèvement.', 'Les compartiments séparent les références présentes dans une même caisse.')],
  ],
  '410': [
    ['10.2.5 Règles de levage (grue / pont)', '10.2 Engins de levage', 'Contrôler la zone, les élingues et la prise de charge',
      photo('410', 'Pont roulant suspendu', 'Zone de levage', 'Écartez les personnes de la zone. Ne vous placez jamais sous une charge suspendue.'),
      scene('410', 'controle-elingue', 'Vérifier l’état', 'Une élingue en bon état est comparée à une élingue effilochée sur un établi.', 'Un équipement détérioré sort du service. Vérifiez le marquage et le contrôle selon la procédure.'),
      scene('410', 'protection-aretes', 'Protéger les arêtes', 'Un protecteur se trouve entre une arête métallique et une élingue textile.', 'Utilisez une protection compatible avec la charge et l’élingue.'),
      scene('410', 'crochet-linguet', 'Attacher dans le fond du crochet', 'Le linguet ferme le crochet et l’œil de l’élingue repose dans le fond.', 'L’élingue doit rester sans nœud et sans torsion. Ne la posez pas à la pointe du crochet.'),
      photo('410', 'Palonnier', 'Répartir les points de prise', 'Pour une charge longue, utilisez le dispositif prévu. Le crochet doit être au-dessus du centre de gravité.'),
      example('410', 'angle-elingue', 'Repérer l’angle β', 'L’angle est indiqué entre un brin de l’élingue et la verticale passant par le crochet.',
        'Plus cet angle augmente, plus la tension dans le brin augmente pour une même charge. Vérifiez les limites du matériel et sa notice.')],
  ],
}
