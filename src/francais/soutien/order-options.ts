import { phraseOrderItem, tryGeneratePhraseBatch } from '@/francais/phrase'
import { passivePhrase, phraseSentence, type PhraseSentenceType, type PhraseVoice } from '@/francais/phrase-forms'
import { interrogativePhrase, type PhraseQuestionForm } from '@/francais/phrase-interrogatives'
import { withNegation } from '@/francais/phrase-negation'
import type { PhraseCategories, PhrasePolarity, PhraseThemeId } from '@/francais/phrase-themes'
import { shuffle, type Rng } from '@/math/rng'
import type { MathItem, PhraseToken, PhraseVerbGroup } from '@/math/types'
import type { SoutienVowelBank } from './banks'
import type { SoutienBatch } from './generate-options'
import { countSoundInPhrase } from './gen-kind-helpers'

export type SoutienOrderFilters = {
  verbGroup?: PhraseVerbGroup
  phrasePolarity?: PhrasePolarity
  phraseSentenceType?: PhraseSentenceType
  phraseVoice?: PhraseVoice
  phraseCategories?: PhraseCategories
}

export function hasSoutienOrderFilters({
  verbGroup, phrasePolarity, phraseSentenceType, phraseVoice, phraseCategories,
}: SoutienOrderFilters): boolean {
  return [verbGroup, phrasePolarity, phraseSentenceType, phraseVoice, phraseCategories]
    .some((value) => value !== undefined)
}

export const SOUTIEN_ORDER_INSTRUCTION = 'Mettez dans l’ordre les mots.'

const OPTIONAL_THEMES = {
  adverbe: 'phrase-adverbe',
  preposition: 'phrase-preposition',
  conjonction: 'phrase-conjonctions',
  adjectif: 'phrase-adjectif',
} as const satisfies Record<keyof PhraseCategories, PhraseThemeId>

type OrderForms = {
  group: Exclude<PhraseVerbGroup, 'libre' | 'mixte'>
  polarity: Exclude<PhrasePolarity, 'mixed'>
  sentenceType: Exclude<PhraseSentenceType, 'mixed'>
  voice: Exclude<PhraseVoice, 'mixed'>
}

const WORD_ACTIVITY_VERBS = {
  er: [['recopie', 'recopier'], ['souligne', 'souligner']],
  ir: [['choisit', 'choisir']],
  autres: [['lit', 'lire'], ['écrit', 'écrire']],
} as const

const LESSON_WORD_SPELLINGS: Readonly<Record<string, string>> = {
  algérie: 'Algérie', allemagne: 'Allemagne', angleterre: 'Angleterre', bangladesh: 'Bangladesh',
  chine: 'Chine', comptoire: 'comptoir', cypres: 'cyprès', espagne: 'Espagne', france: 'France',
  huitre: 'huître', karate: 'karaté', lignee: 'lignée', lignees: 'lignées', nenuphar: 'nénuphar',
  oeillet: 'œillet', oxygene: 'oxygène', pakistan: 'Pakistan', paquerette: 'pâquerette',
  prefixe: 'préfixe', roumanie: 'Roumanie', signates: 'signâtes',
}

function distribute<T>(values: readonly T[], count: number, rng: Rng): T[] {
  const order = shuffle(rng, [...values])
  return shuffle(rng, Array.from({ length: count }, (_, i) => order[i % order.length]!))
}

