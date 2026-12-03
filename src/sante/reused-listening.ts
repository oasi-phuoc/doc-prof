import { grammarCoEntries } from '@/grammaire/exercises/co-bank'
import { editoListeningSources } from '@/tcf/edito-listening'
import type { SanteActivity, SanteLevel } from './types'

const label = 'Compréhension orale'
const instruction = 'Écoutez le document. Répondez aux questions.'

function tcfTrack(
  topic: string, suffix: string, level: SanteLevel, sourceId: string, supportTitle: string,
  questionIndexes?: readonly number[],
): SanteActivity {
  return {
    id: `${topic}-co-${suffix}-${level.toLowerCase()}`, topic, level, label, instruction,
    sourceId, supportTitle, questionIndexes,
  }
}

const grammarFoodTitles: Readonly<Record<string, string>> = {
  'gram-co-manger-equilibre-a2-piste_135': 'Un déjeuner sur le pouce',
  'gram-co-manger-equilibre-a2-piste_137': 'La semaine du goût à l’école',
}
const grammarFoodTracks = grammarCoEntries('manger-equilibre', 'A2').flatMap<SanteActivity>((entry) => {
  const scene = grammarFoodTitles[entry.exercise.id]
  if (!scene || entry.status !== 'complete') return []
  return [{
    id: `alimentation-co-grammaire-${entry.exercise.id.split('_').at(-1)}-a2`, topic: 'alimentation',
    level: 'A2', label, instruction, exercise: { ...entry.exercise, scene },
  }]
})

const editoHealthTracks = editoListeningSources.flatMap(({ exercise, level, healthTheme, source }) => {
  if (!healthTheme || !exercise.scene) return []
  const suffix = exercise.id.replace(/^tcf-edito-(b1|csc)-/, 'edito-')
  const activity = tcfTrack(healthTheme, suffix, level, exercise.id, exercise.scene)
  const legacyType = level === 'B1' ? `sante-${healthTheme}-co-edito-${source.filename.slice(0, 3)}-b1` : undefined
  return [{ activity, legacyType }]
})

export const legacySanteEditoTypes: ReadonlyMap<string, string> = new Map(editoHealthTracks.flatMap(({ activity, legacyType }) =>
  legacyType ? [[legacyType, `sante-${activity.id}`]] : [],
))

export const santeReusedListeningActivities: readonly SanteActivity[] = [
  tcfTrack('hygiene', 'shampoing', 'A2', 'tcf-delf-actif-a2-044-04-02', 'Le shampoing et le dentifrice'),
  tcfTrack('hygiene', 'produits', 'A2', 'tcf-ss-a2-s2-co-2', 'Une promotion sur les produits de toilette', [0, 1, 2, 3]),
  tcfTrack('alimentation', 'adolescents', 'A2', 'tcf-ss-a2-s25-co-4', 'Les habitudes alimentaires des adolescents', [1, 2, 3, 4, 5, 7, 8, 9]),
  tcfTrack('alimentation', 'petit-dejeuner', 'A2', 'tcf-delf-actif-a2-043-02-02', 'Le petit déjeuner à l’école'),
  ...grammarFoodTracks,
  tcfTrack('sante-mentale', 'animaux', 'B1', 'tcf-ss-b1-s11-co-1', 'La compagnie des animaux dans les soins', [0, 1, 2, 3, 7, 8]),
  tcfTrack('bien-etre', 'sport', 'B1', 'tcf-delf-actif-b1-025-01', 'Le sport et les temps de récupération', [0, 1, 2, 3, 4]),
  tcfTrack('bien-etre', 'ecrans', 'B1', 'tcf-delf-actif-b1-026-01', 'La télévision, la détente et le sommeil', [0, 5, 6, 7, 9]),
  tcfTrack('stress', 'controle', 'B1', 'tcf-ss-b1-s9-co-2', 'Le stress avant un contrôle', [0, 2, 3, 4, 5, 8]),
  tcfTrack('stress', 'charge-scolaire', 'B1', 'tcf-delf-actif-b1-016-01', 'Alléger et répartir le travail au lycée', [0, 1, 2, 3, 4, 6, 8, 9]),
  ...editoHealthTracks.map(({ activity }) => activity),
]
