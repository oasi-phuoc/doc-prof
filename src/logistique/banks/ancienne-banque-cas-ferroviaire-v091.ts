import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion, LogistiqueQuestionAssessment } from '../tables'
import { deuxDiplomes } from './ancienne-banque-formats'

type Bloom = LogistiqueQuestionAssessment['bloom']
type Critere = readonly [points: number, label: string]

function etape(bloom: Bloom, normal: string, falc: string, answer: string, ...bareme: Critere[]): LogistiqueDocumentQuestion {
  const criteria = bareme.map(([points, label]) => ({ points, label }))
  return {
    prompt: normal, wording: { normal, falc }, answer,
    points: criteria.reduce((total, criterion) => total + criterion.points, 0),
    assessment: { bloom, criteria },
  }
}

function dessin(file: string, alt: string) {
  return { src: `/assets/logistique/600/602/commun/log-602-rail-${file}-schema-v091.webp`, alt, caption: '', compact: true as const }
}

function marquage(file: string, alt: string, normal: string, falc: string, answer: string): LogistiqueDocumentQuestion {
  return {
    ...etape('memoriser', normal, falc, answer, [0.5, 'Signification du pictogramme']),
    figure: dessin(file, alt),
  }
}

const titre = 'Expédier des pièces de rechange ferroviaires'
const norme = 'ISO 780:2015'
const introduction = 'Depuis la Suisse, vous préparez des pièces pour un atelier ferroviaire en Chine.'

