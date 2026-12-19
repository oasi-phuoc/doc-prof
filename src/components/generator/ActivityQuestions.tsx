import { createContext, Fragment, useContext, useEffect, useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { RefreshIcon } from './WorksheetSheet'
import type { MathItem, WorksheetBlock } from '@/math/types'
import { hasMathAudioPrompts } from '@/math/audio-prompts'
import { MathExerciseAudio } from '@/components/math/MathExerciseAudio'
import { ActivityRecordings, itemRecordings } from './ActivityRecordings'

const ACTIONS = [
  { key: 'previous', label: 'Monter', path: 'M14 6l-6 6 6 6M8 12h11' },
  { key: 'next', label: 'Descendre', path: 'M10 6l6 6-6 6m6-6H5' },
  { key: 'duplicate', label: 'Dupliquer', path: 'M8 8h12v12H8zM4 16V4h12' },
  { key: 'remove', label: 'Supprimer', path: 'M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6' },
] as const

export function QuestionLockIcon({ locked }: { locked: boolean }) {
  return <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3.5" y="7" width="9" height="7" rx="1.5" />
    <path d={locked ? 'M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7' : 'M5.5 7V4.5a2.5 2.5 0 0 1 5 0'} />
  </svg>
}

export function QuestionRemoveIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ACTIONS[3].path} /></svg>
}

export type QuestionActions = Partial<Record<typeof ACTIONS[number]['key'], () => void>>

export function editableItemQuestion(items: MathItem[], index: number, onChange: (items: MathItem[]) => void, maxQuestions?: number) {
  const item = items[index]!
  const move = (target: number) => onChange(items.with(index, items[target]!).with(target, item))
  return {
    id: item.libreId,
    locked: item.libreLocked,
    toggleLock: () => onChange(items.with(index, { ...item, libreLocked: !item.libreLocked })),
    actions: {
      previous: index > 0 ? () => move(index - 1) : undefined,
      next: index < items.length - 1 ? () => move(index + 1) : undefined,
      duplicate: maxQuestions === undefined || items.length < maxQuestions ? () => onChange(items.toSpliced(index + 1, 0, {
        ...item, libreId: crypto.randomUUID(), libreLocked: undefined,
      })) : undefined,
      remove: !item.libreLocked && items.length > 1 ? () => onChange(items.toSpliced(index, 1)) : undefined,
    },
  }
}

export function UnlockedQuestionsRefresh({ onClick, label = 'Régénérer les questions déverrouillées' }: {
  onClick: () => void
  label?: string
}) {
  return <button type="button" className="libre-item-reroll" aria-label={label} title={label} onClick={onClick}>
    <RefreshIcon />
  </button>
}

export const ActivityQuestionsContext = createContext<{
  target: HTMLElement | null
  instructionTarget: HTMLElement | null
  block?: WorksheetBlock
  selected: ReadonlySet<string>
  toggle: (key: string) => void
  open: (key: string) => void
  keepQuestions: (group: string, keys: readonly string[]) => void
} | null>(null)

// La consigne suit les sélecteurs de questions, juste avant les réglages du corrigé.
export function ActivityInstruction({ children }: { children: ReactNode }) {
  const context = useContext(ActivityQuestionsContext)
  if (!context) return children
  return context.instructionTarget && createPortal(children, context.instructionTarget)
}

