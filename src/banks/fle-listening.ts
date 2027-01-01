import { fleListening } from './load'

type Source = typeof import('../fle/co/banque')
export const recordedScript: Source['recordedScript'] = src => fleListening.read().recordedScript(src)
export const supportsFor: Source['supportsFor'] = unit => fleListening.read().supportsFor(unit)
export const supportCO: Source['supportCO'] = (...args) => fleListening.read().supportCO(...args)
