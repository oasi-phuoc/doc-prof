import { displayVocabLabel } from '@/francais/display-vocab-label'
import { PHRASE_WORD_READINGS } from './phrase-word-readings'
import { LECTURE_WORD_ITEMS, type LectureWordItem } from './lecture-word-items'
import { LECTURE_WORD_ITEMS_EXTRA, OTHER_WORD_READINGS } from './lecture-word-items-extra'

/** Seuls les mots destinés aux exercices entrent dans les tirages. Les autres
 * restent analysables dans les phrases, les exemples et les anciens documents. */
export const READING_WORDS = [...LECTURE_WORD_ITEMS, ...LECTURE_WORD_ITEMS_EXTRA]

export type ReadingGroup = { spelling: string; sound: string; start: number; syllable: number }
export type WordReading = { item: LectureWordItem; groups: ReadingGroup[]; parts: string[] }

function key(raw: string) {
  return displayVocabLabel(raw).normalize('NFC').replaceAll("'", '’').toLocaleLowerCase('fr')
}

const byWord = new Map<string, LectureWordItem>()
for (const item of [...PHRASE_WORD_READINGS, ...READING_WORDS, ...OTHER_WORD_READINGS]) byWord.set(key(item.label), item)
const readings = new WeakMap<LectureWordItem, WordReading>()

export function wordReading(word: string): WordReading | undefined {
  const item = byWord.get(key(word))
  if (!item) return
  const cached = readings.get(item)
  if (cached) return cached
  const groups: ReadingGroup[] = []
  const parts = ['']
  let start = 0, phone = 0
  for (const token of item.groups.split(' ')) {
    if (token === '.') {
      parts.push('')
      continue
    }
    const silent = token.startsWith('-')
    const spelling = token.replace(/^-/, '').replace('_', ' ')
    const sound = silent ? '' : item.phonemes[phone++]!
    const syllable = parts.length - 1
    groups.push({ spelling, sound, start, syllable })
    parts[syllable] += spelling
    start += spelling.length
  }
  const reading = { item, groups, parts }
  readings.set(item, reading)
  return reading
}

/** Conventions des leçons. Le détail /o/–/ɔ/ et /ə/–/ø/–/œ/ reste dans la banque. */
export function acceptedSounds(sound: string): readonly string[] {
  switch (sound) {
    case '/ə/': return ['/ə/', '/ø/', '/œ/', '/œl/']
    case '/o/': return ['/o/', '/ɔ/']
    case '/k/': return ['/k/', '/ks/']
    case '/s/': return ['/s/', '/ks/', '/ts/']
    case '/g/': return ['/g/', '/gz/']
    case '/z/': return ['/z/', '/gz/', '/dz/']
    case '/i/': return ['/i/', '/ij/', '/ti/']
    case '/j/': return ['/j/', '/ij/', '/ɛj/', '/ju/']
    case '/l/': return ['/l/', '/œl/']
    case '/u/': return ['/u/', '/ju/']
    case '/d/': return ['/d/', '/dz/', '/dʒ/']
    case '/t/': return ['/t/', '/ts/', '/tʃ/', '/ti/']
    case '/ʃ/': return ['/ʃ/', '/tʃ/']
    case '/ʒ/': return ['/ʒ/', '/dʒ/']
    default: return [sound]
  }
}

/** Vérifie la graphie à l'endroit précis où le son est prononcé. */
export function groupMatches(group: ReadingGroup, graphemes: readonly string[], sound?: string) {
  const { spelling, sound: heard } = group
  if (spelling === 'h' && !heard) return graphemes.includes('h')
  if (!heard || (sound && !acceptedSounds(sound).includes(heard))) return false
  if (spelling === 'y' && sound === '/i/' && heard !== '/i/') return false
  if (graphemes.includes('ill') && spelling === 'll') return heard === '/j/'
  if (graphemes.includes('oi') && spelling === 'oî') return true
  if (graphemes.includes('g') && (spelling === 'gu' || spelling === 'ge')) return true
  if (spelling === 'th' && graphemes.includes('t')) return true
  if (spelling === 'wh' && graphemes.includes('w')) return true
  if (spelling === 'll' && heard === '/j/') return false
  if (spelling.length === 2 && spelling[0] === spelling[1] && graphemes.includes(spelling[0]!)) {
    return spelling !== 'oo' && spelling !== 'ee'
  }
  return graphemes.includes(spelling)
}
