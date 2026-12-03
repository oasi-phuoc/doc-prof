import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import { p, sheet, table } from '@/grammaire/theory/falc-sheet'
import type {
  TcfCeAnnonce,
  TcfCoComplet,
  TcfNiveau,
  TcfPeFormulaire,
  TcfPeQuestionTexte,
  TcfPoDialogue,
  TcfQuestion,
} from '@/tcf/types'
import { ANATOMY_IMAGES } from './anatomie'
import { santeSymptomImage } from './maladies'
import rawSequences from './sequences.json'
import type { SanteActivity, SanteLevel } from './types'

type Comprehension = { title: string; text: string; questions: string[][] }

type Theory = {
  title: string
  intro: string
  examples: string[]
  words: string[][]
  recap: string[]
  images?: TheoryImageCell[]
  practice?: { prompt: string; answer: string; explanation: string }
}

type Sequence = {
  topic: string
  level: SanteLevel
  theory?: Theory
  ce?: Comprehension
  co?: Comprehension & { slug: string }
  pe?: { title: string; prompt: string; words: number[]; model: string; tags?: string[] }
  po?: { title: string; prompt: string; dialogue: string[][]; criteria?: string[] }
}

const niveaux: Record<SanteLevel, TcfNiveau> = { A1: 'A0-A1', A2: 'A1-A2', B1: 'A2-B1' }

const bodyImages = {
  'Le menton': 'corps/menton',
  'Le front': 'corps/front',
  'L’oreille': 'corps/oreille',
  'Le nez': 'corps/nez',
  'Les yeux': 'corps/yeux',
  'Les poumons': 'corps/poumon',
  'Le cœur': 'corps/coeur',
  'L’estomac': 'corps/estomac',
  'Le cerveau': 'corps/cerveau',
  'Le poignet': 'corps/poignet',
  'Le genou': 'corps/genou',
  'Le ventre': 'corps/ventre',
  'Sur la tête': 'corps/tête',
  'Sur l’épaule': 'corps/épaule',
  'Sur le ventre': 'corps/ventre',
  'Le bras gauche': '/lib/images/sante/anatomie/co/bras-gauche.webp',
  'Le bras droit': '/lib/images/sante/anatomie/co/bras-droit.webp',
  'Les deux bras': '/lib/images/sante/anatomie/co/deux-bras.webp',
}

const choiceImagesByTopic: Partial<Record<string, Record<string, string>>> = {
  corps: bodyImages,
  douleurs: bodyImages,
  maladies: {
    ...bodyImages,
    'Le nez': `${ANATOMY_IMAGES}vocab/nez.webp`,
    'Les yeux': `${ANATOMY_IMAGES}vocab/yeux.webp`,
    'L’oreille': santeSymptomImage('oreille').src,
  },
  hygiene: {
    'Une serviette': 'hygiene/serviette',
    'Une brosse à dents': 'hygiene/brosse-a-dents',
    'Un peigne': 'hygiene/peigne',
    'Le savon': 'hygiene/savon',
    'Le dentifrice': 'hygiene/dentifrice',
    'Le shampooing': 'hygiene/shampoing',
  },
  alimentation: {
    'L’omelette': 'aliments/omelette',
    'Le sandwich': 'aliments/sandwich',
    'La quiche': 'aliments/quiche',
    'La soupe': 'aliments/soupe',
    'Le riz': 'aliments/riz',
    'Le yaourt': 'aliments/yaourt',
    'Le croissant': 'aliments/croissant',
    'La brioche': 'aliments/brioche',
  },
}

function comprehensionQuestions(resource: Comprehension, topic: string): TcfQuestion[] {
  const imageBank = choiceImagesByTopic[topic]
  return resource.questions.map(([enonce, correct, ...distractors]) => {
    const choices = [correct!, ...distractors].map((texte, index) => ({
      id: String(index + 1),
      texte,
      correct: index === 0,
    }))
    const canUseImages = imageBank && choices.every(({ texte }) => imageBank[texte])
    return {
      enonce: enonce!,
      type_reponse: 'qcm_texte',
      points: 1,
      melanger: true,
      choix: choices,
      formes: {
        lignes: { nb_lignes: 1, reponse_modele: correct! },
        ...(canUseImages ? {
          qcm_image: {
            melanger: true,
            choix: choices.map(({ id, texte, correct }) => ({
              id,
              image: imageBank[texte]!.startsWith('/') ? imageBank[texte]! : `/lib/images/vocabulaire/${imageBank[texte]}.webp`,
              correct,
            })),
          },
        } : {}),
      },
    }
  })
}

