import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const FRENCH_NUMBER_THEORY = 'math-theorie-nombres-francais'
export const CONNECT_NUMBERS = 'nombres-compter-jusqua-100'
export const CONNECT_INSTRUCTION = 'Commence au plus petit nombre. Relie les points dans l’ordre, sans sauter de nombre. Relie le dernier point au premier point.'
export type NumberDrawing = { id: string; name: string; outline: number[][]; first: number; last: number }

const drawings = [
  ['Poisson', 1, 24, '13,50 4,25 28,38 37,24 61,20 80,28 94,49 77,68 56,76 35,68 28,59 4,76'],
  ['Maison', 1, 26, '13,48 50,10 88,48 80,48 80,88 57,88 57,67 43,67 43,88 20,88 20,48'],
  ['Bateau', 1, 30, '8,67 31,67 45,16 45,66 54,66 54,28 74,66 92,66 78,85 24,85'],
  ['Fusée', 6, 31, '50,8 65,24 70,51 84,72 67,72 59,89 41,89 33,72 16,72 30,51 35,24'],
  ['Cœur', 10, 35, '50,87 19,57 9,40 11,26 20,15 36,14 50,25 64,14 80,15 89,26 91,40 81,57'],
  ['Sapin', 14, 40, '50,5 72,31 63,31 83,50 73,50 93,73 58,73 58,94 42,94 42,73 7,73 27,50 17,50 37,31 28,31'],
  ['Champignon', 15, 42, '13,56 18,37 30,21 44,13 59,13 73,20 86,37 89,56 60,62 65,84 35,84 40,62'],
  ['Chat', 18, 45, '16,43 20,11 40,28 60,28 80,11 84,43 89,56 82,72 68,82 50,85 32,82 18,72 11,56'],
  ['Pomme', 20, 47, '47,27 34,19 20,22 12,35 12,53 24,77 37,86 51,82 64,87 78,78 88,55 88,38 80,25 67,23 52,29 50,7 43,9'],
  ['Tasse', 22, 50, '18,24 64,24 64,34 80,31 91,38 92,55 82,66 66,68 60,81 31,84 23,76'],
  ['Clé', 24, 52, '36,24 47,29 54,38 93,38 93,60 82,60 82,51 74,51 74,60 54,60 45,72 31,76 16,71 7,60 7,42 16,29'],
  ['Botte', 26, 55, '22,13 52,13 52,57 64,63 89,66 93,73 93,86 20,86 16,77'],
  ['Étoile', 29, 58, '50,7 60,38 92,38 66,57 76,88 50,69 24,88 34,57 8,38 40,38'],
  ['Feuille', 31, 60, '16,82 28,65 17,55 19,42 30,30 49,24 67,17 88,12 82,35 75,55 60,70 46,73 34,71 22,87'],
  ['Montgolfière', 34, 63, '50,8 69,10 82,22 88,35 83,50 70,65 60,74 59,90 41,90 40,74 30,65 17,50 12,35 18,22 31,10'],
  ['Tortue', 36, 66, '11,57 20,40 35,27 58,25 74,33 81,43 91,43 97,54 90,66 73,65 76,79 66,86 51,72 35,74 26,86 16,81 20,68 5,64'],
  ['Papillon', 39, 69, '46,33 37,20 21,13 9,18 7,32 17,46 27,55 15,65 18,79 30,84 43,73 50,87 57,73 70,84 82,79 85,65 73,55 83,46 93,32 91,18 79,13 63,20 54,33'],
  ['Parapluie', 41, 71, '7,55 14,33 28,18 46,13 50,6 54,13 72,18 86,33 93,55 80,49 65,55 54,49 54,83 50,91 40,94 32,90 29,83 35,81 40,88 46,85 46,49 35,55 20,49'],
  ['Cerf-volant', 43, 74, '49,8 88,37 55,72 49,72 41,83 53,89 46,97 41,94 46,90 34,84 44,70 12,37'],
  ['Oiseau', 46, 78, '12,63 27,52 35,42 40,15 51,26 60,47 72,43 81,31 89,33 97,42 88,48 85,60 74,73 55,79 37,76 19,81 5,78'],
  ['Couronne', 50, 82, '12,25 32,51 50,14 68,51 88,25 82,82 18,82'],
  ['Arrosoir', 53, 86, '34,31 61,31 67,45 77,30 87,20 94,26 90,35 69,56 64,82 30,82 26,63 15,63 7,53 7,39 17,29 27,29'],
  ['Guitare', 57, 90, '15,63 24,51 34,45 40,48 48,39 57,40 79,17 81,8 92,5 97,12 95,22 86,24 64,47 66,57 58,61 55,72 43,87 30,93 18,91 10,83 9,72'],
  ['Locomotive', 60, 95, '9,61 18,61 18,36 24,36 24,26 37,26 37,36 57,36 57,17 82,17 82,62 91,62 91,76 78,76 75,86 65,89 56,84 52,76 40,76 38,85 28,90 18,84 15,76 8,76'],
  ['Escargot', 64, 100, '8,77 20,66 24,40 35,20 51,14 65,20 76,36 76,55 70,65 82,59 88,42 93,42 91,58 96,67 96,79 87,85 11,85'],
] as const

export const NUMBER_DRAWING_COUNT = drawings.length

export function numberDrawingItems(count: number, rng: Rng): MathItem[] {
  const indexes = drawings.map((_, index) => index)
  return (count < drawings.length ? shuffle(rng, indexes).slice(0, count).sort((a, b) => a - b) : indexes)
    .map(index => {
      const [name, baseline, end, points] = drawings[index]!
      const span = end - baseline
      const first = int(rng, Math.max(1, baseline - 5), Math.min(100 - span, baseline + 6))
      const last = first + span
      const mirrored = rng() < .5
      const outline = points.split(' ').map(point => {
        const [x, y] = point.split(',').map(Number) as [number, number]
        return [mirrored ? 100 - x : x, y]
      })
      const start = int(rng, 0, outline.length - 1)
      return {
        layout: 'text',
        prompt: `Relie les points de ${first} à ${last}. Puis relie ${last} à ${first}.`,
        answer: name,
        numberDrawing: { id: String(index), name, first, last, outline: [...outline.slice(start), ...outline.slice(0, start)] },
      }
    })
}
