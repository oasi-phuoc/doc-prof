import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'

const questions: LogistiqueDocumentQuestion[] = [
  {
    prompt: 'Le projet prévoit un rayonnage de 36 m. À quelle catégorie d’installation de stockage appartient-il ?',
    wording: {
      normal: 'Le projet prévoit un rayonnage de 36 m. À quelle catégorie d’installation de stockage appartient-il ?',
      falc: 'Le rayonnage fait 36 m de haut. Nommez ce type d’entrepôt.',
    },
    answer: 'Un entrepôt à grande hauteur, avec un rayonnage de grande hauteur.',
    points: 1,
  },
  {
    kind: 'calcul',
    prompt: 'Une palette chargée mesure 1,45 m. La traverse mesure 100 mm et le jeu vertical est de 14 cm. Calculez le pas vertical d’un niveau, en mètres.',
    wording: {
      normal: 'Une palette chargée mesure 1,45 m. La traverse mesure 100 mm et le jeu vertical est de 14 cm. Calculez le pas vertical d’un niveau, en mètres.',
      falc: 'La palette chargée mesure 1,45 m. Laissez 14 cm de vide au-dessus. La barre suivante mesure 100 mm de haut. Calculez la hauteur totale d’un niveau en mètres.',
    },
    calculation: '100 mm = 0,10 m. 14 cm = 0,14 m.\n1,45 + 0,14 + 0,10 = 1,69 m.',
    answer: 'Il faut 1,69 m par niveau.',
    points: 2,
  },
  {
    kind: 'calcul',
    prompt: 'Le modèle d’exercice suppose que les 36 m sont utilisables. Déterminez le nombre maximal de niveaux entiers dans ce modèle.',
    wording: {
      normal: 'Le modèle d’exercice suppose que les 36 m sont utilisables. Déterminez le nombre maximal de niveaux entiers dans ce modèle.',
      falc: 'Pour ce calcul, vous pouvez utiliser les 36 m de hauteur. Chaque niveau prend la place calculée juste avant. Combien de niveaux entiers pouvez-vous placer ?',
    },
    calculation: '36 ÷ 1,69 = 21,30…\n21 × 1,69 = 35,49 m. 22 × 1,69 = 37,18 m.',
    answer: '21 niveaux dans le modèle. Sur un projet réel, la hauteur utile et les dégagements sont à vérifier.',
    points: 1,
  },
  {
    kind: 'calcul',
    prompt: 'À partir du relevé, déterminez le stock maximal de chacun des huit articles, en palettes. Détaillez le calcul pour l’article G.',
    wording: {
      normal: 'À partir du relevé, déterminez le stock maximal de chacun des huit articles, en palettes. Détaillez le calcul pour l’article G.',
      falc: 'Lisez le tableau. Pour chaque article, calculez le nombre maximal de palettes. Montrez votre calcul pour l’article G.',
    },
    calculation: 'A : 2 ÷ 0,20 = 10. B : 5 ÷ (5 ÷ 6) = 6. C : 2 ÷ (1 ÷ 3) = 6. D : 6 ÷ (3 ÷ 4) = 8.\nE : 8. F : 1 ÷ 0,20 = 5. G : 4 + (500 ÷ 250) = 6. H : 3 ÷ 0,60 = 5.',
    answer: 'A : 10, B : 6, C : 6, D : 8, E : 8, F : 5, G : 6 et H : 5 palettes.',
    points: 4,
  },
  {
    prompt: 'Placez les stocks maximaux sur le schéma. Placez au moins une palette de chaque article au sol. Regroupez les palettes d’un même article par des côtés communs. Tenez compte de l’ordre de sortie : D, B, A, G, H, F, E, C.',
    wording: {
      normal: 'Placez les stocks maximaux sur le schéma. Placez au moins une palette de chaque article au sol. Regroupez les palettes d’un même article par des côtés communs. Tenez compte de l’ordre de sortie : D, B, A, G, H, F, E, C.',
      falc: 'Écrivez une lettre par case. Utilisez les nombres de palettes calculés juste avant. Placez au moins une palette de chaque lettre sur la ligne du bas. Les cases d’une même lettre doivent se toucher par les côtés. Placez les articles les plus demandés près de la sortie. Ordre de demande : D, B, A, G, H, F, E, C.',
    },
    answer: 'Une répartition possible, de haut en bas :\nD D A A G E E E C\nD D A A G H F E C\nD B B A G H F E C\nD B B A G H F E C\nD B A A G H F E C\nD B A A G H F E C',
    points: 1.5,
    figure: {
      src: '/assets/logistique/400/408/commun/log-408-entrepot-valais-grille-schema-v079.webp',
      correctionSrc: '/assets/logistique/400/408/commun/log-408-entrepot-valais-corrige-schema-v079.webp',
      alt: 'Grille à remplir de neuf colonnes et six niveaux. La sortie est à gauche. Le niveau au sol est la rangée du bas.',
      caption: 'Une case par palette',
    },
  },
]

