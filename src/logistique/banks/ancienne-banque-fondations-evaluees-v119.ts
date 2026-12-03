import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueQuestionAssessment } from '../tables'
import { questionEvaluee, type CritereHistorique, type Verification } from './ancienne-banque-formats'

type Bareme = {
  bloom: LogistiqueQuestionAssessment['bloom']
  lignes: number
  criteres: readonly CritereHistorique[]
}

function evaluer(bloom: Bareme['bloom'], lignes: number, ...criteres: CritereHistorique[]): Bareme {
  return { bloom, lignes, criteres }
}

function nommer(terme: string): Bareme {
  return evaluer('memoriser', 1, [0.5, terme])
}

function citer(nombre: number, elements: string, lignes = nombre): Bareme {
  return evaluer('memoriser', lignes, [nombre / 2, `${elements}, 0,5 point par élément distinct`])
}

const baremes: Readonly<Partial<Record<number, Bareme>>> = {
  // 101 à 104 · Les flux et leur organisation
  282: nommer('la roue'),
  49: evaluer('comprendre', 5, [1, 'l’entrée en Suisse de marchandises provenant de l’étranger'],
    [2, 'quatre exemples plausibles, 0,5 point par exemple']),
  50: evaluer('comprendre', 5, [1, 'la sortie de marchandises de Suisse vers un pays étranger'],
    [2, 'quatre exemples plausibles, 0,5 point par exemple']),
  738: citer(2, 'l’approvisionnement et la production'),
  739: nommer('la logistique des retours, aussi appelée logistique inverse'),
  211: evaluer('comprendre', 2, [1, 'le résultat du contrôle'], [1, 'le rapport entre ce résultat et les moyens employés']),
  593: evaluer('comprendre', 6, [3, 'les six étapes à la bonne position, 0,5 point par étape']),
  698: evaluer('comprendre', 2, [0.5, 'l’acheminement des marchandises'],
    [0.5, 'la remise au destinataire']),
  706: nommer('l’allotissement par destination ou par point de vente'),
  707: evaluer('appliquer', 4, [0.5, 'les quantités déterminées pour chaque magasin'],
    [0.5, 'la constitution d’un lot par magasin'], [0.5, 'le marquage de chaque lot avec sa destination']),
  708: evaluer('comprendre', 3, [1, 'le passage de la réception à l’expédition'],
    [1, 'l’absence de mise en stock intermédiaire, même lorsqu’un tri ou un regroupement est réalisé']),
  713: citer(4, 'quatre opérations de distribution, par exemple entreposer, prélever, emballer ou transporter'),
  758: evaluer('comprendre', 3, [1, 'la constitution de lots selon la destination'],
    [1, 'l’identification du lot ou de l’unité de manutention pour l’orienter vers le bon destinataire']),
  765: evaluer('comprendre', 3, [1, 'le transfert de la réception à l’expédition'],
    [1, 'l’absence de mise en stock, même lorsqu’un tri ou un regroupement est nécessaire']),
  773: citer(4, 'quatre opérations liées à la commande physique, par exemple enregistrer, prélever, emballer ou expédier'),
  906: evaluer('comprendre', 2, [0.5, 'le stockage des articles'], [0.5, 'le prélèvement ou le regroupement des articles de la commande']),
  922: evaluer('comprendre', 2, [0.5, 'le transport ou l’acheminement'], [0.5, 'la remise de la marchandise au destinataire']),

  // 105 · Marchandises et conditions de conservation
  1: citer(4, 'quatre signes ou formes d’altération microbienne, par exemple moisissure ou fermentation indésirable'),
  4: evaluer('comprendre', 3, [0.5, 'la récupération par recyclage'], [0.5, 'la possibilité de réutiliser la matière en fabrication'],
    [1, 'deux exemples de matières recyclées, 0,5 point par exemple']),
  5: evaluer('comprendre', 3, [1, 'la multiplication possible des micro-organismes si la température augmente suffisamment'],
    [1, 'la dégradation de la qualité ou la perte possible de l’aptitude à la vente']),
  7: citer(2, 'deux produits sensibles à une température trop basse, par exemple bananes ou tomates'),
  8: evaluer('comprendre', 3, [1, 'le produit prêt pour l’usage prévu sans transformation supplémentaire dans la chaîne étudiée'],
    [1, 'deux exemples de produits finis, 0,5 point par exemple']),
  9: nommer('la mesure de l’humidité de l’air'),
  11: evaluer('appliquer', 1, [1, 'la position des colis les plus lourds en bas de la pile']),
  12: citer(3, 'trois produits ou emballages sensibles à l’humidité, par exemple papier, farine ou carton'),
  17: evaluer('comprendre', 3, [0.5, 'la première transformation'], [0.5, 'la transformation supplémentaire nécessaire avant l’usage final'],
    [1, 'deux exemples de produits semi-finis, 0,5 point par exemple']),
  19: citer(4, 'quatre facteurs d’altération, par exemple pression, chaleur, humidité ou chocs'),
  20: evaluer('comprendre', 3, [1, 'l’absorption d’humidité depuis l’air'],
    [1, 'deux exemples de produits hygroscopiques, 0,5 point par exemple']),
  21: nommer('le terme hygroscopique'),
  24: nommer('la date limite de consommation ou la mention « à consommer jusqu’au »'),
  25: evaluer('creer', 4, [3, 'trois chaînes plausibles, 1 point par chaîne complète dans l’ordre matière première, semi-fini et produit fini']),
  26: citer(5, 'cinq caractéristiques utiles au choix de la manutention ou du rangement, par exemple masse, dimensions ou fragilité'),
  27: citer(4, 'quatre matières premières d’origine naturelle, par exemple bois brut ou minerai'),
  28: evaluer('comprendre', 2, [1, 'la transformation ou l’assemblage du produit semi-fini'],
    [1, 'son rôle pour obtenir le produit fini']),
  29: evaluer('appliquer', 1, [0.5, 'le classement du sable naturel comme matière première primaire'],
    [0.5, 'le même classement pour l’eau prélevée dans la nature']),
  30: evaluer('comprendre', 3, [1, 'la matière obtenue directement de la nature et utilisable en fabrication'],
    [1, 'deux exemples de matières premières primaires, 0,5 point par exemple']),
  31: citer(2, 'les états solide et liquide, dans l’ordre de votre choix', 1),
  33: evaluer('appliquer', 2, [1, 'la place des colis lourds en bas pour limiter l’écrasement'],
    [1, 'la place des colis légers au-dessus']),
  34: nommer('un hygromètre'),
  127: nommer('un enregistreur de température ou un appareil qui mémorise les mesures successives'),
  292: citer(3, 'les états solide, liquide et gazeux', 2),
  342: citer(2, 'deux produits sensibles à une température trop basse, par exemple bananes vertes ou fleurs tropicales'),
  344: evaluer('appliquer', 3, [1, 'une baisse possible de la qualité du vin avec le vieillissement'],
    [1, 'l’oxydation de l’huile sous l’effet de la lumière'],
    [1, 'la dégradation des végétaux ou une lésion due au froid selon la température']),
  345: citer(3, 'trois influences physiques, par exemple chocs, humidité ou température inadaptée'),
  347: citer(2, 'deux exemples plausibles de produits qui perdent de la valeur avec le temps'),
  353: evaluer('appliquer', 3, [0.5, 'un produit sensible au froid'], [0.5, 'un produit sensible à la chaleur'],
    [0.5, 'un produit sensible à l’humidité']),
  354: evaluer('comprendre', 3, [1, 'une perte de qualité ou une dégradation de l’article'],
    [1, 'une baisse de valeur commerciale, par exemple liée à l’obsolescence']),
  355: citer(3, 'trois étapes du flux où la marchandise peut s’abîmer, par exemple déchargement, stockage et transport'),
  357: citer(2, 'deux produits sensibles à une exposition prolongée à la lumière'),
  359: citer(2, 'deux matériaux dessiccants adaptés, par exemple gel de silice ou argile dessiccante'),
  360: evaluer('memoriser', 2, [0.5, 'Electrostatic Discharge'], [0.5, 'la traduction « décharge électrostatique »']),
  362: citer(2, 'deux produits sensibles à une humidité relative trop élevée'),
  363: evaluer('comprendre', 3, [1, 'le ralentissement de la multiplication au réfrigérateur'],
    [1, 'l’arrêt de la multiplication de la plupart des micro-organismes tant que le produit reste congelé']),
  364: evaluer('comprendre', 1, [1, 'l’air chaud à saturation']),
  368: evaluer('comprendre', 3, [1, 'la dégradation des graisses, souvent par oxydation'],
    [1, 'une odeur ou un goût désagréable']),
  371: evaluer('comprendre', 3, [1, 'la température trop élevée qui accélère l’altération du produit'],
    [1, 'la multiplication favorisée de certains micro-organismes']),
  373: evaluer('comprendre', 2, [1, 'la perte d’eau, les rides ou le flétrissement des pommes']),
  378: nommer('un hygromètre'),
  384: citer(2, 'deux denrées dont la température doit être suivie pendant le transport'),
  385: evaluer('comprendre', 2, [1, 'l’oxydation des graisses favorisée par la lumière']),
  388: evaluer('appliquer', 4, [1, 'l’isolement du lot sans remise en circulation spontanée'],
    [1, 'le relevé des températures et de la durée si elle est connue'], [1, 'l’application de la procédure de sécurité alimentaire']),
  389: evaluer('comprendre', 1, [1, 'l’absorption possible d’humidité depuis l’air']),
  390: evaluer('comprendre', 2, [1, 'deux dommages plausibles, comme gonflement, déformation ou moisissure, 0,5 point par dommage']),
  392: evaluer('comprendre', 4, [1, 'le ralentissement de la multiplication au réfrigérateur'],
    [1, 'l’arrêt de la multiplication de la plupart des bactéries pendant la congélation'],
    [1, 'la survie possible de certaines bactéries']),
  399: evaluer('comprendre', 4, [1, 'le ralentissement de la multiplication au réfrigérateur'],
    [1, 'l’arrêt de la multiplication de la plupart des bactéries à l’état congelé'],
    [1, 'la reprise possible de la multiplication après décongélation']),
  402: evaluer('analyser', 3, [1, 'la conclusion que 80 % se trouve sous la limite de 90 %'],
    [1, 'le risque de perte d’eau et de flétrissement ou de rides']),
  404: evaluer('appliquer', 2, [0.5, 'un exemple recevable de produit sous vide'],
    [0.5, 'un exemple recevable de produit conservé en atmosphère contrôlée']),
  408: evaluer('comprendre', 3, [1, 'le retrait de l’essentiel de l’air'],
    [1, 'la fermeture étanche qui limite les échanges avec l’air extérieur']),
  414: evaluer('appliquer', 3, [2, 'deux caractéristiques justifiant des moyens particuliers, 1 point par caractéristique']),
  419: evaluer('comprendre', 3, [1, 'l’extraction de l’air pour le conditionnement sous vide'],
    [1, 'la modification de l’atmosphère avec un gaz ou un mélange adapté']),
  424: evaluer('comprendre', 3, [1, 'l’arôme ou le goût donné par le fumage'],
    [1, 'le respect des conditions propres au procédé validé, à la température ou à la date']),
  427: evaluer('comprendre', 3, [0.5, 'le réglage de l’oxygène'], [0.5, 'le réglage du dioxyde de carbone'],
    [1, 'le ralentissement recherché de la respiration ou de la maturation']),
  429: evaluer('analyser', 3, [1, 'la stérilisation comme traitement généralement plus intense'],
    [1, 'la nécessité de tenir compte du couple temps–température et des caractéristiques du produit ou du procédé']),
  435: evaluer('memoriser', 2, [0.5, 'Ultra Low Oxygen'], [0.5, 'la très faible teneur en oxygène']),
  437: evaluer('analyser', 6, [1.5, 'les verdicts faux, vrai, faux, 0,5 point chacun'],
    [0.5, 'un procédé choisi en fonction de l’aliment'],
    [0.5, 'la destruction d’une partie des micro-organismes ciblés par la pasteurisation'],
    [0.5, 'le maintien des conditions de conservation prévues pour le produit']),
  440: citer(3, 'trois procédés traditionnels, par exemple séchage, salage et fumage'),
  446: citer(3, 'trois procédés autres que la réfrigération ou la congélation, par exemple sous vide ou atmosphère protectrice'),
  448: evaluer('appliquer', 3, [0.5, 'une masse compatible avec le matériel'],
    [0.5, 'des dimensions adaptées au support et aux passages'], [0.5, 'une forme stable offrant une prise sûre']),
  756: citer(3, 'trois produits d’épicerie sèche d’origine tropicale, par exemple café, thé et cacao'),
  763: nommer('des articles de bricolage ou un exemple pertinent'),
  767: nommer('des articles non alimentaires ou un exemple pertinent'),

  // 106 et 107 · Protection de l’environnement et déchets
  441: evaluer('analyser', 4, [0.5, 'la dangerosité du produit'], [0.5, 'la quantité déversée'],
    [0.5, 'la possibilité d’atteindre le sol ou l’eau'], [0.5, 'les limites du confinement disponible']),
  483: evaluer('comprendre', 3, [1, 'le caractère temporaire du stockage intermédiaire en installation autorisée'],
    [1, 'le dépôt définitif prévu en couches géologiques profondes']),
  487: nommer('une installation autorisée de stockage intermédiaire des déchets radioactifs'),
  488: nommer('Würenlingen'),
}

