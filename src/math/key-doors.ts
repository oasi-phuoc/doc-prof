import { shuffle, type Rng } from './rng'

export const MIN_KEYS = 4
export const MAX_KEYS = 20
export const MAX_DECOY_DOORS = 8

export type KeyDoorSettings = {
  keyCount?: number
  doorCount?: number
  doorDecoyCount?: number
}

export type KeyDoorPuzzle = {
  kind: 'keys'
  doors: number[]
  keys: { text: string; result: number }[]
}

export function keyDoorCounts(settings: KeyDoorSettings) {
  const bound = (value: number | undefined, fallback: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Number.isFinite(value) ? Math.trunc(value!) : fallback))
  const keys = bound(settings.keyCount, 10, MIN_KEYS, MAX_KEYS)
  return {
    keys,
    doors: bound(settings.doorCount, 5, 1, keys),
    decoys: bound(settings.doorDecoyCount, 3, 0, MAX_DECOY_DOORS),
  }
}

export function keyDoorInstruction(decoys: number) {
  return 'Calculez le résultat sur chaque clé. Reliez chaque clé à la porte qui porte ce nombre.' +
    (decoys ? ' Certaines portes n’ont pas de clé.' : '')
}

export function keyDoorPuzzle(rng: Rng, settings: KeyDoorSettings, previous?: KeyDoorPuzzle): KeyDoorPuzzle {
  const counts = keyDoorCounts(settings)
  const previousResults = new Set(previous?.keys.map(({ result }) => result))
  const previousDoors = previous?.doors ?? []
  const matching = previousDoors.filter(value => previousResults.has(value)).slice(0, counts.doors)
  const decoys = previousDoors.filter(value => !previousResults.has(value)).slice(0, counts.decoys)
  if (previous && previous.keys.length === counts.keys && previous.doors.length === counts.doors + counts.decoys &&
    matching.length === counts.doors && decoys.length === counts.decoys &&
    previous.keys.every(({ text, result }) => text.includes('−') && matching.includes(result))) return previous

  const reserved = new Set([...matching, ...decoys])
  const available = shuffle(rng, Array.from({ length: 90 }, (_, i) => i + 10).filter(value => !reserved.has(value)))
  matching.push(...available.splice(0, counts.doors - matching.length))
  decoys.push(...available.slice(0, counts.decoys - decoys.length))

  const targets = shuffle(rng, Array.from({ length: counts.keys }, (_, i) => matching[i % matching.length]!))
  const usedKeys = new Set<string>()
  const keys = targets.map(result => {
    const saved = previous?.keys.find(entry => entry.result === result && entry.text.includes('−') && !usedKeys.has(entry.text))
    if (saved) {
      usedKeys.add(saved.text)
      return saved
    }
    const offsets = shuffle(rng, Array.from({ length: MAX_KEYS }, (_, i) => i + 1))
    const offset = offsets.find(value => !usedKeys.has(`${result + value} − ${value}`))!
    const key = { result, text: `${result + offset} − ${offset}` }
    usedKeys.add(key.text)
    return key
  })
  return { kind: 'keys', doors: shuffle(rng, [...matching, ...decoys]), keys }
}

export function keyDoorAnswer(puzzle: KeyDoorPuzzle) {
  return puzzle.keys.map(({ result }) => puzzle.doors.includes(result) ? result : '—').join(', ')
}