const introduction = 'Nine-TenSion, négociant en appareils électroménagers, ouvre un dépôt en Valais. Vous planifiez le rayonnage et ses emplacements.'

export const ancienneBanqueCas: LogistiqueUnit[] = [{
  id: 'log-408-cas-entrepot-valais-pdf-0557-v079', module: '408', revision: 'ancienne-banque-v079',
  kind: 'situation', approvedFor: ['CFC', 'AFP'],
  theorySection: "8.2 Planification d'un entrepôt",
  prompt: introduction,
  wording: {
    normal: introduction,
    falc: 'Vous travaillez chez Nine-TenSion. Un nouveau dépôt ouvre en Valais.',
  },
  answer: '',
  table: {
    presentation: 'cas-mixte', title: 'Relevé des articles du dépôt', supportOnce: true,
    headers: ['Articles A à D', 'Articles E à H'],
    rows: [
      ['A · 2 palettes. 20 % du maximum.', 'E · 8 palettes. Réapprovisionné au maximum.'],
      ['B · 5 palettes. 5 places sur 6 occupées.', 'F · 1 palette. 20 % du maximum.'],
      ['C · 2 palettes. Un tiers du maximum.', 'G · 4 palettes. Ajout prévu au maximum : 500 pièces, à 250 par palette.'],
      ['D · 6 palettes. Trois quarts du maximum.', 'H · 3 palettes. 60 % du maximum.'],
    ],
    questions,
  },
}]

function partie(normal: string, falc: string, points: number, answer: string): LogistiqueDocumentQuestion {
  return { prompt: normal, wording: { normal, falc }, points, answer }
}

function calcul(normal: string, falc: string, points: number, calculation: string, answer: string): LogistiqueDocumentQuestion {
  return { ...partie(normal, falc, points, answer), kind: 'calcul', calculation }
}

function choix(normal: string, falc: string, points: number, options: string[], answer: string): LogistiqueDocumentQuestion {
  return { ...partie(normal, falc, points, answer), kind: 'choix', options }
}

const filmage = 'Vous préparez des palettes chez MIDANO SA à Sion. Cinq palettes de matériaux doivent partir à Sierre. D’autres partent à Grimentz. Vous choisissez et contrôlez la sécurisation des charges selon les prescriptions du site.'

