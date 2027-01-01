import { documents, readingLevel } from '@/fle/documents/lectures/support'
import { fleReadings } from './load'

type Source = typeof import('../fle/documents/lectures/catalogue')
export const lecturesPour: Source['lecturesPour'] = unit => {
  const { supplements } = fleReadings[readingLevel(unit)].read()
  return documents(unit, supplements[unit] ?? [])
}
