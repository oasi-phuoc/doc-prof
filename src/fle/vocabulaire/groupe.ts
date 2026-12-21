import titles from '../dossier/titres-ecoutes.json'
import banks from '../dossier/banques.json'
import voice from './provisoires.json'
import { libelleMot } from './articles'
import { audioMot } from './voix'

type Entry = { code: string, word: string, audio?: string }
const lists = new Map<string, Entry[]>(Object.entries(banks))
const announcements = new Map<string, { text: string, src: string }>(Object.entries(voice.annonces))

const bySource = new Map(Object.entries(titles))
const byCode = new Map(Object.entries(titles).map(([src,t]) => [t.code, { ...t, src }]))
export function comprehension(src: string) {
  const item = bySource.get(src)
  if (!item) throw new Error('Titre de compréhension orale manquant · ' + src)
  return item
}

const bell = '/lib/audio/tcf/consignes/bip-d-annonce.mp3'
export const oralPauses = 2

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
  const oral = byCode.get(selection)
  if (oral) {
    const { title, src, code } = oral
    const announcementsCO = announcements.get('co')
    const name = announcements.get(code)
    const tracks = [
      ...(announcementsCO ? [announcementsCO.src] : []),
      ...(name?.text === title ? [name.src] : []),
      '/lib/audio/tcm-csc/denise/ecoute-1.mp3', bell, src,
      '/lib/audio/tcm-csc/denise/ecoute-2.mp3', bell, src,
    ]
    return { subject: 'Compréhension orale', title, tracks, labels: [] as string[], oral: true }
  }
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
    labels.push(libelleMot(entry.word))
    tracks.push(src)
  }
  return { subject: 'Vocabulaire', title: header.text, tracks, labels, oral: false }
}

export function groupUrl(selection: string) {
  return '/?audio-fle=' + encodeURIComponent(selection)
}
