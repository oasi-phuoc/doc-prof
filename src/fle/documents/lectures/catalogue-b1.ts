import type { Support } from './support'
import { lecturesB1l01 } from './fle-b1-l01'
import { lecturesB1l03 } from './fle-b1-l03'
import { lecturesB1l02 } from './fle-b1-l02'
import { lecturesB1l05 } from './fle-b1-l05'
import { lecturesB1l04 } from './fle-b1-l04'
import { lecturesB1l07 } from './fle-b1-l07'
import { lecturesB1l06 } from './fle-b1-l06'
import { lecturesB1l09 } from './fle-b1-l09'
import { lecturesB1l08 } from './fle-b1-l08'
import { lecturesB1l11 } from './fle-b1-l11'
import { lecturesB1l10 } from './fle-b1-l10'
import { lecturesB1l13 } from './fle-b1-l13'
import { lecturesB1l12 } from './fle-b1-l12'
import { lecturesB1l15 } from './fle-b1-l15'
import { lecturesB1l14 } from './fle-b1-l14'

// Le catalogue transversal B1 reste disponible avant les compléments de chaque leçon.
export const supplements:Record<string,Support[]> = {
  'fle-b1-l01': lecturesB1l01,
  'fle-b1-l03': lecturesB1l03,
  'fle-b1-l02': lecturesB1l02,
  'fle-b1-l05': lecturesB1l05,
  'fle-b1-l04': lecturesB1l04,
  'fle-b1-l07': lecturesB1l07,
  'fle-b1-l06': lecturesB1l06,
  'fle-b1-l09': lecturesB1l09,
  'fle-b1-l08': lecturesB1l08,
  'fle-b1-l11': lecturesB1l11,
  'fle-b1-l10': lecturesB1l10,
  'fle-b1-l13': lecturesB1l13,
  'fle-b1-l12': lecturesB1l12,
  'fle-b1-l15': lecturesB1l15,
  'fle-b1-l14': lecturesB1l14,
}
