/**
 * Banques auto pour consonnes / sons complexes (à partir des pools + lecture).
 * Les voyelles restent dans SOUTIEN_VOWEL_BANKS (contenu pédagogique CSC).
 */
import { displayVocabLabel } from '@/francais/display-vocab-label'
import { resolveGameImageSrc } from '@/jeux/image-resolve'
import { findCvVcBlank } from './complete-blank'
import { wordsForLesson } from './grapheme-word-pools'
import type {
  SoutienAudio,
  SoutienComplete,
  SoutienCompound,
  SoutienDet,
  SoutienScramble,
  SoutienSyllableItem,
  SoutienVowelBank,
} from './banks'
import { buildScrambleBank } from './phrase-scramble-build'
import { syllableItemFr } from './syllabify-fr'
import type { SoutienLetterOption, SoutienSoundOption } from './themes'

const VOWELS = ['a', 'e', 'i', 'o', 'u', 'y'] as const

function articleFor(word: string): 'Un' | 'Une' {
  const w = word.trim().toLowerCase()
  if (
    /e$|ion$|ette$|elle$|ance$|ence$|ure$|ade$|ise$|ine$|ille$|asse$|otte$/.test(w) &&
    !/age$|isme$|eau$|ou$/.test(w)
  ) {
    return 'Une'
  }
  return 'Un'
}

function wordsForSound(sound: SoutienSoundOption): string[] {
  const { written } = wordsForLesson({ sound: sound.phoneme, graphemes: sound.graphemes })
  const withImage: string[] = [], withoutImage: string[] = []
  for (const word of written) {
    if (resolveGameImageSrc(word)) withImage.push(word)
    else withoutImage.push(word)
  }
  return [...withImage, ...withoutImage]
}

function buildCompletes(words: readonly string[], sound: SoutienSoundOption): SoutienComplete[] {
  const out: SoutienComplete[] = []
  for (const raw of words) {
    const word = displayVocabLabel(raw)
    const blank = findCvVcBlank(word, sound.graphemes, Boolean(sound.complexPoolKey), sound.phoneme)
    if (blank) out.push({ article: articleFor(word), word, ...blank })
    if (out.length === 18) break
  }
  return out
}

function buildCompounds(words: readonly string[]): SoutienCompound[] {
  const out: SoutienCompound[] = []
  for (const raw of words.slice(0, 16)) {
    const word = displayVocabLabel(raw)
    const parts = syllableItemFr(word)?.parts
    if (!parts) continue
    const cut = Math.ceil(parts.length / 2)
    out.push({ parts: [parts.slice(0, cut).join(''), parts.slice(cut).join('')], word })
  }
  return out
}

/** Type 8 : découpe scolaire ; exclut les monosyllabes. */
function buildSyllableItems(words: readonly string[]): SoutienSyllableItem[] {
  const seen = new Set<string>()
  const out: SoutienSyllableItem[] = []
  for (const raw of words) {
    const display = displayVocabLabel(raw)
    const key = display.toLowerCase()
    if (!key || seen.has(key)) continue
    const item = syllableItemFr(display) ?? syllableItemFr(raw)
    if (!item) continue
    seen.add(key)
    out.push({ word: raw.trim(), parts: item.parts })
    if (out.length >= 72) break
  }
  return out
}

function buildScrambles(words: readonly string[], phoneme: string): SoutienScramble[] {
  return buildScrambleBank(words, phoneme, 20)
}

function buildDeterminants(words: readonly string[]): SoutienDet[] {
  const out: SoutienDet[] = []
  for (const raw of words.slice(0, 16)) {
    const word = displayVocabLabel(raw)
    const art = articleFor(word) === 'Une' ? 'La' : 'Le'
    const sentence = `${art} ${word} est sur la table.`
    out.push({
      parts: [{ blank: art }, { t: ` ${word} est sur la table.` }],
      sentence,
    })
  }
  return out
}

function buildPhrases(words: readonly string[]): string[] {
  return words.slice(0, 16).map((raw) => {
    const w = displayVocabLabel(raw)
    return `Je vois ${articleFor(w).toLowerCase()} ${w} ici.`
  })
}

function buildAudioPairs(words: readonly string[]): SoutienAudio[] {
  return words.slice(0, 12).map((raw, i) => {
    const word = displayVocabLabel(raw)
    const otherRaw = words[(i + 3) % Math.max(words.length, 1)] ?? raw
    return { word, other: displayVocabLabel(otherRaw) }
  })
}

function buildOrderSentences(words: readonly string[]): (readonly string[])[] {
  return words.slice(0, 12).map((raw) => {
    const w = displayVocabLabel(raw)
    const art = articleFor(w) === 'Une' ? 'la/determinant' : 'le/determinant'
    return [`je/pronom`, `vois/verbe`, art, `${w.replace(/\s+/g, '_')}/nom`, `./interjection`] as const
  })
}

function buildSyllables(letter: SoutienLetterOption, sound: SoutienSoundOption): string[] {
  const g = sound.graphemes[0] ?? letter.letterLower
  // Digramme / complex : cha, che… ou an, in…
  if (g.length > 1 || sound.complexPoolKey) {
    const base = letter.letterLower
    return VOWELS.flatMap((v) => [`${base}${v}`, `${v}${base}`, `${base}${v}${base}`])
  }
  // Consonne : ba, be, bi…
  return VOWELS.flatMap((v) => {
    const c = letter.letterLower
    return [`${c}${v}`, `${v}${c}`, `${c}${v}${c}`, `${c}${v}${c}${v}`]
  })
}

export function buildAutoSoutienBank(
  themeId: string,
  letter: SoutienLetterOption,
  sound: SoutienSoundOption,
): SoutienVowelBank {
  const words = wordsForSound(sound)
  const seed = words.length ? words : [letter.letterLower]
  return {
    id: sound.bankId,
    topic: themeId,
    letterUpper: letter.letterUpper,
    letterLower: letter.letterLower,
    sound: sound.phoneme,
    label: `${letter.label} · ${sound.label}`,
    graphemes: sound.graphemes,
    // Slugs bruts (lookup image / phonème) ; l’affichage fiche applique displayVocabLabel.
    // Large bassin : types sans image (dictée, mêlés, écouter) piochent aussi les mots non illustrés.
    words: seed.slice(0, 96),
    syllables: buildSyllables(letter, sound),
    compounds: buildCompounds(seed),
    completes: buildCompletes(seed, sound),
    scrambles: buildScrambles(seed, sound.phoneme),
    determinants: buildDeterminants(seed),
    countPhrases: buildPhrases(seed),
    readPhrases: buildPhrases(seed),
    audioPairs: buildAudioPairs(seed),
    syllableItems: buildSyllableItems(seed),
    orderSentences: buildOrderSentences(seed),
    wordSearchWords: seed.slice(0, 24).map(displayVocabLabel),
  }
}
