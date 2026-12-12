import { listeningReview } from '@/grammaire/exercises/listening-review'
import { bonjourListening } from '@/grammaire/exercises/bonjour-listening'
import { communicationProgressiveListening } from '@/grammaire/exercises/communication-progressive-listening'
import { mobileA2Listening } from '@/grammaire/exercises/listening-collections'
import { tcfTagForAudioDuration } from './audio-tags'
import type { TcfCoComplet } from './types'

const minimumQuestions = { court: 1, moyen: 2, long: 5 }

export const grammarListeningForTcf: TcfCoComplet[] = [
  ...bonjourListening, ...communicationProgressiveListening, ...mobileA2Listening,
].flatMap(({ exercise, source }): TcfCoComplet[] => {
  const theme = source.collection ??
    (exercise.id.startsWith('gram-co-bonjour-') ? 'Bonjour et bienvenue' : 'Communication progressive A1')
  const scene = exercise.scene ?? ''
  const title = scene.startsWith(theme + ' · ') ? scene.slice(theme.length + 3) : scene
  const audios = exercise.support.audios ?? [exercise.support.audio]
  const transcription = exercise.support.transcription
  return audios.flatMap((audio, index): TcfCoComplet[] => {
    const checked = audio && listeningReview(audio)
    const text = Array.isArray(transcription) ? transcription[index] : transcription
    if (!audio || !checked || !checked.tcfTheme || !text) return []
    const length = tcfTagForAudioDuration(checked.duration)
    const questions = exercise.questions
      .filter(question => (question.audio ?? 1) === index + 1)
      .filter((_, position) => !checked.grammarOnly?.includes(position + 1))
    if (!length || questions.length < minimumQuestions[length]) return []
    return [{
      id: exercise.id.replace(/^gram-co-/, 'tcf-gram-co-') + `-extrait-${index + 1}`,
      niveau: exercise.niveau,
      competence: 'CO',
      type_exercice: 'complet',
      scenario: checked.tcfTheme,
      scene: title + (audios.length > 1 ? ` · extrait ${index + 1}` : ''),
      theme,
      tags: ['niveau-strict'],
      consigne: 'Écoutez l’extrait. Puis cochez une réponse par question.',
      support: {
        audio, transcription: text,
        ...(checked.scene ? { image_description: checked.scene } : {}),
      },
      questions: questions.map(question => ({ ...question, audio: undefined })),
    }]
  })
})
