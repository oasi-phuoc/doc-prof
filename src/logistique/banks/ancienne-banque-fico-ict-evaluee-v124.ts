import type { LogistiqueUnit } from '../approved-banks'
import { citerPourBareme as citer, evaluerQuestionsOuvertesHistoriques, evaluerReponseOuverte as evaluer,
  nommerPourBareme as nommer, type BaremeHistoriqueOuvert, type CorrectionHistoriqueOuverte } from './ancienne-banque-formats'

const baremesFico: Readonly<Partial<Record<number, BaremeHistoriqueOuvert>>> = {
  // 701 · Inventaire physique et justification comptable
  632: evaluer('comprendre', 3, [0.5, 'un relevé des références et quantités réellement présentes à une date donnée'],
    [0.5, 'la comparaison avec le stock enregistré']),
  633: evaluer('comprendre', 4, [0.5, 'l’actif qui présente les ressources de l’entreprise'],
    [0.5, 'un exemple d’actif, comme un stock ou une créance'], [0.5, 'le passif qui présente les dettes et les capitaux propres'],
    [0.5, 'un exemple de passif, comme une dette fournisseur ou le capital']),
  634: evaluer('comprendre', 3, [0.5, 'la situation de départ à l’ouverture'], [0.5, 'la justification des stocks comptabilisés à la clôture'],
    [0.5, 'le relevé des quantités et valeurs à traiter lors de la cessation']),
  635: evaluer('analyser', 3, [1.5, 'trois erreurs de saisie distinctes qui expliquent un écart, 0,5 point chacune']),
  637: evaluer('comprendre', 2, [0.5, 'le comptage organisé à une date de référence'], [0.5, 'un exemple de date cohérent']),
  638: evaluer('analyser', 4, [2.5, 'cinq causes distinctes d’un stock réel inférieur au stock théorique, 0,5 point chacune']),
  640: evaluer('comprendre', 3, [1, 'le faux dans les titres si les conditions légales sont réunies'],
    [1, 'une sanction possible, comme une peine pécuniaire ou privative de liberté']),
  641: evaluer('comprendre', 3, [1, 'le comptage d’une partie du stock selon une méthode définie'],
    [1, 'un exemple de sélection, comme le tirage aléatoire au sein d’un ensemble homogène']),
  642: evaluer('appliquer', 3, [1, 'le relevé initial conservé'], [1, 'la valeur corrigée et le motif consignés'],
    [1, 'la date et la personne qui a validé la correction enregistrées selon la procédure']),
  644: nommer('le Code des obligations ou CO'),
  645: evaluer('appliquer', 3, [0.5, 'l’inventaire à jour fixe pour le comptage à une date précise'],
    [0.5, 'l’inventaire tournant pour les comptages successifs en cours d’année'],
    [0.5, 'l’inventaire par sondage ou par échantillonnage pour le comptage d’une partie sélectionnée']),
  646: nommer('le stock physique ou le stock réel'),
  647: evaluer('comprendre', 2, [0.5, 'les postes du bilan et de l’annexe justifiés'],
    [0.5, 'la justification par un inventaire ou un autre moyen vérifiable']),
  648: evaluer('comprendre', 2, [1, 'une difficulté, comme la mobilisation de personnel ou la perturbation des mouvements']),
  649: evaluer('evaluer', 3, [1, 'la justification des stocks à chaque clôture annuelle'],
    [1, 'le comptage tournant possible si les relevés et les mouvements justifient les quantités de clôture']),
  651: nommer('le stock théorique, enregistré ou comptable'),
  652: evaluer('appliquer', 2, [1, 'la délimitation des emplacements ou des références à compter'],
    [1, 'un exemple de périmètre précis et identifiable']),
  653: nommer('la prise d’inventaire ou le comptage d’inventaire'),
  654: evaluer('memoriser', 2, [1, 'dix ans'], [1, 'à compter de la fin de l’exercice concerné']),
  657: evaluer('comprendre', 2, [1, 'les quantités rapprochées à une même date de référence']),
}

