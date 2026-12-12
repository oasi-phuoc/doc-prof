import illustrations from '../../../../docs/grammaire/implementation/quotidien-illustrations.json'
import type { GrammarBank, GrammarImageSupport, GrammarUnit } from '../types'

type Illustration = keyof typeof illustrations
type Definition = {
  slug: string
  subtheme: string
  topic: NonNullable<GrammarBank['topic']>
  level: GrammarBank['level']
  label: string
  objective: string
  book: 'A1' | 'A2-B1' | 'Mobile A2'
  pages: string
  file: 'a1' | 'a2-forms' | 'a2-sentences' | 'b1' | 'mobile-a2'
}

export type Completion = readonly [
  prompt: string, answer: string, explanation: string, distractors: readonly [string, string],
  image?: Illustration,
]
export type Transformation = readonly [
  prompt: string, directive: string, answer: string, explanation: string,
  image?: Illustration,
]

export function completionBank(
  definition: Definition,
  instruction: string,
  rows: readonly Completion[],
): GrammarBank {
  return makeBank(definition, ['choice', 'gap'], {
    choice: `${instruction}\nCochez la bonne réponse.`,
    gap: `${instruction}\nÉcrivez la réponse dans l’espace vide.`,
  }, rows.map(([prompt, answer, explanation, distractors, image]) => ({
    kind: 'completion',
    prompt,
    answers: [answer],
    options: [answer, ...distractors].map((text, index) => ({ id: `choix-${index + 1}`, text })),
    explanation,
    ...(image ? { imageSupports: [illustrations[image] as GrammarImageSupport] } : {}),
  })))
}

export function transformationBank(
  definition: Definition,
  instruction: string,
  rows: readonly Transformation[],
): GrammarBank {
  return makeBank(definition, ['transform'], { transform: instruction },
    rows.map(([prompt, directive, answer, explanation, image]) => ({
      kind: 'transform',
      prompt,
      directive,
      answers: [answer],
      explanation,
      responseLines: 1,
      ...(image ? { imageSupports: [illustrations[image] as GrammarImageSupport] } : {}),
    })))
}

type Draft<Unit = GrammarUnit> = Unit extends GrammarUnit ? Omit<Unit, 'id' | 'source'> : never

function makeBank(
  definition: Definition,
  presentations: GrammarBank['presentations'],
  instructions: GrammarBank['instructions'],
  drafts: Draft[],
): GrammarBank {
  const mobile = definition.book === 'Mobile A2'
  const collection = mobile ? 'mobile-a2' : 'progressive'
  const reference = mobile ? definition.book : `Grammaire progressive du français ${definition.book}`
  const activityId = `gram-ex-${definition.subtheme}-curriculum-${collection}-${definition.slug}`
  return {
    schemaVersion: 1,
    revision: `${collection}-1`,
    activityId,
    subthemeId: definition.subtheme,
    topic: definition.topic,
    level: definition.level,
    label: definition.label,
    objective: definition.objective,
    editorialStatus: 'reviewed',
    review: {
      reviewer: 'Codex',
      date: '2026-12-12',
      humanReview: 'pending',
      note: `${reference}, p. ${definition.pages}. Phrases et corrigés originaux.`,
    },
    presentations,
    instructions,
    units: drafts.map((draft, position) => ({
      ...draft,
      id: `${activityId}-${position + 1}`,
      source: {
        typeId: activityId,
        path: `src/grammaire/curriculum/progressive/${definition.file}.ts`,
        position,
        partition: mobile ? collection : `${collection}-${definition.book.toLowerCase()}`,
      },
    })),
  }
}
