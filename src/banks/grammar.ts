import { rows, types } from 'virtual:grammar-menu'
import { grammar } from './load'
import { isProtectedGrammarCo, type GrammarBank, type GrammarLevel } from '@/grammaire/curriculum/types'

export const GRAMMAR_NEW_PILOT_TYPES = types
const groups = new Map<string, GrammarBank[]>()
export const GRAMMAR_ACTIVE_BANKS: GrammarBank[] = rows.map((row, index) => {
  const bank = {
    ...row,
    get units() {
      const full = grammar.read().GRAMMAR_ACTIVE_BANKS[index]
      if (full?.revision !== row.revision || full.activityId !== row.activityId || full.level !== row.level)
        throw new Error('Le catalogue et la banque de grammaire ne correspondent pas.')
      return full.units
    },
  }
  const group = groups.get(row.activityId) ?? []
  group.push(bank)
  groups.set(row.activityId, group)
  return bank
})
export function grammarBanksForType(id: string) {
  if (isProtectedGrammarCo(id)) return []
  return groups.get(id)?.slice() ?? []
}
export function grammarBankFor(id: string, level: GrammarLevel, revision?: string) {
  if (grammar.ready()) return grammar.read().grammarBankFor(id, level, revision)
  return grammarBanksForType(id).find(bank => bank.level === level)
}
export const grammarUsesGradedDefault = (id: string) => grammarBanksForType(id).length > 0
export const isNewGrammarPilotType = (id: string) => id.includes('-curriculum-')
export const defaultGrammarPilot: typeof import('@/grammaire/curriculum/registry').defaultGrammarPilot =
  (...args) => grammar.read().defaultGrammarPilot(...args)
export const selectedPracticeBank: typeof import('@/grammaire/curriculum/registry').selectedPracticeBank =
  (...args) => grammar.read().selectedPracticeBank(...args)
