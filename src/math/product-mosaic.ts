import { multiplicationTableProducts } from './difficulty'
import { pick, shuffle, type Rng } from './rng'

export const PRODUCT_MOSAIC = 'multiplication-produits-motifs'

const SIZE = 15
const EDGE = 2

// Le fond, la silhouette et ses détails correspondent aux trois classes de produits.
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
  high: number
  legend: { name: string; color: string; rule: string }[]
  values: { text: string; category: number }[][]
}

export function productCategory(total: number, low: number, high: number): number {
  return total < low ? 0 : total > high ? 2 : 1
}

export function productMosaics(rng: Rng, count: number): ProductMosaic[] {
  return shuffle(rng, motifs).slice(0, count).map(({ name, pixels }) => {
    const low = pick(rng, [20, 25, 30, 35])
    const high = pick(rng, [65, 75, 85, 95])
    const rules = [`Plus petit que ${low}`, `De ${low} à ${high}, bornes incluses`, `Plus grand que ${high}`]
    const legend = shuffle(rng, palette).slice(0, 3).map((entry, i) => ({ ...entry, rule: rules[i]! }))
    const pools = [0, 1, 2].map(category => multiplicationTableProducts.filter(({ total }) =>
      productCategory(total, low, high) === category))
    const values = Array.from({ length: SIZE }, (_, y) => Array.from({ length: SIZE }, (_, x) => {
      const pixel = pixels[y - EDGE]?.[x - EDGE]
      const category = pixel === 'x' ? 1 : pixel === 'o' ? 2 : 0
      const { left, right } = pick(rng, pools[category]!)
      return { text: `${left} × ${right}`, category }
    }))
    return { name, low, high, legend, values }
  })
}
