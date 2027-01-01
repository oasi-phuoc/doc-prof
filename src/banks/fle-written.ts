import { fleWritten } from './load'

type Source = typeof import('../fle/ecrits')
export const plannedIllustrations: Source['plannedIllustrations'] = unit => fleWritten.read().plannedIllustrations(unit)
export const hasA1Reading: Source['hasA1Reading'] = unit => fleWritten.read().hasA1Reading(unit)
export const readingBank: Source['readingBank'] = unit => fleWritten.read().readingBank(unit)
export const readingFormats: Source['readingFormats'] = unit => fleWritten.read().readingFormats(unit)
export const questionsOf: Source['questionsOf'] = (...args) => fleWritten.read().questionsOf(...args)
export const writingBank: Source['writingBank'] = unit => fleWritten.read().writingBank(unit)
export const writingVersion: Source['writingVersion'] = unit => fleWritten.read().writingVersion(unit)
