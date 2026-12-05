import { normalizeTheoryBlocks, theorySpacerDivisor, type GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { StudyTheoryRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'
import type { GrammaireTheoryDoc } from '../types'
import { falcRevisions } from './falc-revisions'
import { sourceTheoryScenes } from './source-theory-scenes'
import { sourceTheoryWords } from './source-theory-words'
import { sourceTheoryCuts } from './source-theory-cuts'

const studyRoles = {
  regarder: 'discovery',
  expliquer: 'rule',
  retenir: 'summary',
} as const

const corrections: Record<string, string | undefined> = {
  'Je peux dire {c}au revoir{/c} de différents manières selon la situation.':
    'Je peux dire {c}au revoir{/c} de différentes manières selon la situation.',
  'Je parle d’une action {g}déjà faite{/g} après que.':
    'Je parle d’une action {c}déjà faite{/c} au moment dont on parle.',
}

function reviseSource(block: GrammarTheoryBlock, revise: (text: string) => string): GrammarTheoryBlock {
  if (block.kind === 'paragraph' || block.kind === 'attention' || block.kind === 'astuce') {
    const text = revise(block.text)
    if (block.kind === 'paragraph') {
      const warning = /^\{c\}Attention\s*:\s*\{\/c\}\s*(.+)$/u.exec(text)
      if (warning) return { kind: 'attention', text: warning[1]! }
    }
    return { ...block, text }
  }
  if (block.kind === 'examples') {
    return { ...block, items: block.items.map(item => typeof item === 'string'
      ? revise(item) : { text: revise(item.text), wrong: item.wrong && revise(item.wrong) }) }
  }
  if (block.kind === 'table') return { ...block, headers: block.headers.map(revise), rows: block.rows.map(row => row.map(revise)) }
  return block
}

/** Le texte pédagogique de 51fee5444 est porté par les fiches source du catalogue. */
export function sourceGrammarTheoryItems(doc: GrammaireTheoryDoc, paper: 'a4' | 'a5' = 'a4'): MathItem[] {
  const result: MathItem[] = []
  const heading = doc.blocks[0]
  const presentation = { title: heading?.kind === 'heading' ? heading.text : doc.title, strict: true, source: true } as const
  const revisions = falcRevisions[doc.id]
  const revise = (text: string) => revisions?.[text] ?? corrections[text] ?? text.replaceAll('{c}indentité{/c}', '{c}identité{/c}')
  const scenes = sourceTheoryScenes[doc.id]

  function append(block: GrammarTheoryBlock, role?: StudyTheoryRole) {
    if (block.kind === 'paragraph' && theorySpacerDivisor(block.text)) return
    if (block.kind === 'page') {
      const previous = result.at(-1)
      if (previous) previous.theoryPageBreakAfter = true
      return
    }
    if (block.kind === 'section') {
      if (block.role === 'regarder' && scenes) append(scenes, 'discovery')
      for (const child of block.blocks) append(child, studyRoles[block.role])
      return
    }
    const theoryBlock = reviseSource(block, revise)
    result.push({
      layout: 'theory',
      prompt: `${doc.title}-${result.length}`,
      answer: '',
      noPoints: true,
      theoryBlock,
      grammarTheoryFalc: true,
      grammarStudy: presentation,
      studyTheoryRole: theoryBlock.kind === 'attention' ? 'warning' : role,
    })
  }

  for (const block of normalizeTheoryBlocks(doc.blocks)) {
    const role = block.kind === 'paragraph' ? 'objective' : undefined
    append(block, role)
    if (role === 'objective' && result.length === 2) {
      const glossary = sourceTheoryWords[doc.id]
      if (glossary) append({
        kind: 'table', headers: ['Mot', 'Sens'], colHeader: false, rowHeader: true, widths: [36, 64],
        rows: glossary.map(([term, definition]) => [`{c}${term}{/c}`, definition]),
      }, 'words')
    }
  }
  for (const start of sourceTheoryCuts[paper][doc.id] ?? []) {
    const previous = result[start - 1]
    if (previous) previous.theoryPageBreakAfter = true
  }
  return result
}
