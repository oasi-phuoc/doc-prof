import { mathGlossaryFigureDescription } from '@/math/glossary-banks'

const figures = import.meta.glob<string>([
  '../../math/media/glossary/*.png',
  '../../math/media/glossary/topics/*/*.webp',
], {
  eager: true, import: 'default', query: '?url',
})

export function GlossaryFigure({ id }: { id: string }) {
  const src = figures[`../../math/media/glossary/topics/${id}.webp`] ?? figures[`../../math/media/glossary/${id}.png`]
  return src && <img className="glossary-figure" src={src} alt={mathGlossaryFigureDescription(id)} width={640} height={480} />
}
