import type { GrammarTheoryBlock, TheoryImageCell, TheoryImageRow } from '@/francais/grammar-theory'
import { p, table } from './falc-sheet'
import type { GuidedGrammarTheory } from './guided-theory'

const imageDirectory = '/lib/images/grammaire/falc/etre/'

function visual(name: string, alt: string) {
  return { src: `${imageDirectory}${name}.webp`, alt }
}

function dialoguePicture(name: string, alt: string, speech: [string, string]): GrammarTheoryBlock {
  return { kind: 'image', ...visual(name, alt), caption: '', speech }
}

function verb(form: string) {
  return `{verbe}${form}{/verbe}`
}

function phrase(subject: string, form: string, information: string) {
  return `{sujet}${subject}{/sujet} ${verb(form)} {fin}${information}{/fin}.`
}

const people = [
  { pronouns: 'Je', form: 'suis', example: phrase('Je', 'suis', 'Léa'), image: visual('je', 'Une femme se montre du doigt.') },
  { pronouns: 'Tu', form: 'es', example: phrase('Tu', 'es', 'Karim'), image: visual('tu', 'Une femme parle à un homme.') },
  { pronouns: 'Il / Elle / On', form: 'est', example: phrase('Elle', 'est', 'française'), image: visual('il-elle-on', 'Une main montre une femme.') },
  { pronouns: 'Nous', form: 'sommes', example: phrase('Nous', 'sommes', 'amis'), image: visual('nous', 'Un homme se montre avec une femme à ses côtés.') },
  { pronouns: 'Vous', form: 'êtes', example: phrase('Vous', 'êtes', 'professeur'), image: visual('vous', 'Une femme parle à une autre femme.') },
  { pronouns: 'Ils / Elles', form: 'sont', example: phrase('Ils', 'sont', 'à l’école'), image: visual('ils-elles', 'Une main montre deux hommes.') },
]

const situations: TheoryImageCell[] = [
  {
    ...visual('lea-badge', 'Léa montre son badge, sur lequel on lit son prénom.'),
    caption: `Qui ${verb('es')}-tu ?`,
    example: phrase('Je', 'suis', 'Léa'),
  },
  {
    ...visual('karim-gare', 'Karim se tient devant la gare.'),
    caption: `Où ${verb('es')}-tu ?`,
    example: phrase('Je', 'suis', 'à la gare'),
  },
  {
    ...visual('lea-sourire', 'Léa sourit.'),
    caption: `Comment ${verb('es')}-tu ?`,
    example: phrase('Je', 'suis', 'contente'),
  },
  {
    ...visual('professeur', 'Un professeur tient un livre devant un tableau.'),
    caption: `Qui ${verb('est')}-il ?`,
    example: phrase('Il', 'est', 'professeur'),
  },
  {
    ...visual('maison', 'Karim est à l’entrée de sa maison.'),
    caption: `Où ${verb('est')}-il ?`,
    example: phrase('Il', 'est', 'à la maison'),
  },
]

function models(label: string, cells: TheoryImageCell[]): TheoryImageRow {
  return { kind: 'image-row', label, captionBeforeImage: true, cells }
}

function shortForm({ pronouns, form }: (typeof people)[number]) {
  return `{sujet}${pronouns}{/sujet} ${verb(form)}`
}

export const etreGuide = {
  title: 'Être au présent',
  level: 'A1',
  stages: [
    {
      role: 'objective',
      blocks: [p('{g}Tu apprends à{/g}/nDire qui tu es./nDire où tu es./nDire comment tu es.')],
    },
    {
      role: 'words',
      layout: 'marks',
      blocks: [p([
        '{sujet}Sujet{/sujet} → De qui on parle.',
        '{verbe}Verbe{/verbe} → Le mot qui change.',
        '{fin}Information{/fin} → Ce que tu dis.',
      ].join('/n'))],
    },
    {
      role: 'recall',
      blocks: [
        p('{g}Les pronoms sujets{/g}'),
        {
          kind: 'image-row', label: 'Les pronoms sujets',
          cells: people.map(({ pronouns, image }) => ({ ...image, caption: pronouns })),
        },
      ],
    },
    {
      role: 'discovery',
      layout: 'dialogue',
      blocks: [
        p('Léa arrive dans la classe. Elle parle avec Karim.'),
        dialoguePicture('dialogue-rencontre', 'Léa salue Karim.', [
          `{g}Léa{/g}/nBonjour ! Je ${verb('suis')} Léa.`,
          `{g}Karim{/g}/nBonjour, Léa ! Je ${verb('suis')} Karim.`,
        ]),
        dialoguePicture('dialogue-etudiant', 'Léa pose une question à Karim. Il lui répond.', [
          `{g}Léa{/g}/nTu ${verb('es')} étudiant ?`,
          `{g}Karim{/g}/nOui, je ${verb('suis')} étudiant.`,
        ]),
        p(`Regarde les mots en couleur. C’est le verbe ${verb('être')}.`),
      ],
    },
    {
      role: 'rule',
      blocks: [
        p('Le verbe change avec le sujet.'),
        table(['Sujet', 'Verbe', 'Information'], [
          ['{sujet}Je{/sujet}', verb('suis'), '{fin}à l’école{/fin}.'],
        ]),
      ],
    },
    {
      role: 'example',
      layout: 'forms',
      blocks: [
        {
          kind: 'table', headers: ['Sujet', 'Verbe', 'Exemple'], colHeader: true, rowHeader: true,
          widths: [27, 18, 55],
          rows: people.map(({ pronouns, form, example }) => [pronouns, verb(form), example]),
        },
        p('« Vous » peut parler à une personne.'),
      ],
    },
    {
      role: 'practice',
      blocks: [
        models('Se présenter, dire où on est et dire comment on se sent', situations.slice(0, 3)),
        models('Présenter une autre personne et dire où elle est', situations.slice(3)),
        p(`{g}Autre exemple{/g} · ${phrase('Elle', 'est', 'fatiguée')}`),
      ],
    },
    {
      role: 'warning',
      blocks: [
        p(`{g}Pour ton âge, dis « j’ai ».{/g}/n✗ Je ${verb('suis')} 20 ans./n✓ {g}J’ai 20 ans.{/g}`),
        p(`À l’oral, « on ${verb('est')} » peut remplacer « nous ${verb('sommes')} ».`),
        p(`Écris « tu ${verb('es')} » et « il ${verb('est')} »./n« ${verb('Es')} » et « ${verb('est')} » se prononcent pareil.`),
      ],
    },
    {
      role: 'summary',
      layout: 'map',
      blocks: [
        table(['1 personne', 'Plusieurs'], [
          [shortForm(people[0]!), shortForm(people[3]!)],
          [shortForm(people[1]!), shortForm(people[4]!)],
          [shortForm(people[2]!), shortForm(people[5]!)],
        ]),
        p('Pour ton âge, dis « j’ai ».'),
        table(['', verb('Être'), ''], [['↙/nQui ?', '↓/nOù ?', '↘/nComment ?']]),
      ],
    },
  ],
  pageStarts: { a4: ['example'], a5: ['discovery', 'example', 'practice', 'summary'] },
} satisfies GuidedGrammarTheory
