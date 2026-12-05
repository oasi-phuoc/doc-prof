import { int, shuffle, type Rng } from '@/math/rng'
import type { MathItem } from '@/math/types'

export const FRISE_TYPE = 'logique-frise'
export const FRISE_INSTRUCTION = 'Regarde le motif qui se répète. Dessine les formes manquantes dans les cases vides.'

export const FRISE_PALETTES = {
  primaire: { label: 'Turquoise, rouge et jaune', colors: ['#009fbe', '#d72326', '#eab000'], names: ['turquoise', 'rouge', 'jaune'] },
  jardin: { label: 'Vert, violet et orange', colors: ['#238457', '#7945a2', '#db6016'], names: ['vert', 'violet', 'orange'] },
  marine: { label: 'Bleu, rose et ocre', colors: ['#2359a8', '#c43174', '#a37712'], names: ['bleu', 'rose', 'ocre'] },
  foret: { label: 'Prune, menthe et brique', colors: ['#83377b', '#168679', '#b24932'], names: ['prune', 'menthe', 'brique'] },
} as const

export type FrisePalette = keyof typeof FRISE_PALETTES
type Shape = 'cercle' | 'carré' | 'triangle'
export type FriseSymbol = { shape: Shape; size: 'petit' | 'grand'; color: 0 | 1 | 2 }
export type Frise = { cells: FriseSymbol[]; blanks: readonly number[] }

const circle = (color: FriseSymbol['color'], size: FriseSymbol['size'] = 'grand'): FriseSymbol => ({ shape: 'cercle', size, color })
const square = (color: FriseSymbol['color'], size: FriseSymbol['size'] = 'grand'): FriseSymbol => ({ shape: 'carré', size, color })
const triangle = (color: FriseSymbol['color'], size: FriseSymbol['size'] = 'grand'): FriseSymbol => ({ shape: 'triangle', size, color })

const patterns: { motif: FriseSymbol[]; blanks: number[] }[] = [
  { motif: [circle(0), circle(0, 'petit')], blanks: [5, 6, 7] },
  { motif: [square(1), circle(1, 'petit'), triangle(1, 'petit')], blanks: [5, 6, 7] },
  { motif: [triangle(2), circle(2), square(2)], blanks: [5, 6, 7] },
  { motif: [square(0, 'petit'), circle(0, 'petit'), triangle(0, 'petit')], blanks: [2, 6, 7] },
  { motif: [square(1), square(2), square(0)], blanks: [2, 3, 7] },
  { motif: [circle(1, 'petit'), circle(1, 'petit'), triangle(1, 'petit')], blanks: [0, 2, 6, 7] },
  { motif: [circle(2), circle(0), circle(2), circle(1)], blanks: [6, 7] },
  { motif: [triangle(1), triangle(1, 'petit')], blanks: [2, 5, 7] },
  { motif: [square(2), circle(1), square(2), triangle(0)], blanks: [1, 6] },
  { motif: [circle(2), circle(1, 'petit'), circle(0, 'petit')], blanks: [2, 4, 7] },
  { motif: [square(1, 'petit'), square(1, 'petit'), square(1)], blanks: [1, 5, 7] },
  { motif: [triangle(0), circle(2), triangle(1)], blanks: [1, 3, 7] },
]

export const MAX_FRISES = patterns.length

export function frisePaletteFor(seed: number): FrisePalette {
  const palettes = Object.keys(FRISE_PALETTES) as FrisePalette[]
  return palettes[(seed >>> 0) % palettes.length]!
}

export function friseItems(rng: Rng, count: number): MathItem[] {
  return shuffle(rng, patterns).slice(0, count).map(({ motif, blanks }) => {
    const palette = shuffle(rng, [0, 1, 2] as const)
    const offset = int(rng, 0, motif.length - 1)
    const cells = Array.from({ length: 8 }, (_, index) => {
      const symbol = motif[(index + offset) % motif.length]!
      return { ...symbol, color: palette[symbol.color]! }
    })
    return { layout: 'logique', answer: blanks.map((index) => cells[index]!.shape).join(' · '), frise: { cells, blanks } }
  })
}

export type FriseMode = 'formes' | 'quadrillage'
export type GridFrieze = { paths: (readonly (readonly [number, number])[])[]; period: number }
const stripPatterns: readonly GridFrieze[] = [
  { period: 4, paths: [[[0,2],[2,1],[4,1],[4,3],[2,3],[0,2]], [[2,1],[2,4],[4,4]]] },
  { period: 5, paths: [[[0,0],[2,0],[4,2],[2,4],[0,4]], [[0,1],[1,1],[3,3],[3,5]]] },
  { period: 4, paths: [[[0,0],[2,2],[4,2],[2,4],[2,2]], [[0,4],[2,4],[4,4]]] },
  { period: 4, paths: [[[0,0],[2,2],[4,0]], [[0,2],[2,4],[4,2]], [[2,0],[2,4]]] },
  { period: 5, paths: [[[1,0],[3,0],[4,2],[3,4],[1,4],[0,2],[1,0]], [[2,0],[2,5]]] },
]

export function gridFriezeItems(rng: Rng, count: number): MathItem[] {
  return Array.from({ length: count }, () => ({
    layout: 'logique', answer: 'Motifs prolongés dans le corrigé.',
    gridFrieze: shuffle(rng, stripPatterns).slice(0,3),
  }))
}
