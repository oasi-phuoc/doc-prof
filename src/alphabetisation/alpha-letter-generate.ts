/** Générateurs Alphabétisation — leçons lettre / son (hors délégation Soutien FR). */
import type { MathItem } from '@/math/types'

export type AlphaBatch = {
  items: MathItem[]
  instruction: string
  preferredColumns?: number
  bankQuestionCap?: number
}

import { displayVocabLabel } from '@/francais/display-vocab-label'
import { genKind } from '@/francais/soutien/gen-kind'
import {
  buildSyllableReadingList,
  letterGrid,
  syllableBlockRows,
} from '@/francais/soutien/gen-kind-helpers'
import type { SoutienGenerateOptions } from '@/francais/soutien/generate-options'
import { introductoryWords } from '@/francais/soutien/type1-words'
import type { SoutienVowelBank } from '@/francais/soutien/banks'
import { soutienAudioFor } from '@/francais/soutien/audio'
import { addAudioOrderSeries, defaultAudioOrderCapacity } from '@/francais/soutien/audio-order'
import { syllabifyFr } from '@/francais/soutien/syllabify-fr'
import { lessonSyllableHits, lessonWordsForText } from '@/francais/soutien/phoneme'
import { pick, shuffle, type Rng } from '@/math/rng'
import type { Difficulty } from '@/math/types'
import type { AlphaLetterKindId } from './letter-kinds'

function soulignerWords(
  bank: SoutienVowelBank,
  rng: Rng,
  count: number,
  upper: boolean,
  fromVocabulary?: readonly string[],
): AlphaBatch {
  // Réinvestir les cartes de la fiche, puis compléter si on demande plus de mots.
  const familiar = fromVocabulary ?? introductoryWords(bank, rng, 12)
  const normalize = (word: string) => displayVocabLabel(word).toLocaleLowerCase('fr-FR')
  const selected = new Set(shuffle(rng, familiar.map(normalize)))
  const extra = [...new Set(lessonWordsForText(bank).map(normalize))].filter(word => !selected.has(word))
  const pool = [...selected]
  if (count > pool.length) pool.push(...shuffle(rng, extra).slice(0, count - pool.length))
  const letter = upper ? bank.letterUpper : bank.letterLower
  const words = pool.slice(0, count).map(word => upper ? word.toLocaleUpperCase('fr-FR') : word)
  const instruction = bank.id === 'e'
    ? upper ? 'Soulignez E, EU, Œ ou ŒU quand vous entendez le son E.'
      : 'Soulignez e, eu, œ ou œu quand vous entendez le son E.'
    : `Soulignez la lettre ${letter} dans les mots.`
  return {
    instruction,
    preferredColumns: 1,
    bankQuestionCap: selected.size + extra.length,
    items: [
      {
        layout: 'mark-letter',
        markLetterWords: words,
        themeSound: bank.sound,
        themeGraphemes: [...bank.graphemes],
        answer: words.join(' · '),
      },
    ],
  }
}

/** Syllabes CV / VC sans son complexe (an, am, en, on…). */
function isSimpleCvVcSyllable(s: string): boolean {
  const lo = s.toLocaleLowerCase('fr-FR')
  if (lo.length !== 2) return false
  if (/^(an|am|en|em|in|im|on|om|un|um|ain|ein|oin)$/i.test(lo)) return false
  return (
    /^[bcdfghjklmnpqrstvwxz][aeiouyàâäéèêëïîôöùûü]$/i.test(lo) ||
    /^[aeiouyàâäéèêëïîôöùûü][bcdfghjklmpqrstvwxz]$/i.test(lo)
  )
}

const SIMPLE_CONS = ['b', 'c', 'd', 'f', 'g', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'z'] as const
const SIMPLE_VOWELS = ['a', 'e', 'i', 'o', 'u', 'y'] as const

