/**
 * Filtrage phonème / graphème pour Soutien FR.
 * Source : banque lecture soutien-scolaire (mots déjà découpés en phonèmes).
 *
 * - Type 1 / écrits : phonème de la leçon + lettre écrite (ex. /o/ → lettre o/ô).
 * - Audio : phonème seul (ex. /o/ inclut au, eau → bateau, chaud…).
 * - Types 12 / 14 : découpe Alpha (an/au/eau… exclus du /a/ simple).
 */
import { displayVocabLabel } from '@/francais/display-vocab-label'
import { normalizeLetter } from '@/francais/lecture-banks'
import { VOCAB_TOPIC_BANKS } from '@/francais/vocab-registry'
import { tokenizeAlpha } from '@/jeux/alpha-phonics'
import type { SoutienCompound, SoutienVowelBank } from './banks'
import { consonantMatches } from './consonant-sounds'
import { E_SOUND_GRAPHEMES, eSoundSegments } from './e-sound'
import { hasLessonSound, hasLessonSpelling, wordsForLesson } from './grapheme-word-pools'
import { iSoundPositions, isTeachingISpelling } from './i-sound'
import { acceptedSounds, groupMatches, wordReading } from './word-reading'
import { allSoutienBankDefs } from './themes'

/** Libellés Voc (sans sous-thème). */
export const ALL_VOCAB_LABELS: readonly string[] = (() => {
  const labels: string[] = []
  const seen = new Set<string>()
  for (const topic of VOCAB_TOPIC_BANKS) {
    for (const subgroup of topic.subgroups) {
      for (const word of subgroup.words) {
        const key = word.label.trim().toLowerCase()
        if (!key || seen.has(key)) continue
        seen.add(key)
        labels.push(word.label.trim())
      }
    }
  }
  return labels
})()

/** Phonème pédagogique de la leçon (ex. `/a/`, `/o/`). */
export function lessonPhoneme(bank: SoutienVowelBank): string {
  return bank.sound
}

/** Phonèmes acceptés pour le filtre (rapprochements pédagogiques). */
export function lessonPhonemesAccepted(bank: SoutienVowelBank): readonly string[] {
  return acceptedSounds(bank.sound)
}

/** Graphèmes écrits de la leçon (surlignage). */
export function lessonLetterGraphemes(bank: SoutienVowelBank): readonly string[] {
  return bank.graphemes
}

/**
 * Graphèmes pour le son (surlignage audio).
 * Pour /o/ (voyelle o) : o, ô + au, eau (pool complexe lecture).
 */
export function lessonSoundGraphemes(bank: SoutienVowelBank): readonly string[] {
  if (bank.id === 'o') return [...bank.graphemes, 'au', 'eau']
  return bank.graphemes
}

/** True si la banque est une voyelle simple A–Y (logique Alpha « voyelle simple »). */
export function isSoutienVowelBank(bank: SoutienVowelBank): boolean {
  return /^[aeiouy]$/.test(bank.id)
}

export function wordHasLessonSound(word: string, bank: SoutienVowelBank): boolean {
  if (wordReading(word)) return hasLessonSound(word, bank)
  return lessonPhonemeSegments(word, bank).some(segment => segment.hit)
}

export function wordHasLessonLetter(word: string, bank: SoutienVowelBank): boolean {
  if (wordReading(word)) return hasLessonSpelling(word, bank)
  return lessonPhonemeSegments(word, bank).some(segment => segment.hit)
}

/** Cibles lettre de la leçon (a/à/â → « a », etc.). */
function lessonLetterTargets(bank: SoutienVowelBank): Set<string> {
  const targets = new Set<string>()
  targets.add(normalizeLetter(bank.letterLower))
  for (const g of bank.graphemes) {
    if (g.length === 1) targets.add(normalizeLetter(g))
  }
  return targets
}

/**
 * Segment Alpha = cible de la leçon.
 * Voyelles : voyelle simple (pas an / au / eau / on…).
 * Consonnes / complexes : graphème (lettre ou digramme) dans le segment ou le texte.
 */
export function isLessonSimpleVowelSegment(
  segmentText: string,
  tone: string,
  bank: SoutienVowelBank,
): boolean {
  if (isSoutienVowelBank(bank)) {
    if (tone !== 'vowel') return false
    if (segmentText.length !== 1) return false
    return lessonLetterTargets(bank).has(normalizeLetter(segmentText))
  }
  const lower = segmentText.toLowerCase()
  for (const g of bank.graphemes) {
    if (g.length === 1) {
      if (normalizeLetter(segmentText) === normalizeLetter(g)) return true
    } else if (lower === g.toLowerCase() || lower.includes(g.toLowerCase())) {
      return true
    }
  }
  return false
}

