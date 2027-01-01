import { fleReadings } from './load'

type Source = typeof import('../fle/documents/lectures/catalogue')
export const lecturesPour: Source['lecturesPour'] = unit => fleReadings.read().lecturesPour(unit)
