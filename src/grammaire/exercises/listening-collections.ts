import mobileTracks from '../../../docs/grammaire/implementation/mobile-a2.json'
import mobileA2ImageChoices from '../../../docs/grammaire/implementation/mobile-a2-qcm-images.json'
import type { TcfQuestion } from '@/tcf/types'
import type { GrammarCoEntry } from './co-bank'
import type { GrammarCoThemeId } from './co-themes'
import { enrichListening } from './listening-review'
import { listeningSceneSupport } from './listening-scenes'

export type ListeningTrack = {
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

type ListeningCollection = {
  uploadId: string
  title: string
  level: 'A1' | 'A2'
  groupInSelector?: boolean
  enrichQuestions?: (id: string, audios: readonly string[], questions: readonly TcfQuestion[]) => TcfQuestion[]
}

export function listeningCollection(tracks: readonly ListeningTrack[], collection: ListeningCollection) {
  const { uploadId, title, level, groupInSelector, enrichQuestions } = collection
  return tracks.map<GrammarCoEntry>(track => {
    const id = `gram-co-${uploadId}-${track.id}`
    const audios = track.parts.map(part => part.audio)
    const multiple = track.parts.length > 1
    const original = track.parts.flatMap((part, index) => part.questions.map<TcfQuestion>(({ prompt, answer, alternatives }, position) => ({
      sourceKey: id + '-p' + (index + 1) + '-q' + (position + 1),
      enonce: prompt,
      type_reponse: 'qcm_texte',
      choix: [answer, ...alternatives].map((texte, choice) => ({ id: String(choice + 1), texte, correct: choice === 0 })),
      formes: { lignes: { nb_lignes: 1, reponse_modele: answer } },
      ...(multiple ? { audio: index + 1 } : {}),
    })))
    const questions = enrichQuestions?.(id, audios, original) ?? original
    const listen = multiple ? 'Écoutez chaque extrait.' : groupInSelector ? 'Écoutez l’enregistrement.' : 'Écoutez le dialogue.'
    return {
      theme: track.theme,
      level,
      status: questions.length ? 'complete' : 'transcribed',
      audioChecked: true,
      source: {
        uploadId,
        ...(groupInSelector ? { collection: title } : {}),
        filename: track.filename,
        sha256: track.sha256,
        start: track.parts[0]!.start,
        end: track.parts.at(-1)!.end,
      },
      exercise: {
        id,
        niveau: level === 'A1' ? 'A0-A1' : 'A1-A2',
        competence: 'CO',
        type_exercice: 'complet',
        scene: `${title} · ${track.title}`,
        consigne: questions.length ? `${listen} Puis cochez une réponse par question.` : 'Écoutez l’enregistrement.',
        support: {
          ...(multiple
            ? { audios, transcription: track.parts.map(part => part.transcription) }
            : { audio: track.parts[0]!.audio, transcription: track.parts[0]!.transcription }),
          ...listeningSceneSupport(audios, track.parts.map(part => part.transcription), track.image),
        },
        questions,
      },
    }
  })
}

const mobileA2Images: Readonly<Partial<Record<string, readonly { texte: string; image: string }[]>>> =
  mobileA2ImageChoices

function enrichMobileA2Listening(id: string, audios: readonly string[], original: readonly TcfQuestion[]): TcfQuestion[] {
  return enrichListening(id, audios, original).map(question => {
    if (question.type_reponse !== 'qcm_texte' || !question.sourceKey) return question
    const images = mobileA2Images[question.sourceKey]
    if (!images || images.length !== question.choix.length ||
        question.choix.some((choice, index) => choice.texte !== images[index]?.texte)) return question

    return {
      ...question,
      formes: {
        ...question.formes,
        qcm_image: {
          melanger: question.melanger,
          choix: question.choix.map(({ id, texte, correct, fixe }, index) => ({
            id, correct, fixe, image: images[index]!.image, alt: texte,
          })),
        },
      },
    }
  })
}

export const mobileA2Listening = listeningCollection(mobileTracks as ListeningTrack[], {
  uploadId: 'mobile-a2', title: 'Mobile A2', level: 'A2', groupInSelector: true,
  enrichQuestions: enrichMobileA2Listening,
})
