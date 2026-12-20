import banks from '../dossier/banques.json'
import voice from './voix.json'
import { audioMot } from './voix'

type Entry = { code: string, word: string, audio?: string }
const lists = new Map<string, Entry[]>(Object.entries(banks))
const announcements = new Map<string, { text: string, src: string }>(Object.entries(voice.annonces))

// Le code court est permanent dans son sous-thème. Le QR imprimé reste
// utilisable quand l'ordre du lexique ou une prise de voix change.
export function audioSelection(unit: string, words: { word: string }[]) {
  const entries = lists.get(unit)
  if (!entries) return
  const codes = new Map(entries.map(w => [w.word, w.code]))
  const selected = words.flatMap(w => codes.get(w.word) ?? [])
  if (!selected.length) return
  return unit + '.' + selected.join('')
}

export function audioGroup(selection: string) {
  const [unit, codes, extra] = selection.split('.')
  const entries = lists.get(unit)
  const header = announcements.get(unit)
  if (!entries || !header || !codes || extra != null || new Set(codes).size !== codes.length) return
  const tracks = [voice.annonces.intro.src, header.src]
  const labels: string[] = []
  for (const code of codes) {
    const entry = entries.find(e => e.code === code)
    if (!entry) return
    const src = audioMot(entry.word, entry.audio)
    if (!src) return
    labels.push(entry.word)
    tracks.push(src)
  }
  return { title: header.text, tracks, labels }
}

export function groupUrl(selection: string) {
  return '/?lexique=' + encodeURIComponent(selection)
}
