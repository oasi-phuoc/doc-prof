import type { TcfQuestion } from '@/tcf/types'
import { p, sheet, table } from '@/grammaire/theory/falc-sheet'
import type { GrammarTheoryBlock } from '@/francais/grammar-theory'

const placesAndPeople: GrammarTheoryBlock = {
  kind: 'image-row',
  label: 'Un lieu ou une personne',
  cells: [
    { src: '/lib/images/sante/theorie/detourees/lieu-pharmacie.webp', alt: 'L’entrée d’une pharmacie porte une croix verte.', caption: 'Un lieu', example: 'Je vais {c}à la{/c} pharmacie.' },
    { src: '/lib/images/sante/theorie/detourees/personne-pediatre.webp', alt: 'Une pédiatre porte une blouse blanche et un stéthoscope.', caption: 'Une personne', example: 'Je vais {c}chez{/c} la pédiatre.' },
  ],
}

export const santeTheory: Record<string, GrammarTheoryBlock[]> = {
  'corps-theorie-a1': sheet({
    title: 'Les parties du corps',
    intro: 'Je nomme les parties du corps.',
    regarder: [
      'Je montre ma tête.',
      'Je lève mon bras.',
      'Je plie mes genoux.',
    ],
    expliquer: [
      table(['Sur le corps', 'Mots à retenir'], [
        ['En haut', 'la tête, le cou, les épaules'],
        ['Sur les côtés', 'le bras, la main, les doigts'],
        ['Au milieu', 'le ventre, le dos'],
        ['En bas', 'la jambe, le genou, le pied'],
      ]),
    ],
    retenir: [
      p('J’apprends le mot avec son article.'),
      p('Je montre le genou droit, puis le genou gauche.'),
    ],
  }),
  'specialistes-theorie-a1': sheet({
    title: 'Les professionnels de la santé',
    intro: 'Je reconnais les métiers. Je trouve le bon cabinet.',
    regarder: [
      'Je vais chez le dentiste.',
      'J’emmène mon enfant chez le pédiatre.',
      'Je parle avec la pharmacienne.',
    ],
    expliquer: [
      table(['Métier', 'Ce que fait cette personne'], [
        ['Le dentiste, la dentiste', 'Cette personne soigne les dents.'],
        ['Le pédiatre, la pédiatre', 'Ce médecin soigne les enfants.'],
        ['L’ophtalmologue', 'Ce médecin examine les yeux.'],
        ['Le pharmacien, la pharmacienne', 'Cette personne travaille à la pharmacie.'],
      ]),
    ],
    retenir: [
      p('Je dis « chez le dentiste » ou « à la pharmacie ».'),
      p('Je choisis un métier et je l’explique.'),
    ],
  }),
  'specialistes-deplacements-theorie-a1': [
    { kind: 'heading', text: 'Aller à un endroit ou voir une personne' },
    placesAndPeople,
    p('Quand on va {g}dans un lieu{/g}.'),
    table(['Nom du lieu', 'Forme', 'Exemple'], [
      ['Féminin', 'la → {c}à la{/c}', 'Tu vas {c}à la{/c} {g}pharmacie{/g}.'],
      ['Masculin', 'le → {c}au{/c}', 'Elle va {c}au{/c} {g}cabinet{/g}.'],
      ['Pluriel', 'les → {c}aux{/c}', 'Je vais {c}aux{/c} {g}urgences{/g}.'],
    ]),
    p('On dit aussi {c}à l’{/c}{g}hôpital{/g}.'),
    { kind: 'page' },
    p('Quand on va voir {g}une personne{/g}.'),
    table(['Nom de personne', 'Forme', 'Exemple'], [
      ['Féminin', '{c}chez{/c} + la', 'Nous allons {c}chez{/c} {g}la pédiatre{/g}.'],
      ['Masculin', '{c}chez{/c} + le', 'Ils vont {c}chez{/c} {g}le dentiste{/g}.'],
      ['Pluriel', '{c}chez{/c} + les ou des', 'Vous allez {c}chez{/c} {g}des amis{/g} ?'],
    ]),
  ],
  'dentiste-theorie-a1': sheet({
    title: 'Chez le dentiste',
    intro: 'Je prends rendez-vous et j’explique où j’ai mal.',
    regarder: ['J’ai mal à une dent, en bas à droite.', 'Est-ce que je peux prendre rendez-vous ?', 'La dentiste regarde la dent.'],
    expliquer: [
      table(['Mot', 'Explication'], [
        ['Le cabinet dentaire', 'Le lieu où travaille le dentiste.'],
        ['Une carie', 'Une partie dure de la dent qui s’abîme.'],
        ['Une radiographie', 'Une image qui aide à voir l’intérieur des dents.'],
        ['Une anesthésie', 'Elle évite de sentir la douleur pendant le soin.'],
        ['Un détartrage', 'Un soin qui enlève les dépôts durs sur les dents.'],
      ]),
    ],
    retenir: [p('Je précise quelle dent me fait mal et depuis quand.')],
  }),
  'soins-theorie-a1': sheet({
    title: 'Prendre rendez-vous',
    intro: 'J’appelle le cabinet. Je demande un rendez-vous.',
    regarder: [
      'Bonjour, je voudrais prendre rendez-vous.',
      'Mardi à 9 h, c’est possible ?',
      'Oui, mardi à 9 h. Merci, au revoir.',
    ],
    expliquer: [
      p('Je salue. Je dis pourquoi j’appelle.'),
      p('J’écoute le jour et l’heure.'),
      p('Je répète le jour et l’heure pour confirmer.'),
      table(['Mot', 'Explication'], [
        ['Un cabinet médical', 'Le lieu où un médecin reçoit les patients.'],
        ['Un rendez-vous', 'Une rencontre fixée à une date et à une heure.'],
        ['Confirmer', 'Dire que le rendez-vous est bien convenu.'],
      ]),
    ],
    retenir: [
      p('Je note le jour, l’heure et le lieu du rendez-vous.'),
      p('Je joue la scène. Le cabinet propose mercredi à 14 h.'),
    ],
  }),
  'soins-vocabulaire-a1': [
    { kind: 'heading', text: 'Les mots du cabinet médical' },
    table(['Mot', 'Exemple'], [
      ['le cabinet médical', 'J’appelle le cabinet médical.'],
      ['le rendez-vous', 'J’ai rendez-vous le mardi 12 à 9 h.'],
      ['la consultation', 'La consultation commence à 9 h.'],
      ['la salle d’attente', 'J’attends dans la salle d’attente.'],
    ]),
  ],
  'soins-deplacements-theorie-a1': [
    { kind: 'heading', text: 'Aller dans un lieu ou chez une personne' },
    placesAndPeople,
    { kind: 'heading', text: 'Quand on va dans un lieu', sub: true },
    table(['Nom du lieu', 'Forme', 'Exemple'], [
      ['Féminin singulier', 'la → à la', 'Tu vas à la pharmacie.'],
      ['Masculin singulier', 'le → au', 'Elle va au cabinet.'],
      ['Devant une voyelle ou un h muet', 'l’ → à l’', 'Nous allons à l’hôpital.'],
      ['Pluriel', 'les → aux', 'Je vais aux urgences.'],
    ]),
    { kind: 'page' },
    { kind: 'heading', text: 'Quand on va voir une personne', sub: true },
    table(['Nom de personne', 'Forme', 'Exemple'], [
      ['Féminin', 'chez + la', 'Nous allons chez la pédiatre.'],
      ['Masculin', 'chez + le', 'Ils vont chez le dentiste.'],
      ['Pluriel', 'chez + les ou des', 'Vous allez chez des amis ?'],
    ]),
  ],
  'pharmacie-vocabulaire-a1': [
    { kind: 'heading', text: 'Les mots de la pharmacie' },
    table(['Mot', 'Exemple'], [
      ['la pharmacie', 'Je vais à la pharmacie.'],
      ['l’ordonnance', 'Voici mon ordonnance.'],
      ['le pharmacien, la pharmacienne', 'Je pose une question à la pharmacienne.'],
      ['le médicament', 'Je viens chercher mon médicament.'],
      ['le comptoir', 'Je donne mon ordonnance au comptoir.'],
    ]),
  ],
}

