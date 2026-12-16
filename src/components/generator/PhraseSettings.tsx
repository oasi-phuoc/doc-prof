import { useState } from 'react'
import { isNegativePhraseTheme } from '@/francais/phrase-themes'
import type { Domain, ExerciseBlock } from '@/math/types'
import { SIMPLE_SANTE_PHRASE_CATEGORIES } from '@/sante/phrases'
import { PhrasePolarityControl } from './PhrasePolarityControl'
import { PhraseFormControls } from './PhraseFormControls'
import { PhraseCategoryControls } from './PhraseCategoryControls'
import { phraseSettingsKind, type ApplyPhraseSettings, type PhraseFilters } from './phrase-settings'

export function PhraseSettings({ domain, activeBlock, onApply }: {
  domain: Domain
  activeBlock: ExerciseBlock
  onApply: ApplyPhraseSettings
}) {
  const [edits, setEdits] = useState<PhraseFilters>({})
  const [feedback, setFeedback] = useState('')
  const kind = phraseSettingsKind(domain, activeBlock)
  if (!kind) return null

  const forms = kind !== 'grammaire'
  const savedGroup = activeBlock.verbGroup === 'libre' ? undefined : activeBlock.verbGroup
  const filters: PhraseFilters = {
    ...(forms && {
      verbGroup: savedGroup ?? (kind === 'gattegno' ? 'er' : 'mixte'),
      phraseSentenceType: activeBlock.phraseSentenceType ?? 'declarative',
      phraseVoice: activeBlock.phraseVoice ?? 'active',
    }),
    phrasePolarity: activeBlock.phrasePolarity ?? (kind === 'gattegno' && isNegativePhraseTheme(activeBlock.topic) ? 'negative' : 'positive'),
    phraseCategories: {
      ...(kind === 'sante' && SIMPLE_SANTE_PHRASE_CATEGORIES),
      ...activeBlock.phraseCategories,
    },
    ...edits,
  }
  function change(next: PhraseFilters) {
    setEdits((previous) => ({ ...previous, ...next }))
    setFeedback('')
  }
  function apply(all: boolean) {
    const result = onApply(filters, all)
    setFeedback(result.message)
    if (result.applied) setEdits({})
  }

  return (
    <details className="phrase-settings">
      <summary>Réglages des phrases</summary>
      <div className="phrase-settings-fields">
        {forms && <div className="mode-toggle-block">
          <b>Verbes</b>
          <div className="mode-toggle is-4" role="group" aria-label="Groupe de verbes">
            {([['er', '1er'], ['ir', '2e'], ['autres', '3e'], ['mixte', 'Mixte']] as const).map(([group, label]) =>
              <button key={group} type="button" aria-pressed={filters.verbGroup === group}
                className={filters.verbGroup === group ? 'active' : ''}
                onClick={() => change({ verbGroup: group })}>{label}</button>,
            )}
          </div>
        </div>}
        <PhrasePolarityControl value={filters.phrasePolarity ?? 'positive'}
          onChange={(phrasePolarity) => change({ phrasePolarity })} />
        {forms && <PhraseFormControls
          sentenceType={filters.phraseSentenceType ?? 'declarative'}
          voice={filters.phraseVoice ?? 'active'}
          onSentenceType={(phraseSentenceType) => change({ phraseSentenceType })}
          onVoice={(phraseVoice) => change({ phraseVoice })} />}
        <PhraseCategoryControls value={filters.phraseCategories}
          onChange={(phraseCategories) => change({ phraseCategories })} />
      </div>
      <div className="worksheet-draw-actions" role="group" aria-label="Appliquer les réglages des phrases">
        <button type="button" className="button small secondary" onClick={() => apply(false)}>
          Appliquer à cet exercice
        </button>
        <button type="button" className="button small secondary" onClick={() => apply(true)}>
          Appliquer à toute la fiche
        </button>
      </div>
      {feedback && <p className="muted" role="status">{feedback}</p>}
    </details>
  )
}
