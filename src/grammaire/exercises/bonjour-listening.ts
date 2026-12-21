import images from '../../../docs/grammaire/implementation/bonjour-illustrations.json'
import recordings from '../../../docs/grammaire/implementation/bonjour-audio.json'
import decodedRecordings from '../../../docs/grammaire/implementation/bonjour-decoupages.json'
import type { TcfQuestion } from '@/tcf/types'
import type { GrammarCoEntry } from './co-bank'
import type { GrammarCoThemeId } from './co-themes'
import { enrichListening } from './listening-review'
import { listeningSceneSupport } from './listening-scenes'

type AudioQuestion = readonly [prompt: string, answer: string, distractor1: string, distractor2: string]
type DecodedRecording = {
  parts: Array<{ audio: string; start: number; end: number; transcription: string; sha256: string }>
  sourceRecording?: { filename: string; sha256: string }
  questionAudios?: number[]
  moreQuestions?: Array<{ audio: number; question: string[] }>
}
const decoded = decodedRecordings as Record<string, DecodedRecording>
type Track = readonly [
  number: number, theme: GrammarCoThemeId, scene: keyof typeof images, title: string,
  correctionPage: number, listeningClue: string, ...questions: AudioQuestion[],
]

const a11: Track[] = [
  [20, 'rencontres', 'a11-accueil', 'Saluer un ami ou un adulte', 101, 'Les deux amies se disent « Salut ». La deuxième scène commence par « Bonjour madame ».',
    ['Quel mot les deux amies utilisent-elles pour se saluer ?', 'Salut !', 'Au revoir !', 'Bonne nuit !'],
    ['Dans la deuxième scène, quel mot suit « Bonjour » ?', 'Madame', 'Monsieur', 'Les enfants']],
  [29, 'universite-ecole', 'a11-classe', 'Demander le sens d’un mot', 102, 'Le professeur donne « un étudiant » et « une étudiante ».',
    ['Quel mot français le professeur donne-t-il pour une femme ?', 'Une étudiante', 'Une vendeuse', 'Une voisine']],
  [45, 'presenter', 'a11-identite', 'Écouter les prénoms', 103, 'Dans le premier échange, Élodie se présente avant Jillian.',
    ['Qui se présente en premier ?', 'Élodie', 'Jillian', 'Lisa']],
  [57, 'presenter', 'a11-metiers', 'Écouter les nationalités', 104, 'Lili dit qu’elle est chinoise.',
    ['Dans le premier dialogue, quel mot Lili utilise pour sa nationalité ?', 'Chinoise', 'Américaine', 'Suisse']],
  [71, 'loisirs', 'a11-loisirs', 'Écouter des goûts et des loisirs', 106, 'Les deux personnes disent qu’elles aiment le football.',
    ['De quel sport parlent les personnes au début ?', 'Du football', 'Du ski', 'Du tennis']],
  [82, 'se-deplacer', 'a11-ville', 'Chercher un lieu en ville', 107, 'La personne cherche un hôtel. Le premier passant explique qu’il n’habite pas à Brest.',
    ['Quel lieu la personne cherche-t-elle ?', 'Un hôtel', 'Une école', 'Un hôpital']],
  [94, 'cuisine', 'a11-repas', 'Écouter manger et boire', 108, 'Dans le premier dialogue, le père dit qu’ils mangent des pâtes.',
    ['Dans le premier dialogue, qu’est-ce qu’ils mangent ?', 'Des pâtes', 'Du poisson', 'Du riz']],
  [102, 'cuisine', 'a11-repas', 'Écouter du, de la et des', 109, 'Dans le premier dialogue, la personne répond « du raisin ».',
    ['Quel aliment entendez-vous dans la première réponse ?', 'Du raisin', 'Des pommes', 'Du pain']],
  [107, 'faire-achats', 'a11-marche', 'Comprendre un prix au marché', 109, 'Dans le premier dialogue, le raisin coûte deux euros cinquante.',
    ['Combien coûte le raisin dans le premier dialogue ?', '2,50 €', '5,20 €', '12,50 €']],
  [115, 'faire-achats', 'a11-marche', 'Écouter une question avec combien', 110, 'Dans le deuxième échange, le livre coûte dix-huit euros trente.',
    ['Quel est le prix du livre ?', '18,30 €', '15,40 €', '8,30 €']],
]