/** Mélange déterministe CV + VC (moitié / moitié) sans nasales. */
function buildSimpleCvVcList(rng: Rng, bank: SoutienVowelBank, total: number): string[] {
  const half = Math.ceil(total / 2)
  const seen = new Set<string>()
  const cv: string[] = []
  const vc: string[] = []
  const tryAdd = (bucket: string[], value: string): boolean => {
    if (seen.has(value) || !isSimpleCvVcSyllable(value)) return false
    seen.add(value)
    bucket.push(value)
    return true
  }
  const isVowelLesson = /^[aeiouy]$/.test(bank.id)
  const vowels = isVowelLesson ? [bank.letterLower] : [...SIMPLE_VOWELS]
  const cons =
    !isVowelLesson && bank.letterLower.length === 1 && (SIMPLE_CONS as readonly string[]).includes(bank.letterLower)
      ? [bank.letterLower]
      : [...SIMPLE_CONS]
  const safeVcCons = cons.filter((c) => !/[nm]/i.test(c))
  const vcCons = safeVcCons.length > 0 ? safeVcCons : [...SIMPLE_CONS.filter((c) => !/[nm]/i.test(c))]
  let guard = 0
  while (cv.length < half && guard < half * 60) {
    guard += 1
    tryAdd(cv, `${pick(rng, cons)}${pick(rng, vowels)}`)
  }
  guard = 0
  while (vc.length < total - half && guard < half * 60) {
    guard += 1
    tryAdd(vc, `${pick(rng, vowels)}${pick(rng, vcCons)}`)
  }
  while (cv.length < half) {
    const s = `${pick(rng, cons)}${pick(rng, vowels)}`
    if (!seen.has(s)) seen.add(s)
    cv.push(s)
  }
  while (vc.length < total - half) {
    const s = `${pick(rng, vowels)}${pick(rng, vcCons)}`
    if (!seen.has(s)) seen.add(s)
    vc.push(s)
  }
  return shuffle(rng, [...cv.slice(0, half), ...vc.slice(0, total - half)]).slice(0, total)
}

function syllabesCvVc(
  bank: SoutienVowelBank,
  rng: Rng,
  lineCount: number,
  columns: number,
): AlphaBatch {
  const cols = Math.max(4, Math.min(6, Math.round(columns) || 5))
  const rows = syllableBlockRows(lineCount)
  const total = cols * rows
  const list = buildSimpleCvVcList(rng, bank, total)
  return {
    instruction: 'Lisez les syllabes ci-dessous.',
    preferredColumns: 1,
    items: [
      {
        layout: 'syllable-table',
        options: list,
        labels: [...bank.graphemes],
        answer: list.join(' · '),
        letterGridCols: cols,
        syllableTableScriptOnly: true,
        syllableTableCellFrames: true,
      },
    ],
  }
}

function syllabesLong(
  bank: SoutienVowelBank,
  rng: Rng,
  lineCount: number,
  columns: number,
): AlphaBatch {
  const cols = Math.max(4, Math.min(6, Math.round(columns) || 5))
  const rows = syllableBlockRows(lineCount)
  const total = cols * rows
  const all = buildSyllableReadingList(rng, bank, total * 3)
  const long = all.filter(
    (s) =>
      s.length >= 3 &&
      s.length <= 4 &&
      !/(an|am|en|em|in|im|on|om|un|um|ain|ein|oin)/i.test(s),
  )
  const list = shuffle(rng, long.length >= total ? long : all.filter((s) => s.length >= 3)).slice(
    0,
    total,
  )
  return {
    instruction: 'Lisez les syllabes ci-dessous.',
    preferredColumns: 1,
    items: [
      {
        layout: 'syllable-table',
        options: list,
        labels: [...bank.graphemes],
        answer: list.join(' · '),
        letterGridCols: cols,
        syllableTableScriptOnly: true,
        syllableTableCellFrames: true,
      },
    ],
  }
}

function syllabesPrononcer(
  bank: SoutienVowelBank,
  rng: Rng,
  count: number,
  columns: number,
): AlphaBatch {
  const cols = Math.max(1, Math.min(2, Math.round(columns) || 2))
  const words = introductoryWords(bank, rng, count).filter(word => syllabifyFr(word).length >= 2)
  const rows = words.map((raw, index) => {
    const word = displayVocabLabel(raw)
    const parts = syllabifyFr(word)
    return {
      index: index + 1,
      word,
      parts,
      audioSrc: soutienAudioFor(raw) ?? soutienAudioFor(word),
    }
  })
  return {
    instruction: 'Prononcez les syllabes des mots.',
    preferredColumns: 1,
    items: [
      {
        layout: 'syllable-pronounce',
        syllablePronounceRows: rows,
        answer: rows.map((r) => `${r.index}. ${r.parts.join('-')}`).join(' · '),
        themeGraphemes: [...bank.graphemes],
        letterGridCols: cols,
      },
    ],
  }
}

function associerSyllabes(
  bank: SoutienVowelBank,
  rng: Rng,
  seriesCount: number,
): AlphaBatch {
  const count = Math.min(seriesCount, defaultAudioOrderCapacity(bank, 'associer-syllabe'))
  const items = addAudioOrderSeries([], count, bank, 'associer-syllabe', rng) ?? []
  return {
    instruction: 'Écoutez et classez les syllabes dans l’ordre.',
    preferredColumns: 1,
    items,
  }
}

