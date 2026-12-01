import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes, formatsBanqueHistorique } from './ancienne-banque-formats'

const { calcul, multiple, qcm, question } = formatsBanqueHistorique('v089')

function photo(file: string, alt: string, lines: number) {
  return {
    photoTask: { presentation: 'decrire-photo' as const, lines, image: {
      src: `/assets/logistique/600/602/commun/log-602-${file}-photo-v089.webp`, alt, caption: '',
      width: 140 as const, placement: 'avant' as const, visibility: 'both' as const,
    } },
  }
}

function demande(normal: string, falc: string, answer: string): LogistiqueDocumentQuestion {
  return { prompt: normal, wording: { normal, falc }, answer }
}

const planPalette = question(953, '602',
  'Préparez une couche d’emballages sur une europalette de 1 200 × 800 mm. Les cartons restent à l’intérieur du contour.',
  'Placez les cartons sur la palette. Tous les cartons doivent tenir sur une seule couche.',
  'Deux grands cartons côte à côte sur une moitié. Huit petits cartons en quatre colonnes et deux rangées sur l’autre moitié. La couche occupe toute la surface.', {
    table: {
      presentation: 'lire-document', title: 'Une couche sur europalette',
      headers: ['Quantité', 'Taille d’un carton'],
      rows: [['2 grands', '600 × 400 mm'], ['8 petits', '300 × 200 mm']],
      questions: [
        demande('Combien de petits cartons occupent la même surface qu’un grand ?',
          'Combien de petits cartons tiennent sur la place d’un grand ?', 'Quatre petits cartons : deux sur la longueur et deux sur la largeur.'),
        {
          ...demande('Tracez une disposition possible sur le plan. Chaque case fait 100 × 100 mm.',
            'Dessinez les cartons dans le cadre. Une petite case mesure 100 mm de côté.',
            'Solution possible : deux grands cartons côte à côte dans la moitié supérieure, puis huit petits cartons sur quatre colonnes et deux rangées dans la moitié inférieure.'),
          figure: {
            src: '/assets/logistique/600/602/commun/log-602-palette-grille-schema-v089.webp',
            correctionSrc: '/assets/logistique/600/602/commun/log-602-palette-chargee-schema-v089.webp',
            alt: 'Contour rectangulaire d’une palette de 1 200 × 800 mm quadrillé en 12 colonnes sur 8 rangées.',
            caption: '',
          },
        },
        demande('Cette disposition laisse-t-elle une surface disponible ? Justifiez.',
          'Reste-t-il de la place libre sur la palette ? Expliquez.',
          'Toute la surface de 0,96 m² est occupée. Les deux grands cartons occupent 0,48 m², comme les huit petits cartons.'),
      ],
    },
  })

