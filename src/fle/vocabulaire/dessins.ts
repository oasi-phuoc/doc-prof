import dessins from './dessins.json'
import dessinsMots from './dessins-mots.json'

// Une même photo peut revenir dans un autre thème ou dans une sélection
// enregistrée. Le chemin d'origine distingue les différents sens d'un mot.
const replacements = new Map(Object.entries(dessins).map(([original, drawing]) =>
  ['/lib/images/' + original + '.webp', '/lib/images/grammaire/fle/' + drawing + '.webp'] as const))
const wordDrawings = new Map(Object.entries(dessinsMots))

export function flePicture(src: string): string {
  return replacements.get(src) ?? src
}

export function illustratedCard<T extends { image?: string, word?: string }>(card: T): T {
  // Un ancien visuel peut servir à deux mots différents. Respecter les photos personnalisées.
  const match = card.word && wordDrawings.get(card.word)
  if (match && card.image === '/lib/images/' + match.source + '.webp') {
    return { ...card, image: '/lib/images/grammaire/fle/' + match.dessin + '.webp' }
  }
  const image = card.image && flePicture(card.image)
  return image === card.image ? card : { ...card, image }
}
