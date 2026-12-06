import type { TheoryImageCell, TheoryImageRow } from '@/francais/grammar-theory'
import { p, table } from './falc-sheet'
import type { GuidedGrammarTheory } from './guided-theory'

function illustratedQuestion(word: 'Qui' | 'Où' | 'Comment', cells: TheoryImageCell[]): TheoryImageRow {
  return { kind: 'image-row', label: `${word} es-tu ?`, caption: `${word} {c}es{/c}-tu ?`, columns: 1, captionBeforeImage: true, cells }
}

export const etreModel = {
  title: 'Le verbe être',
  blackFrames: true,
  stages: [
    {
      role: 'objective',
      blocks: [p('Je conjugue le verbe {g}être{/g} au présent.')],
    },
    {
      role: 'words',
      blocks: [{
        kind: 'table', headers: ['Mot', 'Sens'], colHeader: false, rowHeader: true, widths: [34, 66],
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
            { speaker: 'Léa', text: 'Bonjour ! Je {c}suis{/c} Léa.' },
            { speaker: 'Karim', text: 'Bonjour, Léa ! Je {c}suis{/c} Karim.' },
          ],
          [
            { speaker: 'Léa', text: 'Tu {c}es{/c} étudiant ?' },
            { speaker: 'Karim', text: 'Oui, je {c}suis{/c} étudiant.' },
          ],
        ],
      }],
    },
    {
      role: 'rule',
      blocks: [
        p('Le verbe {c}être{/c} est très important.'),
        p('{c}Être{/c} sert à répondre à 3 questions.'),
        table(['{c}Qui ?{/c}', '{c}Où ?{/c}', '{c}Comment ?{/c}'], [
          ['Je {c}suis{/c} Léa.', 'Je {c}suis{/c} à l’école.', 'Je {c}suis{/c} contente.'],
        ]),
        {
          kind: 'table',
          caption: 'Voici comment former une phrase.',
          headers: ['Sujet', 'Verbe', 'Information'],
          rows: [['Léa', '{c}est{/c}', 'française.']],
          rowHeader: false,
        },
        p('{g}Verbe{/g} = le mot qui change avec la personne.'),
      ],
    },
    {
      role: 'example',
      blocks: [table(['Personne', 'Être', 'Exemple'], [
        ['je', '{c}suis{/c}', 'Je {c}suis{/c} à la maison.'],
        ['tu', '{c}es{/c}', 'Tu {c}es{/c} à la maison.'],
        ['il, elle, on', '{c}est{/c}', 'Elle {c}est{/c} à la maison.'],
        ['nous', '{c}sommes{/c}', 'Nous {c}sommes{/c} à la maison.'],
        ['vous', '{c}êtes{/c}', 'Vous {c}êtes{/c} à la maison.'],
        ['ils, elles', '{c}sont{/c}', 'Ils {c}sont{/c} à la maison.'],
      ], true)],
    },
    {
      role: 'practice',
      layout: 'illustrated-questions',
      intro: 'Quand on me pose ces questions',
      blocks: [
        illustratedQuestion('Qui', [
          {
            src: '/lib/images/grammaire/theorie/source/etre-cuisinier.webp',
            alt: 'Un cuisinier prépare une salade.',
            caption: 'Un métier',
            example: 'Je {c}suis{/c} cuisinier.',
          },
          {
            src: '/lib/images/grammaire/falc/etre/sacha-se-presenter.webp',
            alt: 'Sacha pose une main sur sa poitrine pour se présenter.',
            caption: 'Se présenter',
            example: 'Je {c}suis{/c} Sacha.',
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
      layout: 'mind-map',
      blocks: [
        p('{g}Être répond à 3 questions.{/g}'),
        {
          kind: 'image',
          src: '/lib/images/grammaire/falc/etre/carte-mentale-etre.webp',
          alt: 'Carte mentale. Trois branches relient « Être » à « Qui ? », « Où ? » et « Comment ? ».',
          caption: '',
        },
        p('je {c}suis{/c} · tu {c}es{/c} · il, elle, on {c}est{/c}/nnous {c}sommes{/c} · vous {c}êtes{/c} · ils, elles {c}sont{/c}'),
        p('{g}J’utilise être pour…{/g}/nDire mon nom, ma nationalité et mon métier./nDire où je {c}suis{/c}, dire mon état et me décrire.'),
      ],
    },
  ],
  pageStarts: { a4: ['rule', 'practice', 'warning'], a5: ['rule', 'practice', 'warning'] },
} satisfies GuidedGrammarTheory
