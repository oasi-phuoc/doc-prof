import { familyAudio, familySection, isFamilyPage, type FamilyPage } from './famille'
import { identityAudio, identitySection, isIdentityPage, type IdentityPage } from './identite'

export type VocabularyPage = FamilyPage | IdentityPage
export const isVocabularyPage = (page: string): page is VocabularyPage => isFamilyPage(page) || isIdentityPage(page)
export const vocabularySection = (page: VocabularyPage) =>
  isFamilyPage(page) ? familySection(page) : identitySection(page)
export const isLexicon = (page: string): page is VocabularyPage =>
  isVocabularyPage(page) && vocabularySection(page) === 'Vocabulaire'
export const vocabularyAudio: Partial<Record<VocabularyPage, string[][]>> = { ...familyAudio, ...identityAudio }
export const hasVocabulary = (topic: string) => topic === 'fle-a1-l01' || topic === 'fle-a1-l02'
