import { tokenizeAlpha } from '@/jeux/alpha-phonics'

const VOWEL_AT_START = /^[aeiouyàâäéèêëîïôöùûüÿœæ]/iu
const CONSONANT_PAIR = /[bcdfgkptv][lr]$/u
const I_WITH_GLIDE = /^(?:tuyau|tuyaut|fuyant|fuyons|essuy|appuy)/u
const NON_VOCALIC_I = /^(?:aïe$|faïenc|thaï)/u
const Y_AFTER_VOWEL = /[aàâeéèêoô]$/u

/** Indices des voyelles /i/ dans le texte, toutes graphies confondues. */
export function iSoundPositions(raw: string): ReadonlySet<number> {
  const text = raw.normalize('NFC')
  const positions = new Set<number>()
  for (const match of text.matchAll(/\p{L}+/gu)) {
    const word = match[0].toLocaleLowerCase('fr-FR')
    if (!/[iîïyÿ]/u.test(word)) continue
    if (word === 'y' && /^\s+(?:a|ai|as|avait|aura|en|est|était)\b/iu.test(text.slice(match.index + 1))) continue

    let offset = 0
    for (const segment of tokenizeAlpha(word)) {
      const start = offset
      offset += segment.text.length
      if (segment.tone !== 'vowel' || !/^[iîïyÿ]$/u.test(segment.text)) continue
      const before = word.slice(0, start)
      const after = word.slice(offset)
      if (segment.text === 'ï' && NON_VOCALIC_I.test(word)) continue
      if (/[yÿ]/u.test(segment.text)) {
        // « pays » garde /i/ ; « poney », « tramway » et « cow-boy » suivent leur graphie complexe.
        if (Y_AFTER_VOWEL.test(before) && !word.includes('pays')) continue
        // Dans « tuyau », on entend /i/ avant la semi-voyelle /j/.
        if (VOWEL_AT_START.test(after) && !I_WITH_GLIDE.test(word)) continue
      } else {
        if (segment.text !== 'ï' && /[aâoôœ]$/u.test(before)) continue
        if (after.startsWith('l') && /(?:eu|ou)$/u.test(before)) continue
        if (segment.text === 'i' && VOWEL_AT_START.test(after) &&
            !/^es?$/u.test(after) && !CONSONANT_PAIR.test(before)) continue
      }
      positions.add(match.index + start)
    }
  }
  return positions
}

/** Le Y devant une voyelle se travaille dans les mots de contraste. */
export function isTeachingISpelling(text: string, index: number): boolean {
  return !(/[yÿ]/iu.test(text[index] ?? '') && VOWEL_AT_START.test(text.slice(index + 1)))
}
