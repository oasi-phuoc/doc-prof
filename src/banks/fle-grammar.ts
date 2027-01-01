import revisions from 'virtual:fle-revisions'
import { fleGrammar } from './load'

type Source = typeof import('../fle/grammaire/banks')
export const situationBank: Source['situationBank'] = (...args) => fleGrammar.read().situationBank(...args)
export const lessonSituations: Source['lessonSituations'] = (...args) => fleGrammar.read().lessonSituations(...args)
export const grammarVersion: Source['grammarVersion'] = unit => {
  const grammarRevision = revisions.get(unit)
  return grammarRevision ? { grammarRevision } : {}
}
