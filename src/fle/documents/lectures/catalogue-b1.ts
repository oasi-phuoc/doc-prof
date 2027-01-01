import type { Support } from './support'
import { lecturesB1l01 } from './fle-b1-l01'
import { lecturesB1l03 } from './fle-b1-l03'

// Le catalogue transversal B1 reste disponible avant les compléments de chaque leçon.
export const supplements:Record<string,Support[]> = {
  'fle-b1-l01': lecturesB1l01,
  'fle-b1-l03': lecturesB1l03,
}
