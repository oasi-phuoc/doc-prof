import type { CSSProperties, ReactNode } from 'react'
import { MathTheoryPanel } from '@/components/item-view/math-theory-panel'
import { TheoryRichText } from '@/components/item-view/theory-marks'
import { theoryStudyRole, theoryStudyTitle, type StudyTheoryRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'
import './study-theory.css'
import './guided-grammar-theory.css'
import './source-grammar-theory.css'
import './black-grammar-frames.css'

const panels: Record<StudyTheoryRole, { title: string; accent?: 'goal' | 'words' | 'attention' | 'summary' }> = {
  objective: { title: 'Objectif', accent: 'goal' },
  recall: { title: 'Je me souviens' },
  discovery: { title: 'Je découvre', accent: 'goal' },
  rule: { title: 'Je comprends' },
  words: { title: 'Mots', accent: 'words' },
  example: { title: 'Je forme' },
  practice: { title: 'J’utilise' },
  warning: { title: 'Attention', accent: 'attention' },
  summary: { title: 'Je retiens', accent: 'summary' },
}

type Group = {
  role: StudyTheoryRole
  indexes: number[]
  words?: MathItem['studyTheoryWords']
  grammar?: MathItem['grammarStudy']
}

export function StudyTheoryLayout({ items, content, fallbackTitle }: {
  items: readonly MathItem[]
  content: readonly ReactNode[]
  fallbackTitle?: string
}) {
  const first = items[0]?.theoryBlock
  const grammar = items.find(item => item.grammarStudy)?.grammarStudy
  const hasTitle = first?.kind === 'heading' && (!first.sub || theoryStudyTitle(first.text) === fallbackTitle)
  const title = theoryStudyTitle(hasTitle ? first.text : grammar?.title ?? fallbackTitle ?? '')
  const groups: Group[] = []

  items.forEach((item, index) => {
    if (index === 0 && hasTitle) return
    const block = item.theoryBlock
    const previous = groups.at(-1)
    const role = theoryStudyRole(item, previous?.role)
    if (block?.kind === 'heading' && theoryStudyTitle(block.text) === title) return
    if (previous?.role === role) {
      previous.indexes.push(index)
      previous.words ??= item.studyTheoryWords
      previous.grammar ??= item.grammarStudy
    } else groups.push({ role, indexes: [index], words: item.studyTheoryWords, grammar: item.grammarStudy })
  })

  const openingPair = grammar?.strict && groups[0]?.role === 'objective' && groups[1]?.role === 'words'
  const spacing = grammar?.spacing
  const style = spacing ? {
    '--study-card-width': `${spacing.cardWidthPercent}%`,
    '--study-card-columns': spacing.cardColumns.map(weight => `minmax(0, ${weight}fr)`).join(' '),
    '--theory-falc-tab-width': `${spacing.exampleGapPx}px`,
  } as CSSProperties : undefined

  return (
    <article className={`addition-theory study-theory${openingPair ? ' has-opening-pair' : ''}`}
      data-grammar-study={grammar?.source ? 'source' : grammar?.strict ? 'guided' : grammar ? 'adapted' : undefined}
      data-black-frames={grammar?.blackFrames || undefined} style={style}>
      {hasTitle && grammar?.level && <p className="grammar-study-level">Fiche {grammar.level}</p>}
      {title && (!grammar?.strict || hasTitle || grammar.source) && <h2>{title}</h2>}
      {grammar?.objective && <MathTheoryPanel {...panels.objective}><p>{grammar.objective}</p></MathTheoryPanel>}
      {grammar?.reminder && <MathTheoryPanel {...panels.recall}><p>{grammar.reminder}</p></MathTheoryPanel>}
      {groups.map(({ role, indexes, words, grammar: presentation }, index) => {
        const panel = panels[role]
        return (
          <div className={words?.length ? 'study-theory-stage study-theory-pair' : 'study-theory-stage'}
            data-study-role={role} data-study-layout={presentation?.layout} key={index}>
            <MathTheoryPanel title={grammar?.strict && role === 'warning' ? 'Attention !' : panel.title}
              accent={grammar && role === 'discovery' ? undefined : panel.accent}
              number={presentation?.number}>
              {presentation?.intro && <p className="study-theory-stage-intro"><TheoryRichText text={presentation.intro} /></p>}
              <div className="study-theory-blocks">
                {indexes.map(itemIndex => (
                  <div data-study-block={items[itemIndex]?.theoryBlock?.kind} key={itemIndex}>{content[itemIndex]}</div>
                ))}
              </div>
            </MathTheoryPanel>
            {words?.length ? <MathTheoryPanel {...panels.words}>
              <dl className="study-theory-words">
                {words.map(([word, definition]) => <div key={word}>
                  <dt><TheoryRichText text={word} /></dt><dd><TheoryRichText text={definition} /></dd>
                </div>)}
              </dl>
            </MathTheoryPanel> : null}
          </div>
        )
      })}
    </article>
  )
}
