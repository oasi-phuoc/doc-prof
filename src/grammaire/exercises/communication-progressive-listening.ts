import collection from '../../../docs/grammaire/implementation/communication-progressive-a1.json'
import type { TcfQuestion } from '@/tcf/types'
import type { GrammarCoEntry } from './co-bank'
import type { GrammarCoThemeId } from './co-themes'
import { enrichA1Listening } from './a1-listening-review'

type Track = {
  id: string
  title: string
  theme: GrammarCoThemeId
  filename: string
  sha256: string
  image?: string
  parts: Array<{
    audio: string
    start: number
    end: number
    transcription: string
    sha256: string
    questions: Array<{ prompt: string; answer: string; alternatives: string[] }>
  }>
}

export const communicationProgressiveListening = (collection as Track[]).map<GrammarCoEntry>(track => {
  const id = 'gram-co-communication-progressive-a1-' + track.id
  const multiple = track.parts.length > 1
  const originalQuestions = track.parts.flatMap((part, index) => part.questions.map<TcfQuestion>(({ prompt, answer, alternatives }, position) => ({
    sourceKey: id + '-p' + (index + 1) + '-q' + (position + 1),
    enonce: prompt,
    type_reponse: 'qcm_texte',
    choix: [answer, ...alternatives].map((texte, choice) => ({ id: String(choice + 1), texte, correct: choice === 0 })),
    formes: { lignes: { nb_lignes: 1, reponse_modele: answer } },
    ...(multiple ? { audio: index + 1 } : {}),
  })))
  const questions = enrichA1Listening(id, track.parts.map(part => part.audio), originalQuestions)
  return {
    theme: track.theme,
    level: 'A1',
    status: questions.length ? 'complete' : 'transcribed',
    audioChecked: true,
    source: {
      uploadId: 'communication-progressive-a1',
      filename: track.filename,
      sha256: track.sha256,
      start: track.parts[0]!.start,
      end: track.parts.at(-1)!.end,
    },
    exercise: {
      id,
      niveau: 'A0-A1',
      competence: 'CO',
      type_exercice: 'complet',
      scene: 'Communication progressive A1 · ' + track.title,
      consigne: multiple
        ? 'Écoutez chaque extrait. Puis cochez une réponse par question.'
        : questions.length ? 'Écoutez le dialogue. Puis cochez une réponse par question.' : 'Écoutez l’enregistrement.',
      support: {
        ...(multiple
          ? { audios: track.parts.map(part => part.audio), transcription: track.parts.map(part => part.transcription) }
          : { audio: track.parts[0]!.audio, transcription: track.parts[0]!.transcription }),
        ...(track.image ? { image: track.image } : {}),
      },
      questions,
    },
  }
})