const correctionsFico: Readonly<Partial<Record<number, CorrectionHistoriqueOuverte>>> = {
  632: { normal: 'Expliquez ce qu’on relève lors d’une prise d’inventaire dans un entrepôt et à quelles données on compare le résultat.' },
  633: {
    falc: 'Dans le bilan, que montre l’actif ? Que montre le passif ? Donnez un exemple pour chacun.',
    answer: 'L’actif montre les ressources, par exemple le stock. Le passif montre leur financement par les dettes et les capitaux propres. Une facture fournisseur à payer est une dette.',
  },
  635: { normal: 'Citez trois erreurs de saisie qui peuvent créer un écart entre le stock enregistré et les mouvements réels.' },
  637: {
    falc: 'Comment fait-on un inventaire à jour fixe ? Donnez un exemple de date de comptage.',
    answer: 'On organise le comptage à une date déterminée. Par exemple, le 31 décembre si l’exercice se termine ce jour-là.',
  },
  640: {
    normal: 'Une personne falsifie un relevé d’inventaire pour tromper un tiers. Quelle infraction peut être retenue et quelle sanction est possible si les conditions légales sont réunies ?',
    falc: 'Une personne falsifie un relevé d’inventaire pour tromper quelqu’un. Quelle infraction cela peut-il constituer ? Donnez une sanction possible.',
  },
  645: {
    normal: 'Nommez le type d’inventaire dans chaque cas : comptage à une date fixée, comptages successifs au cours de l’année, comptage d’un échantillon.',
    answer: 'À une date fixée : inventaire à jour fixe. Au fil de l’année : inventaire tournant. Sur un échantillon : inventaire par sondage.',
  },
  647: {
    normal: 'Selon le Code des obligations, quels postes des comptes faut-il justifier et comment peut-on justifier leur existence ?',
    falc: 'Dans les comptes annuels, quelles parties faut-il justifier ? Que peut utiliser l’entreprise pour prouver l’existence des postes qui y figurent ?',
  },
  649: { falc: 'Quand faut-il justifier le stock dans les comptes annuels ? À quelle condition les comptages faits pendant l’année peuvent-ils aider ?' },
  652: { falc: 'Aujourd’hui, vous comptez une partie du dépôt. Comment indiquez-vous la zone ou les articles à compter ? Donnez un exemple précis.' },
  654: { normal: 'Combien d’années faut-il conserver un relevé d’inventaire qui sert de pièce justificative comptable ? À partir de quand ?' },
}