function sequenceActivities(sequence: Sequence): SanteActivity[] {
  const { topic, level, theory, ce, co, pe, po } = sequence
  const niveau = niveaux[level]
  const activities: SanteActivity[] = []
  const idFor = (skill: string) => `${topic}-${skill}-${level.toLowerCase()}`

  if (theory) {
    const expliquer: GrammarTheoryBlock[] = [table(['Mot', 'Exemple ou explication'], theory.words)]
    if (theory.images?.length === 1) {
      expliquer.unshift({ kind: 'image', ...theory.images[0]! })
    } else if (theory.images?.length) {
      expliquer.unshift({ kind: 'image-row', label: 'Les mots en images', cells: theory.images })
    }
    const retenir = theory.recap.map(p)
    if (theory.practice) {
      retenir.push({ kind: 'practice', instruction: 'Je m’entraîne', items: [theory.practice] })
    }
    activities.push({
      id: idFor('theorie'), topic, level, label: `Théorie — ${theory.title}`,
      theory: sheet({
        title: theory.title,
        intro: theory.intro,
        regarder: theory.examples,
        expliquer,
        retenir,
      }),
    })
  }

  if (ce) {
    const id = idFor('ce')
    const instruction = 'Lisez le texte. Répondez aux questions.'
    const exercise: TcfCeAnnonce = {
      id: `sante-${id}`, niveau, competence: 'CE', type_exercice: 'annonce', scene: ce.title,
      support: { titre: ce.title, texte: ce.text, image: null },
      questions: comprehensionQuestions(ce, topic),
    }
    activities.push({ id, topic, level, label: `CE — ${ce.title}`, instruction, exercise })
  }

  if (co) {
    const id = idFor('co')
    const instruction = 'Écoutez le message deux fois. Répondez aux questions.'
    const exercise: TcfCoComplet = {
      id: `sante-${id}`, niveau, competence: 'CO', type_exercice: 'complet', scene: co.title,
      support: { audio: `/lib/audio/sante/${co.slug}.mp3`, transcription: co.text },
      questions: comprehensionQuestions(co, topic),
    }
    activities.push({ id, topic, level, label: `CO — ${co.title}`, instruction, exercise })
  }

  if (pe) {
    const id = idFor('pe')
    const exercise: TcfPeQuestionTexte = {
      id: `sante-${id}`, niveau, competence: 'PE', type_exercice: 'question_texte', scene: pe.title,
      points: 10, questions: [], tags: pe.tags,
      support: { consigne: pe.prompt, nb_mots: { min: pe.words[0], max: pe.words[1] }, reponse_modele: pe.model },
    }
    activities.push({ id, topic, level, label: `PE — ${pe.title}`, exercise })
  }

  if (po) {
    const id = idFor('po')
    const grille = po.criteria && { points: po.criteria.length, criteres: po.criteria }
    const exercise: TcfPoDialogue = {
      id: `sante-${id}`, niveau, competence: 'PO', type_exercice: 'dialogue', scene: po.title,
      points: grille ? 10 - grille.points : 5, questions: [],
      support: {
        situation: po.prompt,
        grille,
        repliques_au_corrige: true,
        repliques: po.dialogue.flatMap(([question, model]) => [
          { locuteur: 'examinateur', texte: question! },
          { locuteur: 'eleve', texte: model! },
        ]),
      },
    }
    activities.push({ id, topic, level, label: `PO — ${po.title}`, exercise })
  }

  return activities
}

const appointmentForm: TcfPeFormulaire = {
  id: 'sante-soins-pe-formulaire-a1',
  niveau: 'A0-A1',
  competence: 'PE',
  type_exercice: 'formulaire',
  scene: 'La fiche d’accueil',
  consigne: 'Inès Yilmaz a rendez-vous jeudi 3 décembre à 10 h.\nElle a mal à la main depuis hier.\nRemplissez la fiche pour Inès.',
  points: 5,
  questions: [],
  support: {
    titre: 'Cabinet médical — Fiche d’accueil',
    champs: [
      { label: 'Prénom', type: 'texte', corrige: 'Inès' },
      { label: 'Nom', type: 'texte', corrige: 'Yilmaz' },
      { label: 'Date du rendez-vous', type: 'texte', corrige: 'Jeudi 3 décembre' },
      { label: 'Heure du rendez-vous', type: 'texte', corrige: '10 h' },
      { label: 'Pourquoi Inès vient-elle ?', type: 'texte', corrige: 'Mal à la main depuis hier' },
    ],
  },
}

export const santeSequenceActivities: SanteActivity[] = [
  ...(rawSequences as Sequence[]).flatMap(sequenceActivities),
  {
    id: 'soins-pe-formulaire-a1', topic: 'soins', level: 'A1',
    label: 'PE — Remplir la fiche d’accueil', instruction: appointmentForm.consigne, exercise: appointmentForm,
  },
]
