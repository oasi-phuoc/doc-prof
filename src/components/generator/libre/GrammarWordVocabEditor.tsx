import type { MathItem } from '@/math/types'
import { wordVocabImage } from '@/grammaire/exercises/word-vocab'
import { ImageField, TextField } from '@/tcf/fields'

type Props = {
  items: MathItem[]
  instruction: string
  onChange: (items: MathItem[], instruction: string) => void
  onRegenerate?: (id?: string) => void
  onReset?: () => void
}

export function GrammarWordVocabEditor({ items, instruction, onChange, onRegenerate, onReset }: Props) {
  const hasUnlocked = items.some((item) => !item.libreLocked)
  const hasLocked = items.some((item) => item.libreLocked)
  const changeItem = (index: number, item: MathItem) =>
    onChange(items.map((current, position) => position === index ? item : current), instruction)

  return (
    <div className="quad-libre-block">
      <TextField label="Consigne" value={instruction} onChange={(next) => onChange(items, next)} multiline rows={2} />
      <div className="libre-unit-actions">
        {onRegenerate && hasUnlocked && <button type="button" className="tcf-btn" onClick={() => onRegenerate()}>
          Remplacer les cartes déverrouillées
        </button>}
        {onReset && <button type="button" className="tcf-btn" disabled={hasLocked} onClick={onReset}>
          Revenir à la banque
        </button>}
      </div>
      {items.map((item, index) => {
        const card = item.grammarWordVocab
        if (!card) return null
        return (
          <details key={item.libreId} className="libre-theory-block">
            <summary>{index + 1}. {card.label || 'Mot à renseigner'}{item.libreLocked ? ' · Verrouillée' : ''}</summary>
            <TextField label="Mot ou expression" value={card.label} onChange={(label) =>
              changeItem(index, { ...item, answer: label, grammarWordVocab: { ...card, label, audioSrc: undefined } })} />
            <ImageField durable label="Illustration" value={card.image ?? wordVocabImage(card.id) ?? ''}
              onChange={(image) => changeItem(index, { ...item, grammarWordVocab: { ...card, image: image || undefined } })} />
            <TextField label="Description de l’image" value={card.imageAlt ?? ''} onChange={(imageAlt) =>
              changeItem(index, { ...item, grammarWordVocab: { ...card, imageAlt: imageAlt || undefined } })} />
            <TextField label="Indice" value={card.clue ?? ''} onChange={(clue) =>
              changeItem(index, { ...item, grammarWordVocab: { ...card, clue: clue || undefined } })} />
            <div className="libre-unit-actions">
              <button type="button" className="tcf-btn" aria-pressed={Boolean(item.libreLocked)}
                onClick={() => changeItem(index, { ...item, libreLocked: !item.libreLocked })}>
                {item.libreLocked ? 'Déverrouiller' : 'Verrouiller'}
              </button>
              {onRegenerate && item.libreId && <button type="button" className="tcf-btn" disabled={item.libreLocked}
                onClick={() => onRegenerate(item.libreId)}>Remplacer la carte</button>}
            </div>
          </details>
        )
      })}
    </div>
  )
}
