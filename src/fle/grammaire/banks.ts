import { a1Banks, a1Lesson } from './a1'
import { makeBank, type SituationBank } from './model'
import { identity } from './identite'
import { invitations } from './invitations'
import { commune } from './commune'
import { stay } from './sejour'
import { banking } from './banque'
import { phone } from './forfait'
import { pottery } from './poterie'
import { painting } from './peinture'
import { memories } from './anteriorite'
import { agreements } from './accord'

const pronouns = 'Remplace le nom par le, la ou les. Devant une voyelle ou un h muet, le et la deviennent l’. Je prends la tasse → Je la prends.'
const reuse = 'Réponds avec le, la, l’ ou les. Ne répète pas le nom.'
const past = 'Raconte ce qui s’est passé. Utilise le passé composé avec avoir.'
const banks = [
  ...a1Banks,
  makeBank('identite', 'Regarde de qui on parle. Pour le nom, tu peux dire « je m’appelle ». Pour l’âge, dis « j’ai ».', 'Écris une phrase. Tu peux inventer.', identity),
  makeBank('a1-l03', 'Place ne avant le verbe et pas après. Devant une voyelle, ne devient n’. Je viens → Je ne viens pas.', 'Réponds par une phrase avec ne … pas.', invitations),
  makeBank('a2-l04', 'Mets avoir au présent. Ajoute le participe passé du verbe. Je signe → J’ai signé.', past, commune),
  makeBank('sejourA2', 'Utilise avoir au présent et le participe passé. Par exemple, recevoir devient « j’ai reçu ».', past, stay),
  makeBank('banqueA2', 'Au passé composé, place ne et pas autour de l’auxiliaire. Exemple · Je n’ai pas payé.', 'Dis non. Utilise le passé composé avec ne … pas.', banking),
  makeBank('forfaitA2', 'Raconte les étapes au passé composé avec avoir. D’abord, j’ai lu le contrat. Puis, j’ai signé.', past, phone),
  makeBank('poterieA2', pronouns, reuse, pottery),
  makeBank('a2-l12', pronouns, reuse, painting),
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
  if (series === 'fle-a2-l04' || series === 'fle-a2-l12') return situationBanks.get(series.slice(4))
  return a1Lesson(series.slice(4))
}
