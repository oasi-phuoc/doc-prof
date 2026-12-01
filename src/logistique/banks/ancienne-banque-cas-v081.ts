import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes } from './ancienne-banque-formats'

function etape(normal: string, falc: string, points: number, answer: string): LogistiqueDocumentQuestion {
  return { prompt: normal, wording: { normal, falc }, points, answer }
}

function choix(normal: string, falc: string, answer: string, options: string[]): LogistiqueDocumentQuestion {
  return { ...etape(normal, falc, 1, answer), kind: 'choix', options }
}

const formation = 'Vous suivez une formation sur la communication professionnelle. Le formateur présente les bases, organise un jeu de rôle, puis votre responsable revient avec vous sur les techniques de questionnement.'

export const ancienneBanqueFormationV081: LogistiqueUnit = {
  id: 'log-206-cas-formation-communication-pdf-2080-v081', module: '206', revision: 'ancienne-banque-v081',
  kind: 'situation', approvedFor: deuxDiplomes, answer: '',
  prompt: formation,
  wording: {
    normal: formation,
    falc: 'Vous suivez une formation sur la communication au travail. Le formateur explique les bases. Ensuite, vous observez un jeu de rôle. À la fin, votre responsable vous pose des questions.',
  },
  table: {
    presentation: 'cas-mixte', title: 'Formation à la communication', supportOnce: true,
    headers: ['Étape', 'Activité'],
    rows: [['Présentation', 'Comprendre les éléments d’un échange'],
      ['Jeu de rôle', 'Observer un échange avec un client'],
      ['Bilan', 'Faire un retour et choisir ses questions']],
    questions: [
      etape('Nommez les trois éléments du modèle de base présenté par le formateur.',
        'Une personne transmet une information à une autre personne. Donnez le nom de la première personne, de l’information et de la seconde personne.',
        1.5, 'L’émetteur, le message et le récepteur.'),
      etape('Définissez la communication verbale et la communication non verbale. Donnez un exemple de chacune.',
        'Le formateur parle de deux façons de communiquer. Dans la première, on utilise des mots. Dans l’autre, on montre quelque chose avec son corps ou son visage. Donnez les deux noms et un exemple pour chacun.',
        2, 'Verbale : par les mots, à l’oral ou à l’écrit. Exemple : demander une date de livraison. Non verbale : par la posture, le regard, les gestes ou les expressions. Exemple : hocher la tête.'),
      etape('Dans la négociation jouée, relevez deux indices non verbaux susceptibles d’exprimer un désaccord. Expliquez comment vérifier votre interprétation.',
        'Dans le jeu de rôle, une personne montre son désaccord sans parler. Donnez deux gestes ou expressions possibles. Que pouvez-vous lui demander pour vérifier ?',
        2, 'Par exemple froncer les sourcils ou secouer la tête. Ce sont des indices qui dépendent du contexte. On peut demander : « Quel point vous pose problème ? »'),
      choix('L’acteur interprète maintenant un client mal à l’aise. Parmi ces observations, laquelle peut indiquer une gêne selon le contexte ?',
        'L’acteur joue un client gêné. Quel comportement peut être un signe de gêne ?',
        'Il détourne plusieurs fois le regard.', ['Il dit l’heure du rendez-vous.', 'Il détourne plusieurs fois le regard.', 'Il remet la facture demandée.']),
      choix('Le client joué se balance d’un pied sur l’autre. Quelle interprétation prudente pouvez-vous proposer ?',
        'Le client se balance d’un pied à l’autre. Que pouvez-vous en déduire ?',
        'Cela peut évoquer de l’impatience ou un malaise. Il faut vérifier.', [
          'Cela prouve que le client est en colère.', 'Cela peut évoquer de l’impatience ou un malaise. Il faut vérifier.', 'Cela prouve que le client veut accepter l’offre.']),
      choix('Après la scène, quelle question ouverte aide l’acteur à expliquer son ressenti ?',
        'Le formateur veut que l’acteur explique ce qu’il a ressenti. Quelle question l’invite à le faire ?',
        'Qu’est-ce qui vous a mis mal à l’aise dans cet échange ?', ['Aviez-vous compris la règle ?', 'Qu’est-ce qui vous a mis mal à l’aise dans cet échange ?', 'Était-ce la première scène ?']),
      etape('Votre responsable vous demande ce que vous avez retenu de la formation. Nommez cette pratique et décrivez-la.',
        'Votre responsable vous demande ce que vous avez appris. Comment appelle-t-on ce retour ? Que transmettez-vous à votre responsable ?',
        1.5, 'Un retour d’information, ou feedback. Vous indiquez ce que vous avez compris et, si nécessaire, ce qui reste à éclaircir.'),
      etape('Expliquez comment l’écoute active favorise la communication. Donnez un exemple de comportement.',
        'Quand vous écoutez quelqu’un, que pouvez-vous faire pour l’aider à continuer à expliquer ? Donnez un exemple.',
        2, 'L’écoute active montre à la personne que l’on suit son propos et permet de clarifier les malentendus. On peut reformuler ce qu’on a compris et demander si c’est exact.'),
      etape('Comment appelle-t-on un comportement qui freine l’échange ? Donnez un exemple.',
        'Quand vous coupez toujours la parole, l’autre personne a du mal à parler. Comment appelle-t-on ce genre de problème dans la discussion ? Donnez un autre exemple.',
        1.5, 'Un obstacle ou un frein à la communication. Par exemple, faire un jugement hâtif ou imposer une réponse au lieu d’écouter.'),
      etape('Votre responsable veut vérifier si une livraison a été reçue. Quel type de question convient et pourquoi ? Formulez un exemple.',
        'Votre responsable veut savoir si la livraison est arrivée. Quel type de question lui donnera une réponse par oui ou par non ? Écrivez cette question.',
        2, 'Une question fermée. Elle confirme un fait précis. Par exemple : « Avez-vous reçu la livraison de ce matin ? »'),
      etape('Pour le bilan, citez cinq techniques de questionnement complémentaires et illustrez-en une.',
        'Votre responsable vous demande d’autres façons de poser des questions. Citez les cinq formes vues dans le cours. Donnez un exemple pour une forme.',
        3, 'Questions de contrôle, suggestives, à choix multiples, miroir et stimulantes. Exemple de contrôle : « J’ai bien compris que la livraison est prévue mardi matin ? »'),
    ],
  },
}
