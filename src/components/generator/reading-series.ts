import { buildAlphaSeriesPages } from '@/alphabetisation/series'
import { alphaFicheTitle, alphaThemeById } from '@/alphabetisation/themes'
import { buildSoutienSeriesPages, soutienFicheTitle } from '@/francais/soutien/series'
import { soutienThemeById, type SoutienLetterOption, type SoutienSoundOption } from '@/francais/soutien/themes'
import { topicsForDomain } from '@/math/catalog'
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
  if (!selection) {
    const topic = topicsForDomain(domain)[0]?.id
    const theme = topic && (alpha ? alphaThemeById(topic) : soutienThemeById(topic))
    if (!theme) return null
    const letter = theme.letters[0]
    const sound = letter?.sounds[0]
    if (!letter || !sound) return null
    selection = { theme, letter, sound }
  }
  const buildPages = alpha ? buildAlphaSeriesPages : buildSoutienSeriesPages
  const formatTitle = alpha ? alphaFicheTitle : soutienFicheTitle
  return { pages: buildPages(selection.sound.bankId, selection.theme.id), title: formatTitle(selection.letter) }
}