export const ancienneBanqueContenantsV089: LogistiqueUnit[] = [
  calcul(941, '602', 'Calculez le rapport longueur sur largeur du module 600 × 400 mm. Quel avantage apporte ce format modulaire ?',
    'La base mesure 600 mm sur 400 mm. Divisez la longueur par la largeur. Pourquoi garder des dimensions communes ?',
    '600 ÷ 400 = 1,5 = 3 ÷ 2.', 'Rapport 3:2. Des dimensions compatibles aident à occuper la surface des palettes et à combiner les emballages.'),
  calcul(942, '602', 'Comparez la proportion d’un carton de 861 × 574 mm avec celle du module 600 × 400 mm. Calculez le facteur d’échelle.',
    'Comparez les longueurs en faisant 861 ÷ 600. Comparez les largeurs en faisant 574 ÷ 400. Trouvez-vous le même résultat ?',
    '861 ÷ 600 = 1,435. 574 ÷ 400 = 1,435.',
    'Même coefficient, 1,435. Les rectangles sont proportionnels. Le carton est plus grand et doit être vérifié par rapport au support utilisé.'),
  question(943, '602', 'Décrivez un empilage croisé de colis et précisez son objectif.',
    'On tourne les cartons d’une couche sur deux. Pourquoi change-t-on le sens des cartons ?',
    'Des couches différentes décalent les joints et peuvent stabiliser l’ensemble. Choisir une disposition compatible avec les cartons, leur résistance et le plan de chargement.'),
  question(944, '602', 'Expliquez comment le dessin réalise un empilage croisé. Identifiez l’orientation des colis dans les deux couches.',
    'Regardez les deux couches de cartons. Dans quel sens les cartons sont-ils posés en bas ? Et en haut ?',
    'Les longs côtés du haut sont perpendiculaires à ceux du bas. Les lignes de séparation ne se superposent pas toutes, ce qui crée une disposition croisée.',
    photo('empilage-croise', 'Une palette porte deux couches de cartons de couleurs différentes. Les joints se croisent entre les couches.', 2)),
  question(945, '602', 'Pourquoi définir des hauteurs de cartons et de charge compatibles avec les équipements du dépôt ?',
    'Le chariot doit placer la palette dans un rayonnage. Pourquoi mesurez-vous la hauteur des cartons et de la palette chargée ?',
    'Des hauteurs prévues permettent de planifier le nombre de couches, de respecter les dégagements et de placer la charge dans le rayonnage ou le véhicule.'),
  question(946, '602', 'Donnez trois longueurs et largeurs compatibles avec un module de 600 × 400 mm en conservant une longueur de 600 mm.',
    'Les cartons font tous 600 mm de long. Donnez la largeur du module, sa moitié et son quart.',
    '600 × 400 mm, 600 × 200 mm et 600 × 100 mm.',
    { numberedAnswers: ['600 × 400 mm', '600 × 200 mm', '600 × 100 mm'] }),
  question(947, '602', 'Identifiez la nervure dite « tête de taureau ». Quel contrôle conditionne l’utilisation de ce bac sur un convoyeur à rouleaux ?',
    'Regardez le dessous du bac. Donnez le nom de cette forme. Que vérifiez-vous avant de poser le bac sur des rouleaux ?',
    'Fond nervuré dit « tête de taureau ». Vérifier la compatibilité donnée par les fabricants du bac et du convoyeur, notamment les appuis et l’écartement des rouleaux. Un fond non adapté peut se coincer.',
    photo('fond-tete-taureau', 'Vue du dessous d’un bac avec deux reliefs symétriques, chacun terminé par deux pointes.', 3)),
  question(948, '602', 'Nommez le pictogramme qui peut indiquer l’aptitude au contact alimentaire. Que faut-il vérifier en plus ?',
    'Sur une boîte, deux objets dessinés indiquent qu’elle peut toucher des aliments. Nommez-les. Que devez-vous vérifier avant de l’utiliser ?',
    'Un verre et une fourchette. Vérifier les conditions prévues par le fabricant, notamment la durée, la température et les types d’aliments compatibles.'),
  question(949, '602', 'Interprétez le pictogramme représenté sur le récipient.',
    'Regardez le verre et la fourchette. Que veut dire ce symbole sur un bac ?',
    'Le récipient est destiné au contact avec les aliments, dans les conditions d’utilisation prévues.',
    photo('contact-alimentaire', 'Silhouettes d’un verre à pied et d’une fourchette.', 1)),
  planPalette,
  question(954, '602', 'Donnez quatre formats dont des exemplaires identiques peuvent remplir le module 600 × 400 mm.',
    'Donnez quatre tailles de petits cartons qui peuvent remplir un cadre de 600 × 400 mm. Vous pouvez tourner les cartons.',
    '400 × 300 mm (2 à 90°), 300 × 200 mm (4), 200 × 200 mm (6) et 200 × 100 mm (12).',
    { numberedAnswers: ['400 × 300 mm', '300 × 200 mm', '200 × 200 mm', '200 × 100 mm'] }),
  qcm(955, '602', 'Retrouvez les dimensions du module de base qui se répète quatre fois sur une europalette de 1 200 × 800 mm, en deux rangées de deux cartons.',
    'Sur une palette de 1 200 × 800 mm, posez quatre cartons identiques. Deux sur la longueur et deux sur la largeur. Quelle mesure convient ?',
    '600 × 400 mm', ['600 × 200 mm', '600 × 400 mm', '400 × 400 mm', '800 × 600 mm']),
  question(956, '602', 'Qu’apporte le recours à des formats modulaires compatibles lors de la palettisation ?',
    'Plusieurs cartons se rangent bord à bord sur la palette. Quel est l’avantage de ces tailles ?',
    'Elles occupent la surface de manière régulière, facilitent la répétition des couches et limitent les débords. Vérifier la stabilité et la résistance à l’empilage.'),
  question(957, '602', 'Citez trois avantages possibles d’un bac plastique réutilisable par rapport à un carton à usage unique.',
    'Donnez trois raisons de choisir un bac plastique rigide pour plusieurs trajets.',
    'Selon le modèle, le bac résiste mieux à l’humidité, se nettoie pour être réutilisé et peut mieux s’emboîter à l’empilage. Respecter la charge admissible.'),
  question(958, '602', 'Citez trois secteurs qui emploient des bacs plastiques et précisez un contenu par secteur.',
    'Dans quels trois secteurs utilise-t-on des bacs plastiques ? Donnez un exemple de produit pour chacun.',
    'Agroalimentaire : cagettes de fruits. Pharmacie : contenants de médicaments. Automobile : bacs de petites pièces. Chaque bac doit convenir à son contenu.'),
  question(959, '602', 'Citez quatre configurations courantes du fond d’un bac plastique.',
    'Le dessous d’un bac peut avoir des formes différentes. Donnez quatre exemples.',
    'Fond plat, fond renforcé, fond à nervures d’appui et fond ajouré.',
    { numberedAnswers: ['Fond plat', 'Fond renforcé', 'Fond nervuré', 'Fond ajouré'] }),
  qcm(960, '602', 'Quelle caractéristique distingue un fond de bac à claire-voie ?',
    'Que voyez-vous sous un bac avec un fond à claire-voie ?',
    'Des ouvertures entre des éléments de support.', [
      'Des ouvertures entre des éléments de support.', 'Une surface pleine et lisse.',
      'Un couvercle articulé.', 'Une double paroi complètement étanche.',
    ]),
  question(961, '602', 'Quels critères contrôlez-vous avant de choisir un bac ventilé pour un lot de fruits frais ?',
    'Les fruits doivent rester en bon état. Que vérifiez-vous avant de les mettre dans un bac avec des trous ?',
    'Vérifier l’aptitude au contact alimentaire, l’état et la propreté du bac, ainsi que les exigences de ventilation et de température prévues pour ces fruits.'),
  question(962, '602', 'Donnez trois exemples de modèles de bacs empilables.',
    'Proposez trois types de bacs que l’on peut poser les uns sur les autres.',
    'Par exemple un bac à parois pleines, une cagette ajourée et un bac à couvercle conçu pour l’empilage. Vérifier la compatibilité et les charges admissibles.'),
  question(963, '602', 'Comment une nervure au fond d’un bac peut-elle améliorer la stabilité de sa position sur le bac inférieur ?',
    'Le dessous du bac s’emboîte dans celui du dessous. Quel mouvement est limité ?',
    'L’emboîtement limite le glissement latéral entre deux bacs compatibles et aide à maintenir la pile en place.'),
  question(964, '602', 'D’après le plan, exprimez la longueur et la largeur du format 400 × 300 mm en fonction des côtés du format 600 × 400 mm.',
    'Regardez les deux petits rectangles. Comparez leurs côtés avec ceux du grand cadre. Quel côté est égal ? Quel côté vaut la moitié ?',
    'La longueur de 400 mm du petit format correspond à la largeur du grand. Sa largeur de 300 mm vaut la moitié de la longueur de 600 mm.',
    photo('module-scinde', 'Un rectangle de 600 × 400 mm est divisé en deux. Chaque petit rectangle a un côté de 300 mm et un côté de 400 mm.', 2)),
  question(966, '602', 'Que faut-il confirmer avant d’utiliser un bac à fond nervuré sur une installation mécanisée ?',
    'Le bac a des reliefs dessous. Avant de le mettre sur le tapis ou les rouleaux, que devez-vous vérifier ?',
    'Confirmer que la forme du fond, les dimensions et la masse sont compatibles avec l’installation. Appliquer la consigne du poste et utiliser un bac compatible si le modèle risque de se bloquer.'),
  question(972, '605', 'Quel secteur utilise les ThermoCare Box de La Poste ? Expliquez le rôle de l’isolation et des éléments thermiques validés.',
    'On envoie des médicaments qui doivent rester entre 2 °C et 8 °C. Pourquoi utilise-t-on une caisse isotherme prévue pour cette plage ?',
    'Le secteur pharmaceutique. Une ThermoCare Box Cold, préparée selon le protocole, utilise une isolation et des éléments à changement de phase pour maintenir la plage prévue pendant le transport validé.'),
  multiple(973, '602', 'Sélectionnez les affirmations exactes concernant les bacs de transport et le maintien en température.',
    'Lisez les phrases sur les bacs et les colis frais. Cochez les deux phrases justes.', [
      'Un bac plastique adapté peut résister à l’humidité.',
      'Un médicament sensible doit suivre une plage de température adaptée.',
    ], [
      'On peut mettre tout bac sur tout convoyeur.',
      'Un bac plastique adapté peut résister à l’humidité.',
      'Un médicament sensible doit suivre une plage de température adaptée.',
      'Tout bac fermé suffit pour maintenir la chaîne du froid.',
    ]),
]