const a12: Track[] = [
  [1, 'quotidien', 'a12-routine', 'Écouter la routine du matin', 121, 'Sylvie se réveille à 6 h 15.',
    ['À quelle heure Sylvie se réveille-t-elle ?', 'À 6 h 15', 'À 6 h 45', 'À 7 h 30']],
  [17, 'logement', 'a12-logement', 'Téléphoner pour un appartement', 122, 'Nicole demande des informations sur le logement à louer.',
    ['Pourquoi Nicole téléphone-t-elle ?', 'Pour avoir des informations sur un logement.', 'Pour acheter un billet.', 'Pour chercher une formation.']],
  [30, 'imperatif', 'a12-medecin', 'Comprendre l’impératif au cabinet', 124, 'Le médecin invite la patiente à entrer, puis à s’asseoir.',
    ['Après « Entrez », quelle consigne entendez-vous ?', 'Asseyez-vous.', 'Attendez dehors.', 'Fermez la porte.']],
  [43, 'famille', 'a12-famille', 'Parler d’un événement familial', 125, 'L’homme vient déclarer une naissance à l’état civil.',
    ['Quel événement l’homme vient-il déclarer ?', 'Une naissance', 'Un mariage', 'Un décès']],
  [45, 'fetes', 'a12-famille', 'Reconnaître une fête', 125, 'Le premier message commence par une chanson d’anniversaire.',
    ['Quelle fête entend-on dans le premier message ?', 'Un anniversaire', 'Un mariage', 'Une fête d’école']],
  [59, 'inviter', 'a12-sortie', 'Comprendre un projet au futur proche', 126, 'Simon propose de voir un film.',
    ['Que veut faire Simon ce week-end ?', 'Voir un film.', 'Jouer au tennis.', 'Prendre le train.']],
  [76, 'se-deplacer', 'a12-voyage', 'Écouter une annonce de transport', 128, 'Dans la première annonce, une voix demande de faire attention à la marche en descendant du train.',
    ['Dans le premier message, de quel transport sortent les voyageurs ?', 'D’un train', 'D’un avion', 'D’un bateau']],
  [94, 'formation', 'a12-formation', 'Demander une inscription', 129, 'La personne demande à s’inscrire à un cours de français.',
    ['À quel cours la personne veut-elle s’inscrire ?', 'Au cours de français.', 'Au cours d’anglais.', 'Au cours de cuisine.']],
  [110, 'entretien-embauche', 'a12-emploi', 'Écouter une offre pendant un entretien', 130, 'La directrice cherche une aide à domicile. Elle propose un CDI.',
    ['Quel travail l’entreprise propose-t-elle ?', 'Aide à domicile', 'Serveur au café', 'Conducteur de bus']],
]

function choice([enonce, answer, ...distractors]: readonly string[], sourceKey: string, audio?: number): TcfQuestion {
  return {
    sourceKey,
    enonce,
    type_reponse: 'qcm_texte',
    choix: [answer, ...distractors].map((texte, index) => ({ id: String(index + 1), texte, correct: index === 0 })),
    formes: { lignes: { nb_lignes: 1, reponse_modele: answer } },
    ...(audio ? { audio } : {}),
  }
}

function listeningEntries(code: 'a11' | 'a12', tracks: readonly Track[]): GrammarCoEntry[] {
  return tracks.map(([number, theme, scene, title, page, clue, ...questions]) => {
    const track = String(number).padStart(3, '0')
    const key = code + '-' + track
    const id = 'gram-co-bonjour-' + key
    const recording = (recordings as Record<string, { filename: string; duration: number; sha256: string }>)[key]
    if (!recording) throw new Error('Piste Bonjour manquante : ' + key)
    const edition = decoded[key]
    const parts = edition?.parts ?? []
    const multiple = parts.length > 1
    const support = multiple
      ? { audios: parts.map(part => part.audio), transcription: parts.map(part => part.transcription) }
      : {
        audio: parts[0]?.audio ?? '/lib/audio/grammaire/co/bonjour/' + code + '/piste-' + track + '.mp3',
        transcription: parts[0]?.transcription ?? 'Repère pour le corrigé (manuel, p. ' + page + ') : ' + clue,
      }
    const editedQuestions = [
      ...questions.map((question, index) => choice(question, id + '-q' + (index + 1), edition?.questionAudios?.[index])),
      ...((edition?.moreQuestions ?? []).map(({ question, audio }, index) => choice(question, id + '-extrait-q' + (index + 1), audio))),
    ].sort((left, right) => (left.audio ?? 1) - (right.audio ?? 1))
    return {
      theme, level: 'A1', status: 'complete', audioChecked: true,
      source: {
        uploadId: 'bonjour-et-bienvenue-' + code,
        filename: edition?.sourceRecording?.filename ?? recording.filename,
        sha256: edition?.sourceRecording?.sha256 ?? recording.sha256,
        start: parts[0]?.start ?? 0, end: parts.at(-1)?.end ?? recording.duration,
      },
      exercise: {
        id, niveau: 'A0-A1', competence: 'CO', type_exercice: 'complet',
        scene: title,
        consigne: multiple
          ? 'Écoutez chaque extrait. Puis cochez une réponse par question.'
          : 'Écoutez la piste. Puis cochez une réponse par question.',
        support: { ...support, ...listeningSceneSupport(parts.map(part => part.audio), parts.map(part => part.transcription), images[scene].src) },
        questions: enrichListening(id, support.audios ?? [support.audio!], editedQuestions),
      },
    }
  })
}

export const bonjourListening = [...listeningEntries('a11', a11), ...listeningEntries('a12', a12)]
