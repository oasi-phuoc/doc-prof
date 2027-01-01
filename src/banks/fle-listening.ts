import { readingLevel } from '@/fle/documents/lectures/support'
import { fleListening } from './load'

type Source = typeof import('../fle/co/banque')
const bankFor = (unit: string) => fleListening[readingLevel(unit)].read().default

// Une fiche mixte peut utiliser les enregistrements de plusieurs niveaux.
export const recordedScript: Source['recordedScript'] = src => {
  for (const bank of Object.values(fleListening)) {
    if (!bank.ready()) continue
    const script = bank.read().default.recordedScript(src)
    if (script) return script
  }
}
export const supportsFor: Source['supportsFor'] = unit => bankFor(unit).supportsFor(unit)
export const supportCO: Source['supportCO'] = (unit, index) => bankFor(unit).supportCO(unit, index)
