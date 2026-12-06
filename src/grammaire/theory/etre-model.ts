import type { TheoryImageCell, TheoryImageRow } from '@/francais/grammar-theory'
import { p, table } from './falc-sheet'
import type { GuidedGrammarTheory } from './guided-theory'
import { etreCardWidth, etreColumnWidths, etreExampleGap, etreLayoutValue, etreTableColumns, type EtreTheoryLayout } from './etre-layout'

function illustratedQuestion(word: 'Qui' | 'Où' | 'Comment', cells: TheoryImageCell[]): TheoryImageRow {
  return { kind: 'image-row', label: `${word} es-tu ?`, caption: `${word} {c}es{/c}-tu ?`, columns: 1, captionBeforeImage: true, cells }
}

export function etreModel(settings?: EtreTheoryLayout): GuidedGrammarTheory {
  const questions = etreColumnWidths('rule', settings)
  const exampleTab = settings?.exampleArrow === false ? '{tab:1}' : '{tab:1>}'
  return {
    title: 'Le verbe être',
    blackFrames: true,
    spacing: {
      cardWidthPercent: etreLayoutValue(settings?.cardWidthPercent, etreCardWidth),
      cardColumns: questions,
      exampleGapPx: etreLayoutValue(settings?.exampleGapPx, etreExampleGap),
    },
    stages: [
      {
        role: 'objective',
        blocks: [p('Je conjugue le verbe {g}être{/g} au présent.')],
      },
      {
        role: 'words',
        blocks: [{
          kind: 'table', headers: [...etreTableColumns.words.headers], rowHeader: true, columnWidths: etreColumnWidths('words', settings),
          rows: [
            ['Verbe être', 'Sert à dire qui on {c}est{/c}, où on {c}est{/c} ou comment on se sent.'],
            ['Conjuguer', 'Choisir la forme du verbe selon la personne.'],
          ],
        }],
      },
      {
        role: 'discovery',
        blocks: [{
          kind: 'image',
          src: '/lib/images/grammaire/falc/etre/etre-bande-dessinee.webp',
          alt: 'Léa et Karim font connaissance. Dans la seconde scène, Léa tend la main en posant une question.',
          caption: '',
          dialogue: [
            [
              { speaker: 'Léa', side: 'left', text: 'Bonjour ! Je {c}suis{/c} Léa.' },
              { speaker: 'Karim', side: 'right', text: 'Bonjour, Léa ! Je {c}suis{/c} Karim.' },
            ],
            [
              { speaker: 'Léa', side: 'left', text: 'Tu {c}es{/c} étudiant ?' },
              { speaker: 'Karim', side: 'right', text: 'Oui, je {c}suis{/c} étudiant.' },
            ],
          ],
        }],
      },
      {
        role: 'rule',
        layout: 'rule-cards',
        blocks: [
          p('Le verbe {c}être{/c} est très important.'),
          p('{c}Être{/c} sert à répondre à 3 questions.'),
          {
            ...table(['{c}Qui ?{/c}', '{c}Où ?{/c}', '{c}Comment ?{/c}'], [
              ['Je {c}suis{/c} Léa.', 'Je {c}suis{/c} à l’école.', 'Je {c}suis{/c} contente.'],
            ]),
            columnWidths: questions,
          },
          p('Voici comment former une phrase.'),
          {
            ...table(['Sujet', 'Verbe', 'Information'], [['Léa', '{c}est{/c}', 'française.']]),
            columnWidths: questions,
          },
        ],
      },
      {
        role: 'example',
        blocks: [{ ...table([...etreTableColumns.forms.headers], [
          ['je', '{c}suis{/c}', 'Je {c}suis{/c} à la maison.'],
          ['tu', '{c}es{/c}', 'Tu {c}es{/c} à la maison.'],
          ['il, elle, on', '{c}est{/c}', 'Elle {c}est{/c} à la maison.'],
          ['nous', '{c}sommes{/c}', 'Nous {c}sommes{/c} à la maison.'],
          ['vous', '{c}êtes{/c}', 'Vous {c}êtes{/c} à la maison.'],
          ['ils, elles', '{c}sont{/c}', 'Ils {c}sont{/c} à la maison.'],
        ], true), columnWidths: etreColumnWidths('forms', settings) }],
      },
      {
        role: 'practice',
        layout: 'illustrated-questions',
        intro: 'Quand on me pose ces questions',
        blocks: [
          illustratedQuestion('Qui', [
            {
              src: '/lib/images/grammaire/falc/etre/sacha-se-presenter.webp',
              alt: 'Sacha pose une main sur sa poitrine pour se présenter.',
              caption: 'Un nom',
              example: 'Je {c}suis{/c} Sacha.',
            },
            {
              src: '/lib/images/grammaire/theorie/source/etre-cuisinier.webp',
              alt: 'Un cuisinier prépare une salade.',
              caption: 'Un métier',
              example: 'Je {c}suis{/c} cuisinier.',
            },
          ]),
          illustratedQuestion('Où', [{
            src: '/lib/images/grammaire/falc/etre/maison.webp',
            alt: 'Karim se tient à l’entrée de sa maison.',
            caption: 'Un lieu',
            example: 'Je {c}suis{/c} à la maison.',
          }]),
          illustratedQuestion('Comment', [
            {
              src: '/lib/images/grammaire/falc/etre/je-suis-content.webp',
              alt: 'Un homme sourit de joie.',
              caption: 'Un état',
              example: 'Je {c}suis{/c} content.',
            },
            {
              src: '/lib/images/grammaire/falc/etre/je-suis-blonde.webp',
              alt: 'Une femme a les cheveux blonds.',
              caption: 'Une description',
              example: 'Je {c}suis{/c} blonde.',
            },
          ]),
        ],
      },
      {
        role: 'warning',
        blocks: [
          {
            kind: 'tab', layout: 'paired-cards', label: 'Ne pas confondre les formes',
            rows: [['{c}es{/c}', '{c}est{/c}'], ['{c}êtes{/c}', '{c}est{/c}']],
          },
          p('Pour ton âge, dis « j’ai ».'),
          {
            kind: 'examples', feedback: 'badges',
            items: [{ wrong: 'Je {c}suis{/c} 20 ans.', text: '{g}J’ai 20 ans.{/g}' }],
          },
        ],
      },
      {
        role: 'summary',
        layout: 'summary-cards',
        intro: 'Être répond à 3 questions.',
        blocks: [
          { kind: 'examples', marker: 'border', items: ['Qui ?', 'Où ?', 'Comment ?'] },
          p('{g}J’utilise être pour…{/g}'),
          {
            kind: 'examples', marker: 'trait',
            items: [
              'Dire mon {c}nom{/c} | Je {c}suis{/c} {c}Melina{/c}.',
              'Dire ma {c}nationalité{/c} | Je {c}suis{/c} {c}suisse{/c}.',
              'Dire mon {c}métier{/c} | Je {c}suis{/c} {c}professeur{/c}.',
              'Dire {c}où{/c} je {c}suis{/c} | Je {c}suis{/c} {c}à l’école{/c}.',
              'Dire mon {c}état{/c} | Je {c}suis{/c} {c}fatiguée{/c}.',
              'Me {c}décrire{/c} | Je {c}suis{/c} {c}très gentille{/c}.',
            ].map(line => `${exampleTab}${line}`),
          },
          { ...table([...etreTableColumns.summary.headers], [
            ['je {c}suis{/c}', 'nous {c}sommes{/c}'],
            ['tu {c}es{/c}', 'vous {c}êtes{/c}'],
            ['il, elle, on {c}est{/c}', 'ils, elles {c}sont{/c}'],
          ]), columnWidths: etreColumnWidths('summary', settings) },
        ],
      },
    ],
    pageStarts: { a4: ['rule', 'warning'], a5: ['rule', 'warning'] },
  }
}
