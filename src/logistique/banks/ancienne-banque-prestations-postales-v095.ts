import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueQuestionAssessment } from '../tables'
import { reponsesNumerotees } from '../responses'
import { formatsBanqueHistorique, questionEvaluee, type CritereHistorique, type Verification } from './ancienne-banque-formats'

const { question, qcm, classement } = formatsBanqueHistorique('v095')
type Bloom = LogistiqueQuestionAssessment['bloom']

function ouverte(ref: number, bloom: Bloom, responseLineCount: 2 | 3, normal: string, falc: string, answer: string,
  ...criteres: CritereHistorique[]) {
  return questionEvaluee(question(ref, '605', normal, falc, answer, { responseLineCount }), bloom, ...criteres)
}

function choix(ref: number, bloom: Bloom, normal: string, falc: string, answer: string, options: string[]) {
  return questionEvaluee(qcm(ref, '605', normal, falc, answer, options), bloom, [0.5, 'le bon choix'])
}

function liste(ref: number, bloom: Bloom, normal: string, falc: string, answers: string[]) {
  return questionEvaluee(question(ref, '605', normal, falc, answers.join('\n'), {
    numberedAnswers: answers, shortAnswers: reponsesNumerotees(answers).columns === 2 ? true : undefined,
  }),
    bloom, [answers.length / 2, 'les réponses correctes et distinctes, à raison de 0,5 point chacune'])
}

function image(ref: number, bloom: Bloom, normal: string, falc: string, answer: string, file: string, alt: string,
  lines: number, ...criteres: CritereHistorique[]) {
  return questionEvaluee(question(ref, '605', normal, falc, answer, { photoTask: {
    presentation: 'decrire-photo', lines,
    image: {
      src: `/assets/logistique/600/605/commun/log-605-${file}-photo-v095.webp`, alt, caption: '',
      width: 180, placement: 'avant', visibility: 'both',
    },
  } }), bloom, ...criteres)
}

function parcours(ref: number, normal: string, falc: string, etapes: string[]): Verification {
  return questionEvaluee(question(ref, '616', normal, falc, '', {
    table: {
      presentation: 'processus-a-completer', headers: ['Repère', 'Opération'],
      rows: etapes.map((answer, index) => [`Repère ${index + 1}`, { answer }]),
    },
  }), 'comprendre', [3, 'le parcours complet, à raison de 0,5 point par étape correctement placée'])
}

function controle(ref: number, donnees: [string, string][]) {
  return questionEvaluee(classement(ref, '605', 'Affirmation', 'Jugez chaque affirmation et rectifiez les affirmations fausses.',
    'Écrivez vrai ou faux à chaque ligne. Corrigez les phrases fausses.', donnees),
  'comprendre', [2, 'les quatre lignes, à raison de 0,5 point par ligne correctement jugée et rectifiée si nécessaire'])
}

const recommande = 'Recommandé Suisse'
const rmp = 'Remise en main propre'
const plafondBLN = 'CHF 10 000'
const plafondAssurance = 'CHF 5 000'
const plafondRecommande = 'CHF 500'
const delaiNombre = 'Six jours ouvrables au maximum'

