import type { TheoryImageCell } from '@/francais/grammar-theory'
import { p, table } from './falc-sheet'
import type { GuidedGrammarTheory } from './guided-theory'

const imageDirectory = '/lib/images/grammaire/falc/etre/'
const sourceDirectory = '/lib/images/grammaire/theorie/source/'

function visual(name: string, alt: string) {
  return { src: `${imageDirectory}${name}.webp`, alt }
}

function phrase(subject: string, verb: string, information: string, sign = '.') {
  return `{sujet}${subject}{/sujet} {verbe}${verb}{/verbe} {fin}${information}{/fin}${sign}`
}

const people = [
  { pronouns: 'Je', form: 'suis', example: phrase('Je', 'suis', 'Léa'), image: visual('je', 'Une femme se montre du doigt.') },
  { pronouns: 'Tu', form: 'es', example: phrase('Tu', 'es', 'Karim'), image: visual('tu', 'Une femme parle à un homme.') },
  { pronouns: 'Il / Elle / On', form: 'est', example: phrase('Elle', 'est', 'française'), image: visual('il-elle-on', 'Une main montre une femme.') },
  { pronouns: 'Nous', form: 'sommes', example: phrase('Nous', 'sommes', 'amis'), image: visual('nous', 'Un homme se montre avec une femme à ses côtés.') },
  { pronouns: 'Vous', form: 'êtes', example: phrase('Vous', 'êtes', 'professeur'), image: visual('vous', 'Une femme parle à une autre femme.') },
  { pronouns: 'Ils / Elles', form: 'sont', example: phrase('Ils', 'sont', 'à l’école'), image: visual('ils-elles', 'Une main montre deux hommes.') },
]

const models: TheoryImageCell[] = [
  {
    ...visual('lea-badge', 'Léa porte un badge avec son prénom.'),
    imageLabel: { text: 'Léa', x: 64.7, y: 69 },
    caption: 'Qui es-tu ?',
    example: `${phrase('Je', 'suis', 'Léa')}/n${phrase('Il', 'est', 'professeur')}`,
  },
  {
    ...visual('karim-gare', 'Karim est devant la gare.'),
    caption: 'Où es-tu ?',
    example: `${phrase('Je', 'suis', 'à la gare')}/n${phrase('Il', 'est', 'à la maison')}`,
  },
  {
    ...visual('lea-sourire', 'Léa sourit.'),
    caption: 'Comment es-tu ?',
    example: `${phrase('Je', 'suis', 'contente')}/nAutre exemple · ${phrase('Elle', 'est', 'fatiguée')}`,
  },
  {
    src: `${sourceDirectory}etre-cuisinier.webp`,
    alt: 'Un cuisinier prépare un plat.',
    caption: 'Tu es cuisinier ?',
    example: `Oui, ${phrase('je', 'suis', 'cuisinier')}`,
  },
  {
    src: `${sourceDirectory}etre-suisse.webp`,
    alt: 'Une femme montre son passeport suisse.',
    caption: 'Tu es suisse ?',
    example: `Oui, ${phrase('je', 'suis', 'suisse')}`,
  },
]

function shortForm({ pronouns, form }: (typeof people)[number]) {
  return `{sujet}${pronouns.toLowerCase()}{/sujet} {verbe}${form}{/verbe}`
}

export const etreGuide = {
  title: 'Être au présent',
  level: 'A1',
  frames: 'black',
  stages: [
    {
      role: 'objective',
      blocks: [
        p('{g}Tu apprends à{/g}/nDire qui tu es./nDire où tu es./nDire comment tu es.'),
      ],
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
          kind: 'image-row', label: 'Les mots de la fiche précédente',
          cells: people.map(({ pronouns, image }) => ({ ...image, caption: pronouns.toLowerCase() })),
        },
      ],
    },
    {
      role: 'discovery',
      layout: 'dialogue',
      blocks: [
        p('Léa arrive dans la classe. Elle parle avec Karim.'),
        {
          kind: 'section', role: 'regarder', blocks: [
            { kind: 'image', ...visual('dialogue-lea', 'Léa salue Karim en entrant en classe.'), caption: '' },
            {
              kind: 'section', role: 'regarder', blocks: [
                p(`{g}Léa{/g} : « Bonjour ! ${phrase('Je', 'suis', 'Léa')} »`),
                p(`{g}Karim{/g} : « Bonjour, Léa ! ${phrase('Je', 'suis', 'Karim')} »`),
              ],
            },
            { kind: 'image', ...visual('dialogue-karim', 'Karim parle à Léa dans la classe.'), caption: '' },
            {
              kind: 'section', role: 'regarder', blocks: [
                p(`{g}Léa{/g} : « ${phrase('Tu', 'es', 'étudiant', ' ?')} »`),
                p(`{g}Karim{/g} : « Oui, ${phrase('je', 'suis', 'étudiant')} »`),
              ],
            },
          ],
        },
        p('Regarde les mots en couleur. C’est le verbe {verbe}être{/verbe}.'),
      ],
    },
    {
      role: 'rule',
      blocks: [
        p('Le {verbe}verbe{/verbe} change avec le {sujet}sujet{/sujet}.'),
        table(['{sujet}Sujet{/sujet} +', '{verbe}Être{/verbe} +', '{fin}Information{/fin}'], [
          ['↓ {sujet}Je{/sujet}', '↓ {verbe}suis{/verbe}', '↓ {fin}à l’école{/fin}.'],
        ], false),
        p('« {verbe}Suis{/verbe} » et « {verbe}es{/verbe} » sont deux formes.'),
      ],
    },
    {
      role: 'example',
      layout: 'forms',
      blocks: [
        {
          kind: 'table', headers: ['Sujet', 'Verbe', 'Exemple'], colHeader: true, rowHeader: true,
          widths: [25, 20, 55],
          rows: people.map(({ pronouns, form, example }) => [
            `{sujet}${pronouns}{/sujet}`, `{verbe}${form}{/verbe}`, example,
          ]),
        },
        p('« Vous » peut parler à 1 personne.'),
        p('On entend {g}« è »{/g} (es, est), {g}« vou-zète »{/g} (vous êtes).'),
      ],
    },
    {
      role: 'practice',
      blocks: [{
        kind: 'section', role: 'regarder',
        blocks: [
          { kind: 'image-row', label: 'Qui, où et comment', cells: models.slice(0, 3) },
          { kind: 'image-row', label: 'Métier et nationalité', cells: models.slice(3) },
        ],
      }],
    },
    {
      role: 'warning',
      blocks: [
        p('{g}1. Pour l’âge, on ne dit pas « je suis ».{/g}'),
        p('FAUX   Je suis 20 ans./nJUSTE   {g}J’ai 20 ans.{/g}'),
        p('{g}2. À l’oral, « on est » veut dire « nous sommes ».{/g}'),
        p(`${phrase('On', 'est', 'amis')} = ${phrase('Nous', 'sommes', 'amis')}`),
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
        ], false),
        p('Pour ton âge, dis « J’ai ».'),
        p('{verbe}Être{/verbe} change avec le {sujet}sujet{/sujet}.'),
        p('{verbe}Être{/verbe} → Qui ? · Où ? · Comment ?'),
      ],
    },
  ],
  pageStarts: { a4: ['example'], a5: ['rule', 'example', 'practice', 'summary'] },
} satisfies GuidedGrammarTheory
