import type { ExerciseBlock } from '@/math/types'
import { isNegativePhraseTheme, isPhraseThemeId } from '@/francais/phrase-themes'
import { phraseSelection } from '@/francais/phrase-options'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { grammarBankFor } from '@/grammaire/curriculum/registry'
import { grammarEligibleCount } from '@/grammaire/curriculum/generate'
import { grammarOrderHasSentenceFilters } from '@/grammaire/curriculum/types'
import { isSanteOrderType, SIMPLE_SANTE_PHRASE_CATEGORIES } from '@/sante/phrases'
import { clearLibreContentFreeze } from './page-helpers'
import { PhrasePolarityControl } from './PhrasePolarityControl'
import { PhraseFormControls } from './PhraseFormControls'
import { PhraseCategoryControls } from './PhraseCategoryControls'

export function PhraseSettings({ activeBlock, updatePage, isPhraseDomain, isPhraseChart, isSoutienFr, isGrammaireDomain, libreMode = false }: {
  activeBlock: ExerciseBlock
  updatePage: (patch: Partial<ExerciseBlock>) => void
  isPhraseDomain: boolean
  isPhraseChart: boolean
  isSoutienFr: boolean
  isGrammaireDomain: boolean
  libreMode?: boolean
}) {
  const isSanteOrder = isSanteOrderType(activeBlock.exerciseType)
  const isSoutienOrder = isSoutienFr && parseSoutienType(activeBlock.exerciseType)?.kind === 'ordre'
  const showVerbAndFormControls = isPhraseDomain && !isPhraseChart || isSoutienOrder || isSanteOrder
  const grammarOrderBank = isGrammaireDomain && activeBlock.grammarPresentation === 'order' && activeBlock.grammarLevel
    ? grammarBankFor(activeBlock.exerciseType, activeBlock.grammarLevel) : undefined
  const isGrammarOrder = isGrammaireDomain && activeBlock.grammarPresentation === 'order' &&
    (!grammarOrderBank || grammarOrderHasSentenceFilters(grammarOrderBank.units))
  if (!showVerbAndFormControls && !isGrammarOrder) return null

  const keepSyntax = isPhraseDomain && activeBlock.exerciseType.endsWith('-svc') && Boolean(activeBlock.libreItems?.length)
  const confirmReplacement = () => !activeBlock.grammarLevel || !activeBlock.libreItems?.length ||
    window.confirm('Ces filtres remplaceront les modifications manuelles de cet exercice. Continuer ?')
  const grammarChange = activeBlock.grammarLevel ? { grammarSnapshot: undefined } : {}
  const phraseChange = isPhraseDomain ? { phraseItems: undefined, phraseInstruction: undefined } : {}
  const freezeChange = keepSyntax ? {} : clearLibreContentFreeze()
  const formChange = {
    ...clearLibreContentFreeze(),
    verbGroup: activeBlock.verbGroup === 'libre' ? 'er' as const : activeBlock.verbGroup,
    ...phraseChange,
  }
  const controls = <>
    <PhrasePolarityControl
      value={activeBlock.phrasePolarity ?? (isPhraseDomain && isNegativePhraseTheme(activeBlock.topic) ? 'negative' : 'positive')}
      canSelect={isGrammarOrder ? phrasePolarity => grammarEligibleCount({ ...activeBlock, phrasePolarity }) > 0 : undefined}
      onChange={phrasePolarity => {
        if (!confirmReplacement()) return
        const count = isGrammarOrder
          ? Math.max(1, Math.min(activeBlock.count, grammarEligibleCount({ ...activeBlock, phrasePolarity })))
          : activeBlock.count
        updatePage({ ...freezeChange, ...grammarChange, ...phraseChange, phrasePolarity, count })
      }}
    />
    {showVerbAndFormControls && <PhraseFormControls
      sentenceType={activeBlock.phraseSentenceType ?? 'declarative'}
      voice={activeBlock.phraseVoice ?? 'active'}
      onSentenceType={phraseSentenceType => updatePage({ ...(keepSyntax ? {} : formChange), phraseSentenceType })}
      onVoice={phraseVoice => updatePage({ ...(keepSyntax ? {} : formChange), phraseVoice })}
    />}
    <PhraseCategoryControls
      value={isSanteOrder ? { ...SIMPLE_SANTE_PHRASE_CATEGORIES, ...activeBlock.phraseCategories } : activeBlock.phraseCategories}
      onChange={phraseCategories => {
        if (!confirmReplacement()) return
        const cap = isPhraseThemeId(activeBlock.topic)
          ? phraseSelection(activeBlock.topic, activeBlock.verbGroup ?? 'er', phraseCategories).frames.length
          : isGrammarOrder ? grammarEligibleCount({ ...activeBlock, phraseCategories }) : activeBlock.count
        updatePage({
          ...freezeChange, ...grammarChange, ...phraseChange, phraseCategories,
          ...(keepSyntax ? {} : { count: Math.max(1, Math.min(activeBlock.count, cap)) }),
        })
      }}
    />
  </>

  if (libreMode) return controls
  return (
    <details className="phrase-settings" key={activeBlock.exerciseType}>
      <summary>Réglages des phrases</summary>
      <div className="phrase-settings-fields">{controls}</div>
    </details>
  )
}
