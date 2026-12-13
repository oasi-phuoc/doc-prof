import type { PhraseCategory } from '@/math/types'
import type { GrammarBank, GrammarPresentation, GrammarUnit } from '../types'

export type SchoolYear = '5H' | '6H' | '7H' | '8H' | '9H'
export type HarmosTheme = keyof typeof harmosTopics
export const harmosTopics = {
  phrase: 'gram-phrase',
  fonctions: 'gram-fonctions',
  classes: 'gram-classes',
} as const
const levels = { '5H': 'A1', '6H': 'A2', '7H': 'B1', '8H': 'B1', '9H': 'B1' } as const

type Draft<Unit = GrammarUnit> = Unit extends GrammarUnit ? Omit<Unit, 'id' | 'source'> : never
type TextDraft = Extract<Draft, { kind: 'transform' | 'correct' }>
type OrderDraft = Extract<Draft, { kind: 'order' }>
type ChoiceDraft = Extract<Draft, { kind: 'completion' }>
type ShortPresentation = Extract<GrammarPresentation, 'choice' | 'gap' | 'order' | 'correct' | 'transform'>
export type ThemedBankArgs = [subtheme: string, slug: string, label: string, instruction: string,
  presentation: ShortPresentation, rows: readonly Draft[]]

export function harmosBank(
  year: SchoolYear, theme: HarmosTheme, subtheme: string, slug: string, label: string,
  instruction: string, presentation: ShortPresentation, rows: readonly Draft[],
): GrammarBank {
  const subthemeId = `harmos-${subtheme}`
  const activityId = `gram-ex-${subthemeId}-curriculum-${year.toLowerCase()}-${slug}`
  return {
    schemaVersion: 1,
    activityId,
    revision: 'harmos-1',
    level: levels[year],
    subthemeId,
    topic: harmosTopics[theme],
    label: `${year} · ${label}`,
    objective: label,
    editorialStatus: 'reviewed',
    review: {
      reviewer: 'Codex',
      date: '2026-12-13',
      humanReview: 'pending',
      note: `Compétences de ${year} HarmoS. Activités, phrases et corrigés rédigés pour ClairFLE.`,
    },
    presentations: [presentation],
    instructions: { [presentation]: instruction },
    units: rows.map((row, position) => {
      const unit = row.kind === 'transform' && row.targetSubject === undefined && row.directiveDisplay === 'heading'
        ? { ...row, directive: instruction } : row
      return {
        ...unit,
        id: `${activityId}-${position + 1}`,
        source: {
          path: 'src/grammaire/curriculum/harmos/index.ts',
          typeId: activityId,
          position,
          partition: year.toLowerCase(),
        },
      }
    }),
  }
}

export function choice(prompt: string, answer: string, options: readonly string[], explanation: string): ChoiceDraft {
  return {
    kind: 'completion', prompt, answers: [answer], explanation,
    options: options.map((text, index) => ({ id: `choix-${index + 1}`, text })),
  }
}

export function selectLabel(
  sentence: string, cue: string, answer: string, options: readonly string[], explanation: string,
): ChoiceDraft {
  return choice(`${sentence}\n${cue} ___`, answer, options, explanation)
}

export function copy(
  prompt: string, directive: string, answer: string, explanation: string, responseLines: 1 | 2 = 1,
): TextDraft {
  return { kind: 'transform', prompt, directive, answers: [answer], explanation, responseLines,
    ...(directive ? {} : { directiveDisplay: 'heading' }),
  }
}

export function correct(prompt: string, answer: string, explanation: string, responseLines: 1 | 2 = 1): TextDraft {
  return { kind: 'correct', prompt, answers: [answer], explanation, responseLines }
}

export function order(
  parts: ReadonlyArray<readonly [string, PhraseCategory]>, answer: string, explanation: string, sentenceBlocks = false,
): OrderDraft {
  return {
    kind: 'order',
    showTokenCategories: false,
    ...(sentenceBlocks ? { tokenUnit: 'clause' as const } : {}),
    prompt: parts.map(([part]) => part).join(' '),
    answers: [answer],
    explanation,
    tokens: parts.map(([text, category], index) => ({ id: `mot-${index + 1}`, text, category })),
  }
}

export function capital(text: string): string {
  return text[0]!.toLocaleUpperCase('fr-CH') + text.slice(1)
}
