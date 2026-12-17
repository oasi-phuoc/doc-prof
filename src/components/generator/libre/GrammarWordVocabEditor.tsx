import { ActivityInstruction, ActivityQuestions, editableItemQuestion } from '../ActivityQuestions'
import type { MathItem } from '@/math/types'
import { grammarWordCards, wordVocabImage } from '@/grammaire/exercises/word-vocab'
import { ImageField, TextField } from '@/tcf/fields'

type Props = {
  maxQuestions?: number
  items: MathItem[]
  instruction: string
  onChange: (items: MathItem[], instruction: string) => void
  onRegenerate?: (id?: string) => void
  onReset?: () => void
  schoolVocabulary?: boolean
}

export function GrammarWordVocabEditor({ items, instruction, onChange, onRegenerate, onReset, maxQuestions, schoolVocabulary }: Props) {
  const hasUnlocked = items.some((item) => !item.libreLocked)
  const hasLocked = items.some((item) => item.libreLocked)
  const changeItem = (index: number, item: MathItem) =>
    onChange(items.map((current, position) => position === index ? item : current), instruction)
  function addWord() {
    const id = crypto.randomUUID()
    const [item] = grammarWordCards([{ id, label: '' }], items[0]?.grammarWordVocab?.recall === true)
    onChange([...items, { ...item!, libreId: id }], instruction)
    return id
  }

  return (
    <div className="quad-libre-block">
      <ActivityInstruction><TextField label="Consigne" value={instruction} onChange={(next) => onChange(items, next)} multiline rows={2} /></ActivityInstruction>
      <div className="libre-unit-actions">
        {onRegenerate && hasUnlocked && <button type="button" className="tcf-btn" onClick={() => onRegenerate()}>
          Remplacer les cartes déverrouillées
        </button>}
        {onReset && <button type="button" className="tcf-btn" disabled={hasLocked} onClick={onReset}>
          Revenir à la banque
        </button>}
      </div>
      <ActivityQuestions as="div" items={items}
        vocabulary={schoolVocabulary ? { add: maxQuestions == null || items.length < maxQuestions ? addWord : undefined } : undefined}
        question={(item, index) => schoolVocabulary ? { id: item.libreId }
          : editableItemQuestion(items, index, (next) => onChange(next, instruction), maxQuestions)}>
        {(item, index) => {
        const card = item.grammarWordVocab
        if (!card) return null
        return (
          <fieldset key={item.libreId} className="libre-grid-fields">
            <legend>{index + 1}. {card.label || 'Mot à renseigner'}{item.libreLocked ? ' · Verrouillée' : ''}</legend>
            <TextField label="Mot ou expression" value={card.label} onChange={(label) =>
              changeItem(index, { ...item, answer: label, grammarWordVocab: { ...card, label, audioSrc: undefined } })} />
            <ImageField durable removable={schoolVocabulary} label="Illustration" value={card.image ?? wordVocabImage(card.id) ?? ''}
              onChange={(image) => changeItem(index, { ...item, grammarWordVocab: { ...card,
                image: image || undefined, hideImageInRecall: undefined,
              } })} />
            <TextField label="Description de l’image" value={card.imageAlt ?? ''} onChange={(imageAlt) =>
              changeItem(index, { ...item, grammarWordVocab: { ...card, imageAlt: imageAlt || undefined } })} />
            <TextField label="Indice" value={card.clue ?? ''} onChange={(clue) =>
              changeItem(index, { ...item, grammarWordVocab: { ...card, clue: clue || undefined } })} />
            <div className="libre-unit-actions">
              {schoolVocabulary && <button type="button" className="tcf-btn" aria-pressed={Boolean(item.libreLocked)}
                onClick={() => changeItem(index, { ...item, libreLocked: !item.libreLocked })}>
                {item.libreLocked ? 'Déverrouiller le mot' : 'Verrouiller le mot'}
              </button>}
              {onRegenerate && item.libreId && <button type="button" className="tcf-btn" disabled={item.libreLocked}
                onClick={() => onRegenerate(item.libreId)}>Remplacer la carte</button>}
              {schoolVocabulary && items.length > 1 && !item.libreLocked && <button type="button" className="tcf-btn"
                onClick={() => onChange(items.toSpliced(index, 1), instruction)}>Retirer le mot</button>}
            </div>
          </fieldset>
        )
        }}
      </ActivityQuestions>
    </div>
  )
}