function syllablePool(bank: SoutienVowelBank, rng: Rng, need: number, requireAudio = false) {
  const hasAudio = (word: string) =>
    Boolean(soutienAudioFor(word) || soutienAudioFor(displayVocabLabel(word)))
  return shuffle(rng, bank.syllableItems.filter(({ word, parts }) =>
    parts.length >= 2 && lessonSyllableHits(parts, bank).length > 0 && (!requireAudio || hasAudio(word)),
  )).slice(0, need)
}

export function generateAlphaLetterKind(
  kind: AlphaLetterKindId,
  bank: SoutienVowelBank,
  count: number,
  rng: Rng,
  difficulty: Difficulty,
  options?: SoutienGenerateOptions,
): AlphaBatch | null {
  const n = Math.max(1, count)
  switch (kind) {
    case 'lettres-maj': {
      const item = letterGrid(rng, bank, n, 'upper')
      return {
        instruction: `Entourez les lettres ${bank.letterUpper}.`,
        preferredColumns: 1,
        items: [{ ...item, prompt: undefined }],
      }
    }
    case 'lettres-min': {
      const item = letterGrid(rng, bank, n, 'lower')
      return {
        instruction: `Entourez les lettres ${bank.letterLower}.`,
        preferredColumns: 1,
        items: [{ ...item, prompt: undefined }],
      }
    }
    case 'souligner-maj':
      return soulignerWords(bank, rng, Math.min(16, n), true, options?.type1Words)
    case 'souligner-min':
      return soulignerWords(bank, rng, Math.min(16, n), false, options?.type1Words)
    case 'syllabe-son-qr': {
      const cols = Math.max(1, Math.min(3, Math.round(options?.columns ?? 3) || 3))
      const need = Math.max(1, Math.min(18, n))
      const chosen = syllablePool(bank, rng, need, true)
      return {
        instruction: bank.id === 'h' ? 'Dans quelle syllabe écrivez-vous un h silencieux ?'
          : `À quelle syllabe entendez-vous le son ${bank.id === 'e' ? 'E (« e », « eu », « œ », « œu »)' : bank.sound} ?`,
        preferredColumns: 1,
        items: [
          {
            layout: 'syllable-sound',
            syllableSoundItems: chosen.map((item) => {
              const raw = item.word
              const word = displayVocabLabel(raw)
              const parts = syllabifyFr(word)
              const hitIndices = lessonSyllableHits(parts, bank)
              return {
                word,
                parts,
                hitIndex: hitIndices[0] ?? -1,
                hitIndices,
                audioSrc: soutienAudioFor(raw) ?? soutienAudioFor(word),
              }
            }),
            syllableSoundQrOnly: true,
            answer: chosen
              .map((item) => {
                const word = displayVocabLabel(item.word)
                const parts = syllabifyFr(word)
                const hits = lessonSyllableHits(parts, bank).map((i) => parts[i]!)
                return hits.length ? `${word} → ${hits.join(' · ')}` : word
              })
              .join(' · '),
            letterGridCols: cols,
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    case 'associer-syllabe':
      return associerSyllabes(bank, rng, Math.max(1, Math.min(3, n)))
    case 'syllabes-cv':
      return syllabesCvVc(bank, rng, n, options?.columns ?? 5)
    case 'syllabes-long':
      return syllabesLong(bank, rng, n, options?.columns ?? 5)
    case 'syllabes-prononcer':
      return syllabesPrononcer(bank, rng, Math.min(16, n), options?.columns ?? 2)
    case 'memo-son':
    case 'mots':
    case 'relier':
    case 'completer':
    case 'lettres-phrase':
    case 'determinants':
    case 'ecouter':
    case 'ecouter-image':
    case 'syllabe-son':
    case 'associer-audio':
    case 'associer-image': {
      const soutienKind = kind
      const alphaCols =
        kind === 'mots' ? Math.max(3, Math.min(4, Math.round(options?.columns ?? 3) || 3)) : null
      const merged: SoutienGenerateOptions = {
        ...options,
        columns:
          kind === 'ecouter'
            ? Math.max(2, Math.min(3, Math.round(options?.columns ?? 3) || 3))
            : kind === 'mots'
              ? (alphaCols ?? 3)
              : options?.columns,
        alphaVocabCount: kind === 'mots' ? Math.max(1, Math.min(16, n)) : kind === 'relier' ? 9 : options?.alphaVocabCount,
      }
      return genKind(soutienKind, bank, n, rng, difficulty, merged)
    }
    default:
      return null
  }
}