const baremesIct: Readonly<Partial<Record<number, BaremeHistoriqueOuvert>>> = {
  // 801 · Systèmes d’identification et marquages
  129: evaluer('comprendre', 3, [0.5, 'la puce et l’antenne du transpondeur'], [0.5, 'le champ du lecteur qui alimente l’étiquette passive'],
    [1, 'l’identifiant renvoyé au lecteur pour identifier le colis']),
  316: evaluer('analyser', 2, [0.5, 'la divulgation d’un identifiant lors d’une lecture non autorisée'],
    [0.5, 'le risque de suivi si l’identifiant est associé à des données personnelles']),
  317: citer(3, 'trois applications distinctes de la RFID, comme l’inventaire, le passage au portail et la validation d’un titre'),
  319: evaluer('analyser', 2, [1, 'la possibilité d’encoder plus de données sur une surface comparable grâce aux deux axes']),
  321: evaluer('appliquer', 4, [0.5, 'l’application de lecture ou l’appareil photo ouvert'], [0.5, 'le code cadré'],
    [0.5, 'la reconnaissance attendue'], [0.5, 'le contenu lu et la destination vérifiée avant l’ouverture d’un lien']),
  322: nommer('Data Matrix'),
  324: citer(3, 'trois apports distincts, comme une identification rapide, moins d’erreurs et la mise à jour des mouvements'),
  325: evaluer('comprendre', 2, [0.5, 'les largeurs et la succession des barres et espaces qui forment un motif'],
    [0.5, 'le motif lu optiquement et décodé selon les règles de la symbologie']),
  326: evaluer('comprendre', 3, [0.5, 'l’identifiant décodé'], [0.5, 'la recherche dans la base d’articles'],
    [0.5, 'le prix associé affiché']),
  327: citer(3, 'trois avantages distincts, comme la lecture sans visée directe, la lecture multiple et l’enregistrement des passages'),
  328: evaluer('appliquer', 3, [1.5, 'trois symbologies distinctes, 0,5 point chacune'],
    [0.5, 'un exemple fréquent en caisse, comme EAN-13']),
  331: evaluer('analyser', 4, [1, 'la lecture radio pour RFID et la lecture optique pour le code-barres'],
    [1, 'la visibilité optique nécessaire pour le code-barres'], [1, 'la lecture multiple possible selon le matériel de lecture']),
  332: evaluer('comprendre', 2, [1, 'l’étiquette qui contient des données, dont un identifiant'],
    [1, 'le lecteur qui échange par radio et récupère ces données']),
  333: evaluer('comprendre', 2, [0.5, 'Serial Shipping Container Code'], [0.5, 'l’identification unique d’une unité logistique']),
  335: citer(3, 'trois domaines distincts où l’on transmet des données logistiques avec GS1-128'),
  336: citer(3, 'trois usages distincts de Data Matrix en dehors du tri postal'),
  337: evaluer('memoriser', 2, [0.5, 'Radio Frequency Identification'], [0.5, 'identification par radiofréquence']),
  338: evaluer('comprendre', 2, [0.5, 'un code qui combine lettres et chiffres'], [0.5, 'un exemple valide, comme A21B']),
  339: evaluer('appliquer', 2, [1, 'une hauteur de 400 à 800 mm depuis la base de la palette'],
    [1, 'une distance au bord vertical d’au moins 50 mm, zones blanches comprises']),
  340: evaluer('appliquer', 2, [1, 'le bas du symbole à 32 mm au-dessus de la base du carton'],
    [1, 'une distance au bord vertical d’au moins 19 mm, zones blanches comprises']),
  341: evaluer('evaluer', 3, [1, 'l’origine de fabrication impossible à établir avec le préfixe seul'],
    [0.5, 'le préfixe lié à l’attribution du numéro GS1'], [0.5, 'la mention d’origine ou un document du produit pour vérifier']),
  // 803 · Logiciels de gestion d’entrepôt
  567: evaluer('comprendre', 2, [0.5, 'le programme qui traite des données ou enregistre et pilote des opérations'],
    [0.5, 'un exemple opérationnel, comme un logiciel de gestion d’entrepôt ou WMS']),
}

const correctionsIct: Readonly<Partial<Record<number, CorrectionHistoriqueOuverte>>> = {
  129: {
    falc: 'De quelles pièces se compose une étiquette RFID passive ? D’où vient son énergie ? Qu’envoie-t-elle au lecteur pour identifier le colis ?',
    answer: 'Le transpondeur contient une puce et une antenne. Le champ du lecteur l’alimente. Il renvoie l’identifiant du colis.',
  },
  321: {
    normal: 'Décrivez en quatre étapes la lecture d’un code QR au téléphone, de l’ouverture du lecteur à la vérification du résultat.',
    answer: 'Ouvrir l’appareil photo ou le lecteur. Cadrer le code. Attendre la reconnaissance. Lire le résultat et vérifier la destination du lien.',
  },
  331: {
    answer: 'RFID : lecture radio sans visée directe, plusieurs étiquettes selon le matériel. Code-barres : lecture optique, code visible, lecture multiple avec certains systèmes d’imagerie.',
  },
  338: { falc: 'Qu’est-ce qu’un code alphanumérique ? Écrivez un exemple.' },
  339: { falc: 'La palette chargée mesure 1,20 m. Donnez la hauteur de pose du symbole GS1 et sa distance minimale au bord de côté, zones blanches comprises.' },
  340: { falc: 'Sur un carton, à quelle hauteur placez-vous le bas du code GS1 ? Quelle distance minimale gardez-vous au bord de côté, zones blanches comprises ?' },
  341: { answer: 'Le préfixe renseigne seulement sur l’attribution du GTIN. Pour établir le pays de fabrication, vérifier la mention d’origine ou les documents du produit.' },
  567: { falc: 'À quoi sert un logiciel dans un système de stockage ? Donnez un exemple utilisé pour gérer un dépôt.' },
}

export function evaluerFicoIctHistoriquesV124(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  const fico = evaluerQuestionsOuvertesHistoriques(units, '7', baremesFico, correctionsFico)
  return evaluerQuestionsOuvertesHistoriques(fico, '8', baremesIct, correctionsIct)
}
