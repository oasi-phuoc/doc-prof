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
  rows: SoundMemoRow[]
}

const rightHandSounds = new Set(['a', 'o', 'i', 'u', 'e', 'y', 'ou', 'oi', 'an', 'in', 'on', 'au', 'x-ks', 'x-gz'])

// Le son /gz/ a peu de mots enregistrés. Ces exemples restent réservés au mémo.
function memoIllustration(word: string) {
  if (word === 'Xavier') return resolveGameImageSrc('garçon')
  if (word === 'examiner') return '/lib/images/societe/theorie/scene-consultation.webp'
  if (word === 'exotique') return resolveGameImageSrc('ananas')
  if (word === 'exact' || word === 'inexact') {
    const exact = word === 'exact'
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60">
      <text x="60" y="27" text-anchor="middle" font-family="sans-serif" font-size="25">2 + 2 = ${exact ? 4 : 5}</text>
      <path fill="none" stroke="${exact ? '#137449' : '#ab283b'}" stroke-linecap="round" stroke-width="5"
        d="${exact ? 'M48 44l8 8 16-16' : 'M52 36l16 16m-16 0 16-16'}"/>
    </svg>`
    return 'data:image/svg+xml,' + encodeURIComponent(svg)
  }
  return resolveGameImageSrc(word)
}

export function soundMemoBatch(bank: SoutienVowelBank): {
  items: MathItem[]
  instruction: string
  preferredColumns: 1
  bankQuestionCap: 1
} {
  const rows = (SOUND_MEMO_EXAMPLES[bank.id] ?? []).map<SoundMemoRow>(([left, right, word]) => ({
    left, right, word,
    focus: rightHandSounds.has(bank.id) && left !== 'X' || bank.id === 'ill' && left !== 'ill' ? 'right' : 'left',
    wordStart: word.indexOf(left + right),
    imageSrc: memoIllustration(word),
  }))
  const spelling = bank.letterLower
  const otherSpellings = [...new Set(rows.map(row => row[row.focus]).filter(part => part.toLowerCase() !== spelling))]
  const sound = bank.id === 'h' ? 'Lettre H' : bank.id === 'e' ? '[ə] · [ø] · [œ]' : bank.sound.replace(/^\/(.+)\/$/u, '[$1]')
  const soundMemo: SoundMemo = {
    sound,
    spelling,
    otherSpellings,
    rows,
  }
  return {
    instruction: SOUND_MEMO_KIND.instruction,
    preferredColumns: 1,
    bankQuestionCap: 1,
    items: [{ layout: 'theory', soundMemo, noPoints: true, hideItemNumber: true, answer: '' }],
  }
}
