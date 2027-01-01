// Point d’entrée commun aux activités écrites du générateur et de Figaro.
import { a1Readings } from './lectures/a1/index'

export { plannedIllustrations } from './lectures/a1/index'
export { readingBank, readingFormats, questionsOf, type formats } from './lectures/bank'
export { writingBank, writingVersion, type Ecrit } from './ecriture/bank'

export function hasA1Reading(unit: string) {
  return Object.hasOwn(a1Readings, unit)
}
