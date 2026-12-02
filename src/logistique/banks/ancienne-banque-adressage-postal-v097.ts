import type { LogistiqueUnit } from '../approved-banks'
import { reponsesNumerotees } from '../responses'
import type { LogistiqueDocumentQuestion, LogistiqueQuestionAssessment } from '../tables'
import { formatsBanqueHistorique, questionEvaluee, type CritereHistorique } from './ancienne-banque-formats'

const { question, classement } = formatsBanqueHistorique('v097')
const modulePostal = '605'
type Bloom = LogistiqueQuestionAssessment['bloom']

function ouverte(ref: number, bloom: Bloom, lines: number, normal: string, falc: string, answer: string,
  ...criteres: CritereHistorique[]) {
  return questionEvaluee(question(ref, modulePostal, normal, falc, answer, { responseLineCount: lines }), bloom, ...criteres)
}

function controle(ref: number, normal: string, falc: string, lignes: [string, string][]) {
  return questionEvaluee(classement(ref, modulePostal, 'Affirmation',
    normal, falc, lignes),
  'comprendre', [lignes.length / 2, 'les lignes correctes, à raison de 0,5 point par affirmation jugée et rectifiée si nécessaire'])
}

function schema(nom: string, usage: 'schema' | 'photo' = 'schema') {
  return `/assets/logistique/600/605/commun/log-605-${nom}-${usage}-v097.webp`
}

function reperes(ref: number, normal: string, falc: string, answers: string[], file: string, alt: string) {
  return questionEvaluee(question(ref, modulePostal, normal, falc, answers.join('\n'), {
    numberedAnswers: answers, orderedAnswers: true, shortAnswers: reponsesNumerotees(answers).columns === 2 ? true : undefined,
    photoTask: {
      presentation: 'identifier-photo', lines: answers.length,
      image: { src: schema(file, 'photo'), alt, caption: '', width: 180, placement: 'avant', visibility: 'both' },
    },
  }), 'appliquer', [answers.length / 2, 'les repères correctement identifiés, à raison de 0,5 point chacun'])
}

function demande(normal: string, falc: string, answer: string): LogistiqueDocumentQuestion {
  return { prompt: normal, wording: { normal, falc }, answer }
}

const expediteur = 'Lina Mercier, Rue des Tilleuls 14, 1920 Martigny'
const destinataire = 'Atelier des Arolles, Rue des Sources 8, 1950 Sion'

const enveloppe = questionEvaluee(question(1173, modulePostal,
  'Préparez le recto d’une enveloppe suisse à partir des coordonnées fournies.',
  'Préparez l’enveloppe avec les adresses du tableau.', '', {
    table: {
      presentation: 'lire-document', title: 'Une lettre nationale',
      headers: ['Expéditeur', 'Destinataire'],
      rows: [[expediteur, destinataire]],
      questions: [
        demande('Situez la zone d’affranchissement.',
          'Où va le timbre ?', 'En haut à droite.'),
        demande('Nommez la zone de tri en bas à droite.',
          'Quelle zone reste vide en bas à droite ?', 'La zone de codage.'),
        {
          ...demande('Inscrivez les deux adresses sur le modèle. Alignez à gauche les lignes de l’adresse du destinataire.',
            'Écrivez les deux adresses. Alignez à gauche les lignes du destinataire.',
            `Expéditeur en haut à gauche : ${expediteur}. Destinataire à droite dans la zone de lecture : ${destinataire}, sur trois lignes alignées à gauche.`),
          figure: {
            src: schema('enveloppe-a-adresser'), correctionSrc: schema('enveloppe-adressee'),
            alt: 'Recto vierge d’une enveloppe, avec deux espaces à remplir et une zone de codage en bas à droite.',
            caption: '',
          },
        },
      ],
    },
  }), 'appliquer', [1, 'le coin du timbre et la zone de codage, 0,5 point chacun'],
  [2, 'les deux adresses complètes et bien placées, 1 point chacune'])

