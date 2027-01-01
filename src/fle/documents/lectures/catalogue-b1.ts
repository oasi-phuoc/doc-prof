import type { Support } from './support'
import { lecturesB1l01 } from './fle-b1-l01'
import { lecturesB1l03 } from './fle-b1-l03'
import { lecturesB1l02 } from './fle-b1-l02'
import { lecturesB1l05 } from './fle-b1-l05'
import { lecturesB1l04 } from './fle-b1-l04'
import { lecturesB1l07 } from './fle-b1-l07'

// Le catalogue transversal B1 reste disponible avant les compléments de chaque leçon.
export const supplements:Record<string,Support[]> = {
  'fle-b1-l01': lecturesB1l01,
  'fle-b1-l03': lecturesB1l03,
  'fle-b1-l02': lecturesB1l02,
  'fle-b1-l05': lecturesB1l05,
  'fle-b1-l04': lecturesB1l04,
  'fle-b1-l07': lecturesB1l07,
}