export const ancienneBanquePrestationsPostalesV095: LogistiqueUnit[] = [
  choix(1124, 'comprendre', 'Quelle prestation permet une remise contre signature ou autorisation de distribution, avec suivi ?',
    'Vous voulez suivre une lettre et demander une signature à la remise, sauf autorisation de distribution. Quel envoi choisissez-vous ?',
    recommande, ['Courrier B isolé', recommande, 'PromoPost']),
  choix(1125, 'memoriser', 'Quelle option demande une remise du colis à la personne nommée sur l’adresse, contre signature ?',
    'Le facteur doit remettre le colis à la personne indiquée sur l’adresse et lui faire signer. Comment s’appelle cette option ?',
    rmp, ['Assurance', 'Traitement manuel', rmp]),
  liste(1126, 'memoriser', 'Citez deux prestations suisses par famille d’envoi.',
    'Donnez deux exemples pour les lettres, deux pour les colis et deux pour les envois urgents.', [
      'Courrier A', 'Courrier B', 'PostPac Priority', 'PostPac Economy', 'Swiss-Express « Lune »', 'SameDay Swiss après-midi',
    ]),
  image(1127, 'appliquer', 'Pour ce service, quel délai de dépôt vérifiez-vous et quelle heure de livraison est annoncée ?',
    'Regardez l’étiquette Lune. Quelle heure vérifiez-vous avant le dépôt ? Pour quelle heure l’envoi doit-il arriver ?',
    'Vérifier l’heure limite Swiss-Express de la filiale. Un envoi accepté à temps est annoncé pour le lendemain avant 9 h, le samedi compris.',
    'express-lune', 'Étiquette d’exercice Swiss-Express « Lune », avec un croissant.', 2,
    [1, 'la vérification de l’heure limite de dépôt Swiss-Express'], [1, 'le délai du lendemain avant 9 h']),
  choix(1128, 'memoriser', 'Quel est le délai annoncé pour les envois en nombre du Courrier B en Suisse ?',
    'L’entreprise dépose un envoi en nombre du Courrier B. Quel délai la Poste annonce-t-elle ?',
    delaiNombre, ['Trois jours ouvrables au maximum', delaiNombre, 'Dix jours ouvrables au maximum']),
  ouverte(1129, 'appliquer', 3, 'Un cadeau de 500 g valant CHF 80 part sous forme de petites marchandises. Quel formulaire préparez-vous et que déclarez-vous ?',
    'Vous envoyez un petit cadeau de 500 g, de 80 francs. Quel formulaire préparez-vous ? Que devez-vous dire sur le cadeau ?',
    'Préparer la déclaration électronique CN 22, si la destination et le contenu le permettent. Indiquer le cadeau, la description précise de l’objet et sa valeur réelle.',
    [1, 'la déclaration CN 22 adaptée à cet envoi'], [1, 'la nature du cadeau, une description ou la valeur réelle']),
  ouverte(1130, 'comprendre', 3, 'Expliquez ce qu’une preuve de distribution établit dans le suivi d’une lettre.',
    'Le site de la Poste indique que la lettre est distribuée. Que permet de vérifier une preuve de distribution ?',
    'Elle permet de documenter la remise, par exemple avec un événement de distribution, une signature ou une autorisation selon le produit choisi.',
    [1, 'la preuve de la remise'], [1, 'un exemple lié à la prestation choisie']),
  image(1132, 'appliquer', 'Pour ce service, quelle limite de dépôt devez-vous contrôler et quand la livraison est-elle annoncée ?',
    'Regardez l’étiquette SameDay. Quelle heure vérifiez-vous avant le dépôt ? Quand le colis doit-il arriver ?',
    'Vérifier l’heure limite dans la filiale et l’éligibilité du trajet. Le service après-midi annonce la livraison le jour même avant 17 h.',
    'express-sameday', 'Étiquette d’exercice SameDay Swiss après-midi, avec un éclair.', 2,
    [1, 'la vérification de l’heure limite de dépôt du service'], [1, 'la livraison le jour même avant 17 h']),
  liste(1133, 'comprendre', 'Citez trois fonctions utiles du remboursement sans titre pour l’expéditeur.',
    'Vous vendez un objet à distance. Donnez trois avantages pratiques du service BLN.', [
      'Remise de l’envoi après encaissement du montant intégral.',
      'Encaissement du montant par La Poste.',
      'Versement du montant encaissé au compte indiqué.',
    ]),
  image(1134, 'memoriser', 'Identifiez la prestation complémentaire figurant sur cette étiquette.',
    'Regardez le code et le pictogramme. Quelle prestation a été choisie pour ce colis ?',
    'FRA correspond à la prestation complémentaire Fragile, prévue pour un contenu sensible.',
    'etiquette-fra', 'Étiquette pédagogique portant le code FRA et un verre à pied.', 1, [0.5, 'le nom Fragile']),
  liste(1135, 'memoriser', 'Citez trois événements pouvant engager la responsabilité de La Poste pour un recommandé, selon les conditions générales.',
    'Donnez trois incidents qui peuvent donner droit à une indemnité pour une lettre recommandée.', [
      'Perte de la lettre.', 'Dommage au contenu ou à l’envoi.', 'Distribution à une personne non autorisée.',
    ]),
  questionEvaluee(question(1136, '605', 'Citez deux critères de classement d’un envoi encombrant dans l’offre nationale.',
    'Quand La Poste classe-t-elle un envoi comme encombrant ? Donnez deux critères.',
    'Longueur supérieure à 100 cm. Deux dimensions supérieures à 60 cm.', {
      numberedAnswers: ['Longueur supérieure à 100 cm.', 'Deux dimensions supérieures à 60 cm.'],
    }), 'memoriser', [1, 'deux critères exacts, à raison de 0,5 point chacun. Accepter aussi l’objet non emballé admis ou l’étiquette volante.']),
  image(1137, 'memoriser', 'Identifiez la catégorie de colis signalée par ce code.',
    'Vous voyez SP sur le colis. Dans quelle catégorie est-il classé ?',
    'SP désigne un envoi encombrant. Par exemple, un envoi de plus de 100 cm de longueur peut relever de cette catégorie.',
    'etiquette-sp', 'Étiquette pédagogique avec le code SP et un dessin de cadre à lattes.', 1, [0.5, 'la catégorie Encombrant']),
  liste(1138, 'memoriser', 'Indiquez la condition de remise et le plafond ordinaire de responsabilité d’un recommandé suisse.',
    'Comment remet-on la lettre recommandée ? Quel est le plafond ordinaire de responsabilité de La Poste ?', [
      'Remise contre signature ou autorisation de distribution valable.',
      'Responsabilité jusqu’à CHF 500, selon les conditions générales.',
    ]),
  liste(1139, 'memoriser', 'Citez trois documents pouvant accompagner des marchandises expédiées à l’international.',
    'Vous préparez des marchandises pour l’étranger. Citez trois documents qui peuvent être demandés selon l’envoi.', [
      'Une déclaration en douane, par exemple CN 22 ou CN 23.',
      'Une facture commerciale, ou une facture pro forma lorsque le cas le permet.',
      'Une lettre de voiture pour le service de colis qui l’exige.',
    ]),
  ouverte(1141, 'comprendre', 3, 'Expliquez quand la Poste prévoit un traitement manuel pour un colis.',
    'Quel colis faut-il trier à la main plutôt que sur la machine ? Donnez un exemple.',
    'Un format ou un emballage particulier peut empêcher le tri automatique. Par exemple, le guide peut classer un colis cylindrique dans le traitement manuel selon sa forme et ses dimensions.',
    [1, 'le critère de compatibilité avec le tri automatique'], [1, 'un exemple pertinent']),
  choix(1142, 'memoriser', 'Quel est le seuil de l’offre Envoi en nombre du Courrier B en Suisse ?',
    'À partir de combien de lettres pouvez-vous utiliser cette offre du Courrier B ?',
    '350 lettres', ['300 lettres', '350 lettres', '500 lettres']),
  liste(1143, 'memoriser', 'Citez quatre caractéristiques du recommandé suisse couvrant le dépôt, le suivi, la remise et la responsabilité.',
    'Donnez quatre caractéristiques d’une lettre recommandée. Pensez au dépôt, au suivi, à l’arrivée et à la responsabilité.', [
      'Attestation de dépôt.', 'Suivi électronique.', 'Remise contre signature ou autorisation de distribution.',
      'Responsabilité jusqu’à CHF 500, selon les conditions.',
    ]),
  ouverte(1144, 'memoriser', 2, 'Définissez le remboursement sans titre (BLN) pour un envoi compatible.',
    'Que veut dire « remboursement sans titre » quand La Poste livre un colis ?',
    'La Poste encaisse le montant fixé par l’expéditeur avant de remettre l’envoi et lui verse la somme encaissée.',
    [0.5, 'le paiement avant la remise'], [0.5, 'l’encaissement pour le compte de l’expéditeur']),
  questionEvaluee(classement(1145, '605', 'Service', 'Complétez les délais annoncés pour les lettres isolées déposées dans les conditions prévues.',
    'Écrivez le délai habituel de chaque type de lettre.', [
      ['Courrier A', 'Le jour ouvrable suivant, avec distribution le samedi.'],
      ['Courrier B isolé', 'Dans un délai de trois jours ouvrables au maximum.'],
    ]), 'memoriser', [1, 'les deux délais, à raison de 0,5 point chacun']),
  choix(1146, 'memoriser', 'Quel plafond ordinaire de responsabilité s’applique à une lettre Recommandé Suisse ?',
    'Pour un recommandé suisse, quel plafond de responsabilité La Poste annonce-t-elle ?',
    plafondRecommande, [plafondRecommande, 'CHF 1 500', plafondAssurance]),
  choix(1147, 'memoriser', 'Quel terme désigne un envoi répondant aux conditions de la franchise de port pour les personnes aveugles ou malvoyantes ?',
    'Comment s’appelle l’envoi qui peut être gratuit pour les personnes aveugles ou malvoyantes ?',
    'Cécogramme', ['Cécogramme', 'PromoPost', 'Courrier A Plus']),
  liste(1148, 'appliquer', 'Pour la déclaration en douane de petites marchandises envoyées en Allemagne, indiquez les deux langues admises par les indications de La Poste.',
    'Vous envoyez une petite marchandise en Allemagne. Dans quelles deux langues pouvez-vous déclarer le contenu ?',
    ['Anglais', 'Allemand']),
  ouverte(1149, 'analyser', 3, 'Une lettre recommandée suivie est déclarée perdue. Le plafond de CHF 500 fixe-t-il automatiquement le montant versé ? Motivez.',
    'Un recommandé est perdu. L’expéditeur reçoit-il automatiquement 500 francs ? Expliquez.',
    'Non. CHF 500 est un plafond de responsabilité. La Poste vérifie le dommage, les justificatifs et les conditions générales avant de fixer le montant.',
    [1, 'le plafond distingué du montant dû'], [1, 'un justificatif, le dommage réel ou les conditions comme critère']),
  parcours(1150, 'Reconstituez le parcours d’une lettre nationale en Courrier A, du dépôt à la boîte du destinataire.',
    'Écrivez les six étapes du trajet de la lettre dans l’ordre.', [
      'L’expéditeur dépose la lettre dans une boîte de dépôt ou dans une filiale.',
      'La lettre est collectée et acheminée vers un centre courrier.',
      'Le centre lit l’adresse et trie l’envoi.',
      'L’envoi rejoint le site ou l’unité de distribution.',
      'La tournée est préparée.',
      'La lettre est distribuée à l’adresse indiquée.',
    ]),
  parcours(1151, 'Reconstituez le parcours d’un colis PostPac Priority, de l’acceptation à la distribution.',
    'Écrivez les six étapes du trajet du colis dans l’ordre.', [
      'Le colis est déposé ou pris en charge.',
      'Il rejoint un centre colis.',
      'Son identifiant est lu et le colis est trié.',
      'Il est acheminé vers le secteur de distribution.',
      'La tournée est préparée et le colis est chargé.',
      'Le colis est remis ou déposé selon les conditions prévues.',
    ]),
  ouverte(1153, 'memoriser', 2, 'Développez TVA, indiqué sur les justificatifs commerciaux et d’exportation.',
    'Vous voyez « TVA » sur un document de vente. Que veulent dire ces lettres ?',
    'Taxe sur la valeur ajoutée.', [1, 'l’expression taxe sur la valeur ajoutée']),
  liste(1154, 'comprendre', 'Citez deux caractéristiques qui rendent le Courrier A adapté à une lettre urgente.',
    'Votre lettre est pressée. Donnez deux raisons de choisir le Courrier A.', [
      'Délai annoncé du jour ouvrable suivant.',
      'Distribution du lundi au samedi.',
    ]),
  choix(1155, 'memoriser', 'Quel montant maximal peut être encaissé par envoi dans l’offre de remboursement sans titre ?',
    'Quel est le montant maximum que la Poste peut encaisser pour un envoi BLN ?',
    plafondBLN, ['CHF 7 500', plafondAssurance, plafondBLN]),
  ouverte(1156, 'memoriser', 2, 'Définissez le service national PostPac Economy par son délai indicatif.',
    'Si vous choisissez PostPac Economy, quand le colis arrive-t-il en principe ?',
    'En principe dans les deux jours ouvrables, avec distribution du lundi au vendredi.',
    [0.5, 'les deux jours ouvrables'], [0.5, 'la distribution du lundi au vendredi']),
  controle(1157, [
    ['Courrier B en nombre dès 300 lettres.', 'Faux. Dès 350 lettres.'],
    ['Responsabilité du recommandé jusqu’à CHF 5 000.', 'Faux. Plafond ordinaire de CHF 500.'],
    ['Courrier A annoncé deux jours ouvrables après le dépôt.', 'Faux. Le jour ouvrable suivant.'],
    ['Déclarer le contenu en français est interdit pour un envoi vers la France.', 'Faux. Le français est admis pour cette destination.'],
  ]),
  ouverte(1158, 'comprendre', 3, 'Expliquez la prestation complémentaire Assurance pour un colis national et indiquez son plafond de responsabilité.',
    'Que change l’option Assurance pour un colis en Suisse ? Quel montant au maximum La Poste peut-elle couvrir ?',
    'Remise avec accusé de réception et responsabilité portée à CHF 5 000 au maximum pour les dommages couverts selon les conditions générales.',
    [1, 'l’accusé de réception ou la responsabilité accrue précisée'], [1, 'le plafond de CHF 5 000']),
  image(1159, 'appliquer', 'Identifiez le service et indiquez ce qui doit se passer avant la remise de cet envoi.',
    'Regardez BLN et le montant. Comment s’appelle ce service ? Que faut-il faire pour recevoir le colis ?',
    'Remboursement sans titre. Le destinataire doit payer la totalité des CHF 200 indiqués avant la remise. La Poste encaisse le montant pour le compte de l’expéditeur.',
    'etiquette-bln', 'Étiquette d’exercice portant le code BLN et le montant CHF 200.', 2,
    [1, 'le nom du service'], [1, 'le paiement intégral des CHF 200 avant la remise']),
  liste(1160, 'memoriser', 'Citez trois offres que La Poste présente pour des envois internationaux de marchandises, selon la destination.',
    'Citez trois services pour envoyer des marchandises à l’étranger avec La Poste, selon le pays.', [
      'PostPac International.', 'URGENT marchandises.', 'Colis Swiss Post GLS dans les pays desservis.',
    ]),
  choix(1161, 'comprendre', 'Déterminez le critère qui conduit au tri manuel d’un colis.',
    'Pour savoir si un colis doit passer au tri manuel, que vérifiez-vous ?',
    'Sa compatibilité avec le tri automatique', ['Le nombre total de colis du dépôt', 'Sa compatibilité avec le tri automatique', 'Le nombre de lettres du client']),
  liste(1162, 'memoriser', 'Indiquez les limites de masse et de valeur du formulaire CN 22 pour les petites marchandises exportées par La Poste.',
    'Pour une petite marchandise avec le formulaire CN 22, donnez le poids et la valeur maximum.', [
      'Envoi de 2 kg au maximum.', 'Marchandise d’une valeur de CHF 1 000 au maximum, sous réserve des conditions du produit.',
    ]),
  choix(1163, 'memoriser', 'Quel est le plafond de responsabilité avec l’option Assurance pour un colis national ?',
    'Avec l’option Assurance pour ce colis en Suisse, quel plafond s’applique ?',
    plafondAssurance, ['CHF 1 500', 'CHF 3 000', plafondAssurance]),
  ouverte(1164, 'memoriser', 2, 'Définissez le service national PostPac Priority par son délai indicatif.',
    'Si vous choisissez PostPac Priority, quand le colis arrive-t-il en principe ?',
    'En principe le jour ouvrable suivant, du lundi au vendredi pour la distribution ordinaire.',
    [0.5, 'le jour ouvrable suivant'], [0.5, 'la distribution ordinaire du lundi au vendredi']),
  ouverte(1165, 'memoriser', 2, 'Définissez un cécogramme.',
    'Que veut dire « cécogramme » sur un envoi postal ?',
    'Un envoi admissible expédié par une personne aveugle ou malvoyante, ou qui lui est adressé, pouvant bénéficier de la franchise de port selon les conditions.',
    [0.5, 'le public concerné'], [0.5, 'la franchise de port selon les conditions']),
  choix(1166, 'memoriser', 'À quel type de distribution correspond PromoPost ?',
    'L’entreprise choisit PromoPost. Quel type d’envoi veut-elle distribuer ?',
    'Publipostage non adressé', ['Recommandé à chaque client', 'Publipostage non adressé', 'Colis contre remboursement']),
  ouverte(1167, 'comprendre', 3, 'Expliquez le rôle de la lettre de voiture pour un colis PostPac International.',
    'Vous envoyez un colis PostPac International. À quoi sert la lettre de voiture qui l’accompagne ?',
    'Elle accompagne le transport. Elle reprend les coordonnées, les informations d’expédition et les données utilisées pour le dédouanement.',
    [1, 'le rôle de document d’accompagnement'], [1, 'une donnée utile au transport ou au dédouanement']),
  ouverte(1169, 'evaluer', 3, 'Pourquoi choisir le Courrier B pour une lettre nationale quand le délai est souple ?',
    'La lettre peut attendre quelques jours. Pourquoi choisir le Courrier B ?',
    'Le coût est plus bas que celui du Courrier A pour une lettre comparable. Le délai de trois jours ouvrables au maximum respecte ici le besoin.',
    [1, 'le motif du coût'], [1, 'le délai plus long compatible avec le besoin']),
  controle(1171, [
    ['Une déclaration de petites marchandises vers l’Allemagne peut être rédigée en allemand.', 'Vrai. L’anglais est aussi admis.'],
    ['Le Courrier A est annoncé pour le jour ouvrable suivant.', 'Vrai. La distribution a lieu aussi le samedi.'],
    ['Le plafond ordinaire du Recommandé Suisse est de CHF 500.', 'Vrai, selon les conditions générales.'],
    ['Le Courrier B en nombre est réservé aux dépôts d’au moins 800 lettres.', 'Faux. Le seuil est de 350 lettres.'],
  ]),
  ouverte(1172, 'comprendre', 3, 'Expliquez l’utilité des règles d’adressage dans le flux postal.',
    'Pourquoi faut-il respecter la place et la forme de l’adresse sur un envoi ?',
    'Une adresse lisible et bien placée peut être lue automatiquement. Le tri oriente alors l’envoi vers le bon secteur de distribution.',
    [1, 'la lecture automatisée'], [1, 'l’orientation correcte de l’envoi']),
]
