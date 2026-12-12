import type { Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { grammarCoThemeForType } from './co-themes'
import { defaultGrammarCoLevel, grammarCoEntries, hasGrammarCoTheme, type GrammarCoEntry } from './co-bank'
import { grammarCoStatements, type GrammarCoStatement } from './co-true-false'
import { grammarExerciseItems } from './to-tcf'

/** No level fallback: an A2 recipe never draws a currently available A1 recording. */
export function buildImportedGrammarCo(config: PageConfig, rng: Rng, bank?: readonly GrammarCoEntry[]): {
  instruction: string; items: MathItem[]; bankQuestionCap: number
} | null {
  const theme = grammarCoThemeForType(config.exerciseType)
  if (!theme || (config.tcfExercise && config.grammarCoFormat !== 'true-false')) return null
  if (!config.exerciseType.endsWith('-co-theme') && !bank && !hasGrammarCoTheme(theme.id)) return null
  const level = config.grammarCoLevel ?? defaultGrammarCoLevel(theme.id,bank)
  const entries = grammarCoEntries(theme.id,level,bank)
  if (!entries.length) return config.tcfExercise ? null : {
    instruction:'Compréhension orale',bankQuestionCap:0,
    items:[{layout:'text',prompt:`Les audios ${level} de ce thème ne sont pas encore disponibles.`,answer:''}],
  }
  const entry = entries.find(({ exercise }) => exercise.id === (config.grammarCoAudioId ?? config.tcfExercise?.id)) ?? entries[0]!
  if (config.grammarCoFormat === 'true-false') {
    const statements = grammarCoStatements(entry.exercise, rng)
    const { audio, audios } = entry.exercise.support
    if (statements.length && (audio || audios?.length)) {
      const selection = config.grammarCoStatementSelection
      const checked = selection?.audioId === entry.exercise.id
        ? statements.filter(({ id }) => selection.ids.includes(id)) : []
      const selected = checked.length ? checked : statements.slice(0, Math.max(1, config.count))
      const groups = new Map<string, GrammarCoStatement[]>()
      for (const statement of selected) {
        const src = audios?.[(statement.audio ?? 1) - 1] || audio
        if (src) groups.set(src, [...(groups.get(src) ?? []), statement])
      }
      return {
        instruction: selected.some((statement) => statement.proposedAnswer)
          ? 'Écoutez l’enregistrement. Cochez Vrai si la réponse proposée correspond à ce que vous entendez. Sinon, cochez Faux.'
          : 'Écoutez l’enregistrement. Pour chaque phrase, cochez Vrai ou Faux.',
        bankQuestionCap: statements.length,
        items: [...groups].map(([src, group]) => {
          const index = audios?.indexOf(src) ?? -1
          const raw = entry.exercise.support.transcription
          const text = Array.isArray(raw) ? raw[index] : raw
          const title = [entry.exercise.scene, index >= 0 ? `Document ${index + 1}` : undefined]
            .filter(Boolean).join(' — ')
          return {
            layout: 'text', audioSrc: src, grammarCoTrueFalse: group, hideItemNumber: true, points: group.length,
            ...(text ? { grammarCoTranscription: { title, text } } : {}),
            answer: group.map((statement) => statement.correct ? 'Vrai' : 'Faux').join(' · '),
          }
        }),
      }
    }
  }
  if (config.tcfExercise) return null
  const exercise = {...entry.exercise,questions:entry.exercise.questions.slice(0,Math.max(1,config.count))}
  return {
    instruction:exercise.consigne?.trim()||(exercise.questions.length?'Écoutez et répondez aux questions.':'Écoutez l’enregistrement.'),
    items:grammarExerciseItems(exercise,rng,config.tcfFormModes),
    bankQuestionCap:entry.exercise.questions.length,
  }
}
