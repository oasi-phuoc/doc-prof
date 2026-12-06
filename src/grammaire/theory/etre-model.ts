import type { TheoryImageCell, TheoryImageRow } from '@/francais/grammar-theory'
import { p, table } from './falc-sheet'
import type { GuidedGrammarTheory } from './guided-theory'

function illustratedQuestion(word: 'Qui' | 'Où' | 'Comment', cells: TheoryImageCell[]): TheoryImageRow {
  return { kind: 'image-row', label: `${word} es-tu ?`, headers: [`${word} {c}es{/c}-tu ?`], captionBeforeImage: true, cells }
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
        alt: 'Léa dit « Bonjour ! Je suis Léa. » Karim répond « Bonjour, Léa ! Je suis Karim. » Léa demande « Tu es étudiant ? » Karim répond « Oui, je suis étudiant. »',
        caption: '',
      }],
    },
    {
      role: 'rule',
      blocks: [
        p('Le verbe {g}être{/g} {c}est{/c} très important.'),
        p('{g}Être{/g} sert à répondre à 3 questions.'),
        table(['{c}Qui ?{/c}', '{c}Où ?{/c}', '{c}Comment ?{/c}'], [
          ['Je {c}suis{/c} Léa.', 'Je {c}suis{/c} à l’école.', 'Je {c}suis{/c} contente.'],
        ]),
        table(['Sujet', 'Verbe', 'Information'], [['Léa', '{c}est{/c}', 'française.']]),
        p('{g}Verbe{/g} = le mot qui change avec la personne.'),
      ],
    },
    {
      role: 'example',
      blocks: [table(['Personne', 'Être', 'Exemple'], [
        ['je', '{c}suis{/c}', 'Je {c}suis{/c} à la maison.'],
        ['tu', '{c}es{/c}', 'Tu {c}es{/c} à la maison.'],
        ['il / elle / on', '{c}est{/c}', 'Elle {c}est{/c} à la maison.'],
        ['nous', '{c}sommes{/c}', 'Nous {c}sommes{/c} à la maison.'],
        ['vous', '{c}êtes{/c}', 'Vous {c}êtes{/c} à la maison.'],
        ['ils / elles', '{c}sont{/c}', 'Ils {c}sont{/c} à la maison.'],
      ], true)],
    },
    {
      role: 'practice',
      layout: 'illustrated-questions',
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
        p('Ne pas confondre les formes {c}es{/c}-{c}est{/c} et {c}êtes{/c}-{c}est{/c}.'),
        p('{g}Pour ton âge, dis « j’ai ».{/g}'),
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
        p('je {c}suis{/c} · tu {c}es{/c} · il / elle / on {c}est{/c}/nnous {c}sommes{/c} · vous {c}êtes{/c} · ils / elles {c}sont{/c}'),
        p('{g}J’utilise être pour…{/g}/nDire mon nom, ma nationalité et mon métier./nDire où je {c}suis{/c}, dire mon état et me décrire.'),
      ],
    },
  ],
  pageStarts: { a4: ['rule', 'practice'], a5: ['rule', 'practice', 'warning'] },
} satisfies GuidedGrammarTheory
