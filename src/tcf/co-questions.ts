import type { TcfAudioEntry } from './audio-bank'
import { asQcmTextePrefer } from './draw-series'
import { resolveTcfAudioReference } from './audio-replacements'
import type { TcfExercise } from './types'

export function tcfCoQuestionBank(exercise: TcfExercise, entries: readonly TcfAudioEntry[]): TcfExercise | undefined {
  if (exercise.type_exercice !== 'six_courts' && exercise.type_exercice !== 'trois_moyens' && exercise.type_exercice !== 'complet') return
  const tracks = exercise.support.audios?.length ? exercise.support.audios
    : exercise.type_exercice === 'complet' ? [exercise.support.audio] : []
  const byTrack = new Map<string, TcfAudioEntry>(entries.map((entry) => [entry.audio, entry]))
  const questions = tracks.flatMap((audio, index) => {
    const entry = byTrack.get(resolveTcfAudioReference(audio) ?? '')
    return (entry?.questionPool ?? []).map((question) => ({
      ...asQcmTextePrefer(question), audio: tracks.length > 1 || exercise.type_exercice !== 'complet' ? index + 1 : undefined,
    }))
  })
  return questions.length ? { ...exercise, questions } : undefined
}
