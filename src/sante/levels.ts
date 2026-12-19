import type { TcfNiveau } from '@/tcf/types'
import type { SanteLevel } from './types'

export function santeSupportLevel(niveau: TcfNiveau): SanteLevel {
  return niveau === 'A0-A1' ? 'A1' : niveau === 'A2-B1' ? 'B1' : 'A2'
}

/** Une même banque peut contenir plusieurs niveaux sous un identifiant commun. */
export function santeBankAtLevel<T extends { niveau: TcfNiveau }>(bank: readonly T[] | undefined, level?: SanteLevel) {
  if (!bank || !level) return bank
  const matching = bank.filter(entry => santeSupportLevel(entry.niveau) === level)
  return matching.length ? matching : undefined
}