const specialistQuestions = [
  { prompt: 'Qui soigne les dents ?', answers: ['Le dentiste', 'Le pédiatre', 'Le pharmacien'] },
  { prompt: 'Pour quel problème appeler le docteur Jacques ?', answers: ['Un problème aux yeux', 'Un problème aux dents', 'Un problème au dos'] },
  { prompt: 'Qui appeler pour un problème au dos ?', answers: ['Mme Dubac', 'Le docteur Jacques', 'Le docteur Lejeune'] },
  { prompt: 'Qui soigne les enfants ?', answers: ['Le pédiatre', 'Le dentiste', 'Le docteur Jacques'] },
]

export const santeSpecialistQuestions = specialistQuestions.map<TcfQuestion>(({ prompt, answers }) => ({
  enonce: prompt,
  type_reponse: 'qcm_texte',
  points: 1,
  melanger: true,
  choix: answers.map((texte, index) => ({ id: String(index + 1), texte, correct: index === 0 })),
  formes: { lignes: { nb_lignes: 1, reponse_modele: answers[0]! } },
}))

export const santeLinkedPrompts: Partial<Record<string, Readonly<Record<string, string>>>> = {
  'soins-co-dentiste-a2': {
    'Qui a laissé ce message ?': 'Qui parle dans le message ?',
    'Pourquoi le rendez-vous est-il annulé ?': 'Pourquoi le cabinet annule le rendez-vous ?',
    'À quelle date le rendez-vous annulé était-il prévu ?': 'Quel jour était prévu pour le rendez-vous annulé ?',
    'Que faut-il faire pour prendre un autre rendez-vous ?': 'Comment prendre un autre rendez-vous ?',
    'Quel jour le secrétariat est-il fermé ?': 'Quel jour est fermé le secrétariat ?',
    'Entre quelles heures le secrétariat est-il ouvert ?': 'De quelle heure à quelle heure le secrétariat ouvre ?',
  },
  'soins-po-consultation-a2': {
    'Qu’est-ce que vous voyez ?': 'Que voyez-vous sur l’image ?',
    'Comment va la jeune femme ?': 'Comment se sent la jeune femme ?',
    'Qu’est-ce que la médecin fait ?': 'Que fait la médecin ?',
    'Vous avez de la fièvre ? Vous dormez bien ?': 'Vous avez de la fièvre ?\nVous dormez bien ?',
  },
}
