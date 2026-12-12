import { multiplicationTableProducts, valuesInRange, type NumberRange } from './difficulty'
import { pick, shuffle, type Rng } from './rng'
import { divisionMosaicPatterns } from './division-mosaic-patterns'

export const PRODUCT_MOSAIC = 'multiplication-produits-motifs'
export const DIVISION_MOSAIC = 'division-quotients-motifs'
export const DIVISION_MOSAIC_COUNT = divisionMosaicPatterns.length
export const isArithmeticMosaic = (type: string) => type === PRODUCT_MOSAIC || type === DIVISION_MOSAIC

const SIZE = 15
const EDGE = 2

// Les points restent blancs. Les deux autres symboles dessinent la silhouette et ses détails.
const motifs = [
  { name: 'Un cœur', pixels: [
    '...........', '..xx...xx..', '.xoox.xoox.', 'xooxxxoooxx', 'xoxxxxxxxox', '.xoxxxxoxx.',
    '..xoxxxox..', '...xoxox...', '....xox....', '.....x.....', '...........',
  ] },
  { name: 'Une maison', pixels: [
    '.....x.....', '....xox....', '...xooox...', '..xooooox..', '.xxxxxxxxx.', '..xxxxxxx..',
    '..xooxxxx..', '..xooxoxx..', '..xxxxoxx..', '..xxxxoxx..', '..xxxxxxx..',
  ] },
  { name: 'Un sapin', pixels: [
    '.....x.....', '....xxx....', '...xxoxx...', '....xxx....', '..xxxooxx..', '...xxoxx...',
    '.xxoxxxxox.', '..xxxxxxx..', 'xxxxxxxxxxx', '....ooo....', '....ooo....',
  ] },
  { name: 'Un poisson', pixels: [
    '...........', '...........', '...xxxxx..x', '..xxxxxx.xx', '.xooxxxxxox', 'xxxxxxxxoox',
    '.xxxxxxxxox', '..xxxxxx.xx', '...xxxxx..x', '...........', '...........',
  ] },
  { name: 'Une fusée', pixels: [
    '.....x.....', '....xxx....', '....xxx....', '...xxoxx...', '...xooox...', '...xxoxx...',
    '...xxxxx...', '..xxxxxxx..', '.xxxoooxxx.', '....ooo....', '.....o.....',
  ] },
  { name: 'Une pomme', pixels: [
    '......ox...', '.....ox....', '.....x.....', '..xxx.xxx..', '.xooxxxxxx.', '.xoxxxxxxx.',
    '.xxxxxxxxx.', '.xxxxxxxxx.', '..xxxxxxx..', '..xxx.xxx..', '...xx.xx...',
  ] },
  { name: 'Un bonhomme de neige', pixels: [
    '....xxx....', '....xxx....', '...xxxxx...', '....ooo....', '...oxoxo...', '...oooxo...',
    '....ooo....', '..ooooooo..', '.ooooxoooo.', '.ooooooooo.', '..ooooooo..',
  ] },
  { name: 'Un voilier', pixels: [
    '.....x.....', '....ox.....', '...oox.....', '..ooox.o...', '.oooox.oo..', 'ooooox.ooo.',
    '.....x.....', 'xxxxxxxxxxx', '.xxxxxxxxx.', '..xxxxxxx..', '...xxxxx...',
  ] },
  { name: 'Un parapluie', pixels: [
    '.....x.....', '...ooooo...', '..ooooooo..', '.oxxoooxxo.', 'oxxxoooxxxo', 'xxxxxoxxxxx',
    '.....x.....', '.....x.....', '.....x..x..', '.....xxxx..', '......xx...',
  ] },
  { name: 'Un chat', pixels: [
    '..x.....x..', '..xx...xx..', '..xxxxxxx..', '..xoxxoxx..', '..xxxxxxx..', '...xxoxx...',
    '....xxx....', '...xxxxx.x.', '...xxxxxxx.', '...xxxxxx..', '..xxx.xxx..',
  ] },
  { name: 'Une étoile', pixels: [
    '.....x.....', '.....x.....', '....xox....', '....xox....', 'xxxxoooxxxx', '.xxoooooxx.',
    '..xxoooxx..', '...xooox...', '..xx...xx..', '..x.....x..', '.x.......x.',
  ] },
  { name: 'Une couronne', pixels: [
    '...........', '...........', 'x....x....x', 'xx..xxx..xx', 'xxx.xox.xxx', 'xxxxoooxxxx',
    '.xxoxxxoxx.', '.xxxxxxxxx.', '..ooooooo..', '..xxxxxxx..', '...........',
  ] },
  { name: 'Une fleur', pixels: [
    '....xxx....', '....xxx....', '..xxxxxxx..', '.xxxxoxxxx.', '.xxxoooxxx.', '..xxxoxxx..',
    '....xxx....', '.....o.....', '..oo.o.oo..', '...ooooo...', '.....o.....',
  ] },
  { name: 'Un cerf-volant', pixels: [
    '.....x.....', '....xox....', '...xxoxx...', '..xxxoxxx..', '.oooooooox.', '..xxxoxxx..',
    '...xxoxx...', '....xox....', '.....x.....', '....ox.....', '...ooo.....',
  ] },
  { name: 'Un hibou', pixels: [
    '..x.....x..', '..xxxxxxx..', '.xoooxooox.', '.xoxoxoxox.', '.xoooxooox.', '.xxxxoxxxx.',
    '.xxxoooxxx.', '..xxoooxx..', '..xxxxxxx..', '...o...o...', '..oo...oo..',
  ] },
] as const