/** Compte les occurrences du son / graphème de la leçon dans un texte. */
export function countLessonPhonemeInText(text: string, bank: SoutienVowelBank): number {
  // À l’oral, compter aussi les autres écritures de la voyelle (bateau, stylo…).
  const graphemes = bank.sound === '/i/' ? ['i', 'î', 'ï', 'y'] : bank.graphemes
  return lessonPhonemeSegmentsFromGraphemes(text, graphemes, bank.sound, isSoutienVowelBank(bank))
    .filter(segment => segment.hit).length
}

/** Découpe Alpha + marquage des cibles de la leçon. */
export function lessonPhonemeSegments(
  text: string,
  bank: SoutienVowelBank,
): ReadonlyArray<{ text: string; hit: boolean }> {
  return lessonPhonemeSegmentsFromGraphemes(text, bank.graphemes, bank.sound)
}

const SOFT_C = /^c[’']?[eéèêëiîïyÿ]/u
const SILENT_FINAL_C = new Set(['accroc', 'broc', 'caoutchouc', 'croc', 'estomac', 'porc', 'tabac'])
const CONTEXTUAL_CONSONANTS = new Set(['g', 's', 'x', 'ch', 'ill', 'il'])
const NASAL_TONES = new Set(['an', 'in', 'on', 'un'])

/** « Route » et « roue » gardent /u/. Dans « alouette » et « oui », on entend /w/. */
function isOuVowel(after: string): boolean {
  const end = after.match(/^\p{L}*/u)?.[0] ?? ''
  return !/^[aàâeéèêiïoôuœy]/u.test(end) || /^ill/u.test(end) || /^(?:e|es|ent)$/u.test(end)
}

function isHardC(lower: string, index: number, rest: string): boolean {
  if (SOFT_C.test(rest) || /^c[hk]/u.test(rest)) return false
  // « accord » contient un seul /k/. Dans « succès », le second C note /s/.
  if (rest.startsWith('cc') && !SOFT_C.test(rest.slice(1))) return false
  if (!/^cs?(?!\p{L})/u.test(rest)) return true
  const word = lower.slice(0, index + 1).match(/\p{L}+$/u)?.[0] ?? ''
  return !SILENT_FINAL_C.has(word) && (!word.endsWith('nc') || word === 'donc')
}

type Segment = { text: string; hit: boolean }
const soundsBySpelling = new Map<string, string>()
for (const { sound } of allSoutienBankDefs()) {
  const key = sound.graphemes.join(':')
  soundsBySpelling.set(key, soundsBySpelling.has(key) ? '' : sound.phoneme)
}

/** Lit les graphèmes du mot entier, y compris quand la fiche affiche des syllabes.
 * Les règles générales ne servent que pour le texte libre et les mots hors banque. */
export function lessonPhonemeSegmentsFromGraphemes(
  text: string,
  graphemes: readonly string[],
  sound?: string,
  oralVowel = false,
): readonly Segment[] {
  text = text.normalize('NFC')
  const isE = graphemes.includes('e') && graphemes.every(g => /^(?:e|é|è|ê|ë|eu|œu?|oeu?)$/u.test(g))
  if (isE) graphemes = E_SOUND_GRAPHEMES
  const isI = graphemes.length > 0 && graphemes.every(g => /^[iîïy]$/u.test(g))
  const target = sound ?? (isE ? '/ə/' : isI ? '/i/' : soundsBySpelling.get(graphemes.join(':')))
  const out: Segment[] = []
  function append(word: string) {
    const reading = wordReading(word)
    if (!reading || reading.parts.join('').length !== word.length) {
      out.push(...fallbackSegments(word, graphemes, target))
      return
    }
    for (const group of reading.groups) {
      const text = word.slice(group.start, group.start + group.spelling.length)
      const hit = oralVowel && target && !isE
        ? acceptedSounds(target).includes(group.sound)
        : groupMatches(group, graphemes, target)
      // Comme dans le texte libre, souligner un seul c dans « accord ».
      if (hit && group.spelling === 'cc' && target === '/k/') {
        out.push({ text: text[0]!, hit: false }, { text: text[1]!, hit: true })
      } else out.push({ text, hit })
    }
  }
  if (wordReading(text) && text.trim() === text) {
    append(text)
    return out
  }
  let offset = 0
  for (const match of text.matchAll(/\p{L}+(?:[’'](?=\p{L}))?/gu)) {
    const word = match[0]
    if (offset < match.index) out.push({ text: text.slice(offset, match.index), hit: false })
    offset = match.index + word.length
    if (/^y$/iu.test(word) && /^\s+(?:a|ai|as|avait|aura|en|est|était)\b/iu.test(text.slice(offset))) {
      out.push({ text: word, hit: false })
    } else if (/^c[’']$/iu.test(word)) {
      out.push({ text: word[0]!, hit: graphemes.includes('ç') }, { text: word[1]!, hit: false })
    } else append(word)
  }
  if (offset < text.length) out.push({ text: text.slice(offset), hit: false })
  return out
}

function fallbackSegments(text: string, graphemes: readonly string[], sound?: string): readonly Segment[] {
  // Les anciennes fiches E contiennent aussi é, è, ê. Appliquer les mêmes règles à leur réouverture.
  if (graphemes.includes('e') && graphemes.every((g) => /^(?:e|é|è|ê|ë|eu|œu?|oeu?)$/u.test(g))) {
    return eSoundSegments(text)
  }
  const multi = graphemes.filter((g) => g.length > 1)
  const single = graphemes.filter((g) => g.length === 1).map((g) => normalizeLetter(g))
  const onlySimpleVowels =
    multi.length === 0 &&
    single.length > 0 &&
    single.every((g) => 'aeiouy'.includes(g))

  if (onlySimpleVowels) {
    const targets = new Set(single)
    const iPositions = targets.has('i') || targets.has('y') ? iSoundPositions(text) : null
    let offset = 0
    return tokenizeAlpha(text).map((seg) => {
      const start = offset
      offset += seg.text.length
      const letter = normalizeLetter(seg.text)
      const pronounced = iPositions && (letter === 'i' || letter === 'y')
        ? iPositions.has(start) && isTeachingISpelling(text, start)
        : seg.tone === 'vowel' && (letter !== 'u' || isOuVowel(text.slice(offset).toLowerCase()))
      return { text: seg.text, hit: seg.text.length === 1 && targets.has(letter) && pronounced }
    })
  }

  // Découpe par graphèmes (longs d’abord), sinon caractère par caractère.
  const needles = [...graphemes].filter(Boolean).sort((a, b) => b.length - a.length)
  const softC = needles.includes('c') && needles.includes('ç')
  const hardC = needles.length === 1 && needles[0] === 'c'
  if (needles.length === 0) return [{ text, hit: false }]
  const out: Array<{ text: string; hit: boolean }> = []
  const lower = text.toLowerCase()
  const nasalSpans = new Map<number, number>()
  if (needles.some((g) => /[nm]$/u.test(g))) {
    let start = 0
    for (const segment of tokenizeAlpha(text)) {
      if (NASAL_TONES.has(segment.tone)) nasalSpans.set(start, segment.text.length)
      start += segment.text.length
    }
  }
  let i = 0
  while (i < text.length) {
    const restLower = lower.slice(i)
    let matched: string | null = null
    for (const g of needles) {
      if (!restLower.startsWith(g.toLowerCase())) continue
      // « c’est » garde le même son. « carte » et « chaise » travaillent d’autres sons.
      if (g === 'c' && softC && !SOFT_C.test(restLower)) continue
      if (hardC && !isHardC(lower, i, restLower)) continue
      if (/^[aeiou][a-z]*[mn]$/u.test(g) && nasalSpans.get(i) !== g.length) continue
      if (/^[mn]$/u.test(g) && (nasalSpans.get(i - 1) === 2 || nasalSpans.get(i - 2) === 3)) continue
      if (g === 'n' && lower[i - 1] === 'g') continue
      if ((g === 'p' && restLower.startsWith('ph')) || (g === 'h' && /[cprst]/u.test(lower[i - 1] ?? ''))) continue
      if (/^(?:ou|où|oû)$/u.test(g) && !isOuVowel(restLower.slice(g.length))) continue
      if (CONTEXTUAL_CONSONANTS.has(g)) {
        const before = lower.slice(0, i).match(/\p{L}+$/u)?.[0] ?? ''
        const after = restLower.match(/^\p{L}+/u)?.[0] ?? ''
        if (!consonantMatches(g, before + after, before.length, sound)) continue
      }
      const gWithVowel = (g === 'g' && sound === '/g/' && /^gu[eéèêëiîïyÿ]/u.test(restLower)) ||
        (g === 'g' && sound === '/ʒ/' && /^ge[aàâoô]/u.test(restLower))
      matched = text.slice(i, i + g.length + (gWithVowel ? 1 : 0))
      break
    }
    if (matched) {
      out.push({ text: matched, hit: true })
      i += matched.length
    } else {
      out.push({ text: text[i]!, hit: false })
      i += 1
    }
  }
  return out
}

/** Analyse d’abord le mot entier, puis répartit les graphèmes sur les parties affichées. */
export function lessonSegmentsByPart(parts: readonly string[], graphemes: readonly string[], sound?: string) {
  const normalized = parts.map((part) => part.normalize('NFC'))
  const segments = lessonPhonemeSegmentsFromGraphemes(normalized.join(''), graphemes, sound)
  let partStart = 0
  return normalized.map((part) => {
    const partEnd = partStart + part.length
    let start = 0
    const result: Array<{ text: string; hit: boolean }> = []
    for (const segment of segments) {
      const end = start + segment.text.length
      if (end > partStart && start < partEnd) {
        result.push({ text: segment.text.slice(Math.max(0, partStart - start), partEnd - start), hit: segment.hit })
      }
      start = end
    }
    partStart = partEnd
    return result
  })
}

export function lessonSyllableHits(parts: readonly string[], bank: SoutienVowelBank): number[] {
  return lessonSegmentsByPart(parts, bank.graphemes, bank.sound).flatMap((part, index) =>
    part.some(({ hit }) => hit) ? [index] : [])
}

export function lessonWordsByLetter(bank: SoutienVowelBank): string[] {
  return preferBankOrder(bank, wordsForLesson(bank).written)
}

export function lessonWordsBySound(bank: SoutienVowelBank): string[] {
  const pool = wordsForLesson(bank)
  return preferBankOrder(bank, bank.id === 'y' || bank.id === 'e' ? pool.written : pool.oral)
}

/** Les activités écrites exigent aussi la graphie, même dans les listes de repli. */
export function lessonWordsForText(bank: SoutienVowelBank): string[] {
  const words = new Set(lessonWordsByLetter(bank))
  for (const word of [...bank.words, ...bank.wordSearchWords, ...bank.completes.map(c => c.word)]) {
    if (hasLessonSpelling(word, bank)) words.add(word)
  }
  return [...words]
}

/** Banque Soutien d’abord, puis mots lecture / Voc. */
function preferBankOrder(bank: SoutienVowelBank, pool: readonly string[]): string[] {
  const poolByKey = new Map(pool.map((w) => [w.toLowerCase(), w] as const))
  const seen = new Set<string>()
  const out: string[] = []
  for (const w of bank.words) {
    const key = w.toLowerCase()
    if (!poolByKey.has(key)) continue
    if (seen.has(key)) continue
    seen.add(key)
    out.push(w)
  }
  for (const w of pool) {
    const key = w.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(w)
  }
  return out
}

/** Découpe un mot en deux parties pour le type 4 (si absent de la banque). */
function autoSplitWord(word: string): readonly [string, string] | null {
  const w = word.trim()
  if (w.length < 2) return null
  const reading = wordReading(w)
  if (reading) {
    const { parts } = reading
    if (parts.length < 2) return null
    const cut = parts.slice(0, Math.ceil(parts.length / 2)).join('').length
    return [w.slice(0, cut), w.slice(cut)]
  }
  const vowels = /[aeiouyàâäéèêëïîôöùûüœæ]/i
  const mid = Math.max(1, Math.floor(w.length / 2))
  for (let i = mid; i >= 1; i--) {
    if (vowels.test(w[i - 1]!)) return [w.slice(0, i), w.slice(i)] as const
  }
  for (let i = mid; i < w.length; i++) {
    if (vowels.test(w[i]!)) return [w.slice(0, i + 1), w.slice(i + 1)] as const
  }
  return [w.slice(0, mid), w.slice(mid)] as const
}

/**
 * Jusqu’à 16 composés alignés sur les mots du type 1 (banque puis découpe auto).
 */
export function compoundsForType1Words(
  bank: SoutienVowelBank,
  words: readonly string[],
): SoutienCompound[] {
  const byWord = new Map(
    bank.compounds.map((c) => [c.word.trim().toLowerCase(), c] as const),
  )
  const out: SoutienCompound[] = []
  const seen = new Set<string>()
  for (const raw of words.slice(0, 24)) {
    const word = displayVocabLabel(raw)
    // Pas de mots composés multi-mots (table de nuit) : découpe ambiguë.
    if (/\s/.test(word)) continue
    const key = raw.trim().toLowerCase()
    const displayKey = word.toLowerCase()
    if (!key || seen.has(key) || seen.has(displayKey)) continue
    const existing = byWord.get(key) ?? byWord.get(displayKey)
    if (!wordReading(word) && existing && !/\s/.test(existing.word)) {
      seen.add(key)
      seen.add(displayKey)
      out.push({ ...existing, word: displayVocabLabel(existing.word) })
      continue
    }
    const parts = autoSplitWord(word)
    if (!parts || !parts[0] || !parts[1]) continue
    seen.add(key)
    seen.add(displayKey)
    out.push({ parts: [parts[0], parts[1]], word })
  }
  return out
}
