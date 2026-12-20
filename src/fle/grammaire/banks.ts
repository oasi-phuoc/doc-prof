import { a2Banks, a2Lesson } from './a2'
import { a1Banks, a1Lesson } from './a1'
import { makeBank, type SituationBank } from './model'
import { identity } from './identite'
import { invitations } from './invitations'
import { memories } from './anteriorite'
import { agreements } from './accord'

const banks = [
  ...a1Banks,
  makeBank('identite', 'Regarde de qui on parle. Pour le nom, tu peux dire « je m’appelle ». Pour l’âge, dis « j’ai ».', 'Écris une phrase. Tu peux inventer.', identity),
  makeBank('a1-l03', 'Place ne avant le verbe et pas après. Devant une voyelle, ne devient n’. Je viens → Je ne viens pas.', 'Réponds par une phrase avec ne … pas.', invitations),
  ...a2Banks,
  makeBank('b1-l01-1', 'Une action a eu lieu avant un autre fait passé. Mets avoir ou être à l’imparfait. Ajoute le participe passé.',
    'Réponds au plus-que-parfait. Raconte un fait plus ancien.', memories),
  makeBank('b1-l01-2', 'Avec avoir, cherche le complément direct. Pose la question « qui ? » ou « quoi ? ». Accorde le participe si le complément est placé avant le verbe.',
    'Réponds au passé composé avec avoir. Vérifie l’accord du participe.', agreements),
]
export const situationBanks = new Map(banks.map(bank => [bank.unit, bank]))

export function grammarVersion(unit: string) {
  return situationBanks.has(unit) ? { grammarRevision: 1 as const } : {}
}

export function lessonSituations(series: string): SituationBank | undefined {
  // La première fiche d’invitations traite les verbes du buffet.
  if (series === 'fle-a1-l03-2') return situationBanks.get('a1-l03')
  if (series.startsWith('fle-a2-')) return a2Lesson(series.slice(4))
  return a1Lesson(series.slice(4))
}