const palette = [
  { name: 'Bleu', color: '#80c7ef' },
  { name: 'Rose', color: '#f59cbb' },
  { name: 'Vert', color: '#94d79c' },
  { name: 'Jaune', color: '#f8df78' },
  { name: 'Violet', color: '#caa9ef' },
  { name: 'Orange', color: '#f9ad70' },
]

export type ProductMosaic = {
  name: string
  low: number
  middle?: number
  high: number
  legend: { name: string; color: string; rule: string }[]
  values: { text: string; category: number }[][]
}

export function productCategory(total: number, low: number, middle: number, high: number): number {
  if (total < low) return 0
  if (total <= middle) return 1
  return total <= high ? 2 : 3
}

export function editMosaicCalculation(mosaic: ProductMosaic, row: number, column: number, value: string, division: boolean) {
  const terms = (division ? /^(\d+)\s*[÷/]\s*(\d+)$/u : /^(\d+)\s*[×x*]\s*(\d+)$/iu).exec(value.trim())
  if (!terms) return division ? 'Saisissez une division, par exemple 24 ÷ 6.' : 'Saisissez une multiplication, par exemple 4 × 6.'
  const a = Number(terms[1])
  const b = Number(terms[2])
  const total = division ? a / b : a * b
  if (!Number.isSafeInteger(total)) return division ? 'Choisissez une division exacte, avec un diviseur supérieur à zéro.' : 'Choisissez des facteurs plus petits.'
  const category = mosaic.middle === undefined ? total < mosaic.low ? 0 : total > mosaic.high ? 2 : 1
    : productCategory(total, mosaic.low, mosaic.middle, mosaic.high)
  if (category !== mosaic.values[row]?.[column]?.category) return 'Le résultat doit rester dans le même intervalle pour conserver le motif.'
  return { ...mosaic, values: mosaic.values.map((line, y) => y === row
    ? line.with(column, { text: `${a} ${division ? '÷' : '×'} ${b}`, category }) : line) }
}

export function arithmeticMosaics(type: string, rng: Rng, count: number, range?: NumberRange): ProductMosaic[] {
  const division = type === DIVISION_MOSAIC
  const candidates = division ? multiplicationTableProducts.map(({ left, right, total }) => ({ left: total, right, total: left }))
    : multiplicationTableProducts
  const calculations = candidates.filter(({ left, right, total }) => valuesInRange(range, [left, right], [total]))
  const totals = [...new Set(calculations.map(({ total }) => total))].sort((a, b) => a - b)
  if (totals.length < 4) return []
  const byRange = division || range
  return shuffle<{ name: string; pixels: readonly string[] }>(rng, division ? divisionMosaicPatterns : motifs).slice(0, count).map(({ name, pixels }) => {
    const low = byRange ? totals[Math.floor(totals.length / 4)]! : pick(rng, [20, 25, 30, 35])
    const middle = byRange ? totals[Math.floor(totals.length / 2) - 1]! : pick(rng, [45, 50, 55])
    const high = byRange ? totals[Math.floor(totals.length * .75) - 1]! : pick(rng, [65, 75, 85, 95])
    const rules = [`De ${low} à ${middle}`, `De ${middle + 1} à ${high}`, `Plus grand que ${high}`]
    const legend = shuffle(rng, palette).slice(0, 3).map((entry, i) => ({ ...entry, rule: rules[i]! }))
    const pools = [0, 1, 2, 3].map(category => calculations.filter(({ total }) =>
      productCategory(total, low, middle, high) === category))
    const values = Array.from({ length: SIZE }, (_, y) => Array.from({ length: SIZE }, (_, x) => {
      const pixel = pixels[y - EDGE]?.[x - EDGE]
      const up = pixels[y - EDGE - 1]?.[x - EDGE]
      const beside = pixels[y - EDGE]?.[x - EDGE - 1]
      const category = pixel === 'o' ? 3 : pixel === 'x' ? up === 'x' || beside === 'x' ? 2 : 1 : 0
      const { left, right } = pick(rng, pools[category]!)
      return { text: `${left} ${division ? '÷' : '×'} ${right}`, category }
    }))
    return { name, low, middle, high, legend, values }
  })
}
