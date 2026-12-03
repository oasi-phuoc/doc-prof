import type { GrammarCoThemeId } from '@/grammaire/exercises/co-themes'
import sources from './content/edito-b1-sources.json'
import { tcfExerciseById } from './loader'

type EditoB1Source = {
  id: string
  grammarTheme?: GrammarCoThemeId
  healthTheme?: string
  filename: string
  sha256: string
  excerpts: [number, number][]
}

export const editoB1ListeningSources = (sources as EditoB1Source[]).flatMap(({
  id, grammarTheme, healthTheme, filename, sha256, excerpts,
}) => {
  if (!grammarTheme && !healthTheme) return []
  const exercise = tcfExerciseById(id)
  if (exercise?.type_exercice !== 'complet' || exercise.niveau !== 'A2-B1') return []
  return [{
    exercise, grammarTheme, healthTheme,
    source: { uploadId: 'edito-b1-decembre-2026', filename, sha256, start: excerpts[0]![0], end: excerpts.at(-1)![1] },
  }]
})
