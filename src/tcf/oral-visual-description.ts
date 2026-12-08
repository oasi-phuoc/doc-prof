import visualDescriptions from './content/po-image-descriptions.json'
import { tcfImageSrc } from './media'

type VisualDescription = {
  caption?: string
  people?: string
  setting?: string
  overview?: string
  place?: string
  vocabulary?: string[]
  objectsOnly?: boolean
}

const descriptions: Readonly<Partial<Record<string, VisualDescription>>> = visualDescriptions

export function oralVisualDescription(src: string): VisualDescription | undefined {
  const path = tcfImageSrc(src).split(/[?#]/, 1)[0]!
  return Object.hasOwn(descriptions, path) ? descriptions[path] : undefined
}

const words: ReadonlyArray<readonly [term: string, article: string]> = [
  ['un survêtement', 'survêtements?'], ['un tablier', 'tabliers?'], ['un polo', 'polos?'], ['un pull', 'pulls?'],
  ['une veste', 'vestes?'], ['une écharpe', 'écharpes?'], ['une casquette', 'casquettes?'], ['des lunettes', 'lunettes'],
  ['une tresse', 'tresses?'], ['une barbe', 'barbes?'], ['un sac à dos', 'sacs? à dos'], ['un cintre', 'cintres?'],
  ['une étagère', 'étagères?'], ['un comptoir', 'comptoirs?'], ['une vitrine', 'vitrines?'], ['un guichet', 'guichets?'],
  ['un banc', 'bancs?'], ['une chaise', 'chaises?'], ['un fauteuil', 'fauteuils?'], ['un casier', 'casiers?'],
  ['un rideau', 'rideaux?'], ['une fenêtre', 'fenêtres?'], ['une affiche', 'affiches?'], ['un tableau', 'tableau[x]?'],
  ['un cahier', 'cahiers?'], ['une trousse', 'trousses?'], ['une valise', 'valises?'], ['un panier', 'paniers?'],
  ['une cagette', 'cagettes?'], ['une balance', 'balances?'], ['un colis', 'colis'], ['un billet', 'billets?'],
  ['une caisse', 'caisses?'], ['des lacets', 'lacets?'], ['des baskets', 'baskets?'], ['un mannequin', 'mannequins?'],
  ['une plante', 'plantes?'], ['un bouquet', 'bouquets?'], ['un vase', 'vases?'], ['un parasol', 'parasols?'],
  ['un trottoir', 'trottoirs?'], ['un abri', 'abris?'], ['un casque', 'casques?'], ['un vélo', 'vélos?'],
  ['un écran', 'écrans?'], ['un formulaire', 'formulaires?'], ['un dossier', 'dossiers?'], ['un plan', 'plans?'],
  ['une nappe', 'nappes?'], ['un plateau', 'plateaux?'], ['un verre', 'verres?'], ['une tasse', 'tasses?'],
  ['un coussin', 'coussins?'], ['une couverture', 'couvertures?'], ['une horloge', 'horloges?'], ['un chariot', 'chariots?'],
  ['un stéthoscope', 'stéthoscopes?'], ['une blouse', 'blouses?'], ['un ordinateur', 'ordinateurs?'], ['une lampe', 'lampes?'],
]
const vocabularyPatterns = words.map(([label, pattern]) => [label, new RegExp(`(?<!\\p{L})${pattern}(?!\\p{L})`, 'iu')] as const)

export function oralVisualVocabulary(text: string): string[] {
  return vocabularyPatterns.filter(([, pattern]) => pattern.test(text)).map(([label]) => label).slice(0, 8)
}
