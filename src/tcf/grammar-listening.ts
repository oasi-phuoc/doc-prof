import { listeningReview } from '@/grammaire/exercises/listening-review'
import { grammarListeningCollections, importedGrammarListening } from '@/grammaire/exercises/listening-sources'
import editoB1Sources from './content/edito-b1-sources.json'
import editoCscSources from './content/edito-csc-sources.json'
import type { TcfCoComplet, TcfExercise } from './types'

export const GRAMMAR_LISTENING_TAG = 'ecoutes-grammaire'

const sharedEditoIds = new Set([...editoB1Sources, ...editoCscSources]
  .filter((source) => 'grammarTheme' in source && source.grammarTheme).map(({ id }) => id))

export function isGrammarListening(exercise: TcfExercise | undefined): exercise is TcfCoComplet {
  return exercise?.type_exercice === 'complet' &&
    (exercise.tags?.includes(GRAMMAR_LISTENING_TAG) === true || sharedEditoIds.has(exercise.id))
}

export function grammarListeningGroup(exercise: TcfCoComplet): string {
  return sharedEditoIds.has(exercise.id) ? 'Grammaire · Édito'
    : exercise.theme === 'Grammaire' ? 'Grammaire' : `Grammaire · ${exercise.theme}`
}

const importedDurations = new Map(importedGrammarListening.flatMap(({ exercise, source }) =>
  exercise.support.audio ? [[exercise.support.audio, source.end - source.start] as const] : []))

export function grammarListeningDuration(audio: string) {
  return listeningReview(audio)?.duration ?? importedDurations.get(audio)
}

export const grammarListeningForTcf: TcfCoComplet[] = [
  ...grammarListeningCollections, ...importedGrammarListening,
].flatMap(({ exercise, source, audioChecked }): TcfCoComplet[] => {
  if (!audioChecked) return []
  const theme = source.collection ?? (
    exercise.id.startsWith('gram-co-bonjour-') ? 'Bonjour et bienvenue'
      : source.uploadId === 'communication-progressive-a1' ? 'Communication progressive A1'
        : 'Grammaire'
  )
  const scene = exercise.scene ?? ''
  const title = scene.startsWith(theme + ' · ') ? scene.slice(theme.length + 3) : scene
  const audios = exercise.support.audios ?? [exercise.support.audio]
  const transcription = exercise.support.transcription
  return audios.flatMap((audio, index): TcfCoComplet[] => {
    const text = Array.isArray(transcription) ? transcription[index] : transcription
    const questions = exercise.questions.filter(question => (question.audio ?? 1) === index + 1)
    if (!audio || !text || !questions.length) return []
    const checked = listeningReview(audio)
    const image = exercise.support.images?.[index] || exercise.support.image
    const imageDescription = exercise.support.images_descriptions?.[index] || exercise.support.image_description || checked?.scene
    return [{
      id: exercise.id.replace(/^gram-co-/, 'tcf-gram-co-') + `-extrait-${index + 1}`,
      niveau: exercise.niveau,
      competence: 'CO',
      type_exercice: 'complet',
      scenario: checked?.tcfTheme ?? exercise.scenario,
      scene: title + (audios.length > 1 ? ` · extrait ${index + 1}` : ''),
      theme,
      tags: ['niveau-strict', GRAMMAR_LISTENING_TAG],
      consigne: exercise.consigne,
      support: {
        audio, transcription: text,
        ...(image ? { image } : {}),
        ...(imageDescription ? { image_description: imageDescription } : {}),
      },
      questions: questions.map(question => ({ ...question, audio: undefined })),
    }]
  })
})
