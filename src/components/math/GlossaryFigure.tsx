import { mathGlossaryFigureDescription, mathGlossaryFigureSource } from '@/math/glossary-banks'

const figures = import.meta.glob<string>([
  '../../math/media/glossary/*.png',
  '../../math/media/glossary/topics/*/*.webp',
  '../../math/media/theory/falc/*.png',
], {
  eager: true, import: 'default', query: '?url',
})

export function GlossaryFigure({ id }: { id: string }) {
  const source = mathGlossaryFigureSource(id)
  const src = source.startsWith('theory/')
    ? figures[`../../math/media/theory/falc/${source.slice('theory/'.length)}.png`]
    : figures[`../../math/media/glossary/topics/${source}.webp`] ?? figures[`../../math/media/glossary/${source}.png`]
  return src && <img className="glossary-figure" src={src} alt={mathGlossaryFigureDescription(id)} width={640} height={480} />
}
