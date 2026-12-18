import { wordVocabCandidates } from '@/grammaire/exercises/word-vocab'
import { fleLevelForDomain, isFleDomain } from '@/fle/domains'
import type { Domain } from '@/math/types'
import { createRng } from '@/math/rng'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { schoolVocabCandidates } from '@/vie-scolaire/generate'

export function illustratedVocabCandidates(typeId: string, seed: number, recall: boolean, domain?: Domain) {
  const level = isFleDomain(domain) ? fleLevelForDomain(domain) : undefined
  return isSchoolKind(typeId, 'lexique') ? schoolVocabCandidates(typeId, createRng(seed), recall, level)
    : wordVocabCandidates(typeId, seed, recall)
}
