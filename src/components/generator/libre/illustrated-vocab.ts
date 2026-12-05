import { wordVocabCandidates } from '@/grammaire/exercises/word-vocab'
import { createRng } from '@/math/rng'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { schoolVocabCandidates } from '@/vie-scolaire/generate'

export function illustratedVocabCandidates(typeId: string, seed: number, recall: boolean) {
  return isSchoolKind(typeId, 'lexique') ? schoolVocabCandidates(typeId, createRng(seed), recall)
    : wordVocabCandidates(typeId, seed, recall)
}
