import dailyIllustrations from '../../../../docs/grammaire/implementation/quotidien-illustrations.json'
import bonjourIllustrations from '../../../../docs/grammaire/implementation/bonjour-illustrations.json'
import type { GrammarBank, GrammarImageSupport, GrammarLevel, GrammarPresentation, GrammarReadingQuestion, GrammarUnit } from '../types'

const illustrationManifest = { ...dailyIllustrations, ...bonjourIllustrations }
type Illustration = keyof typeof illustrationManifest
export type Question = readonly [prompt: string, answer: string, evidence: string, explanation: string, ...distractors: string[]]
export type Document = readonly [title: string, image: Illustration, text: string, ...questions: Question[]]
type Deck = {
  topic: NonNullable<GrammarBank['topic']>
  subtheme: string
  level: GrammarLevel
  title: string
  objective: string
  reference: string
}

export function illustratedReading(deck: Deck, documents: readonly Document[], series = 'quotidien'): GrammarBank {
  const activityId = `gram-ex-${deck.subtheme}-curriculum-${series}`
  const units = documents.map(([prompt, image, text, ...questions], position): GrammarUnit => {
    const source = unitSource(activityId, image, position)
    const readingQuestions = questions.map(([prompt, answer, evidence, explanation, ...distractors], index): GrammarReadingQuestion => ({
      id: `${source.id}-q${index + 1}`,
      prompt,
      answers: [answer],
      evidence: [evidence],
      explanation,
      response: distractors.length ? 'choice' : 'short',
      ...(distractors.length ? { options: [answer, ...distractors].map((text, index) => ({ id: `choix-${index + 1}`, text })) } : {}),
    }))
    return {
      ...source,
      kind: 'reading',
      genre: 'Situation illustrée',
      prompt,
      text,
      supportLayout: 'image-left',
      questions: readingQuestions,
      responseLines: 1,
      answers: [],
      explanation: 'Relisez la situation. Cherchez les mots qui aident à répondre.',
    }
  })
  return {
    ...makeBank(deck, activityId, ['document-set'], {
      'document-set': 'Lisez la situation.\nCochez la bonne réponse ou écrivez sur la ligne.',
    }, units),
    revision: `${series}-1`,
  }
}

type PracticeUnit = Extract<GrammarUnit, { kind: 'completion' | 'transform' | 'order' | 'match' }>
type PracticeDraft<U = PracticeUnit> = U extends PracticeUnit ? Omit<U, 'id' | 'imageSupports' | 'source'> : never

export type Practice = readonly [Illustration, PracticeDraft]
type PracticePresentation = Extract<GrammarPresentation, 'choice' | 'gap' | 'transform' | 'order' | 'match'>

export function illustratedPractice(
  deck: Deck,
  variant: string,
  instructions: Partial<Record<PracticePresentation, string>>,
  exercises: readonly Practice[],
): GrammarBank {
  const activityId = `gram-ex-${deck.subtheme}-curriculum-quotidien-${variant}`
  const units = exercises.map(([image, exercise], position): GrammarUnit => ({
    ...exercise,
    ...unitSource(activityId, image, position),
  }))
  return makeBank(deck, activityId, Object.keys(instructions) as PracticePresentation[], instructions, units)
}

function unitSource(activityId: string, image: Illustration, position: number) {
  return {
    id: `${activityId}-${position + 1}`,
    imageSupports: [illustrationManifest[image] as GrammarImageSupport],
    source: { typeId: activityId, position, path: 'src/grammaire/curriculum/daily', partition: 'daily-illustrated' },
  }
}

function makeBank(
  deck: Deck,
  activityId: string,
  presentations: GrammarPresentation[],
  instructions: GrammarBank['instructions'],
  units: GrammarUnit[],
): GrammarBank {
  return {
    schemaVersion: 1,
    revision: 'quotidien-1',
    activityId,
    subthemeId: deck.subtheme,
    topic: deck.topic,
    level: deck.level,
    label: deck.title,
    objective: deck.objective,
    editorialStatus: 'reviewed',
    review: { reviewer: 'Codex', date: '2026-12-12', humanReview: 'pending', note: deck.reference },
    presentations,
    instructions,
    units,
  }
}
