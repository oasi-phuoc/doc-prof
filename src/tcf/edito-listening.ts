import type { GrammarCoThemeId } from '@/grammaire/exercises/co-themes'
import b1Sources from './content/edito-b1-sources.json'
import cscSources from './content/edito-csc-sources.json'
import { tcfExerciseById } from './loader'

type EditoSource = {
  id: string
  grammarTheme?: GrammarCoThemeId
  healthTheme?: string
  filename: string
  sha256: string
  excerpts: [number, number][]
}

const imports = [
  { level: 'B1', niveau: 'A2-B1', uploadId: 'edito-b1-decembre-2026', sources: b1Sources },
  { level: 'A1', niveau: 'A0-A1', uploadId: 'edito-csc-decembre-2026', sources: cscSources },
] as const

export const editoListeningSources = imports.flatMap(({ level, niveau, uploadId, sources }) =>
  (sources as EditoSource[]).flatMap(({ id, grammarTheme, healthTheme, filename, sha256, excerpts }) => {
    if (!grammarTheme && !healthTheme) return []
    const exercise = tcfExerciseById(id)
    if (exercise?.type_exercice !== 'complet' || exercise.niveau !== niveau) return []
    return [{
      exercise, level, grammarTheme, healthTheme,
      source: { uploadId, filename, sha256, start: excerpts[0]![0], end: excerpts.at(-1)![1] },
    }]
  }))
