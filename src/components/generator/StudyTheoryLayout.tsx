import type { ReactNode } from 'react'
import { MathTheoryPanel } from '@/components/item-view/math-theory-panel'
import { theoryStudyRole, theoryStudyTitle, type StudyTheoryRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'
import './study-theory.css'

const panels: Record<StudyTheoryRole, { title: string; accent?: 'goal' | 'words' | 'attention' | 'summary' }> = {
  objective: { title: 'Objectif', accent: 'goal' },
  discovery: { title: 'Je découvre', accent: 'goal' },
  rule: { title: 'Je comprends' },
  words: { title: 'Mots', accent: 'words' },
  example: { title: 'Je forme' },
  practice: { title: 'J’utilise' },
  warning: { title: 'Attention', accent: 'attention' },
  summary: { title: 'Je retiens', accent: 'summary' },
}

export function StudyTheoryLayout({ items, content, fallbackTitle }: {
  items: readonly MathItem[]
  content: readonly ReactNode[]
  fallbackTitle?: string
}) {
  const first = items[0]?.theoryBlock
  const hasTitle = first?.kind === 'heading' && (!first.sub || theoryStudyTitle(first.text) === fallbackTitle)
  const title = theoryStudyTitle(hasTitle ? first.text : fallbackTitle ?? '')
  const groups: { role: StudyTheoryRole; indexes: number[]; words?: MathItem['studyTheoryWords'] }[] = []

  items.forEach((item, index) => {
    if (index === 0 && hasTitle) return
    const block = item.theoryBlock
    const previous = groups.at(-1)
    const role = theoryStudyRole(item, previous?.role)
    if (block?.kind === 'heading' && theoryStudyTitle(block.text) === title) return
    if (previous?.role === role) {
      previous.indexes.push(index)
      previous.words ??= item.studyTheoryWords
    } else groups.push({ role, indexes: [index], words: item.studyTheoryWords })
  })

  return (
    <article className="addition-theory study-theory">
      {title && <h2>{title}</h2>}
      {groups.map(({ role, indexes, words }, index) => (
        <div className={words?.length ? 'study-theory-stage study-theory-pair' : 'study-theory-stage'} data-study-role={role} key={index}>
          <MathTheoryPanel {...panels[role]}>
            <div className="study-theory-blocks">
              {indexes.map(itemIndex => <div data-study-block={items[itemIndex]?.theoryBlock?.kind} key={itemIndex}>{content[itemIndex]}</div>)}
            </div>
          </MathTheoryPanel>
          {words?.length ? <MathTheoryPanel {...panels.words}>
            <dl className="study-theory-words">
              {words.map(([word, definition]) => <div key={word}><dt>{word}</dt><dd>{definition}</dd></div>)}
            </dl>
          </MathTheoryPanel> : null}
        </div>
      ))}
    </article>
  )
}
