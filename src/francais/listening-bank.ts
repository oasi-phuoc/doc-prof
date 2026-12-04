import { GRAMMAR_CO_BANK } from '@/grammaire/exercises/co-bank'
import { tcfExerciseById } from '@/tcf/loader'
import { tcfAudioSrc } from '@/tcf/media'

export type ListeningReference = { bankId: string; label: string; track?: number; bank?: 'grammaire' | 'tcf' }

const grammarExercises = new Map(GRAMMAR_CO_BANK.map(({ exercise }) => [exercise.id, exercise]))

export function listeningBankTrack({ bankId, track = 1, bank }: ListeningReference) {
  const source = bank === 'grammaire' ? grammarExercises.get(bankId) : tcfExerciseById(bankId) ??
    (bank === 'tcf' ? undefined : grammarExercises.get(bankId))
  if (source?.competence !== 'CO') return undefined
  const support = source.support
  const audios = 'audios' in support && support.audios?.length ? support.audios
    : 'audio' in support ? [support.audio] : []
  const audio = tcfAudioSrc(audios[track - 1])
  const transcriptions = 'transcription' in support ? support.transcription : undefined
  const transcription = Array.isArray(transcriptions) ? transcriptions[track - 1]
    : track === 1 ? transcriptions : undefined
  if (!audio || !transcription?.trim()) return undefined
  const questions = source.questions.flatMap((question, index) => {
    const slot = question.audio ?? (source.type_exercice === 'six_courts' ? index + 1 : 1)
    return audios.length === 1 || slot === track ? [{ ...question, audio: undefined }] : []
  })
  if (!questions.length) return undefined
  const image = source.type_exercice === 'complet'
    ? source.support.images?.[track - 1] ?? (track === 1 ? source.support.image : undefined) : undefined
  return {
    id: audios.length > 1 ? `${bankId}-piste-${track}` : bankId,
    singleTrack: audios.length === 1, niveau: source.niveau, audio, transcription, questions, image,
  }
}
