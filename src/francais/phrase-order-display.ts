import type { MathItem, PhraseToken } from '@/math/types'

const ending = /\s*[.!?…]+$/u
const wordKey = (text: string) => text.normalize('NFC').toLocaleLowerCase('fr').replace(/[^\p{L}\p{N}]/gu, '')

/** Put the sentence markers on the cards without changing the stored order. */
export function markSentenceOrder<T extends { text: string }>(
  tokens: readonly T[], first: number, last: number, sentence: string,
): T[] {
  const punctuation = sentence.match(ending)?.[0].trim() || '.'
  const mark = /^[!?]/u.test(punctuation) ? '\u202f' + punctuation : punctuation
  return tokens.map((token, index) => {
    let text = token.text
    if (index === first) text = text.replace(/\p{L}/u, (letter) => letter.toLocaleUpperCase('fr'))
    if (index === last) text = text.replace(ending, '') + mark
    return text === token.text ? token : { ...token, text }
  })
}

export function phraseOrderDisplayTokens(item: MathItem): PhraseToken[] {
  const tokens = item.tokens ?? []
  const sentence = (item.responseAnswer ?? item.answer).trim()
  if (!sentence || !tokens.length) return tokens

  // Older question exercises add “Est-ce que” outside the cards.
  const hasSeparatePrefix = item.phraseQuestion && !item.phraseQuestionForm
  const model = hasSeparatePrefix ? sentence.replace(/^Est-ce qu(?:e\s+|[’'])/iu, '') : sentence
  const labels = item.labels?.length === tokens.length && wordKey(item.labels.join('')) === wordKey(model)
    ? item.labels : model.replace(ending, '').trim().split(/\s+/u)
  const words = tokens.map(({ text, joinBefore }) => (joinBefore ?? '') + text)
  const findWord = (label: string, exclude = -1) => {
    const exact = words.findIndex((word, index) => index !== exclude && word === label)
    if (exact >= 0) return exact
    const key = wordKey(label)
    return words.findIndex((word, index) => index !== exclude && wordKey(word) === key)
  }
  const first = hasSeparatePrefix ? -1 : findWord(labels[0] ?? '')
  const last = findWord(labels.at(-1) ?? '', tokens.length > 1 ? first : -1)

  return markSentenceOrder(tokens, first, last, sentence)
}
