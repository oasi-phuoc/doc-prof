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
  [34, 'articles-indefinis', 'a11-classe', 'Écouter les articles indéfinis', 102, 'Dans la première phrase, il y a un bureau et une chaise.',
    ['Quel mot vient avant « chaise » ?', 'Une', 'Un', 'Des']],
  [41, 'questions-en-classe', 'a11-classe', 'Entendre la voix qui monte', 103, 'La voix monte sur la deuxième phrase : « Vous comprenez ? »',
    ['La deuxième phrase est de quel type ?', 'Une question', 'Une salutation', 'Une phrase pour dire au revoir']],
  [42, 'questions-en-classe', 'a11-classe', 'Entendre une question courte', 103, 'La première phrase « Et toi ? » est une question.',
    ['À la fin de la première phrase, quel signe faut-il écrire ?', '?', '.', ',']],
  [45, 'presenter', 'a11-identite', 'Écouter les prénoms', 103, 'Dans le premier échange, Élodie se présente avant Jillian.',
    ['Qui se présente en premier ?', 'Élodie', 'Jillian', 'Lisa']],
  [56, 'presenter', 'a11-identite', 'Entendre s’appeler et avoir', 104, 'La deuxième phrase indique un âge de 23 ans avec « nous avons ».',
    ['Quel âge entendez-vous dans la deuxième phrase ?', '23 ans', '20 ans', '30 ans']],
  [57, 'presenter', 'a11-metiers', 'Écouter les nationalités', 104, 'Lili dit qu’elle est chinoise.',
    ['Dans le premier dialogue, quel mot Lili utilise pour sa nationalité ?', 'Chinoise', 'Américaine', 'Suisse']],
  [68, 'travail', 'a11-metiers', 'Reconnaître les noms de métier', 105, 'La première phrase décrit une employée.',
    ['Quel métier entendez-vous dans la première phrase ?', 'Employée', 'Ingénieur', 'Musicien']],
  [71, 'loisirs', 'a11-loisirs', 'Écouter des goûts et des loisirs', 106, 'Les deux personnes disent qu’elles aiment le football.',
    ['De quel sport parlent les personnes au début ?', 'Du football', 'Du ski', 'Du tennis']],
  [74, 'articles-definis', 'a11-loisirs', 'Reconnaître le, la et les', 106, 'Le premier loisir est « le dessin ».',
    ['Quel article entendez-vous devant « dessin » ?', 'Le', 'La', 'Les']],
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
  [10, 'quotidien', 'a12-routine', 'Entendre sortir et les verbes pronominaux', 122, 'La première phrase contient « je sors » et donne l’heure de 8 h.',
    ['La personne sort à quelle heure dans la première phrase ?', 'À 8 h', 'À 6 h', 'À 9 h']],
  [16, 'pronoms-toniques', 'a12-routine', 'Entendre moi et toi', 122, 'La première phrase commence par « Toi, tu es cuisinier ».',
    ['Quel mot entendez-vous en premier ?', 'Toi', 'Moi', 'Lui']],
  [17, 'logement', 'a12-logement', 'Téléphoner pour un appartement', 122, 'Nicole demande des informations sur le logement à louer.',
    ['Pourquoi Nicole téléphone-t-elle ?', 'Pour avoir des informations sur un logement.', 'Pour acheter un billet.', 'Pour chercher une formation.']],
  [30, 'imperatif', 'a12-medecin', 'Comprendre l’impératif au cabinet', 124, 'Le médecin invite la patiente à entrer, puis à s’asseoir.',
    ['Après « Entrez », quelle consigne entendez-vous ?', 'Asseyez-vous.', 'Attendez dehors.', 'Fermez la porte.']],
  [42, 'medecin', 'a12-medecin', 'Reconnaître une consigne avec il faut', 125, 'La première phrase parle de boire de l’eau.',
    ['De quelle action parle la première phrase ?', 'Boire de l’eau.', 'Faire du sport.', 'Aller à l’hôpital.']],
  [43, 'famille', 'a12-famille', 'Parler d’un événement familial', 125, 'L’homme vient déclarer une naissance à l’état civil.',
    ['Quel événement l’homme vient-il déclarer ?', 'Une naissance', 'Un mariage', 'Un décès']],
  [45, 'fetes', 'a12-famille', 'Reconnaître une fête', 125, 'Le premier message commence par une chanson d’anniversaire.',
    ['Quelle fête entend-on dans le premier message ?', 'Un anniversaire', 'Un mariage', 'Une fête d’école']],
  [50, 'famille', 'a12-famille', 'Reconnaître le sujet du verbe faire', 126, 'La première forme entendue est « faisons ». Elle va avec « nous ».',
    ['Quel pronom va avec « faisons » ?', 'Nous', 'Vous', 'Ils']],
  [59, 'inviter', 'a12-sortie', 'Comprendre un projet au futur proche', 126, 'Simon propose de voir un film.',
    ['Que veut faire Simon ce week-end ?', 'Voir un film.', 'Jouer au tennis.', 'Prendre le train.']],
  [62, 'inviter', 'a12-sortie', 'Entendre une acceptation', 127, 'La première personne accepte avec « Oh oui, avec plaisir ! ».',
    ['Quelle phrase sert à accepter une invitation ?', 'Oui, avec plaisir.', 'Désolé, je ne peux pas.', 'C’est où ?']],
  [64, 'futur-proche', 'a12-sortie', 'Entendre aller au futur proche', 127, 'La première question porte sur le week-end à venir.',
    ['Dans la première question, de quel moment parle-t-on ?', 'Ce week-end', 'Ce matin', 'La semaine dernière']],
  [67, 'questions-ouvertes', 'a12-sortie', 'Écouter des réponses de temps et de lieu', 127, 'La première réponse donne le moment : ce soir, à 20 h 30.',
    ['À quelle question répond la première phrase ?', 'Quand ?', 'Où ?', 'Combien ?']],
  [69, 'inviter', 'a12-sortie', 'Reconnaître le verbe vouloir', 127, 'Au début, la personne dit qu’elle veut aller boire un café.',
    ['Que veut faire la première personne ?', 'Boire un café.', 'Aller au musée.', 'Faire les magasins.']],
  [76, 'se-deplacer', 'a12-voyage', 'Écouter une annonce de transport', 128, 'Dans la première annonce, une voix demande de faire attention à la marche en descendant du train.',
    ['Dans le premier message, de quel transport sortent les voyageurs ?', 'D’un train', 'D’un avion', 'D’un bateau']],
  [77, 'imperatif', 'a12-voyage', 'Écouter une consigne pour descendre', 128, 'La première consigne demande de faire attention à la marche.',
    ['Au début, à quoi faut-il faire attention ?', 'À la marche.', 'À la fenêtre.', 'À la valise.']],
  [82, 'se-deplacer', 'a12-voyage', 'Entendre une interdiction', 128, 'La première phrase dit de descendre à la prochaine station.',
    ['Quelle action indique la première phrase ?', 'Descendre à la prochaine station.', 'Téléphoner dans le wagon.', 'Monter dans l’avion.']],
  [84, 'aller-venir', 'a12-voyage', 'Distinguer aller et venir', 128, 'La première personne dit « Je vais à Bruges ». La deuxième phrase utilise « viens ».',
    ['Quel verbe entendez-vous dans la première phrase ?', 'Aller', 'Venir', 'Attendre']],
  [94, 'formation', 'a12-formation', 'Demander une inscription', 129, 'La personne demande à s’inscrire à un cours de français.',
    ['À quel cours la personne veut-elle s’inscrire ?', 'Au cours de français.', 'Au cours d’anglais.', 'Au cours de cuisine.']],
  [100, 'verbes-en-re', 'a12-formation', 'Entendre les verbes lire et écrire', 130, 'La première phrase dit que l’enseignant écrit au tableau.',
    ['Que fait l’enseignant dans la première phrase ?', 'Il écrit au tableau.', 'Il lit un livre.', 'Il ferme la porte.']],
  [102, 'questions-ouvertes', 'a12-formation', 'Identifier combien et quand', 130, 'La première question porte sur le prix de la formation.',
    ['Quel mot de la première question indique une demande de prix ?', 'Combien', 'Quand', 'Comment']],
  [110, 'entretien-embauche', 'a12-emploi', 'Écouter une offre pendant un entretien', 130, 'La directrice cherche une aide à domicile. Elle propose un CDI.',
    ['Quel travail l’entreprise propose-t-elle ?', 'Aide à domicile', 'Serveur au café', 'Conducteur de bus']],
  [116, 'verbes-en-re', 'a12-emploi', 'Entendre savoir et connaître', 131, 'Dans la première phrase, la personne dit qu’elle sait parler arabe.',
    ['Quelle langue entend-on dans la première phrase ?', 'L’arabe', 'L’anglais', 'L’italien']],
  [121, 'adjectifs', 'a12-emploi', 'Entendre le féminin d’un adjectif', 131, 'Dans le premier exemple, « patient » devient « patiente ».',
    ['Quel adjectif le premier exemple dit-il pour « elle » ?', 'Patiente', 'Patient', 'Souriante']],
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
