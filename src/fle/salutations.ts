export const greetingTopic = 'fle-a1-l01'
export const greetingUnit = 'salutations'
export const greetingPages = [
  ['lexique', 'Dire bonjour et au revoir', 'Vocabulaire'],
  ['politesse', 'La politesse · Tu ou vous ?', 'Grammaire'],
] as const
export type GreetingPage = typeof greetingPages[number][0]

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
