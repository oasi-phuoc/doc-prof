import { parsePhraseType } from '@/francais/phrase'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { grammarBankFor } from '@/grammaire/curriculum/registry'
import { grammarOrderHasSentenceFilters } from '@/grammaire/curriculum/types'
import { fleSourceDomain } from '@/fle/domains'
import type { Domain, ExerciseBlock } from '@/math/types'
import { isSanteOrderType } from '@/sante/phrases'

export type PhraseFilters = Pick<ExerciseBlock, 'verbGroup' | 'phrasePolarity' |
  'phraseSentenceType' | 'phraseVoice' | 'phraseCategories'>

export type ApplyPhraseSettings = (filters: PhraseFilters, all: boolean) => { applied: number; message: string }

export function phraseSettingsKind(domain: Domain, block: ExerciseBlock) {
  if (domain === 'gattegno' && parsePhraseType(block.exerciseType)) return 'gattegno'
  if (domain === 'soutien-fr' && parseSoutienType(block.exerciseType)?.kind === 'ordre') return 'soutien'
  if (isSanteOrderType(block.exerciseType)) return 'sante'
  if (fleSourceDomain(domain, block.exerciseType) === 'grammaire' && block.grammarPresentation === 'order') {
    const bank = block.grammarLevel && grammarBankFor(block.exerciseType, block.grammarLevel)
    if (!bank || grammarOrderHasSentenceFilters(bank.units)) return 'grammaire'
  }
}
