type ThemeDialogue = readonly (readonly [question: string, answer: string])[]

const dialogues: Readonly<Partial<Record<string, ThemeDialogue>>> = {
  'L’école': [
    ['Comment allez-vous à l’école ?', 'Je prends le bus. L’arrêt est près de chez moi.'],
    ['Quelle matière aimez-vous ?', 'J’aime les sciences. J’aime faire des expériences.'],
  ],
  'Les loisirs': [
    ['Qu’est-ce que vous aimez faire le week-end ?', 'J’aime lire et écouter de la musique.'],
    ['Avec qui allez-vous au cinéma ?', 'J’y vais avec ma sœur. Nous choisissons le film ensemble.'],
  ],
  'La maison': [
    ['Avec qui habitez-vous ?', 'J’habite avec mon frère. Nous partageons un appartement.'],
    ['Quelle est votre pièce préférée ?', 'C’est la cuisine. J’aime y préparer le dîner.'],
  ],
  'Au restaurant': [
    ['Qu’est-ce que vous aimez manger au restaurant ?', 'Je prends souvent du poisson avec du riz.'],
    ['Quelle boisson choisissez-vous ?', 'Je prends de l’eau. Parfois, je prends un jus de pomme.'],
  ],
  'Les vacances': [
    ['Où allez-vous en vacances ?', 'Je vais à la montagne avec des amis.'],
    ['Qu’est-ce que vous aimez faire là-bas ?', 'J’aime marcher le matin. L’après-midi, je me repose.'],
  ],
  'Le sport': [
    ['Quel sport pratiquez-vous ?', 'Je joue au basket avec des amis.'],
    ['Quand jouez-vous au basket ?', 'Nous jouons le mercredi après les cours.'],
  ],
  'La famille': [
    ['Où habite votre famille ?', 'Mes parents habitent près de Genève.'],
    ['Quand voyez-vous vos parents ?', 'Je les vois le dimanche. Nous mangeons ensemble.'],
  ],
  'Les transports': [
    ['Quel transport prenez-vous le matin ?', 'Je prends le bus pour aller au travail.'],
    ['Où achetez-vous votre billet ?', 'J’achète mon billet à l’arrêt de bus.'],
  ],
  'La ville': [
    ['Où aimez-vous vous promener en ville ?', 'J’aime me promener dans le parc, près du lac.'],
    ['Comment allez-vous au centre-ville ?', 'J’y vais à pied. Il faut environ quinze minutes.'],
  ],
  'Les courses': [
    ['Où faites-vous vos courses ?', 'J’achète les fruits et les légumes au marché.'],
    ['Qu’est-ce que vous achetez souvent ?', 'J’achète du pain, des pommes et du lait.'],
  ],
  'La météo': [
    ['Quel temps fait-il aujourd’hui ?', 'Il pleut et il y a du vent.'],
    ['Qu’est-ce que vous prenez quand il pleut ?', 'Je prends mon parapluie. Je mets aussi une veste.'],
  ],
  'Le travail': [
    ['Où travaillez-vous ?', 'Je travaille dans une boulangerie.'],
    ['À quelle heure commencez-vous ?', 'Je commence à sept heures. Je termine à midi.'],
  ],
  'La santé': [
    ['Comment prenez-vous rendez-vous au cabinet ?', 'Je téléphone à l’accueil du cabinet.'],
    ['Que dites-vous quand vous appelez ?', 'Je donne mon nom. Puis je dis pourquoi j’appelle.'],
  ],
  'Les animaux': [
    ['Avez-vous un animal à la maison ?', 'Oui. J’ai un chat qui s’appelle Milo.'],
    ['Que fait votre chat le matin ?', 'Il mange. Ensuite, il se couche près de la fenêtre.'],
  ],
  'Les fêtes': [
    ['Où fêtez-vous votre anniversaire ?', 'Je le fête à la maison. J’invite quelques amis.'],
    ['Qu’est-ce que vous préparez pour la fête ?', 'Je prépare un gâteau au chocolat et du jus de fruits.'],
  ],
}

export function threeThemesDialogue(theme: string): ThemeDialogue | undefined {
  const title = theme.trim()
  return Object.hasOwn(dialogues, title) ? dialogues[title] : undefined
}