export function ActivityQuestions<T>({ items, question, children, as: List = 'ul', className, numbered = true, selectionActions, vocabulary, objects, audio }: {
  items: readonly T[]
  question: (item: T, index: number) => {
    id?: string | number
    number?: number | string
    locked?: boolean
    toggleLock?: () => void
    actions?: QuestionActions
  }
  children: (item: T, index: number) => ReactNode
  as?: 'ul' | 'div'
  className?: string
  numbered?: boolean
  selectionActions?: (selected: readonly T[]) => ReactNode
  vocabulary?: { add?: () => string }
  objects?: { label: string; title: string }
  audio?: (item: T, index: number) => readonly string[]
}) {
  const context = useContext(ActivityQuestionsContext)
  const group = `${useId()}/`
  const rows = items.map((item, index) => {
    const { id, number, ...settings } = question(item, index)
    return { item, index, id, number: number ?? index + 1, key: `${group}${id ?? index}`, ...settings }
  })
  const keepQuestions = numbered ? context?.keepQuestions : undefined
  useEffect(() => {
    keepQuestions?.(group, rows.map(({ key }) => key))
  })
  useEffect(() => () => keepQuestions?.(group, []), [group, keepQuestions])

  const render = ({ key, item, index }: typeof rows[number]) => <Fragment key={key}>{children(item, index)}</Fragment>
  const groupLabel = objects?.title ?? (vocabulary ? 'Mots du vocabulaire' : 'Questions')
  const itemLabel = objects?.label ?? (vocabulary ? 'Mot' : 'Question')
  const addWord = vocabulary?.add
  if (!numbered || !context) {
    return <List className={className} aria-label={groupLabel}>{rows.map(render)}</List>
  }
  if (!rows.length) return null

  const singleQuestion = rows.length === 1 && !objects && !vocabulary
  const selected = rows.filter(({ key }) => context.selected.has(key))
  const audioBlock = context.block && hasMathAudioPrompts(context.block.exerciseType) ? context.block : undefined
  const showActions = rows.some(row => row.actions && Object.values(row.actions).some(Boolean))
  return (
    <>
      <div className="activity-question-buttons" role="group" aria-label={groupLabel}>
        {rows.map(({ key, id, number, locked, toggleLock, actions, item, index }) => (
          <div key={key} className="activity-question-control">
            <div className="activity-question-button" data-selected={context.selected.has(key)}>
              <button type="button" className={singleQuestion ? 'activity-question-number is-single' : 'activity-question-number'}
                aria-label={singleQuestion ? 'Modifier' : `${itemLabel} ${number}`}
                data-question-key={key} data-question-object={objects ? true : undefined} data-question-index={index} data-question-id={id}
                title={`Modifier · ${itemLabel} ${number}`} aria-expanded={context.selected.has(key)} aria-controls="activity-options-panel"
                onClick={() => objects || vocabulary ? context.open(key) : context.toggle(key)}>{singleQuestion ? 'Modifier' : number}</button>
              {toggleLock && (
                <button type="button" className="activity-question-lock" aria-label={`Verrou de la question ${number}`}
                  aria-pressed={Boolean(locked)} title={locked ? `Déverrouiller la question ${number}` : `Verrouiller la question ${number}`}
                  onClick={toggleLock}>
                  <QuestionLockIcon locked={Boolean(locked)} />
                </button>
              )}
            </div>
            {audioBlock ? <details className="activity-recordings">
              <summary>Audio</summary>
              <MathExerciseAudio block={audioBlock} questionIndex={index} />
            </details> : <ActivityRecordings sources={audio?.(item, index) ??
              (item && typeof item === 'object' && 'layout' in item && 'answer' in item ? itemRecordings(item as MathItem) : [])} />}
            {showActions && actions && <div className="activity-question-actions">
              {ACTIONS.map(({ key: action, label, path }) => {
                if (rows.length === 1 && !actions[action]) return null
                const name = `${label} la question ${number}`
                return <button key={action} type="button" aria-label={name} title={name} disabled={!actions[action]} onClick={actions[action]}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
                </button>
              })}
            </div>}
          </div>
        ))}
        {addWord && <div className="activity-question-button">
          <button type="button" className="activity-question-number" aria-label="Ajouter un mot et une image"
            aria-controls="activity-options-panel" onClick={() => context.open(group + addWord())}>+</button>
        </div>}
      </div>
      {context.target && selected.length > 0 && createPortal(
        <>
          {selected.length > 1 && selectionActions?.(selected.map(({ item }) => item))}
          <List className={className} aria-label={objects?.title ?? (vocabulary ? 'Mot sélectionné' : 'Questions sélectionnées')}>{selected.map(render)}</List>
        </>,
        context.target,
      )}
    </>
  )
}