const corrections: Readonly<Partial<Record<number, { answer?: string; normal?: string; falc?: string }>>> = {
  49: {
    falc: 'Expliquez ce que veut dire une importation en Suisse. Donnez quatre exemples de produits qui peuvent être importés.',
    answer: 'Importer en Suisse, c’est faire entrer des marchandises qui viennent de l’étranger. Par exemple, des voitures, des carburants, des agrumes ou des composants électroniques.',
  },
  50: {
    falc: 'Expliquez ce que veut dire une exportation depuis la Suisse. Donnez quatre exemples de produits qui peuvent être exportés.',
    answer: 'Exporter depuis la Suisse, c’est envoyer des marchandises vers un autre pays. Par exemple, des montres, des médicaments, des machines ou du chocolat.',
  },
  738: { falc: 'Nommez les deux fonctions qui, dans le schéma, précèdent la distribution.' },
  739: { falc: 'Le client renvoie un produit ou un emballage après la livraison. Comment appelle-t-on cette fonction logistique ?' },
  211: { falc: 'Expliquez le lien entre les résultats et les moyens utilisés quand un contrôle est efficient.' },
  707: {
    answer: 'Le fournisseur relève les quantités demandées par magasin. Il prépare ensuite un lot pour chaque magasin et indique la destination sur chaque lot. Les documents et le regroupement sont contrôlés avant le départ.',
  },
  758: { falc: 'Décrivez comment le fournisseur forme un lot pour chaque magasin et comment il marque chaque lot pour la livraison.' },
  765: { falc: 'Lors d’un cross-docking, que deviennent les unités qui arrivent sur la plateforme ? Vont-elles dans le stock ?' },
  906: { falc: 'Dans ce flux, quelles sont les deux étapes qui précèdent le conditionnement du colis et son expédition ?' },
  5: { falc: 'Un produit surgelé se réchauffe pendant le transport. Expliquez deux risques liés à cette hausse de température.' },
  28: { answer: 'L’entreprise transforme les produits semi-finis ou les assemble avec d’autres éléments pour obtenir un produit fini.' },
  359: {
    normal: 'Nommez deux matériaux que l’on peut trouver dans des sachets dessiccants utilisés dans les emballages.',
    falc: 'Un sachet dans le carton aide à garder le produit au sec. Donnez deux exemples de matières qui peuvent remplir ce sachet.',
    answer: 'Par exemple, le gel de silice et l’argile dessiccante.',
  },
  360: { falc: 'Donnez les mots anglais du sigle ESD, puis leur traduction en français.' },
  364: { answer: 'À saturation et à pression comparable, l’air chaud peut contenir davantage de vapeur d’eau par mètre cube que l’air froid.' },
  368: { falc: 'Quand une huile devient rance, que deviennent ses graisses ? Que peut-on remarquer au goût ou à l’odeur ?' },
  390: {
    normal: 'Citez deux dommages possibles si des articles en bois restent dans une atmosphère trop humide.',
    falc: 'Du bois est stocké dans un local trop humide. Donnez deux exemples de dommages possibles.',
  },
  392: { falc: 'Expliquez comment les bactéries se multiplient au réfrigérateur et au congélateur. Peuvent-elles survivre à la congélation ?' },
  404: { falc: 'Donnez un exemple de produit que l’on peut emballer sous vide, puis un exemple de produit que l’on peut conserver en réglant les gaz de l’air dans la chambre.' },
  414: { normal: 'Indiquez deux caractéristiques qui peuvent justifier des moyens de manutention particuliers.' },
  424: { normal: 'Quel effet le fumage peut-il avoir sur le goût d’un produit carné ? De quoi dépend la conservation du produit ?' },
  427: { normal: 'Définissez le stockage en atmosphère contrôlée pour des produits végétaux. Expliquez son effet recherché sur les produits.' },
  429: { falc: 'Quel procédé traite le produit plus intensément, la pasteurisation ou la stérilisation ? Expliquez pourquoi la température seule ne suffit pas pour choisir le traitement.' },
  435: {
    normal: 'Développez le sigle ULO et nommez le gaz dont la teneur est maintenue très basse.',
    falc: 'Écrivez les mots anglais du sigle ULO. Quel gaz règle-t-on à un niveau très bas ?',
  },
  437: {
    normal: 'Indiquez vrai ou faux et justifiez chaque verdict. 1. Un même procédé convient à tous les plats cuisinés. 2. La pasteurisation réduit les micro-organismes ciblés. 3. Un traitement thermique remplace toujours le froid.',
    falc: 'Pour chaque phrase, dites si elle est juste et expliquez pourquoi. 1. Tous les plats se conservent de la même façon. 2. La pasteurisation réduit certains microbes. 3. Après un chauffage, un aliment peut toujours rester hors du frigo.',
    answer: '1. Faux. Le procédé dépend de l’aliment.\n2. Vrai. Le traitement détruit une partie des micro-organismes ciblés.\n3. Faux. Les conditions de conservation propres au produit restent applicables après le traitement.',
  },
  441: {
    normal: 'Indiquez quatre facteurs qui peuvent aggraver l’impact environnemental d’un déversement accidentel.',
    falc: 'Un produit dangereux fuit dans le dépôt. Donnez quatre informations qui aident à estimer les dommages possibles.',
  },
  756: { falc: 'Donnez trois exemples de produits d’épicerie sèche qui viennent des régions tropicales.' },
  483: { falc: 'En Suisse, quel est le rôle d’un dépôt temporaire pour les déchets radioactifs ? Où est prévu leur stockage définitif ?' },
}

export function evaluerFondationsHistoriquesV119(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    if (unit.kind !== 'verification' || !unit.module.startsWith('1') || !unit.revision.startsWith('ancienne-banque-') ||
      unit.assessment || !unit.wording) return unit
    const reference = Number(unit.id.match(/-pdf-(\d+)-v\d+$/)?.[1])
    const bareme = baremes[reference]
    if (!bareme) return unit
    const correction = corrections[reference]
    const wording = { normal: correction?.normal ?? unit.wording.normal, falc: correction?.falc ?? unit.wording.falc }
    const response = reference === 593 ? {
      numberedAnswers: ['Réception', 'Contrôle de réception', 'Stockage', 'Prélèvement', 'Emballage', 'Livraison'],
      orderedAnswers: true,
      shortAnswers: true as const,
    } : { responseLineCount: bareme.lignes }
    const revised: Verification = { ...unit, prompt: wording.normal, wording, answer: correction?.answer ?? unit.answer, ...response }
    return questionEvaluee(revised, bareme.bloom, ...bareme.criteres)
  })
}