const introduction = 'Un fournisseur de pièces prépare des expéditions régulières avec des bacs réutilisables de La Poste. Suivez le bac jusqu’à sa remise en circulation.'
const nomDuBac = 'Dispobox'
const pool = 'Pool fermé.'

function etape(normal: string, falc: string, answer: string): LogistiqueDocumentQuestion {
  return { ...demande(normal, falc, answer), points: 1 }
}

export const ancienneBanqueDispoboxV089: LogistiqueUnit = {
  id: 'log-605-cas-retour-bacs-pdf-0969-v089', module: '605', revision: 'ancienne-banque-v089',
  kind: 'situation', approvedFor: deuxDiplomes, prompt: introduction, answer: '',
  wording: {
    normal: introduction,
    falc: 'Vous envoyez des pièces dans un bac réutilisable de La Poste. Suivez le bac de la commande jusqu’à son retour.',
  },
  table: {
    presentation: 'cas-mixte', supportOnce: true, title: 'Le bac qui revient',
    headers: ['Acteur', 'Dans le cas'],
    rows: [['Expéditeur', 'Un fournisseur de pièces.'], ['Destinataire', 'Un atelier qui réceptionne et vide le bac.']],
    questions: [
      {
        ...etape('Identifiez le bac réutilisable du service postal choisi.',
          'Comment s’appelle le bac réutilisable de La Poste ?', nomDuBac),
        kind: 'choix', options: ['PostPac', nomDuBac, 'Palette Europe'],
      },
      {
        ...etape('Au repère 1, par quel canal le fournisseur commande-t-il les bacs ?',
          'Suivez le repère 1. Où l’entreprise commande-t-elle les bacs ?', 'Dans le service en ligne de commande de Dispobox, après inscription.'),
        figure: {
          src: '/assets/logistique/600/605/commun/log-605-circuit-dispobox-schema-v089.webp',
          alt: 'Une boucle fléchée relie les repères de 1 à 6. La dernière flèche revient au repère 1.',
          caption: '', compact: true,
        },
      },
      etape('Au repère 2, qui reçoit les bacs et dans quel état ?',
        'La Poste livre les bacs à l’entreprise. Sont-ils vides ou pleins à ce moment ?', 'Le fournisseur reçoit des bacs vides, prêts à être utilisés.'),
      etape('Au repère 3, que fait le fournisseur avant la remise des colis à La Poste ?',
        'L’entreprise prépare les pièces. Que fait-elle avec le bac ?', 'Mettre les pièces dans le bac, les caler, fermer le bac et l’identifier avant l’expédition.'),
      etape('Au repère 4, à qui la prestation d’acheminement remet-elle les pièces ?',
        'Après le transport, qui reçoit les pièces dans ce cas ?', 'À l’atelier destinataire, selon la remise prévue.'),
      etape('Au repère 5, que devient le bac après la remise des pièces dans le scénario ?',
        'L’atelier sort les pièces du bac. Qui récupère le bac vide ?', 'La Poste reprend le bac vidé lors de la livraison prévue dans le scénario.'),
      etape('Au repère 6, comment l’opérateur prépare-t-il un nouveau cycle ?',
        'Le bac est revenu à La Poste. Que fait La Poste avant de l’envoyer de nouveau ?', 'L’opérateur nettoie le bac, vérifie son état et le remet à disposition pour une prochaine commande.'),
      {
        ...etape('Classez le système : le contenant reste la propriété de La Poste et revient à son parc après usage.',
          'La Poste garde la propriété du bac. Le bac revient chez elle après usage. Quel type de circuit est-ce ?', pool),
        kind: 'choix', options: [pool, 'Pool ouvert.', 'Emballage à usage unique.'],
      },
      etape('Quels quatre avantages opérationnels justifient le choix de ce parc pour des expéditions régulières ?',
        'Donnez quatre avantages de ce bac pour les prochains envois.',
        'Plusieurs formats, protection rigide, réutilisation après nettoyage par l’opérateur et récupération du bac à la livraison prévue.'),
    ],
  },
}
