import { buildAlphaSeriesPages } from '@/alphabetisation/series'
import { alphaFicheTitle, findAlphaByBankId } from '@/alphabetisation/themes'
import { buildSoutienSeriesPages, soutienFicheTitle } from '@/francais/soutien/series'
import { findSoutienByBankId, type SoutienLetterOption, type SoutienSoundOption } from '@/francais/soutien/themes'
import type { Domain, PageConfig } from '@/math/types'

export type ReadingSeriesSelection = {
  theme: { id: string; letters: readonly SoutienLetterOption[] }
  letter: SoutienLetterOption
  sound: SoutienSoundOption
}

export function readingSeries(domain: Domain, selection?: ReadingSeriesSelection): {
  pages: PageConfig[]
  title: string
} | null {
  if (domain !== 'alphabetisation' && domain !== 'soutien-fr') return null
  const alpha = domain === 'alphabetisation'
  // Les deux domaines de lecture s’ouvrent sur A, quel que soit l’ordre des thèmes.
  const chosen = selection ?? (alpha ? findAlphaByBankId('a') : findSoutienByBankId('a'))
  if (!chosen) return null
  const buildPages = alpha ? buildAlphaSeriesPages : buildSoutienSeriesPages
  const formatTitle = alpha ? alphaFicheTitle : soutienFicheTitle
  return { pages: buildPages(chosen.sound.bankId, chosen.theme.id), title: formatTitle(chosen.letter) }
}
