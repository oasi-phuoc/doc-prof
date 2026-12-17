import type { MathItem } from '@/math/types'
import { resolveGameImageSrc } from '@/jeux/image-resolve'
import type { SoutienVowelBank } from './banks'
import { SOUND_MEMO_KIND } from './kinds'
import { SOUND_MEMO_EXAMPLES } from './sound-memo-examples'

type SoundMemoRow = {
  left: string
  right: string
  focus: 'left' | 'right'
  word: string
  wordStart: number
  imageSrc?: string
}

export type SoundMemo = {
  sound: string
  spelling: string
  otherSpellings: string[]
  reading: string[]
  rows: SoundMemoRow[]
  note?: string
  spellingCombinations: boolean
}

const rightHandSounds = new Set(['a', 'o', 'i', 'u', 'e', 'y', 'ou', 'oi', 'an', 'in', 'on', 'au', 'x-ks', 'x-gz'])

const notes: Readonly<Partial<Record<string, string>>> = {
  e: 'Dans cheval, e représente [ə]. Dans feu, eu représente [ø]. Dans sœur, œu représente [œ].',
  y: 'Dans « pyramide », le y se lit [i]. Dans « crayon », il se lit [j], comme « ill » dans « fille ».',
  h: 'La lettre h reste silencieuse dans ces mots.',
  'c-k': 'Dans ces mots, c donne le son [k].',
  'c-s': 'Devant e ou i, c donne le son [s]. La cédille permet aussi de lire [s] devant o, a ou u.',
  'g-g': 'Dans guitare, le u aide le g à garder le son [g] devant i.',
  'g-j': 'Dans pigeon, le e aide le g à garder le son [ʒ] devant o.',
  q: 'Dans ces mots, les lettres qu donnent le son [k].',
  's-z': 'Entre deux voyelles, s donne souvent le son [z].',
  'x-ks': 'Dans ces exemples, x se lit [ks], comme dans taxi.',
  'x-gz': 'Dans ces exemples, x se lit [gz], comme dans examen.',
  ill: 'On entend [j] dans fille et soleil. Deux groupes de lettres peuvent écrire le même son.',
}

export function soundMemoBatch(bank: SoutienVowelBank): {
  items: MathItem[]
  instruction: string
  preferredColumns: 1
  bankQuestionCap: 1
} {
  const rows = (SOUND_MEMO_EXAMPLES[bank.id] ?? []).map<SoundMemoRow>(([left, right, word]) => ({
    left, right, word,
    focus: rightHandSounds.has(bank.id) || bank.id === 'ill' && left !== 'ill' ? 'right' : 'left',
    wordStart: word.indexOf(left + right),
    imageSrc: resolveGameImageSrc(word),
  }))
  const spelling = bank.letterLower
  const otherSpellings = [...new Set(rows.map(row => row[row.focus]).filter(part => part !== spelling))]
  const sound = bank.id === 'h' ? 'Lettre H' : bank.id === 'e' ? '[ə] · [ø] · [œ]' : bank.sound.replace(/^\/(.+)\/$/u, '[$1]')
  const soundMemo: SoundMemo = {
    sound,
    spelling,
    otherSpellings,
    reading: [...new Set(rows.map(({ left, right }) => left + right))],
    rows,
    note: notes[bank.id],
    spellingCombinations: bank.id === 'h' || bank.id.startsWith('x-') || bank.id === 'ill',
  }
  return {
    instruction: SOUND_MEMO_KIND.instruction,
    preferredColumns: 1,
    bankQuestionCap: 1,
    items: [{ layout: 'theory', soundMemo, noPoints: true, hideItemNumber: true, answer: '' }],
  }
}
