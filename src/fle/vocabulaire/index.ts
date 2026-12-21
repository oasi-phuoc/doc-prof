import { pistesMots } from './voix'
import { familyAudio, familyTopics, familySection, isFamilyPage, type FamilyPage } from './famille'
import { identityAudio, identitySection, isIdentityPage, type IdentityPage } from './identite'
import { isThemePage, themeActivity, themeAudio, thematicUnits, type ThemePage } from './themes'

export type VocabularyPage = FamilyPage | IdentityPage | ThemePage
export const isVocabularyPage = (page: string): page is VocabularyPage => isFamilyPage(page) || isIdentityPage(page) || isThemePage(page)
export const vocabularySection = (page: VocabularyPage) =>
  isThemePage(page) ? themeActivity(page).section : isFamilyPage(page) ? familySection(page) : identitySection(page)
export const isLexicon = (page: string): page is VocabularyPage =>
  isVocabularyPage(page) && vocabularySection(page) === 'Vocabulaire'
export const vocabularyAudio: Partial<Record<VocabularyPage, string[][]>> = Object.fromEntries(
  Object.entries({ ...themeAudio, ...familyAudio, ...identityAudio }).map(([page, words]) => [page, pistesMots(words)]),
)
export const hasVocabulary = (topic: string) => topic === 'fle-a1-l01' || Object.hasOwn(familyTopics, topic.slice(4)) || Object.hasOwn(thematicUnits, topic)
