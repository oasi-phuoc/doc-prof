// Une identité fictive lie l’écoute, le document, le jeu de rôle et l’inscription.
// La langue est déclarée par la personne. Elle ne se déduit jamais du pays.
export const pilotPages = {
  spelling: 'Épeler un prénom et retrouver son badge',
  ages: 'Dire et écrire un âge',
  neighbours: 'La Suisse et ses voisins',
  trades: 'Reconnaître les métiers',
  verbs: 'Choisir entre être et avoir',
  greetings: 'Saluer et remettre une rencontre dans l’ordre',
  interview: 'Poser des questions sur l’identité',
  library: 'Réutiliser ses acquis à la bibliothèque',
} as const
export const shortCourse = ['spelling', 'verbs', 'greetings', 'task', 'library']
export type PilotPage = keyof typeof pilotPages
export function isPilotPage(value: string): value is PilotPage {
  return Object.hasOwn(pilotPages, value)
}

export const people = [
  { id: 'inscription-sara', first: 'Sara', last: 'Ali', age: 24, words: 'vingt-quatre',
    check: 'Sara avec un H à la fin ?', reply: 'Non, sans H. Je vous montre sur ma carte.',
    job: 'couturière', from: 'd’Italie', country: 'Italie', nationality: 'italienne', language: 'italien',
    day: 'lundi', time: '9 h', town: 'Sion', names: ['SARA', 'SANA', 'SARAH'] },
  { id: 'inscription-noe', first: 'Noé', last: 'Rey', age: 32, words: 'trente-deux',
    check: 'Noé, ça finit par un E ?', reply: 'Oui, avec un accent aigu sur le E.',
    job: 'mécanicien', from: 'de Suisse', country: 'Suisse', nationality: 'suisse', language: 'allemand',
    day: 'mardi', time: '14 h', town: 'Sierre', names: ['LÉO', 'NOÉ', 'NOËL'] },
  { id: 'inscription-lina', first: 'Lina', last: 'Dias', age: 28, words: 'vingt-huit',
    check: 'Pardon, j’ai entendu Lila.', reply: 'Lina, avec un N, comme dans « non ».',
    job: 'vendeuse', from: 'du Portugal', country: 'Portugal', nationality: 'portugaise', language: 'portugais',
    day: 'jeudi', time: '10 h', town: 'Martigny', names: ['LILA', 'NINA', 'LINA'] },
  { id: 'inscription-sami', first: 'Sami', last: 'Mansour', age: 41, words: 'quarante et un',
    check: 'À la fin, c’est un I ou un Y ?', reply: 'Un I, comme dans « ici ».',
    job: 'boulanger', from: 'de Tunisie', country: 'Tunisie', nationality: 'tunisien', language: 'arabe',
    day: 'vendredi', time: '15 h', town: 'Lausanne', names: ['SAMI', 'SAMY', 'SAMIR'] },
  { id: 'inscription-mila', first: 'Mila', last: 'Klein', age: 36, words: 'trente-six',
    check: 'Vous pouvez répéter ? J’ai compris Mia.', reply: 'Mila. Il y a un L après le I.',
    job: 'infirmière', from: 'd’Autriche', country: 'Autriche', nationality: 'autrichienne', language: 'allemand',
    day: 'mercredi', time: '8 h', town: 'Fribourg', names: ['MIRA', 'MILA', 'MIA'] },
  { id: 'inscription-alex', first: 'Alex', last: 'Ruiz', age: 19, words: 'dix-neuf',
    check: 'J’ai écrit Axel. C’est juste ?', reply: 'Non, Alex. Le X vient à la fin.',
    job: 'jardinier', from: 'd’Espagne', country: 'Espagne', nationality: 'espagnol', language: 'espagnol',
    day: 'samedi', time: '11 h', town: 'Bulle', names: ['ALAN', 'AXEL', 'ALEX'] },
]
export type Person = typeof people[number]
export const personFor = (id?: string) => people.find(p => p.id === id)
export const nextPerson = (p: Person, offset = 1) => people[(people.indexOf(p) + offset) % people.length]!
export const spell = (p: Person) => [...p.first.toUpperCase()].join(', ')
export const spellingScript = (p: Person) => `Voici mon prénom. ${spell(p)}. Je répète. ${spell(p)}.`

export const portraitPrompt = 'Quelle phrase correspond à la fiche ? Entoure-la.'
export const portrait = (p: Person) => 'Je suis ' + p.job + '. Je parle ' + p.language + '.'

export function registration(p: Person) {
  const { id, first, last, age, words, job, from, country, language, day, time, town } = p
  const title = `Le badge du cours de ${town}`
  const message = { id, title,
    text: `Bonjour ! Je m’appelle ${first}. Mon prénom s’écrit ${spell(p)}. J’ai ${words} ans. Je viens ${from}. Il manque mon prénom sur le badge.`,
    questions: [
      ['Comment s’écrit le prénom ?', first.toUpperCase()],
      ['Quel âge a cette personne ?', age + ' ans.'],
      ['De quel pays vient cette personne ?', country + '.'],
      ['Sur quel objet manque le prénom ?', 'Sur le badge.'],
    ] }
  const reading = { id, title, genre: 'Liste du cours de français · ' + town,
    text: `Groupe du ${day} à ${time}\nNom de famille • ${last}\nMétier • ${job}\nLangue parlée • ${language}\nPrénom • à compléter`,
    questions: [
      ['Quel est le nom de famille ?', last],
      ['Quel est le métier de cette personne ?', job],
      ['Quelle langue parle cette personne ?', language],
      [portraitPrompt, portrait(p)],
      ['Quel jour et à quelle heure a lieu le cours ?', 'Le ' + day + ' à ' + time + '.'],
    ] }
  const situation = { id, image: '/lib/images/grammaire/fle/a1-l01-2-usage-2.webp',
    alt: 'Deux personnes montrent leurs badges en classe.',
    intro: `Au cours de français à ${town}, un prénom manque sur un badge. Écoute la personne à l’accueil.`,
    roleA: 'Salue la personne à l’accueil. Présente-toi. Demande ton badge.',
    roleB: 'Réponds à la salutation. Demande le nom de famille et le métier.',
    oralModel: [
      'Bonjour, je viens pour le cours de français. Je peux avoir mon badge ?',
      'Bonjour ! Quel est votre nom de famille ?',
      `C’est ${last}.`,
      `Voilà, ${last}… Ah, il manque votre prénom !`,
      `Je m’appelle ${first}.`,
      p.check,
      p.reply,
      'Vous pouvez épeler le prénom en entier ?',
      `Oui. ${spell(p)}.`,
      'Merci. Et pour la liste du cours, quel est votre métier ?',
      `Je suis ${job}.`,
      `Tenez, votre badge. ${first} ${last}, c’est juste ?`,
      'Oui, c’est parfait. Merci beaucoup !',
    ].join(' — '),
    writing: 'Complète la fiche et le badge du cours de français.',
    writtenModel: `Je m’appelle ${first} ${last}. J’ai ${age} ans. Je suis ${job}.`,
  }
  return { message, reading, situation }
}
