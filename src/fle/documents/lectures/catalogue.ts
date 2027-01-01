import { supplements as a1 } from './catalogue-a1'
import { supplements as a2 } from './catalogue-a2'
import { supplements as b1 } from './catalogue-b1'
import { documents, readingLevel } from './support'

// Le développement et les contrôles éditoriaux utilisent les trois niveaux.
const catalogue = { 'fle-a1': a1, 'fle-a2': a2, 'fle-b1': b1 }

export function lecturesPour(unit:string) {
  return documents(unit, catalogue[readingLevel(unit)][unit] ?? [])
}
