import type { MathItem, PageConfig } from '@/math/types'
import { tryGenerateGrammaireBlock } from '@/grammaire/generate'
import { defaultGrammarPilot } from '@/grammaire/curriculum/registry'
import { communicationChoices, grammarChoices, type FleChoice } from '@/grammaire/theory/fle/banks'
import { fleActivity, type FleActivity } from './catalog'

export function fleResources(activity: FleActivity): FleChoice[] {
  if (activity.kind === 'skill') return communicationChoices(activity.lesson, activity.skill)
  if (activity.kind === 'drill') return grammarChoices(activity.sheet)
  return []
}

function sourceConfig(page: PageConfig, choice: FleChoice): PageConfig {
  const type = choice.kind === 'grammar' ? choice.type : choice.source.type
  const base: PageConfig = {
    ...page, domain: 'grammaire', exerciseType: type.id, topic: type.topic,
    grammarSupportId: undefined, grammarSnapshot: undefined,
  }
  if (choice.kind === 'communication' && choice.support.kind === 'audio') {
    const { level, id, entry } = choice.support
    return { ...base, grammarCoLevel: level, grammarCoAudioId: id, grammarCoFormat: 'questions',
      count: Math.max(1, entry.exercise.questions.length) }
  }
  const bank = choice.kind === 'grammar' ? choice.bank : choice.support.kind === 'graded' ? choice.support.bank : undefined
  if (!bank) return base
  return {
    ...base, ...defaultGrammarPilot(type.id),
    grammarActivityId: bank.activityId, grammarLevel: bank.level, grammarBankRevision: bank.revision,
    grammarPresentation: bank.presentations[0], grammarDocumentCount: bank.presentations.includes('document-set') ? 1 : undefined,
    grammarSupportId: choice.kind === 'communication' ? choice.support.id : undefined,
    count: choice.kind === 'grammar' ? Math.min(page.count, bank.units.length) : 1,
  }
}

export function generateFle(page: PageConfig, seed: number): {
  title: string; instruction: string; items: MathItem[]; bankQuestionCap?: number
} {
  const activity = fleActivity(page.exerciseType)
  if (activity?.kind === 'page') {
    const title = activity.category === 'Grammaire' ? activity.sheet.titre : activity.lesson.title
    const faces = activity.page === 'theory' ? [1, 2] as const : [undefined]
    const items = faces.map<MathItem>(face => ({
      layout: 'theory', answer: '', noPoints: true, prompt: title,
      flePage: { typeId: activity.id, variant: Math.abs(seed) % 3, face },
    }))
    return { title, instruction: '', items }
  }
  if (activity) {
    const resources = fleResources(activity)
    const choice = page.fleResourceKey ? resources.find(item => item.key === page.fleResourceKey) : resources[0]
    if (choice) {
      const result = tryGenerateGrammaireBlock(sourceConfig(page, choice), seed)
      if (result) return { title: choice.kind === 'grammar' ? choice.bank.label : activity.label, ...result }
    }
  }
  return { title: 'FLE', instruction: '', items: [
    { layout: 'text', answer: '', prompt: 'Ce support est indisponible. Choisis un autre support.' },
  ] }
}