const etiquette = questionEvaluee(question(1175, modulePostal,
  'Étiquetez ce colis PostPac Priority avec Signature.',
  'Envoyez ce colis avec PostPac Priority et Signature. Complétez le modèle.', '', {
    table: {
      presentation: 'lire-document', title: 'Étiquette de colis',
      headers: ['Expéditeur', 'Destinataire'],
      rows: [[expediteur, destinataire]],
      questions: [
        demande('Indiquez le sigle de la prestation de base.',
          'Quel code veut dire PostPac Priority ?', 'PRI.'),
        demande('Indiquez le sigle de la prestation complémentaire.',
          'Quel code veut dire Signature ?', 'SI.'),
        {
          ...demande('Placez les adresses, le code à barres d’envoi et les deux sigles de prestation dans le gabarit.',
            'Écrivez les adresses. Dessinez le grand code à barres. Ajoutez les deux codes dans les petits cadres.',
            `Code à barres d’envoi en haut à gauche, SI et PRI ensemble à droite. Expéditeur à gauche : ${expediteur}. Destinataire à droite : ${destinataire}.`),
          figure: {
            src: schema('etiquette-colis-a-completer'), correctionSrc: schema('etiquette-colis-complete'),
            alt: 'Étiquette horizontale d’exercice avec deux cadres de service à droite, un cadre de code à barres et deux espaces d’adresse.',
            caption: '',
          },
        },
      ],
    },
  }), 'appliquer', [1, 'les sigles PRI et SI, 0,5 point chacun'],
  [1, 'les deux adresses complètes et bien placées, 0,5 point chacune'],
  [1, 'la position du code d’envoi et celle des sigles, 0,5 point chacune'])