function wordActivityItems(
  words: readonly string[], forms: OrderForms, categories: PhraseCategories | undefined, rng: Rng,
): MathItem[] {
  const questions = new Set<PhraseQuestionForm>()
  return words.flatMap((word) => WORD_ACTIVITY_VERBS[forms.group].flatMap(([verb, infinitive]) => {
    const active: PhraseToken[] = [
      { text: 'Le', category: 'determinant' },
      { text: 'groupe', category: 'nom' },
      { text: verb, category: 'verbe' },
      { text: 'le', category: 'determinant' },
      { text: `mot « ${word} »`, category: 'nom' },
    ]
    const positive = forms.voice === 'passive'
      ? passivePhrase(active, [infinitive], categories?.preposition !== false)
      : active
    if (!positive) return []
    const tokens = forms.polarity === 'negative'
      ? withNegation(positive, [forms.voice === 'passive' ? 'être' : infinitive])
      : positive
    const question = forms.sentenceType === 'interrogative'
      ? interrogativePhrase(tokens, [infinitive], rng, questions, categories)
      : undefined
    const ordered = question?.tokens ?? tokens
    // Some interrogative forms replace the object. Keep the word from the lesson in the sentence.
    if (question && !ordered.some(({ text }) => text.includes(`« ${word} »`))) return []
    return [{
      ...phraseOrderItem(rng, { tokens: ordered, sentence: phraseSentence(ordered, Boolean(question), Boolean(question)) }),
      ...(question ? { phraseQuestion: true, phraseQuestionForm: question.form } : {}),
    }]
  }))
}

export function generateSoutienOrder(
  bank: SoutienVowelBank,
  count: number,
  rng: Rng,
  filters: SoutienOrderFilters,
): SoutienBatch {
  const {
    verbGroup = 'mixte', phrasePolarity = 'positive', phraseSentenceType = 'declarative',
    phraseVoice = 'active', phraseCategories,
  } = filters
  const groups = distribute(verbGroup === 'mixte' || verbGroup === 'libre' ? ['er', 'ir', 'autres'] as const : [verbGroup], count, rng)
  const polarities = distribute(phrasePolarity === 'mixed' ? ['positive', 'negative'] as const : [phrasePolarity], count, rng)
  const sentenceTypes = distribute(phraseSentenceType === 'mixed' ? ['declarative', 'interrogative'] as const : [phraseSentenceType], count, rng)
  const voices = distribute(phraseVoice === 'mixed' ? ['active', 'passive'] as const : [phraseVoice], count, rng)
  const themes: PhraseThemeId[] = ['phrase-simple', 'phrase-determinants']
  for (const category of Object.keys(OPTIONAL_THEMES) as (keyof PhraseCategories)[]) {
    if (phraseCategories?.[category] !== false) themes.push(OPTIONAL_THEMES[category])
  }

  const words = shuffle(rng, [...new Set(bank.words
    .filter((word) => /^\p{L}{2,22}$/u.test(word) && word !== 'walrus')
    .map((word) => LESSON_WORD_SPELLINGS[word] ?? word)
    .filter((word) => countSoundInPhrase(word, bank) > 0))])
  const pools = new Map<string, MathItem[]>()
  const used = new Set<string>()
  const items: MathItem[] = []
  for (const [index, group] of groups.entries()) {
    const polarity = polarities[index]!
    const sentenceType = sentenceTypes[index]!
    const voice = voices[index]!
    const key = [group, polarity, sentenceType, voice].join('/')
    let candidates = pools.get(key)
    if (!candidates) {
      const samples = themes.flatMap((theme) => tryGeneratePhraseBatch(
        `${theme}-ordre`, Math.max(16, count * 2), rng, 'moyen', group, polarity,
        phraseCategories, false, sentenceType, voice,
      )?.items ?? [])
      const inTheme = samples.filter((item) => item.tokens!.length <= 14 && countSoundInPhrase(item.answer, bank) > 0)
        .sort((first, second) => first.tokens!.length - second.tokens!.length)
      // Les sons rares utilisent aussi les mots de la leçon dans une scène de classe.
      candidates = [...inTheme, ...wordActivityItems(words, { group, polarity, sentenceType, voice }, phraseCategories, rng)]
      pools.set(key, candidates)
    }
    const chosen = candidates.find((item) => !used.has(item.answer))
    if (!chosen) continue
    items.push(chosen)
    used.add(chosen.answer)
  }
  return {
    items,
    instruction: items.length ? SOUTIEN_ORDER_INSTRUCTION : 'Aucune phrase disponible pour cette combinaison de réglages.',
    preferredColumns: 1,
  }
}
