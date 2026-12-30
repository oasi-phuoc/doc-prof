import { domainsOfPages, parseFicheRecipe, type FicheRecipe, type SavedFiche } from '@/fiches/recipe'
import { access } from './library'
import { copyWorksheet } from './worksheet'
import { accessibleWorksheet } from './worksheet-access'
import { sessionKey, type CurrentCopy } from './current'

export function prepareCurrent(input: FicheRecipe, name: string, scope: string): CurrentCopy {
  if (sessionKey() !== scope) throw Error('Le compte a changé.')
  const recipe = parseFicheRecipe(structuredClone(input))
  if (!recipe) throw Error('Cette version de la fiche ne peut pas être utilisée.')
  recipe.imageOverrides = structuredClone(input.imageOverrides)
  const sheet: SavedFiche = { id: '', name, recipe, updatedAt: '', createdAt: '', domains: domainsOfPages(recipe.pages) }
  if (!accessibleWorksheet(access(), sheet)) throw Error('Cette fiche est hors du périmètre du jeu ou du compte.')
  return { ...copyWorksheet(access(), sheet), current: sheet }
}