export const ancienneBanqueCasFerroviaireV091: LogistiqueUnit = {
  id: 'log-602-cas-expedition-ferroviaire-pdf-1025-v091', module: '602', revision: 'ancienne-banque-v091',
  kind: 'situation', approvedFor: deuxDiplomes, prompt: introduction, answer: '',
  wording: {
    normal: introduction,
    falc: 'Vous préparez des pièces en Suisse. Le train les emmène vers un atelier en Chine.',
  },
  table: {
    presentation: 'cas-mixte', supportOnce: true, title: titre,
    headers: ['Transport', 'Pièces à préparer'],
    rows: [['Par le rail', 'Bogies, modules électroniques et pièces métalliques']],
    questions: [
      {
        ...etape('memoriser', 'Quelle norme décrit les symboles de manutention des colis ?',
          'Quelle norme décrit les symboles sur les caisses ? Cochez la bonne réponse.',
          norme, [0.5, 'Référence exacte']),
        kind: 'choix', options: ['ISO 3394:2012', norme, 'NIMP 15'],
      },
      etape('memoriser', 'Développez le nom de l’organisme ISO dans la langue de votre choix, français ou anglais.',
        'Vous lisez ISO sur la notice. Donnez le nom complet de cet organisme en français ou en anglais.',
        'Organisation internationale de normalisation ou International Organization for Standardization.',
        [1, 'Nom complet exact dans l’une des deux langues']),
      etape('memoriser', 'Développez le sigle DIN utilisé dans la référence allemande DIN EN ISO 780.',
        'La notice allemande indique DIN EN ISO 780. Que veulent dire les lettres DIN ?',
        'Deutsches Institut für Normung, l’institut allemand de normalisation.',
        [1, 'Nom exact en allemand ou traduction française équivalente']),
      etape('appliquer', 'Citez trois mesures de prévention du vol adaptées à l’acheminement de bogies de valeur.',
        'Les bogies ont de la valeur. Donnez trois mesures pour les protéger du vol pendant le trajet.',
        'Par exemple un scellé numéroté contrôlé, une remise tracée à chaque transfert et un stationnement en zone surveillée.',
        [1.5, '0,5 point par mesure pertinente et distincte']),
      etape('comprendre', 'Citez trois caractéristiques du transport qui influencent l’exposition de l’emballage au climat.',
        'Pour protéger la caisse du froid et de l’humidité, quelles trois informations vérifiez-vous sur le transport ?',
        'Le trajet et ses climats, les modes de transport et leurs ruptures de charge, ainsi que la durée totale d’exposition.',
        [1.5, '0,5 point par famille de facteurs distincte']),
      {
        ...etape('memoriser', 'La caisse en bois massif relève de la NIMP 15 dans ce cas. Quel symbole institutionnel vérifiez-vous sur sa marque ?',
          'La caisse est en bois massif. Dans ce cas, la règle NIMP 15 s’applique. Quelles lettres cherchez-vous sur la marque ?',
          'IPPC. Vérifier la marque conforme selon la NIMP 15, posée par un opérateur autorisé.',
          [0.5, 'Sigle IPPC']),
        figure: dessin('caisse-bois', 'Grande caisse fermée en planches de bois, avec traverses et patins.'),
      },
      {
        ...etape('comprendre', 'Développez IPPC et précisez ce que la marque atteste pour cette caisse.',
          'Que veulent dire les lettres IPPC ? Puis expliquez ce que cette marque indique sur le bois de la caisse.',
          'International Plant Protection Convention, ou Convention internationale pour la protection des végétaux. La marque atteste un traitement approuvé du bois d’emballage.',
          [1, 'Nom français ou anglais'], [1, 'Traitement approuvé du bois d’emballage']),
        figure: {
          src: '/assets/logistique/600/602/commun/log-602-marque-nimp-photo-v088.webp',
          alt: 'Marque pédagogique sur une planche avec le sigle IPPC, un exemple de code et les lettres HT.',
          caption: '', compact: true,
        },
      },
      etape('evaluer', 'Pour ce bogie lourd, proposez un calage dimensionné et justifiez son rôle lors du transport.',
        'Le bogie est lourd. Proposez une façon de le bloquer dans la caisse. Expliquez comment cela le protège pendant le trajet.',
        'Utiliser des appuis et des cales mécaniques dimensionnés pour la masse du bogie, aux points prévus. Ils empêchent son déplacement et répartissent les efforts dans le châssis de la caisse.',
        [1, 'Appuis et calage adaptés à la masse'], [1, 'Lien avec l’immobilisation ou la transmission des efforts']),
      marquage('pince', 'Deux flèches convergent vers deux plaques au bord d’une caisse.',
        'Interprétez le premier symbole apposé sur la caisse.', 'Que signifie ce pictogramme sur la caisse ?',
        'Prendre avec des pinces uniquement aux emplacements indiqués.'),
      marquage('centre-gravite', 'Quatre traits forment une cible autour d’un petit disque divisé.',
        'Identifiez le repère de manutention représenté.', 'Quel point important de la caisse ce symbole repère-t-il ?',
        'Le centre de gravité de la caisse chargée.'),
      marquage('fragile', 'Silhouette d’un verre à pied fêlé.',
        'Identifiez l’avertissement porté par ce symbole.', 'Que dit ce pictogramme sur le contenu ?',
        'Fragile. Manipuler avec précaution.'),
      marquage('orientation', 'Deux flèches verticales pointent dans le même sens.',
        'Interprétez le marquage d’orientation de la caisse.', 'Comment faut-il garder la caisse en voyant ces deux flèches ?',
        'Garder les flèches vers le haut. Maintenir la caisse debout.'),
      marquage('pluie', 'Plusieurs traits de pluie au-dessus d’un parapluie.',
        'Identifiez la précaution de stockage indiquée.', 'De quoi faut-il protéger la caisse qui porte ce symbole ?',
        'Tenir au sec et protéger de la pluie.'),
      marquage('pince-interdite', 'Deux flèches convergent vers une caisse. Une croix barre le dessin.',
        'Interprétez l’interdiction portée sur la deuxième caisse.', 'Que ne faut-il pas faire là où ce pictogramme est posé ?',
        'Ne pas saisir la caisse avec des pinces sur les faces indiquées.'),
      {
        ...etape('comprendre', 'Interprétez le symbole et la valeur de 500 kg indiquée pour cette caisse.',
          'Le pictogramme indique 500 kg. Quelle masse pouvez-vous poser au maximum sur cette caisse ?',
          'La masse cumulée des charges placées au-dessus de cette caisse est limitée à 500 kg.',
          [0.5, 'Limite appliquée à la charge placée au-dessus'], [0.5, '500 kg au maximum']),
        figure: dessin('limite-gerbage', 'Un poids figure au-dessus d’une flèche descendante et d’une ligne. Le marquage indique 500 kg.'),
      },
      etape('appliquer', 'La deuxième caisse porte aussi le verre fêlé. Donnez un geste qui respecte cette consigne pendant la manutention.',
        'Vous revoyez le dessin du verre fêlé sur la deuxième caisse. Donnez un geste qui protège son contenu.',
        'Par exemple déplacer la caisse sans secousse et la poser sans choc avec l’équipement prévu.',
        [0.5, 'Geste pertinent pour un contenu fragile']),
      etape('appliquer', 'La deuxième caisse porte aussi deux flèches vers le haut. Comment l’orientez-vous dans le véhicule ?',
        'Vous revoyez les deux flèches sur la deuxième caisse. Dans quel sens la placez-vous dans le véhicule ?',
        'Placer la caisse de sorte que les flèches restent dirigées vers le haut.',
        [0.5, 'Deux flèches orientées vers le haut']),
      marquage('soleil', 'Un soleil éclaire un petit colis placé sous un toit.',
        'Identifiez l’exposition à éviter selon ce dernier symbole.', 'Quelle protection faut-il prévoir pour cette caisse ?',
        'À l’abri du soleil direct, par exemple sous un abri.'),
      etape('appliquer', 'Pour les modules électroniques et les pièces métalliques, citez cinq critères de choix de l’emballage.',
        'Vous choisissez des cartons et des bacs pour les autres pièces. Donnez cinq choses à vérifier.',
        'Par exemple fragilité, masse, dimensions, sensibilité à l’humidité ou à l’électricité statique, et sollicitations prévues selon le trajet.',
        [2.5, '0,5 point par critère pertinent et distinct']),
      etape('comprendre', 'Citez trois exemples de risques du contenu vers l’extérieur que le conditionnement doit limiter.',
        'Comment les pièces peuvent-elles faire du mal aux personnes, aux autres colis ou au lieu de transport ? Donnez trois exemples.',
        'Par exemple une coupure par une arête, la salissure d’autres colis par une fuite d’huile et la pollution due au rejet d’un liquide.',
        [1.5, '0,5 point par risque du contenu vers l’extérieur']),
      etape('appliquer', 'Proposez une protection anticorrosion pour les pièces métalliques en carton renforcé et indiquez une condition d’utilisation.',
        'Les pièces métalliques risquent de rouiller. Donnez un moyen pour les protéger. Dites ce qu’il faut vérifier ou faire pour que la protection fonctionne.',
        'Par exemple un papier inhibiteur volatil de corrosion (VCI) adapté au métal, placé dans un emballage intérieur fermé. Un revêtement de protection validé pour la pièce convient aussi.',
        [0.5, 'Moyen anticorrosion adapté'], [0.5, 'Condition d’emploi pertinente']),
      etape('comprendre', 'Expliquez le lien entre des dimensions modulaires au sol et l’utilisation de la palette.',
        'Pourquoi choisir des cartons dont la longueur et la largeur vont avec la taille de la palette ?',
        'Ils s’agencent dans les dimensions du support. Une disposition compatible couvre mieux la surface et limite le débord.',
        [1, 'Compatibilité des dimensions au sol'], [1, 'Effet sur la surface utile ou le débord']),
      etape('comprendre', 'Expliquez pourquoi fixer une hauteur compatible pour une charge palettisée destinée à plusieurs moyens de transport.',
        'La palette passe dans un rayonnage puis dans des véhicules. Pourquoi vérifier sa hauteur ?',
        'Le rayonnage et les véhicules ont des dégagements limités. La hauteur hors tout permet de déterminer le nombre de couches qui passent.',
        [1, 'Limite de hauteur de l’équipement'], [1, 'Lien avec le nombre de couches ou les dégagements']),
      {
        ...etape('appliquer', 'Gardez une longueur de 600 mm. Donnez les formats de largeur 400 mm, puis de la moitié et du quart de cette largeur.',
          'La longueur reste 600 mm. Trouvez la moitié et le quart de 400 mm. Écrivez les trois tailles.',
          '600 × 400 mm, 600 × 200 mm et 600 × 100 mm.',
          [1, 'Développement avec division par 2 et par 4'], [0.5, 'Format dérivé de largeur 200 mm'], [0.5, 'Format dérivé de largeur 100 mm']),
        kind: 'calcul', calculation: '400 ÷ 2 = 200 mm\n400 ÷ 4 = 100 mm',
      },
      etape('analyser', 'Expliquez l’effet d’un empilage croisé et citez un contrôle qui conditionne son utilisation ici.',
        'Les cartons changent de sens d’une couche à l’autre. À quoi cela peut-il servir ? Que vérifiez-vous avant de le faire ?',
        'Les joints décalés peuvent stabiliser la pile. Vérifier la résistance des cartons, leurs appuis et la disposition prévue par le plan.',
        [1, 'Lien entre joints décalés et stabilité'], [1, 'Contrôle des appuis, de la résistance ou du plan']),
      etape('comprendre', 'Citez trois avantages possibles des bacs plastiques sélectionnés pour les modules électroniques.',
        'Donnez trois avantages possibles de ces bacs par rapport à des cartons, selon le modèle choisi.',
        'Par exemple résistance à l’humidité, emboîtement stable et réemploi grâce à un nettoyage adapté. Une meilleure résistance à la charge est recevable si elle est établie pour le modèle.',
        [1.5, '0,5 point par avantage distinct et applicable']),
      etape('comprendre', 'Expliquez le rôle des sachets déshydratants à l’argile dans le conditionnement des modules.',
        'Vous mettez un sachet d’argile prévu pour garder le bac au sec. Comment protège-t-il les pièces ?',
        'L’argile adsorbe une partie de la vapeur d’eau. Dans une enveloppe suffisamment étanche, cela limite l’humidité et le risque de condensation.',
        [1, 'Capture de vapeur d’eau'], [1, 'Lien avec l’humidité ou la condensation dans le conditionnement']),
      etape('memoriser', 'Citez trois fonds de bac autres que le modèle à reliefs dit « tête de taureau ».',
        'Le bac du cas a un fond en tête de taureau. Nommez trois autres types de fond.',
        'Par exemple fond plat, fond renforcé et fond ajouré ou grillagé.',
        [1.5, '0,5 point par type de fond distinct']),
      etape('appliquer', 'Avant la mise sur convoyeur, indiquez le contrôle adapté au fond nervuré de ce bac et justifiez-le.',
        'Le fond du bac a des reliefs. Que vérifiez-vous avant de le poser sur les rouleaux ? Pourquoi ?',
        'Vérifier la compatibilité du fond avec les appuis et l’écartement des rouleaux, selon les consignes du poste. Un bac inadapté peut se bloquer.',
        [1, 'Compatibilité du fond vérifiée'], [1, 'Risque de blocage ou d’instabilité expliqué']),
      etape('memoriser', 'Définissez « emballage final » et « unité d’emballage » à partir du vocabulaire du module.',
        'Les cartons tombent pendant la préparation. Donnez le sens de « emballage final » et de « unité d’emballage ».',
        'L’emballage final prépare la marchandise pour le transport. Une unité d’emballage est l’ensemble du produit et de son emballage, prêt à être expédié ou stocké.',
        [1, 'Emballage final pour le transport'], [1, 'Ensemble prêt à expédier ou à stocker']),
      etape('analyser', 'Les cartons tombés présentent des dégâts différents. Citez quatre paramètres qui peuvent expliquer l’écart.',
        'Des cartons sont tombés. Certains sont plus abîmés que d’autres. Donnez quatre choses qui changent la force ou les effets du choc.',
        'La hauteur de chute, la masse du colis, la nature de la surface et l’orientation au moment du choc.',
        [2, '0,5 point par paramètre distinct']),
      etape('comprendre', 'Citez trois fonctions de l’emballage utiles au chargement et au transport des palettes.',
        'Les palettes sont prêtes. Donnez trois façons dont un emballage adapté aide au chargement ou au transport.',
        'Il facilite la prise, permet de mieux occuper l’espace de chargement et accélère le chargement ou le déchargement.',
        [1.5, '0,5 point par fonction distincte']),
      etape('memoriser', 'Identifiez la sollicitation mécanique exercée sur la caisse en bas d’une pile.',
        'Des caisses sont empilées. Quelle contrainte subit la caisse du bas ?',
        'La compression due au poids de la charge au-dessus.',
        [0.5, 'Compression ou pression exercée par la pile']),
    ],
  },
}
