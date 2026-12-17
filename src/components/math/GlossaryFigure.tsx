import { mathGlossaryFigureDescription, mathGlossaryFigureSource } from '@/math/glossary-banks'
import { glossaryTextExample } from '@/math/glossary-text-examples'
import { TheoryRichText } from '@/components/item-view/theory-marks'

import { diagramForGlossary } from './glossary/diagram'

// Only the separate shape naming cards keep their dedicated artwork.
const cards = import.meta.glob<string>('../../math/media/glossary/topics/vocabulaire-formes/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

const figures = new Map(Object.entries(cards).map(([path, url]) => [path.split('/').at(-1), url]))

export function GlossaryFigure({ id, legacyId }: { id: string; legacyId?: string }) {
  const drawing = diagramForGlossary(id, legacyId)
  if (drawing) return drawing
  const example = glossaryTextExample(id, legacyId)
  if (example)
    return (
      <div className="glossary-text-example">
        <TheoryRichText text={example} />
      </div>
    )
  const source = mathGlossaryFigureSource(id)
  const src = figures.get(source.split('/').at(-1) + '.webp')
  return (
    src && (
      <img className="glossary-figure" src={src} alt={mathGlossaryFigureDescription(id)} width={640} height={480} />
    )
  )
}
