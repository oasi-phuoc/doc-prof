import { displayVocabLabel } from '@/francais/display-vocab-label'
import type { MathItem } from '@/math/types'
import { shuffle, type Rng } from '@/math/rng'
import { soutienAudioFor } from './audio'
import type { SoutienVowelBank } from './banks'
import type { SoutienGenerateOptions } from './generate-options'
import { soutienImageFor } from './images'
import { lessonSyllableHits, lessonWordsBySound, lessonWordsForText, wordHasLessonLetter } from './phoneme'
import { wordReading } from './word-reading'
import { type1WordPool } from './type1-words'
import { AUDIO_ORDER_CLIPS } from './gen-kind-helpers'

export type AudioOrderKind = 'associer-syllabe' | 'associer-audio' | 'associer-image'
export type AudioOrder = NonNullable<MathItem['audioOrder']>
export type AudioOrderChoice = { word: string; audioSrc: string; imageSrc?: string }

export function audioOrderKind(kind: string | undefined): kind is AudioOrderKind {
  return kind === 'associer-syllabe' || kind === 'associer-audio' || kind === 'associer-image'
}

export function audioOrderLetterKey(word: string) {
  return displayVocabLabel(word).normalize('NFC').trim().toLocaleLowerCase('fr')
}

/** Ne pas lire le mot entier à la place d’une syllabe. Une même graphie
 * peut changer de son en isolation, par exemple « si » dans « basilic ». */
function syllableChoices(bank: SoutienVowelBank): AudioOrderChoice[] {
  const choices: AudioOrderChoice[] = []
  const tracks = new Set<string>()
  const sounds = new Set<string>()
  for (const raw of type1WordPool(bank)) {
    const reading = wordReading(raw)
    if (!reading) continue
    for (const index of lessonSyllableHits(reading.parts, bank)) {
      const word = reading.parts[index]!
      const audioSrc = soutienAudioFor(word)
      if (!audioSrc || tracks.has(audioSrc) || !wordHasLessonLetter(word, bank)) continue
      const expected = reading.groups.filter(g => g.syllable === index).map(g => g.sound).join('')
      const isolated = wordReading(word)
      if (isolated && isolated.item.phonemes.join('') !== expected) continue
      if (sounds.has(expected)) continue
      tracks.add(audioSrc)
      sounds.add(expected)
      choices.push({ word, audioSrc })
    }
  }
  return choices
}

/** Garder l’ordre des banques afin de préserver les tirages des recettes antérieures. */
export function audioOrderWordPool(
  bank: SoutienVowelBank, mode: AudioOrder['mode'], options?: Pick<SoutienGenerateOptions, 'type1Words' | 'excludeWords'>,
) {
  const source = mode === 'images' ? [...(options?.type1Words ?? []), ...type1WordPool(bank)] : [
    ...bank.audioPairs.map(({ word }) => word),
    ...bank.wordSearchWords,
    ...lessonWordsForText(bank),
    ...lessonWordsBySound(bank),
    ...bank.words,
    ...type1WordPool(bank),
  ]
  const seen = new Set((options?.excludeWords ?? []).map((word) => word.toLowerCase()))
  const words: string[] = []
  for (const word of source) {
    const key = word.toLowerCase()
    if (seen.has(key) || !soutienAudioFor(word) || (mode === 'images' && !soutienImageFor(word))) continue
    if (!wordHasLessonLetter(word, bank)) continue
    seen.add(key)
    words.push(word)
  }
  return words
}

export function audioOrderChoices(bank: SoutienVowelBank, kind: AudioOrderKind,
  options?: Pick<SoutienGenerateOptions, 'type1Words' | 'excludeWords'>): AudioOrderChoice[] {
  if (kind === 'associer-syllabe') return syllableChoices(bank)
  const choices = new Map<string, AudioOrderChoice>()
  const mode = kind === 'associer-image' ? 'images' : 'words'
  const words = audioOrderWordPool(bank, mode, options)
  for (const raw of words) {
    const audioSrc = soutienAudioFor(raw)
    const choice = audioSrc ? {
      word: displayVocabLabel(raw), audioSrc, imageSrc: mode === 'images' ? soutienImageFor(raw) : undefined,
    } : undefined
    if (!choice) continue
    const key = audioOrderLetterKey(choice.word)
    if (!choices.has(key)) choices.set(key, choice)
  }
  return [...choices.values()]
}

export function withAudioOrder(item: MathItem, audioOrder: AudioOrder): MathItem {
  return { ...item, audioOrder, answer: audioOrder.clips.map(({ word }, index) => `${index + 1} → ${word}`).join(' · ') }
}

const defaultChoices = new WeakMap<SoutienVowelBank, Map<AudioOrderKind, number>>()

export function defaultAudioOrderCapacity(bank: SoutienVowelBank, kind: AudioOrderKind): number {
  const counts = defaultChoices.get(bank) ?? new Map<AudioOrderKind, number>()
  const saved = counts.get(kind)
  if (saved !== undefined) return saved
  const count = Math.min(3, Math.floor(audioOrderChoices(bank, kind).length / AUDIO_ORDER_CLIPS))
  counts.set(kind, count)
  defaultChoices.set(bank, counts)
  return count
}

export function addAudioOrderSeries(previous: MathItem[], count: number, bank: SoutienVowelBank, kind: AudioOrderKind,
  rng: Rng, options?: Pick<SoutienGenerateOptions, 'type1Words' | 'excludeWords'>): MathItem[] | null {
  if (count <= previous.length) return previous.slice(0, count)
  const used = new Set(previous.flatMap(({ audioOrder }) => audioOrder?.clips.map(({ word }) => audioOrderLetterKey(word)) ?? []))
  const candidates = shuffle(rng, audioOrderChoices(bank, kind, options).filter(({ word }) => !used.has(audioOrderLetterKey(word))))
  if (candidates.length < (count - previous.length) * AUDIO_ORDER_CLIPS) return null
  const mode = kind === 'associer-image' ? 'images' : 'words'
  return [...previous, ...Array.from({ length: count - previous.length }, (_, index) => {
    const rows = candidates.slice(index * AUDIO_ORDER_CLIPS, (index + 1) * AUDIO_ORDER_CLIPS)
    const clips = rows.map(({ word, audioSrc }) => ({ word, audioSrc }))
    const slots = shuffle(rng, rows.map(({ word, imageSrc }, position) => ({
      correctNum: position + 1, ...(mode === 'images' ? { imageSrc } : { word }),
    })))
    return withAudioOrder({ layout: 'audio-order', answer: '', themeGraphemes: [...bank.graphemes], themeSound: bank.sound }, { mode, clips, slots })
  })]
}
