import { normalizeTheoryBlocks, theorySpacerDivisor, type GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { GrammaireTheoryDoc } from '../types'
import { falcOpenings } from './falc-openings'
import { falcContextualLessons } from './falc-contextes'
import { falcPractices } from './falc-exercices'
import { falcDiagramVisuals, falcVisualPlans } from './falc-visuels'
import { falcDiagrams } from './falc-schemas'
import { falcA4Cuts, falcA5Cuts } from './falc-pagination'
import { falcRevisions } from './falc-revisions'

const placeIllustration: GrammarTheoryBlock = {
  kind: 'image-row',
  label: 'Deux positions du vélo autour de la même maison',
  cells: [
    { src: '/lib/images/grammaire/theorie/velo-devant.png', alt: 'Le vélo est devant la porte bleue, du côté de l’entrée.', caption: 'Le vélo est devant la maison.' },
    { src: '/lib/images/grammaire/theorie/velo-derriere.png', alt: 'Le même vélo est du côté du jardin, contre le mur à l’arrière de la maison.', caption: 'Le vélo est derrière la maison.' },
  ],
}

/** Les blocs de détail gardent leur ordre et chaque exemple garde sa forme. */
function readingBlocks(blocks: GrammarTheoryBlock[], revise: (text: string) => string): GrammarTheoryBlock[] {
  return blocks.flatMap<GrammarTheoryBlock>(block => {
    if (block.kind === 'section') return readingBlocks(block.blocks, revise)
    if (block.kind === 'paragraph') {
      if (theorySpacerDivisor(block.text)) return []
      const text = revise(block.text)
      const warning = /^\{c\}Attention\s*:\s*\{\/c\}\s*(.*)$/u.exec(text)
      if (warning) return [{ kind: 'attention', text: warning[1]! }]
      return [{ ...block, text }]
    }
    if (block.kind === 'examples') {
      return [{ ...block, items: block.items.map(item => typeof item === 'string' ? revise(item) : { ...item, text: revise(item.text) }) }]
    }
    if (block.kind === 'table') return [{ ...block, rows: block.rows.map(row => row.map(revise)) }]
    return normalizeTheoryBlocks([block])
  })
}

export function falcLessonBlocks(doc: GrammaireTheoryDoc, paper: 'a4' | 'a5' = 'a4'): GrammarTheoryBlock[] | undefined {
  const contextual = falcContextualLessons[doc.id]
  const cuts = (paper === 'a5' ? falcA5Cuts : falcA4Cuts)[doc.id]
  if (contextual) {
    const blocks: GrammarTheoryBlock[] = [
      { kind: 'heading', text: doc.title },
      contextual.comparison,
      ...contextual.repere.map(text => ({ kind: 'paragraph', text } as const)),
      ...(paper === 'a5' ? [{ kind: 'page' } as const] : []),
      contextual.practice,
      ...(contextual.reference.length ? [{ kind: 'page' } as const, ...contextual.reference] : []),
    ]
    return cuts ? withPageCuts(blocks.filter(block => block.kind !== 'page'), cuts) : blocks
  }
  const opening = falcOpenings[doc.id]
  const [title, ...source] = doc.blocks
  if (!opening || title?.kind !== 'heading') return undefined
  const revisions = falcRevisions[doc.id]

  const visuals = falcVisualPlans[doc.id]
  const diagram = falcDiagrams[doc.id]
  const illustrations = falcDiagramVisuals[doc.id]
  const openingExample: GrammarTheoryBlock = doc.id === 'e6' ? placeIllustration : visuals ? {
    kind: 'image-row',
    label: doc.title,
    cells: visuals.map(({ src, caption, alt, description, exampleIndex }, index) => ({
      src,
      caption,
      alt,
      description,
      example: visuals.length === 1 && exampleIndex === undefined
        ? opening.examples.join('/n')
        : opening.examples[exampleIndex ?? index],
    })),
  } : (diagram && illustrations ? { ...diagram, illustrations } : diagram) ??
    { kind: 'examples', items: opening.examples, marker: 'border' }
  const practice = falcPractices[doc.id]
  const blocks: GrammarTheoryBlock[] = [
    title,
    openingExample,
    { kind: 'paragraph', text: opening.lines.join('/n') },
    ...readingBlocks(source, text => revisions?.[text] ?? text).flatMap<GrammarTheoryBlock>(block => block.kind === 'page'
      ? [...(cuts ? [] : [block]), { kind: 'heading', text: opening.reference, sub: true }]
      : [block]),
    ...(practice ? [practice] : []),
  ]
  return cuts ? withPageCuts(blocks, cuts) : blocks
}

function withPageCuts(blocks: GrammarTheoryBlock[], cuts: readonly number[]): GrammarTheoryBlock[] {
  return blocks.flatMap<GrammarTheoryBlock>((block, index) => cuts.includes(index)
    ? [{ kind: 'page' }, block]
    : [block])
}
