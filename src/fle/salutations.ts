export const greetingTopic = 'fle-a1-l01'
export const greetingUnit = 'salutations'
export const greetingPages = [
  ['lexique', 'Dire bonjour et au revoir', 'Vocabulaire'],
  ['politesse', 'La politesse · Tu ou vous ?', 'Grammaire'],
  ['observer', 'Comparer deux dialogues', 'Grammaire'],
  ['relier', 'Relier les expressions aux personnes', 'Grammaire'],
  ['ordre', 'Remettre les mots dans l’ordre', 'Grammaire'],
  ['completer', 'Compléter les dialogues', 'Grammaire'],
  ['pronom', 'Choisir entre tu et vous', 'Grammaire'],
  ['conversation', 'Comprendre un dialogue', 'Grammaire'],
  ['sujets', 'Les pronoms sujets · Singulier et pluriel', 'Grammaire'],
  ['choisirSujet', 'Compléter avec le pronom sujet', 'Grammaire'],
  ['ecrireSujet', 'Écrire le pronom sujet', 'Grammaire'],
  ['remplacerSujet', 'Remplacer les noms par des pronoms', 'Grammaire'],
] as const
export type GreetingPage = typeof greetingPages[number][0]

export function greetingTheory(page?: GreetingPage) {
  return page === 'politesse' || page === 'sujets'
}
export function subjectPage(page?: GreetingPage) {
  return page === 'sujets' || page === 'choisirSujet' || page === 'ecrireSujet' || page === 'remplacerSujet'
}

// Les identifiants de banque restent ceux des fiches déjà enregistrées.
export const greetingExercises = {
  'gram-ex-b2-curriculum-a': ['Vocabulaire', 'Choisir la bonne salutation'],
  'gram-ex-b2-curriculum-o': ['Vocabulaire', 'Remettre une salutation dans l’ordre'],
  'gram-ex-b1-curriculum-a': ['Grammaire', 'Choisir entre tu et vous'],
  'gram-ex-b1-curriculum-quotidien': ['Grammaire', 'Parler à un ami ou à une personne inconnue'],
  'gram-ex-co-rencontres-co-theme': ['Communication', 'Compréhension orale'],
  'gram-ex-b2-curriculum-pdf-rencontre': ['Communication', 'Compréhension écrite'],
  'gram-ex-b2-curriculum-p': ['Communication', 'Production orale'],
  'gram-ex-b2-ecrire': ['Communication', 'Production écrite'],
  'gram-ex-b2-curriculum-s': ['Mise en situation', 'Saluer et prendre congé'],
  'gram-ex-b1-curriculum-s': ['Mise en situation', 'Jouer un dialogue avec tu ou vous'],
} as const
export function greetingExercise(id: string) {
  return Object.hasOwn(greetingExercises, id) ? greetingExercises[id as keyof typeof greetingExercises] : undefined
}

export const greetingWords = [
  ['bonjour', 'Je salue une personne dans la journée.', 'bonjour'],
  ['bonsoir', 'Je salue une personne le soir.', 'bonsoir'],
  ['salut', 'Je dis bonjour ou au revoir à un ami.', 'salut'],
  ['au revoir', 'Je pars. Je peux le dire à tout le monde.', 'revoir'],
  ['monsieur', 'Je parle poliment à un homme.', 'monsieur'],
  ['madame', 'Je parle poliment à une femme.', 'madame'],
  ['merci', 'Je le dis quand une personne m’aide.', 'merci'],
  ['bien', 'Je vais très … !', 'bien'],
  ['oui', 'Je suis d’accord.', 'oui'],
  ['non', 'Je ne suis pas d’accord.', 'non'],
  ['le matin', 'C’est le début de la journée.', 'matin'],
  ['le soir', 'C’est la fin de la journée.', 'soir'],
].map(([word, clue, id]) => ({word, clue, literal:true, image:'/lib/images/grammaire/fle/salutations/'+id+'.webp'}))

// Le blanc remplace le mot illustré. La seconde colonne donne la classe de chaque mot.
export const greetingPhrases: Record<string,[string,string]> = {
  bonjour:['Je dis ~ le matin.', 'pvidn'],
  bonsoir:['Je dis ~ le soir.', 'pvidn'],
  salut:['Je dis ~ à Sami.', 'pvisn'],
  'au revoir':['Je dis ~ en partant.', 'pvsnsv'],
  monsieur:['Bonjour, ~ Martin !', 'inn'],
  madame:['Bonsoir, ~ Dupont !', 'inn'],
  merci:['Je dis ~ pour le café.', 'pvisdn'],
  bien:['Je vais très ~.', 'pvrr'],
  oui:['Pour accepter, je dis ~.', 'svpvr'],
  non:['Pour refuser, je dis ~.', 'svpvr'],
  'le matin':['Je dis bonjour le ~.', 'pvidn'],
  'le soir':['Je dis bonsoir le ~.', 'pvidn'],
}

export const greetingExamples: Record<string,string> = {
  bonjour:'Bonjour, Madame !', bonsoir:'Bonsoir, Monsieur !', salut:'Salut, Lina !',
  'au revoir':'Au revoir, à demain !', monsieur:'Bonjour, Monsieur !', madame:'Bonsoir, Madame !',
  merci:'Merci pour votre aide.', bien:'Je vais bien, merci.', oui:'Oui, ça va.', non:'Non, merci.',
  'le matin':'Le matin, je dis bonjour.', 'le soir':'Le soir, je dis bonsoir.',
}

export const greetingSituations:Record<string,[string,string,string]> = {
  bonjour:['Vous arrivez au cours le matin. Vous saluez le professeur.','Au revoir','Bonsoir'],
  bonsoir:['Il est 20 heures. Vous arrivez au restaurant.','Au revoir','Bonne nuit'],
  salut:['Vous saluez un ami de manière informelle.','Bonjour, Monsieur','Enchanté'],
  'au revoir':['Vous terminez l’échange et vous prenez congé.','Bonjour','Enchanté'],
  monsieur:['Vous saluez un homme à l’accueil. « Bonjour, … ! »','Madame','Merci'],
  madame:['Vous saluez une femme à l’accueil. « Bonjour, … ! »','Monsieur','Au revoir'],
  merci:['Une personne vous aide. Vous la remerciez.','Bonsoir','Pardon'],
  bien:['On vous demande comment vous allez. « Je vais très … »','Merci','Oui'],
  oui:['On vous propose un café. Vous acceptez. « …, merci. »','Non','Au revoir'],
  non:['On vous propose du thé. Vous refusez. « …, merci. »','Oui','Bonjour'],
  'le matin':['Vous commencez le travail à 8 heures. C’est quand ?','Le soir','La nuit'],
  'le soir':['Vous dînez à 19 heures. C’est quand ?','Le matin','À midi'],
}
