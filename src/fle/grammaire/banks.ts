import { b1Banks } from './b1'
import { relatives } from './b1/relatives'
import { a2Banks, a2Lesson } from './a2'
import { a1Banks, a1Lesson } from './a1'
import { etatCivil } from './a1/etat-civil'
import { mois } from './a1/mois'
import { lieuxCulturels } from './a1/lieux-culturels'
import { caractere } from './a1/caractere'
import { makeBank, type SituationBank } from './model'
import { identity } from './identite'
import { invitations } from './invitations'

const banks = [
  ...a1Banks,
  makeBank('identite', 'Regardez de qui on parle. Pour le nom, vous pouvez dire « je m’appelle ». Pour l’âge, dites « j’ai ».', 'Écrivez une phrase. Vous pouvez inventer.', identity),
  makeBank('a1-l03', 'Placez ne avant le verbe et pas après. Devant une voyelle, ne devient n’. Je viens → Je ne viens pas.', 'Répondez par une phrase avec ne … pas.', invitations),
  ...a2Banks,
  ...b1Banks,
]
// Les positions des exercices et des corrections sont liées à la révision
// enregistrée. Seul un nouveau tirage adopte la révision courante.
const originalBanks = new Map(banks.map(bank => [bank.unit, bank]))
export const situationBanks = new Map(originalBanks)
for (const current of [caractere, mois, lieuxCulturels, relatives, etatCivil]) situationBanks.set(current.unit,current)

export function situationBank(unit:string, revision:1|2) {
  return revision===1 ? originalBanks.get(unit) : situationBanks.get(unit)
}

export function grammarVersion(unit: string) {
  const bank=situationBanks.get(unit)
  return bank ? { grammarRevision:bank.revision } : {}
}

export function lessonSituations(series: string): SituationBank | undefined {
  // La première fiche d’invitations traite les verbes du buffet.
  if (series === 'fle-a1-l03-2') return situationBanks.get('a1-l03')
  if (series.startsWith('fle-a2-')) return a2Lesson(series.slice(4))
  return a1Lesson(series.slice(4))
}
