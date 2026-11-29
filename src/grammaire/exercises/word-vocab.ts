import type { ExerciseType, MathItem, PageConfig } from '@/math/types'
import { createRng, shuffle } from '@/math/rng'
import data from '../media/word-vocab/bank.json'
import { gramExerciseTypeId } from './subthemes'

export function wordVocabTypeId(subId: string) {
  return gramExerciseTypeId(subId, 'vocab-illustre')
}

export function wordVocabTypes(): ExerciseType[] {
  return data.map(({ subId, topic, entries }) => ({
    id: wordVocabTypeId(subId), topic, label: 'Vocabulaire illustré',
    description: 'Associer les mots ou expressions à des images.',
    instruction: 'Regardez les images et lisez les mots.',
    visual: 'texte', preferredColumns: 3, preferredCount: Math.min(entries.length, 6),
    maxCount: Math.min(entries.length, 9), supportsNumberRange: false,
  }))
}

export const wordVocabSubthemes = [
  { id: 'meteo-saisons', label: 'Météo et saisons', topic: 'gram-temps', theoryTypeIds: [] as string[] },
  { id: 'a-la-poste', label: 'À la poste', topic: 'gram-demander', theoryTypeIds: [] as string[] },
]

const wordVocabImages = new Map(data.flatMap(({ entries }) =>
  entries.flatMap(({ id, image }) => image ? [[id, image] as const] : []),
))

export function wordVocabImage(id: string): string | undefined {
  return wordVocabImages.get(id)
}

type WordCard = Omit<NonNullable<MathItem['grammarWordVocab']>, 'recall'>

export function wordVocabInstruction(recall: boolean): string {
  return recall ? 'Écrivez le mot ou l’expression sous chaque image.' : 'Regardez les images et lisez les mots ou les expressions.'
}

export function grammarWordCards(entries: readonly WordCard[], recall: boolean): MathItem[] {
  return entries.map((entry) => ({
    layout: 'text', hideItemNumber: !recall, answer: entry.label,
    grammarWordVocab: { ...entry, recall },
  }))
}

export function buildWordVocab(config: PageConfig, seed: number) {
  const recall = config.grammarVocabRecall === true
  const cards = wordVocabCandidates(config.exerciseType, seed, recall)
  if (!cards.length) return null
  return {
    instruction: wordVocabInstruction(recall),
    items: cards.slice(0, Math.max(1, Math.min(config.count, 9))),
    bankQuestionCap: Math.min(cards.length, 9),
  }
}

export function wordVocabCandidates(typeId: string, seed: number, recall: boolean): MathItem[] {
  const bank = data.find(({ subId }) => wordVocabTypeId(subId) === typeId)
  return bank ? grammarWordCards(shuffle(createRng(seed), bank.entries), recall) : []
}

export function isWordVocabType(typeId: string) {
  return data.some(({ subId }) => wordVocabTypeId(subId) === typeId)
}
