import { soutien } from './load'
type Source = typeof import('@/francais/soutien/phrases-data')
export * from '@/francais/soutien/phrase-filters'
export const soutienPhrasesFor: Source['soutienPhrasesFor'] = (...args) => soutien.read().soutienPhrasesFor(...args)
export const soutienPhrasesCommon: Source['soutienPhrasesCommon'] = (...args) => soutien.read().soutienPhrasesCommon(...args)
export const soutienPhrasesForSonOrAll: Source['soutienPhrasesForSonOrAll'] = (...args) => soutien.read().soutienPhrasesForSonOrAll(...args)
export const soutienAllFlatPhrases: Source['soutienAllFlatPhrases'] = (...args) => soutien.read().soutienAllFlatPhrases(...args)
export const soutienPhrasesType9And12: Source['soutienPhrasesType9And12'] = (...args) => soutien.read().soutienPhrasesType9And12(...args)
export const soutienPhrasesGrouped: Source['soutienPhrasesGrouped'] = (...args) => soutien.read().soutienPhrasesGrouped(...args)
export const soutienPhraseBankIds: Source['soutienPhraseBankIds'] = (...args) => soutien.read().soutienPhraseBankIds(...args)
export const serializeSonFile: Source['serializeSonFile'] = (...args) => soutien.read().serializeSonFile(...args)
export const serializeGroupedPhrases: Source['serializeGroupedPhrases'] = (...args) => soutien.read().serializeGroupedPhrases(...args)
