export const painContractions = [
  ['J’ai mal', 'yeux'], ['Tu as mal', 'main'], ['Tu as mal', 'poignet'],
  ['Il a mal', 'tete'], ['J’ai mal', 'cou'], ['J’ai mal', 'jambe'],
  ['Elle a mal', 'coude'], ['Tu as mal', 'cheville'], ['Nous avons mal', 'oreilles'], ['Il a mal', 'epaule'],
  ['Vous avez mal', 'dos'], ['Elles ont mal', 'gorge'], ['Elle a mal', 'dents'], ['Nous avons mal', 'nez'],
  ['Il a mal', 'ventre'], ['Elles ont mal', 'pied:p'],
] as const

export const painPronouns = [
  ['Tu', 'ventre'], ['Il', 'dos'], ['Nous', 'pied:p'],
  ['Elle', 'oreilles:s'], ['Vous', 'jambe:p'], ['Elles', 'gorge'],
  ['Je', 'nez'], ['Ils', 'genou:p'], ['Elle', 'menton'], ['Nous', 'levres'],
] as const

export const painNumber = [
  ['Elle', 'jambe', 'Elles', 'jambe:p'], ['Nous', 'dents', 'Je', 'dents:s'],
  ['Tu', 'pied', 'Vous', 'pied:p'], ['Ils', 'oreilles', 'Il', 'oreilles:s'],
  ['Il', 'main', 'Ils', 'main:p'], ['Elles', 'genou:p', 'Elle', 'genou'],
  ['Il', 'coude', 'Ils', 'coude:p'], ['Vous', 'cheville:p', 'Tu', 'cheville'],
] as const

export const painSituations = [
  ['Tu as mangé trop vite.', 'Tu', 'ventre'],
  ['Il a beaucoup crié hier.', 'Il', 'gorge'],
  ['Elles ont couru un marathon.', 'Elles', 'jambe:p'],
  ['J’ai écouté de la musique trop forte.', 'Je', 'oreilles'],
  ['Elle a étudié longtemps et se tient la tête.', 'Elle', 'tete'],
  ['Nous avons mal atterri sur le pied en gymnastique.', 'Nous', 'cheville'],
  ['Il a soulevé une caisse lourde et se tient le dos.', 'Il', 'dos'],
  ['Elle est tombée et se tient le genou.', 'Elle', 'genou'],
] as const

export const painScenes = [
  { clip: 'tete', term: 'tete', alt: 'Une femme se tient les tempes.' },
  { clip: 'dos', term: 'dos', alt: 'Un homme pose la main en bas de son dos.' },
  { clip: 'dents', term: 'dents', alt: 'Une personne tient sa joue près de la mâchoire.' },
  { clip: 'genou', term: 'genou', alt: 'Une femme tient son genou.' },
  { clip: 'ventre', term: 'ventre', alt: 'Une personne tient son ventre avec ses deux mains.' },
  { clip: 'epaule', term: 'epaule', alt: 'Une femme tient son épaule.' },
  { clip: 'cheville', term: 'cheville', alt: 'Une personne assise tient sa cheville.' },
  { clip: 'oreilles', term: 'oreilles', alt: 'Un homme couvre ses oreilles avec ses mains.' },
] as const

export const painComprehension = [
  { id: 'dent', text: 'Aïe ! Ma dent me fait mal !', question: 'Où a-t-il mal ?', person: 'Il', places: ['dents:s', 'nez', 'tete'] },
  { id: 'dentiste', text: 'Paul sort de chez le dentiste. Il dit « Mes dents me font mal. »', question: 'Que dit Paul ?', person: 'Je', places: ['dents', 'genou', 'epaule'] },
  { id: 'marche', text: 'Marie dit « Mes jambes me font mal. Je ne peux pas marcher. »', question: 'Où Marie a-t-elle mal ?', person: 'Elle', places: ['jambe:p', 'dos', 'tete'] },
  { id: 'ecrire', text: 'Marc dit « J’ai très mal au bras. Je ne peux pas écrire. »', question: 'Où Marc a-t-il mal ?', person: 'Il', places: ['bras', 'pied:p', 'oreilles:s'] },
  { id: 'soleil', text: 'Sophie dit « J’ai pris un coup de soleil sur le visage. »', question: 'Où Sophie a-t-elle mal ?', person: 'Elle', places: ['visage', 'gorge', 'ventre'] },
  { id: 'manger', text: 'Oh non, mes dents me font mal quand je mange !', question: 'Où a-t-il mal ?', person: 'Il', places: ['dents', 'pied:p', 'main'] },
  { id: 'concert', text: 'Claire dit « J’ai crié trop fort au concert. Maintenant, ça me fait mal quand j’avale. »', question: 'Où Claire a-t-elle mal ?', person: 'Elle', places: ['gorge', 'coude', 'yeux'] },
  { id: 'pied', text: 'Luc dit « Je me suis cogné le pied contre la table. »', question: 'Où Luc a-t-il mal ?', person: 'Il', places: ['pied', 'ventre', 'main'] },
] as const

export const painVerb: Record<string, string> = {
  Je: 'J’ai', Tu: 'Tu as', Il: 'Il a', Elle: 'Elle a', Nous: 'Nous avons', Vous: 'Vous avez', Ils: 'Ils ont', Elles: 'Elles ont',
}
