import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes } from './ancienne-banque-formats'

function etape(normal: string, falc: string, points: number, answer: string): LogistiqueDocumentQuestion {
  return { prompt: normal, wording: { normal, falc }, points, answer }
}

const introduction = 'Vous expédiez un vase en verre à un ami. Suivez le colis depuis le choix de l’emballage jusqu’à sa remise. Votre ami vous répond ensuite par lettre.'
const service = 'Service universel postal non réservé.'

export const ancienneBanqueVaseV087: LogistiqueUnit = {
  id: 'log-605-cas-expedition-vase-pdf-0849-v087', module: '605', revision: 'ancienne-banque-v087',
  kind: 'situation', approvedFor: deuxDiplomes, prompt: introduction, answer: '',
  wording: {
    normal: introduction,
    falc: 'Vous voulez envoyer un vase en verre à un ami. Préparez le colis. Suivez son trajet. Ensuite, votre ami vous envoie une lettre.',
  },
  table: {
    presentation: 'cas-mixte', supportOnce: true, title: 'Un vase en colis, puis une lettre en retour',
    headers: ['Repère', 'Donnée du cas'],
    rows: [
      ['Envoi', 'Colis intérieur de 5 kg avec un vase en verre.'],
      ['Dépôt', 'Guichet de Sion, à 16 h 30.'],
      ['Trajet étudié', 'Le scénario donne un exemple de réseau postal.'],
    ],
    questions: [
      etape('Avant de conditionner le vase, nommez trois sollicitations mécaniques que l’unité d’emballage doit supporter.',
        'Le vase est fragile. Pendant le trajet, le colis peut être secoué ou abîmé. Donnez trois risques mécaniques.',
        1.5, 'Par exemple une chute ou un choc, des vibrations et l’écrasement dû à la compression.'),
      etape('Proposez un conditionnement adapté au vase. Citez quatre autres critères qui guident le choix de l’emballage et du calage.',
        'Expliquez comment protéger le vase dans le carton. Citez ensuite quatre choses à vérifier avant de choisir l’emballage.',
        3, 'Utiliser un carton rigide et un calage qui immobilise le vase, limite les contacts avec les parois et protège ses parties saillantes. Vérifier par exemple le mode de transport, la durée, les règles de l’opérateur et le poids et les dimensions de l’envoi.'),
      etape('Pour comparer les offres, développez DEC et nommez trois prestataires actifs en Suisse en plus de La Poste.',
        'Que veulent dire les lettres DEC ? Donnez trois entreprises qui peuvent livrer votre colis en Suisse, en plus de La Poste.',
        2, 'Documents, express et colis. Par exemple DHL, DPD et UPS.'),
      {
        ...etape('Vous choisissez le colis standard intérieur de 5 kg de La Poste. De quelle catégorie relève-t-il dans ce cas ?',
          'Vous choisissez un colis standard de 5 kg pour un envoi en Suisse. Cochez la catégorie.', 1, service),
        kind: 'choix',
        options: ['Service postal réservé aux lettres légères.', service, 'Transport de colis hors service universel du seul fait qu’il pèse 5 kg.'],
      },
      etape('Citez trois autres exemples d’envois relevant du service universel postal non réservé.',
        'Donnez trois exemples que La Poste et d’autres entreprises peuvent distribuer dans cette catégorie. Pensez aux lettres, aux colis et aux journaux.',
        1.5, 'Par exemple une lettre adressée intérieure de 150 g, un colis intérieur standard de 10 kg et un journal livré régulièrement en abonnement.'),
      etape('Expliquez le mandat de service universel. Précisez le sens du service réservé pour les lettres adressées du trafic intérieur jusqu’à 50 g.',
        'La Poste doit assurer un service de base. Expliquez pourquoi. Pour certaines lettres adressées de 50 g ou moins, que veut dire « service réservé » ?',
        2, 'Le mandat impose à La Poste une offre de base selon les prestations et les conditions d’accès prévues par la loi. Le service réservé lui donne un droit exclusif dans le périmètre défini, avec les exceptions légales.'),
      etape('Le plan d’exercice relie Sion, Vétroz et Frauenfeld. Vétroz reçoit le colis au départ et Frauenfeld avant la tournée locale. Précisez les deux moyens de transport indiqués dans un trajet rail–route.',
        'Le colis part de Sion vers Vétroz par la route. Ensuite, le conteneur part vers Frauenfeld sur des rails. Nommez le véhicule ou le moyen utilisé sur chaque trajet.',
        2, 'De Sion à Vétroz, transport routier par camion. De Vétroz à Frauenfeld, liaison ferroviaire du conteneur dans le scénario.'),
      etape('Définissez le transport combiné rail–route et citez quatre avantages possibles pour ce réseau.',
        'Le colis voyage par la route et par le rail. Que veut dire « transport combiné » ? Donnez quatre avantages possibles de cette organisation.',
        3, 'La partie principale du parcours s’effectue par rail et les tronçons locaux par route, avec transfert du conteneur. Ce modèle peut regrouper les volumes, assurer un trajet nocturne, réduire les trajets routiers longue distance et diminuer certaines émissions selon le chargement.'),
      etape('Expliquez pourquoi La Poste normalise les dimensions, la masse et la présentation des envois standard.',
        'Le centre utilise des machines. Pourquoi faut-il vérifier le poids, la taille et la forme du colis avant l’envoi ?',
        1.5, 'Les limites permettent une manutention, un convoyage et un tri fiables. Le colis doit rester stable et rendre l’étiquette lisible pendant la lecture automatique.'),
      {
        ...etape('À Frauenfeld, relevez les sept opérations du flux principal dans l’ordre et indiquez à quel moment le colis emprunte la branche 8.',
          'Au centre colis, suivez les cases 1 à 7. Nommez les étapes dans l’ordre. Puis dites quand le colis prend le chemin 8.',
          4, '1. Réception. 2. Lecture automatique. 3. Mise sur le plateau. 4. Dépose à la sortie de tri. 5. Collecte dans le support. 6. Regroupement par destination. 7. Expédition. La voie 8 reçoit les colis non identifiés à l’étape 2 pour un traitement manuel.'),
        figure: {
          src: '/assets/logistique/600/605/commun/log-605-vase-tri-colis-schema-v087.webp',
          alt: 'Une ligne relie les repères 1 à 7. À la lecture, un embranchement conduit du repère 2 vers le repère 8 si l’étiquette est illisible.',
          caption: '',
        },
      },
      etape('Votre ami réceptionne le colis. Dans le régime de l’art. 452 CO, quelles deux conditions peuvent éteindre une action contre le transporteur ?',
        'Votre ami reçoit le colis. Pourquoi faut-il vérifier l’état avant de l’accepter et garder une trace d’un dommage visible ?',
        2, 'Dans le régime de l’article 452 CO, l’acceptation sans réserve et le paiement du transport peuvent éteindre les actions, sous les exceptions prévues. Un dommage apparent se constate et se signale à la remise.'),
      etape('Votre ami envoie une lettre de remerciement. Citez trois centres courrier du réseau postal suisse où des lettres sont traitées.',
        'Votre ami vous répond par lettre. Donnez trois exemples de centres où La Poste traite les lettres.',
        1.5, 'Par exemple Eclépens, Härkingen et Zurich-Mülligen.'),
      etape('La machine ne lit pas l’adresse manuscrite. Dans le dossier historique, le code CLRV décrit le traitement de cette exception. Développez le code et retrouvez la commune de l’exception si le suivi d’exercice indique « Coire ».',
        'La machine ne lit pas l’adresse. Le suivi de l’exercice indique « Coire, traitement manuel ». Où va la lettre ? Que signifie l’ancien code CLRV ?',
        2, 'Dans le scénario, la lettre est orientée vers Coire. CLRV désigne un centre logistique de traitement des retours et de vidéocodage, destiné notamment à reprendre des adresses difficiles à traiter automatiquement.'),
      etape('Votre ami ouvre le colis. Citez deux fonctions de communication de l’emballage et classez le carton, le rembourrage et le vase.',
        'Votre ami ouvre le colis. Quelles informations ou quels messages l’emballage peut-il porter ? Puis donnez le nom technique du carton, du rembourrage et du vase.',
        2.5, 'L’emballage peut informer et présenter le produit. Le carton est le moyen d’emballage, le rembourrage est un accessoire d’emballage et le vase est le produit emballé.'),
      etape('Citez trois fonctions de l’emballage en entrepôt et deux pour le chargement ou le transport.',
        'Pourquoi un bon emballage facilite-t-il le rangement et le transport ? Donnez trois exemples au dépôt et deux pour le camion.',
        2.5, 'Au dépôt, il regroupe des unités, facilite leur prise et permet un empilage compatible. Pour le transport, il facilite la manutention au chargement et permet d’utiliser l’espace de façon ordonnée.'),
      etape('Quelle fermeture recommandent les consignes de La Poste pour ce carton traité mécaniquement ? Justifiez.',
        'Pour refermer un colis standard, choisissez un ruban adhésif ou une ficelle. Expliquez votre choix.',
        1, 'Fermer solidement avec le ruban adhésif prévu et garder l’adresse et le code-barres visibles. Éviter la ficelle, qui peut s’accrocher dans les installations de tri.'),
    ],
  },
}