export const ancienneBanqueAdressagePostalV097: LogistiqueUnit[] = [
  enveloppe,
  ouverte(1174, 'appliquer', 2, 'Où placez-vous l’étiquette d’adressage sur un colis rectangulaire standard ?',
    'Vous collez une étiquette sur un carton. Sur quelle face et à quel endroit la collez-vous ?',
    'En bas à droite sur la plus grande face, dans le sens de la longueur du colis.',
    [0.5, 'la plus grande face'], [0.5, 'en bas à droite dans le sens de la longueur']),
  etiquette,
  ouverte(1176, 'comprendre', 3,
    'Sur le modèle horizontal courant, où se placent le code à barres d’envoi et la mention de prestation complémentaire ?',
    'Sur le modèle horizontal courant, où mettez-vous le grand code à barres ? Où mettez-vous le code d’un service comme Signature ?',
    'Le code à barres d’envoi se trouve dans la partie supérieure gauche de l’étiquette. La mention complémentaire, par exemple SI, se trouve dans la zone des prestations, à droite du code à barres.',
    [1, 'le code à barres d’envoi en haut à gauche'], [1, 'la mention complémentaire dans la zone des prestations à droite']),
  questionEvaluee(question(1177, modulePostal,
    'Énumérez six règles pour composer un bloc d’adresse lisible sur une lettre suisse.',
    'Citez six règles pour écrire correctement l’adresse d’une lettre en Suisse.',
    'Entre trois et six lignes. Aligner les lignes à gauche. Laisser les lignes sans blanc entre elles. Indiquer le nom complet du destinataire. Indiquer la rue et le numéro ou la mention Case postale. Terminer par le NPA exact et la localité complète. Accepter aussi l’absence de soulignement du NPA et de la localité ou l’absence d’espaces ajoutés entre les lettres.',
    { numberedAnswers: [
      'Utiliser entre trois et six lignes.', 'Aligner les lignes à gauche.', 'Éviter les lignes vides.',
      'Indiquer le nom complet du destinataire.', 'Indiquer la rue et le numéro ou la mention Case postale.',
      'Terminer par le NPA exact et la localité complète.',
    ] }), 'memoriser', [3, 'six règles distinctes, 0,5 point chacune. Accepter aussi l’absence de soulignement du NPA et de la localité ou d’espaces ajoutés entre les lettres']),
  controle(1178, 'Vérifiez les deux règles de présentation d’une enveloppe horizontale. Corrigez les erreurs.',
    'Lisez les deux phrases sur l’enveloppe. Écrivez vrai ou faux et corrigez les erreurs.', [
    ['Le champ d’adresse d’une lettre horizontale peut être à gauche ou à droite, s’il reste dans la zone de lecture.', 'Vrai.'],
    ['La zone d’affranchissement d’une lettre horizontale mesure 74 mm de large et 38 mm de haut.', 'Vrai.'],
  ]),
  controle(1179, 'Contrôlez les indications de mise en page avant l’impression des enveloppes. Rectifiez les erreurs.',
    'Avant d’imprimer les enveloppes, vérifiez ces trois phrases. Écrivez vrai ou faux et corrigez les erreurs.', [
    ['Sur une enveloppe horizontale, l’adresse du destinataire doit toujours être à gauche de l’enveloppe.', 'Faux. Le bloc peut être à gauche ou à droite dans la zone de lecture.'],
    ['Sur une enveloppe horizontale, la zone d’affranchissement mesure 84 × 37 mm.', 'Faux. Elle mesure 74 × 38 mm.'],
    ['On peut ajouter un slogan dans la bande de codage, en bas à droite.', 'Faux. La zone de codage doit rester libre.'],
  ]),
  reperes(1180, 'Associez les cinq repères aux zones du recto de cette enveloppe horizontale.',
    'Regardez l’enveloppe. Pour chaque numéro, donnez le nom de la zone.',
    ['Zone publicitaire', 'Zone d’affranchissement', 'Zone de lecture', 'Champ d’adresse', 'Zone de codage'],
    'enveloppe-cinq-zones', 'Enveloppe horizontale avec cinq zones numérotées. Le champ d’adresse est à gauche.'),
  reperes(1182, 'Nommez les six repères de cette enveloppe adressée à droite, dont l’emplacement de l’expéditeur.',
    'Sur cette enveloppe, l’adresse est à droite. Donnez le nom des six endroits numérotés.',
    ['Mention de l’expéditeur', 'Zone d’affranchissement', 'Zone publicitaire', 'Zone de lecture', 'Champ d’adresse', 'Zone de codage'],
    'enveloppe-six-reperes', 'Enveloppe horizontale avec six repères numérotés. Le champ d’adresse est à droite.'),
  questionEvaluee(question(1184, modulePostal, 'Citez les trois éléments d’identification et d’acheminement d’une adresse suisse.',
    'Quelles sont les trois informations à écrire pour qu’une lettre arrive à la bonne personne ?',
    'Nom du destinataire ou de l’entreprise. Rue et numéro de bâtiment, ou mention Case postale. NPA et localité.', {
      numberedAnswers: ['Nom du destinataire ou de l’entreprise', 'Rue et numéro, ou mention Case postale', 'NPA et localité'],
    }), 'memoriser', [1.5, 'trois éléments, à raison de 0,5 point chacun']),
  ouverte(1185, 'appliquer', 2, 'Dans le gabarit horizontal commercial courant, où figure l’expéditeur par rapport au destinataire ?',
    'Sur une étiquette de colis horizontale de ce type, où écrivez-vous votre adresse par rapport à celle de la personne qui reçoit le colis ?',
    'L’expéditeur figure dans un bloc distinct à gauche du destinataire.', [0.5, 'à gauche'], [0.5, 'un bloc distinct']),
  reperes(1186, 'Nommez les quatre éléments numérotés de l’étiquette.',
    'Que montre chaque numéro sur l’étiquette du colis ?',
    ['Code à barres d’envoi', 'Prestation complémentaire Signature', 'Adresse de l’expéditeur', 'Adresse du destinataire'],
    'etiquette-colis-quatre-reperes', 'Étiquette horizontale fictive avec quatre éléments numérotés et la mention SI.'),
  controle(1187, 'Vérifiez les consignes de rédaction du bloc d’adresse. Justifiez les réponses fausses par la règle correcte.',
    'Vérifiez comment écrire l’adresse. Écrivez vrai ou faux et corrigez les phrases fausses.', [
    ['Les lignes de l’adresse du destinataire commencent toutes au même niveau à gauche.', 'Vrai.'],
    ['Il faut souligner le nom de la localité.', 'Faux. Ne soulignez ni la localité ni le NPA.'],
    ['Il ne faut pas ajouter d’espaces entre les lettres d’un mot.', 'Vrai.'],
    ['Une initiale du prénom suffit dans l’adresse d’une lettre à une personne.', 'Faux. Écrivez le prénom et le nom en toutes lettres.'],
  ]),
  ouverte(1188, 'appliquer', 3, 'Composez le bloc d’adresse d’une lettre à Nora Dumas, titulaire de la case 52 à 1951 Sion.',
    'Vous envoyez une lettre à Nora Dumas. Elle a la case numéro 52 à 1951 Sion. Écrivez l’adresse sur trois lignes.',
    'Nora Dumas\nCase postale\n1951 Sion',
    [0.5, 'le nom complet sur la première ligne'],
    [1, 'la mention Case postale, sans numéro de case, sur l’avant-dernière ligne'],
    [0.5, '1951 Sion sur la dernière ligne']),
  questionEvaluee(question(1189, modulePostal,
    'Nommez les prestations dans l’ordre des cinq codes de cette liste d’archives. 1. ECO · 2. PRI · 3. PPR · 4. SEM · 5. SP',
    'Écrivez le nom du service pour chaque code de l’ancienne fiche. 1. ECO · 2. PRI · 3. PPR · 4. SEM · 5. SP',
    'ECO correspond à PostPac Economy, PRI à PostPac Priority, PPR à PostPac Promo, SEM à Swiss-Express « Lune » et SP à Encombrant. Les emplacements et marques varient selon le produit. Le guide actuel utilise la mention Swiss-Express pour Lune.',
    { orderedAnswers: true, shortAnswers: true, numberedAnswers: [
      'PostPac Economy', 'PostPac Priority', 'PostPac Promo', 'Swiss-Express « Lune »', 'Encombrant',
    ] }), 'memoriser', [2.5, 'les prestations nommées, 0,5 point par code. Le guide actuel appelle la mention imprimée du service Lune « Swiss-Express »']),
  questionEvaluee(question(1195, modulePostal,
    'Développez les abréviations des prestations complémentaires, dans l’ordre proposé. 1. FRA · 2. MAN · 3. RMP · 4. SI · 5. AS · 6. BLN',
    'Écrivez le nom de chaque service en plus. Suivez la liste. 1. FRA · 2. MAN · 3. RMP · 4. SI · 5. AS · 6. BLN',
    'FRA correspond à Fragile, MAN à Traitement manuel, RMP à Remise en main propre, SI à Signature, AS à Assurance et BLN à Remboursement sans titre.',
    { orderedAnswers: true, numberedAnswers: ['Fragile', 'Traitement manuel', 'Remise en main propre', 'Signature', 'Assurance', 'Remboursement sans titre'] }),
  'memoriser', [3, 'les prestations correctement nommées, 0,5 point par code']),
  ouverte(1203, 'comprendre', 3, 'Comparez les délais de distribution d’une lettre nationale isolée en Courrier A et en Courrier B.',
    'Vous envoyez une seule lettre en Suisse. Quand arrive-t-elle en Courrier A ? Et en Courrier B ?',
    'Courrier A : le jour ouvrable suivant, samedi compris. Courrier B isolé : dans les trois jours ouvrables au maximum, avec distribution ordinaire du lundi au vendredi.',
    [1, 'le délai du Courrier A, samedi compris'], [1, 'le délai du Courrier B isolé, du lundi au vendredi']),
  ouverte(1204, 'evaluer', 3,
    'Un colis pour l’après-midi doit partir aujourd’hui de Bergün vers Verbier. Quelle prestation examinez-vous et quelles vérifications faites-vous avant de confirmer le délai ?',
    'Ce colis part de Bergün. Il doit arriver à Verbier cet après-midi. Quel service vérifiez-vous ? Que devez-vous contrôler avant de promettre l’heure d’arrivée ?',
    'Examiner SameDay Swiss après-midi, qui annonce une arrivée le jour même avant 17 h. Vérifier que la filiale accepte le dépôt, que son heure limite n’est pas dépassée et que l’adresse de Verbier se trouve dans une zone desservie.',
    [1, 'SameDay Swiss après-midi'], [0.5, 'la filiale autorisée et son heure limite'], [0.5, 'la couverture de l’adresse de destination']),
]
