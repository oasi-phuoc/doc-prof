/**
 * Syllabe à trous (type 5) : couple CV/VC ou graphie complexe complète.
 * On ne masque jamais une autre occurrence muette de la même lettre.
 * Le blanc ne doit pas non plus chevaucher un son complexe voisin
 * (ex. bouleau → pas [bo]uleau : o fait partie de ou).
 */
import { displayVocabLabel, isCompoundVocabLabel } from '@/francais/display-vocab-label'
import { tokenizeAlpha } from '@/jeux/alpha-phonics'
import type { SoutienComplete, SoutienVowelBank } from './banks'
import { E_NOUN_ARTICLES } from './e-sound'
import { lessonPhonemeSegmentsFromGraphemes } from './phoneme'
import { wordReading } from './word-reading'

const VOWEL_RE = /[aeiouyàâäéèêëïîôöùûüœæ]/i

/** Digrammes / trigrammes complexes (nasales, digraphes…) — exclus hors thème Sons complexes. */
const COMPLEX_BLANKS = new Set([
  'ch',
  'ph',
  'gn',
  'qu',
  'ou',
  'oi',
  'an',
  'en',
  'am',
  'em',
  'in',
  'ain',
  'ein',
  'im',
  'on',
  'om',
  'au',
  'eau',
  'ill',
  'ss',
])

function isVowel(ch: string): boolean {
  return VOWEL_RE.test(ch)
}

function isLetter(ch: string): boolean {
  return /\p{L}/u.test(ch)
}

/**
 * True si un segment Alpha multi-lettres (ou, au, on, ch…) chevauche le blanc
 * sans y être entièrement inclus — l’élève verrait alors une demi-graphie.
 */
function blankSpansComplexGrapheme(word: string, blankIndex: number, blankLen: number): boolean {
  const blankStart = blankIndex
  const blankEnd = blankIndex + blankLen
  let pos = 0
  for (const seg of tokenizeAlpha(word)) {
    const start = pos
    const end = pos + seg.text.length
    pos = end
    if (seg.text.length <= 1) continue
    const overlaps = start < blankEnd && end > blankStart
    if (!overlaps) continue
    const fullyInside = start >= blankStart && end <= blankEnd
    if (!fullyInside) return true
  }
  return false
}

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

/** Thèmes où les blancs complexes sont interdits. */
export function isSimpleSoutienTheme(bank: SoutienVowelBank): boolean {
  const t = bank.topic
  if (t === 'soutien-sons-complexes') return false
  if (
    t === 'soutien-voyelles' ||
    t === 'soutien-consonnes-i' ||
    t === 'soutien-consonnes-ii' ||
    t === 'soutien-consonnes-iii'
  ) {
    return true
  }
  // Anciens topics voyelle (soutien-a, …).
  if (/^soutien-[aeiouy]$/i.test(t)) return true
  // Banques voyelle CSC (id a/o/i/u/e/y).
  if (/^[aeiouy]$/i.test(bank.id)) return true
  return true
}

/**
 * Cherche un couple CV/VC contenant le son vérifié à cette position précise.
 * Une graphie insécable (qu, ch, eau, ain…) est masquée en entier.
 */
export function findCvVcBlank(
  rawWord: string,
  graphemes: readonly string[],
  allowComplex: boolean,
  sound?: string,
): { before: string; blank: string; after: string } | null {
  const word = displayVocabLabel(rawWord).normalize('NFC')
  if (word.length < 2 || /\s/u.test(word)) return null
  const cands: { index: number; blank: string; score: number }[] = []
  const reading = wordReading(word)
  const segments = lessonPhonemeSegmentsFromGraphemes(word, graphemes, sound)
  let index = 0
  for (const segment of segments) {
    const start = index
    index += segment.text.length
    if (!segment.hit) continue
    if (segment.text.length > 1) {
      if (allowComplex || sound === '/ə/' || segment.text.toLowerCase() === 'qu') {
        cands.push({ index: start, blank: segment.text, score: 7 })
      }
      continue
    }
    for (const pos of [start, start - 1]) {
      const blank = word.slice(pos, pos + 2)
      if (pos < 0 || blank.length !== 2 || ![...blank].every(isLetter)) continue
      const [a, b] = [isVowel(blank[0]!), isVowel(blank[1]!)]
      if (a === b) continue
      if (reading) {
        const neighbor = reading.groups.find(g => g.start === (pos === start ? start + 1 : start - 1))
        if (!neighbor?.sound || neighbor.spelling.length !== 1) continue
      } else if (!allowComplex && blankSpansComplexGrapheme(word, pos, 2)) continue
      if (!allowComplex && COMPLEX_BLANKS.has(blank.toLowerCase())) continue
      cands.push({ index: pos, blank, score: (pos === 0 ? 4 : 0) + (a ? 0 : 2) })
    }
  }
  if (cands.length === 0) return null
  cands.sort((a, b) => b.score - a.score || a.index - b.index)
  const best = cands[0]!
  return {
    before: word.slice(0, best.index),
    blank: best.blank,
    after: word.slice(best.index + best.blank.length),
  }
}

/** Construit les items type 5 à partir des mots type 1 uniquement. */
export function completesFromType1Words(
  bank: SoutienVowelBank,
  words: readonly string[],
): SoutienComplete[] {
  const allowComplex = !isSimpleSoutienTheme(bank)
  const out: SoutienComplete[] = []
  const seen = new Set<string>()
  for (const raw of words) {
    if (isCompoundVocabLabel(raw)) continue
    const word = displayVocabLabel(raw)
    const key = word.toLowerCase()
    if (!key || seen.has(key)) continue
    const found = findCvVcBlank(word, bank.graphemes, allowComplex, bank.sound)
    if (!found) continue
    seen.add(key)
    out.push({
      article: (bank.id === 'e' ? E_NOUN_ARTICLES[key] : undefined) ?? articleFor(word),
      word,
      before: found.before,
      blank: found.blank,
      after: found.after,
    })
  }
  return out
}
