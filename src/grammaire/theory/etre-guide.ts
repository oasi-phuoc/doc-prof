import type { TheoryImageCell } from '@/francais/grammar-theory'
import { p, table } from './falc-sheet'
import type { GuidedGrammarTheory } from './guided-theory'

const imageDirectory = '/lib/images/grammaire/falc/etre/'

function visual(name: string, alt: string) {
  return { src: `${imageDirectory}${name}.webp`, alt }
}

function phrase(subject: string, verb: string, information: string, sign = '.') {
  return `{sujet}${subject}{/sujet} {verbe}${verb}{/verbe} {fin}${information}{/fin}${sign}`
}

const people = [
  { pronouns: 'je', form: 'suis', example: phrase('Je', 'suis', 'Léa'), image: visual('je', 'Une femme se montre du doigt.') },
  { pronouns: 'tu', form: 'es', example: phrase('Tu', 'es', 'ici'), image: visual('tu', 'Une femme parle à un homme.') },
  { pronouns: 'il / elle / on', form: 'est', example: phrase('Elle', 'est', 'en classe'), sameForm: true, image: visual('il-elle-on', 'Une main montre une femme.') },
  { pronouns: 'nous', form: 'sommes', example: phrase('Nous', 'sommes', 'à l’école'), image: visual('nous', 'Un homme se montre avec une femme à ses côtés.') },
  { pronouns: 'vous', form: 'êtes', example: phrase('Vous', 'êtes', 'à la gare'), image: visual('vous', 'Une femme parle à une autre femme.') },
  { pronouns: 'ils / elles', form: 'sont', example: phrase('Ils', 'sont', 'en classe'), sameForm: true, image: visual('ils-elles', 'Une main montre deux hommes.') },
]

const situations = [
  {
    question: 'Qui ?',
    spokenQuestion: phrase('Tu', 'es', 'qui', ' ?'),
    answer: phrase('Je', 'suis', 'Inès'),
    otherAnswer: phrase('Je', 'suis', 'Karim'),
    image: visual('qui', 'Une femme montre son badge.'),
  },
  {
    question: 'Où ?',
    spokenQuestion: phrase('Tu', 'es', 'où', ' ?'),
    answer: phrase('Je', 'suis', 'à la gare'),
    otherAnswer: phrase('Je', 'suis', 'à l’école'),
    image: visual('ou', 'Un homme se tient devant un train, à la gare.'),
  },
  {
    question: 'Comment ?',
    spokenQuestion: phrase('Tu', 'es', 'contente', ' ?'),
    answer: phrase('Je', 'suis', 'contente'),
    otherAnswer: phrase('Karim', 'est', 'content'),
    image: visual('comment', 'Une femme sourit.'),
  },
]

const examples: TheoryImageCell[] = situations.map(({ question, answer, image }) => ({
  ...image,
  caption: question,
  example: answer,
}))

const models: TheoryImageCell[] = situations.map(({ question, spokenQuestion, answer, otherAnswer, image }) => ({
  ...image,
  caption: question,
  example: `${spokenQuestion}/n${answer}/n${otherAnswer}`,
}))

function shortForm({ pronouns, form }: (typeof people)[number]) {
  return `{sujet}${pronouns}{/sujet} {verbe}${form}{/verbe}`
}

export const etreGuide = {
  title: 'Être au présent',
  level: 'A1',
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
          cells: people.map(({ pronouns, image }) => ({ ...image, caption: pronouns })),
        },
      ],
    },
    {
      role: 'discovery',
      layout: 'dialogue',
      blocks: [
        p('Regarde les mots rouges.'),
        { kind: 'image', ...visual('lea-karim-classe', 'Léa et Karim se saluent en classe.'), caption: '' },
        {
          kind: 'section', role: 'regarder', blocks: [
            p(`{g}Léa{/g} · Bonjour ! ${phrase('Je', 'suis', 'Léa')}`),
            p(`{g}Karim{/g} · Bonjour ! ${phrase('Je', 'suis', 'Karim')}`),
            p(`{g}Léa{/g} · ${phrase('Tu', 'es', 'dans ma classe', ' ?')}`),
            p(`{g}Karim{/g} · Oui, ${phrase('je', 'suis', 'avec toi')}`),
          ],
        },
      ],
    },
    {
      role: 'rule',
      blocks: [
        p('Le {verbe}verbe{/verbe} change avec le {sujet}sujet{/sujet}.'),
        table(['{sujet}Sujet{/sujet} +', '{verbe}Être{/verbe} +', '{fin}Information{/fin}'], [
          ['↓ {sujet}Je{/sujet}', '↓ {verbe}suis{/verbe}', '↓ {fin}à l’école{/fin}.'],
        ]),
        { kind: 'image-row', label: 'Trois façons d’utiliser être', cells: examples },
      ],
    },
    {
      role: 'example',
      layout: 'forms',
      blocks: [
        {
          kind: 'table', headers: ['Sujet', 'Être', 'Exemple'], colHeader: true, rowHeader: true,
          illustrationLabel: 'Image',
          rows: people.map(({ pronouns, form, example, sameForm }) => [
            `{sujet}${pronouns}{/sujet}${sameForm ? '/nmême forme' : ''}`,
            `{verbe}${form}{/verbe}`,
            example,
          ]),
          illustrations: people.map(({ image }) => image),
        },
        p('« Vous » peut parler à 1 personne.'),
        p('On entend {g}« è »{/g} (es, est), {g}« vou-zète »{/g} (vous êtes).'),
      ],
    },
    {
      role: 'practice',
      blocks: [{ kind: 'image-row', label: 'Questions et réponses possibles', cells: models }],
    },
    {
      role: 'warning',
      blocks: [
        p('✗ Je suis 20 ans./n✓ {g}J’ai 20 ans.{/g}'),
        p('Pour ton âge, dis « J’ai ».'),
        p(`${phrase('On', 'est', 'à l’école')} = ${phrase('Nous', 'sommes', 'à l’école')}`),
        p('Ici, « on » veut dire « nous ».'),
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
        p('Pour ton âge, dis « J’ai ».'),
        p('{verbe}Être{/verbe} change avec le {sujet}sujet{/sujet}.'),
        table(['', '{verbe}Être{/verbe}', ''], [['↙/nQui ?', '↓/nOù ?', '↘/nComment ?']]),
      ],
    },
  ],
  pageStarts: { a4: ['example'], a5: ['rule', 'example', 'practice', 'summary'] },
} satisfies GuidedGrammarTheory
