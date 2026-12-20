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
    title: 'Deux personnes portent le même nom',
    roleA: 'Salue la personne. Retrouve ton badge parmi deux badges au même nom.',
    roleB: 'Demande le nom et le métier pour trouver le bon groupe.',
    message: 'Bonjour, ici Sara. Je viens d’Italie et j’ai vingt-quatre ans. Sur mon badge, il y a juste mon nom de famille. Vous pouvez ajouter mon prénom ? C’est Sara, S, A, R, A.',
    dialogue: [
      'Bonjour ! Je viens chercher mon badge pour le cours de neuf heures.',
      'Bonjour ! C’est à quel nom ?',
      'Ali. Ah, je vois deux badges avec mon nom !',
      'Oui, et sans prénom… Vous faites quel métier ?',
      'Je suis couturière.',
      'Alors, c’est celui du lundi. Et votre prénom ?',
      'Sara.',
      'Vous pouvez l’épeler ? Avec un H à la fin ?',
      'Non, sans H. S, A, R, A.',
      'Voilà. Sara Ali, le lundi à neuf heures.',
      'Oui, c’est bien moi ! Et l’autre badge ?',
      'C’est pour le cours du soir. Je le mets de côté.',
    ],
    job: 'couturière', from: 'd’Italie', country: 'Italie', nationality: 'italienne', language: 'italien',
    day: 'lundi', time: '9 h', town: 'Sion', names: ['SARA', 'SANA', 'SARAH'] },
  { id: 'inscription-noe', first: 'Noé', last: 'Rey', age: 32, words: 'trente-deux',
    title: 'Un accent à ajouter',
    roleA: 'Présente-toi. Demande un badge avec le bon accent.',
    roleB: 'Vérifie le nom et le métier. L’imprimante ne fait pas les accents.',
    message: 'Allô, c’est Noé, N, O, É. J’ai trente-deux ans et je viens de Suisse. Il manque mon prénom sur le badge de Sierre. Je peux passer avant le cours ?',
    dialogue: [
      'Excusez-moi, bonjour. Je peux avoir mon badge avant le cours ?',
      'Oui. Vous me rappelez votre nom de famille ?',
      'Rey. J’ai le cours de deux heures.',
      'Rey… Vous êtes mécanicien, c’est ça ?',
      'Oui, au garage, près de la gare.',
      'J’ai votre badge ici. Je dois encore mettre le prénom. Vous pouvez l’épeler ?',
      'Noé. N, O, É. Il y a un accent sur le E.',
      'Ah, l’imprimante ne fait pas les accents !',
      'Vous avez un stylo ? Je peux le mettre à la main.',
      'Tenez, essayez avec celui-ci.',
      'Voilà, Noé Rey. Là, c’est juste.',
      'Parfait ! Vous pouvez entrer, le cours va commencer.',
    ],
    job: 'mécanicien', from: 'de Suisse', country: 'Suisse', nationality: 'suisse', language: 'allemand',
    day: 'mardi', time: '14 h', town: 'Sierre', names: ['LÉO', 'NOÉ', 'NOËL'] },
  { id: 'inscription-lina', first: 'Lina', last: 'Dias', age: 28, words: 'vingt-huit',
    title: 'Un nom dans le bruit',
    roleA: 'Demande ton badge. La personne entend mal ton prénom.',
    roleB: 'Demande le nom et le métier. Il y a du bruit près de la porte.',
    message: 'Bonjour, Lina à l’appareil. Mon prénom manque sur le badge. Ça s’écrit L, I, N, A. Je viens du Portugal. Et pour l’âge, vous pouvez noter vingt-huit ans.',
    dialogue: [
      'Bonjour, je suis Lina. C’est ici pour les badges ?',
      'Pardon, avec tout ce bruit… Vous avez dit Lila ?',
      'Non, Lina. Je ferme la porte ?',
      'Oui, merci. Ça va mieux ! Vous pouvez épeler votre prénom ?',
      'L, I, N, A. Avec un N, comme dans « non ».',
      'Lina, d’accord. Et votre nom de famille ?',
      'Dias. Vous avez un badge pour moi ?',
      'Je regarde… Vous travaillez dans la vente ?',
      'Oui, je suis vendeuse à Martigny.',
      'Alors, c’est ici. Il manque juste votre prénom.',
      'Vous pouvez l’écrire en grand ?',
      'Bien sûr. Comme ça, on voit bien le N !',
      'Oui, merci !',
    ],
    job: 'vendeuse', from: 'du Portugal', country: 'Portugal', nationality: 'portugaise', language: 'portugais',
    day: 'jeudi', time: '10 h', town: 'Martigny', names: ['LILA', 'NINA', 'LINA'] },
  { id: 'inscription-sami', first: 'Sami', last: 'Mansour', age: 41, words: 'quarante et un',
    title: 'En retard après le travail',
    roleA: 'Tu arrives en retard. Demande ton badge et le chemin de la salle.',
    roleB: 'Demande le nom et le métier. Aide la personne à rejoindre le cours.',
    message: 'Bonjour, je m’appelle Sami. J’ai quarante et un ans. Je viens de Tunisie. Je termine le travail un peu tard. Pour mon badge, il manque mon prénom. C’est S, A, M, I.',
    dialogue: [
      'Bonjour, désolé pour le retard. Le cours a déjà commencé ?',
      'Oui, il y a cinq minutes. Vous avez votre badge ?',
      'Non, je viens directement du travail. Je peux le prendre ici ?',
      'Bien sûr. Vous vous appelez comment ?',
      'Sami Mansour.',
      'Mansour, c’est le nom de famille ? Et vous faites quoi comme travail ?',
      'Oui, Mansour. Je suis boulanger. On avait une grosse commande.',
      'Je comprends. Vous pouvez m’épeler Sami pour le badge ?',
      'S, A, M, I. Un I à la fin.',
      'Tenez. Sami Mansour, groupe du vendredi.',
      'Merci. Par où je passe pour entrer sans déranger ?',
      'Par cette porte, au fond. Il reste une place près de la fenêtre.',
    ],
    job: 'boulanger', from: 'de Tunisie', country: 'Tunisie', nationality: 'tunisien', language: 'arabe',
    day: 'vendredi', time: '15 h', town: 'Lausanne', names: ['SAMI', 'SAMY', 'SAMIR'] },
  { id: 'inscription-mila', first: 'Mila', last: 'Klein', age: 36, words: 'trente-six',
    title: 'Après le service de nuit',
    roleA: 'Tu as déjà un badge du travail. Demande celui du cours.',
    roleB: 'Demande le nom et le métier. Explique quel badge porter en classe.',
    message: 'Bonjour, c’est Mila, du cours de Fribourg. J’ai trente-six ans et je viens d’Autriche. Mon prénom est sur mon badge de travail. Il manque sur le badge du cours. Vous pouvez ajouter M, I, L, A ?',
    dialogue: [
      'Bonjour ! J’ai déjà un badge. Je peux le garder pour le cours ?',
      'Bonjour. Je vois le nom de l’hôpital. Vous travaillez là-bas ?',
      'Oui, je suis infirmière. Je viens de finir ma nuit.',
      'Alors, rangez celui-ci. Ici, on porte le badge de l’école.',
      'Ah, d’accord. Je peux avoir le mien ?',
      'Quel est votre nom de famille ?',
      'Klein. Et mon prénom, c’est Mila.',
      'Je n’ai que Klein sur le badge. Comment vous écrivez Mila ?',
      'M, I, L, A. Comme sur mon badge de l’hôpital.',
      'Je vous mets une pince ou un cordon ?',
      'Un cordon, s’il vous plaît. Mon pull est tout neuf !',
      'Voilà, Mila Klein. Ça vous va comme ça ?',
      'Très bien, merci. Je range l’autre dans mon sac.',
    ],
    job: 'infirmière', from: 'd’Autriche', country: 'Autriche', nationality: 'autrichienne', language: 'allemand',
    day: 'mercredi', time: '8 h', town: 'Fribourg', names: ['MIRA', 'MILA', 'MIA'] },
  { id: 'inscription-alex', first: 'Alex', last: 'Ruiz', age: 19, words: 'dix-neuf',
    title: 'La liste du samedi',
    roleA: 'Présente-toi et demande ton badge. Tu viens le samedi.',
    roleB: 'Vérifie le nom et le métier. Regarde aussi la liste du samedi.',
    message: 'Salut, moi c’est Alex. J’ai dix-neuf ans. Je viens d’Espagne et je suis dans le groupe du samedi. Mon prénom manque sur le badge. Ça s’écrit A, L, E, X.',
    dialogue: [
      'Bonjour, je suis Alex. Je ne trouve pas mon badge sur la table.',
      'Salut, Alex. Ton nom de famille, c’est quoi ?',
      'Ruiz. Je viens pour le français.',
      'Je ne te trouve pas non plus. Tu fais quel métier ?',
      'Je suis jardinier. Attends… Sur cette feuille, c’est écrit « vendredi » !',
      'Ah oui ! Et toi, tu viens le samedi ?',
      'Oui, à onze heures. Il y a une autre liste ?',
      'Oui, dans la boîte bleue. Voilà Ruiz ! Tu peux épeler ton prénom ?',
      'A, L, E, X. Tu peux me donner le badge ?',
      'Juste une seconde. J’ai écrit Axel, c’est juste ?',
      'Non, Alex ! Le X vient à la fin.',
      'Oups ! Je change l’étiquette. Alex Ruiz, c’est bon ?',
      'Oui, c’est bon. Merci, je vais en classe !',
    ],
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
  const { id, first, last, age, job, country, language, day, time, town } = p
  const title = `${town} · ${p.title}`
  const message = { id, title,
    text: p.message,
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
    roleA: p.roleA,
    roleB: p.roleB,
    oralModel: p.dialogue.join(' — '),
    writing: 'Complète la fiche et le badge du cours de français.',
    writtenModel: `Je m’appelle ${first} ${last}. J’ai ${age} ans. Je suis ${job}.`,
  }
  return { message, reading, situation }
}