ancienneBanqueCas.push({
  id: 'log-603-cas-palettes-midano-pdf-1602-v079', module: '603', revision: 'ancienne-banque-v079',
  kind: 'situation', approvedFor: ['CFC', 'AFP'],
  theorySection: "3. L'arrimage des marchandises",
  prompt: filmage,
  wording: {
    normal: filmage,
    falc: 'Vous travaillez chez MIDANO SA à Sion. Cinq palettes partent à Sierre. D’autres palettes partent à Grimentz. Vous protégez les charges avant leur départ. Suivez les règles de sécurité du site.',
  },
  answer: '',
  table: {
    presentation: 'cas-mixte', title: 'Préparation des palettes', supportOnce: true,
    headers: ['Destination', 'Protection à examiner'],
    rows: [['Sierre', 'Film étirable'], ['Grimentz', 'Housse thermorétractable']],
    questions: [
      partie('Nommez en français et en anglais le filmage au film étirable. Expliquez comment le film solidarise une charge et sa palette.',
        'Vous emballez la charge avec un film étirable. Donnez le nom de cette opération en français et en anglais. Expliquez à quoi sert le film.', 2.5,
        'Le filmage au film étirable se dit stretch wrapping. Le film entoure et maintient les colis et rattache la charge au support suivant la méthode validée pour la palette.'),
      partie('Décrivez le principe de protection d’une charge avec une housse thermorétractable.',
        'Comment une housse thermorétractable épouse-t-elle la forme d’une charge ?', 2,
        'On utilise une housse adaptée qui se resserre sous l’effet de la chaleur. L’application suit les instructions du matériel et du site.'),
      partie('Citez deux avantages possibles d’une housse thermorétractable par rapport au film étirable pour ces palettes.',
        'Donnez deux avantages possibles de la housse thermorétractable.', 1,
        'Par exemple, protection contre les projections et la poussière, housse ajustée qui évite que des parties restent flottantes. Le résultat dépend de la housse et de sa pose.'),
      partie('Exposez deux limites du procédé de thermorétraction.',
        'Donnez deux inconvénients de la housse thermorétractable.', 1,
        'Par exemple, équipement et énergie nécessaires, inadaptation à certaines charges sensibles à la chaleur, coût, housse à retirer en la coupant.'),
      partie('Expliquez comment choisir un mode de sécurisation adapté aux contraintes du transport et de l’entreposage.',
        'Avant de choisir la protection des palettes, que devez-vous vérifier sur la charge et son trajet ?', 1.5,
        'Vérifier la stabilité, la résistance de l’emballage, les contraintes de manutention, de trajet et d’entreposage ainsi que les prescriptions du fabricant et du site.'),
      partie('Pour solidariser des briques d’argile avec leur palette, quelle orientation de cerclage lie la charge au support ? Justifiez.',
        'Les briques doivent rester sur leur palette. Dans quel sens passez-vous le feuillard pour unir les briques à la palette ? Pourquoi ?', 1.5,
        'Un cerclage vertical peut relier la charge à la palette, si le support et la procédure le permettent. Un cerclage horizontal seul rassemble les colis sans les relier à la palette.'),
      partie('Citez les deux grandes familles de feuillards. Parmi l’acier, le polyester PET et le polypropylène PP, lequel est généralement le plus sujet à une perte de tension dans le temps ?',
        'De quelles familles de matériaux fabrique-t-on les feuillards ? Entre l’acier, le PET et le PP, lequel perd généralement le plus vite sa tension ?', 1.5,
        'Feuillards métalliques, par exemple acier, et feuillards plastiques, par exemple PP ou PET. Le PP présente généralement une relaxation plus marquée. Vérifier la fiche technique.'),
      partie('Indiquez quatre critères de choix d’un feuillard de cerclage.',
        'Donnez quatre critères pour choisir le feuillard.', 2,
        'Par exemple, masse et forme de la charge, résistance requise, comportement dans le temps, conditions de stockage et de transport, coût, réemploi ou recyclage possible.'),
      partie('Après la chape et les procédés de fermeture sans chape ou par soudage, citez un autre dispositif de fermeture d’un feuillard.',
        'Comment peut-on fermer un feuillard sans chape et sans le souder ? Donnez un exemple.', 1,
        'Avec une boucle adaptée au feuillard et à la charge.'),
      partie('Nommez trois précautions de cerclage qui évitent de détériorer la marchandise.',
        'Vous serrez un feuillard autour de la marchandise. Donnez trois précautions pour ne pas l’abîmer.', 1.5,
        'Par exemple, protéger les angles, choisir une tension adaptée et répartir l’effort pour ne pas écraser l’emballage.'),
      calcul('Un feuillard de 17 mm de large et 0,6 mm d’épaisseur présente une résistance à la traction de 760 N/mm². Calculez sa section, puis sa force de rupture théorique en newtons.',
        'Le feuillard mesure 17 mm de large et 0,6 mm d’épaisseur. Chaque mm² supporte 760 N au point de rupture. Calculez sa section en mm². Calculez ensuite la force totale en newtons.', 1.5,
        '17 × 0,6 = 10,2 mm².\n760 N/mm² × 10,2 mm² = 7 752 N.', 'Force de rupture théorique : 7 752 N, soit environ 7,75 kN. Cette force n’est pas la tension de pose autorisée.'),
      calcul('Un échantillon de feuillard mesure 14,6 cm avant traction. Son allongement maximal est de 12,5 %. Calculez sa longueur totale maximale.',
        'Le morceau de feuillard mesure 14,6 cm. Il peut s’allonger de 12,5 %. Calculez sa longueur totale après cet allongement.', 1,
        '14,6 × 1,125 = 16,425 cm.', '16,425 cm, soit 16,43 cm au centième.'),
    ],
  },
})

