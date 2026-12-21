import dessins from './dessins.json'

// Une même photo peut revenir dans un autre thème ou dans une sélection
// enregistrée. Le chemin d'origine distingue les différents sens d'un mot.
const replacements = new Map(Object.entries(dessins).map(([original, drawing]) =>
  ['/lib/images/' + original + '.webp', '/lib/images/grammaire/fle/' + drawing + '.webp'] as const))

export function flePicture(src: string): string {
  return replacements.get(src) ?? src
}

export function illustratedCard<T extends { image?: string }>(card: T): T {
  const image = card.image && flePicture(card.image)
  return image === card.image ? card : { ...card, image }
}