const distribution = 'Vous travaillez à la ferme Chalala et produisez des fruits et légumes. Vous souhaitez atteindre davantage de clients. Vous étudiez plusieurs canaux de vente, organisez la distribution et suivez les commandes.'

ancienneBanqueCas.push({
  id: 'log-604-cas-distribution-ferme-pdf-0781-v079', module: '604', revision: 'ancienne-banque-v079',
  kind: 'situation', approvedFor: ['CFC'],
  theorySection: '4. Les systèmes de distribution',
  prompt: distribution,
  wording: {
    normal: distribution,
    falc: 'Vous travaillez à la ferme Chalala. Vous vendez les fruits et les légumes de la ferme. Vous voulez vendre à plus de clients. Choisissez comment vendre, livrer et suivre les commandes.',
  },
  answer: '',
  table: {
    presentation: 'cas-mixte', title: 'Projet de vente de la ferme', supportOnce: true,
    headers: ['Produit', 'Objectif'],
    rows: [['Fruits et légumes', 'Atteindre de nouveaux clients et organiser les livraisons.']],
    questions: [
      partie('Citez cinq facteurs qui influencent le choix du système de distribution de ces produits.',
        'Avant de choisir comment livrer les fruits et légumes, que faut-il vérifier ? Donnez cinq exemples.', 2.5,
        'Par exemple, exigences des clients, caractère périssable, coût, distance, infrastructures, impact environnemental, disponibilité de transporteurs.'),
      partie('Quels sont les deux grands canaux de vente envisageables ?',
        'La ferme peut vendre de deux grandes façons. Nommez les deux canaux de vente.', 1,
        'Vente directe et vente indirecte.'),
      partie('Choisissez l’un de ces canaux et expliquez le rôle des acteurs, du producteur au client final.',
        'Choisissez un canal de vente. Expliquez par qui passent les fruits et légumes jusqu’au client.', 1,
        'Direct : le producteur vend au client final. Indirect : au moins un intermédiaire achète ou revend les produits avant le client final.'),
      partie('Dans quelles conditions le canal choisi est-il adapté ? Justifiez trois conditions.',
        'Donnez trois situations où le canal choisi est utile pour la ferme.', 1.5,
        'Direct : clientèle proche, possibilité de vendre à la ferme, besoin de contact. Indirect : clientèle dispersée, distributeur mieux équipé, large réseau de vente.'),
      partie('Donnez deux débouchés concrets compatibles avec le canal retenu.',
        'Où la ferme peut-elle vendre avec le canal choisi ? Donnez deux exemples.', 1,
        'Vente directe : marché hebdomadaire ou magasin à la ferme. Vente indirecte : épicerie revendeuse ou grossiste.'),
      partie('Comparez la formation du prix et la répartition des coûts entre la vente directe et la vente indirecte.',
        'Comparez les frais quand la ferme vend elle-même ou quand elle passe par un revendeur.', 1.5,
        'En direct, la ferme ne paie pas de marge d’intermédiaire, mais assume la vente et souvent le transport. En indirect, l’intermédiaire prend sa marge et assure des services. Le prix final dépend de tous les coûts.'),
      partie('Indiquez trois limites pour le producteur s’il choisit les marchés hebdomadaires à Sion.',
        'La ferme vend au marché de Sion. Citez trois inconvénients pour la ferme.', 1.5,
        'Par exemple, invendus périssables, clientèle variable, trajet et temps d’installation, personnel à mobiliser.'),
      partie('Expliquez le principe d’une distribution à plusieurs niveaux.',
        'Que veut dire « livrer en passant par plusieurs niveaux » ?', 1.5,
        'Les biens passent entre plusieurs niveaux ou relais (par exemple entrepôt central puis détaillant), avant de parvenir au client final.'),
      choix('Sur le seul plan des coûts, quand un niveau de stockage supplémentaire n’entraîne-t-il pas de surcoût net ?',
        'Un nouveau dépôt coûte de l’argent, mais réduit les frais de transport. Quand le coût total n’augmente-t-il pas ?', 1,
        ['Quand les frais du nouveau dépôt ne dépassent pas les économies de transport.', 'Quand les frais du nouveau dépôt dépassent toujours les économies de transport.', 'Quand les frais du nouveau dépôt sont ignorés.'],
        'Quand les frais du nouveau dépôt ne dépassent pas les économies de transport.'),
      {
        ...partie('Complétez les trois niveaux de distribution après la production sur le schéma.',
          'La ferme a produit les fruits et légumes. Écrivez dans l’ordre les trois étapes numérotées sur le schéma.', 2,
          '1. Entrepôt central ou grossiste.\n2. Dépôt de vente ou commerçant.\n3. Client final.'),
        figure: {
          src: '/assets/logistique/600/604/commun/log-604-ferme-distribution-trois-niveaux-schema-v079.webp',
          caption: 'De la production au client',
          alt: 'Production, puis trois étapes à compléter numérotées 1, 2 et 3, reliées par des flèches.',
        },
      },
      partie('Donnez un équivalent français de « cross-docking » et expliquez le flux correspondant.',
        'Que se passe-t-il quand les produits passent directement du quai de réception au quai de départ ?', 2,
        'Transbordement direct ou passage à quai. Les unités reçues sont orientées vers le départ, éventuellement triées et regroupées, sans stockage durable.'),
      partie('Expliquez le rôle du commerce électronique dans ce projet de vente.',
        'La ferme veut vendre en ligne. Que signifie « commerce électronique » ?', 1,
        'La vente et la commande par Internet. La préparation et la livraison des fruits et légumes restent des opérations physiques.'),
      partie('Donnez quatre tâches administratives du suivi des commandes, en dehors de la vérification de la solvabilité.',
        'La ferme reçoit des commandes. Donnez quatre tâches que peut faire le service client. Ne comptez pas le contrôle du paiement.', 2,
        'Par exemple, enregistrer la commande, envoyer la confirmation, informer le client du suivi et traiter les réclamations.'),
      choix('Que désigne la vérification de la solvabilité d’un client ?',
        'Vérifier la solvabilité d’un client, qu’est-ce que cela veut dire ?', .5,
        ['Vérifier si le client peut payer.', 'Vérifier l’adresse de livraison.', 'Vérifier que le panier est rempli.'],
        'Vérifier si le client peut payer.'),
      partie('Citez trois critères de sélection d’un prestataire de distribution, autres que le prix.',
        'La ferme cherche un transporteur. Donnez trois critères, sans compter le prix.', 1.5,
        'Par exemple, fiabilité, délai, aptitude à transporter des produits fragiles ou périssables, zones desservies et possibilités de suivi.'),
    ],
  },
})
