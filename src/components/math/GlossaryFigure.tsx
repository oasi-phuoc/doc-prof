import type { GlossaryFigureId } from '@/math/glossary-banks'

const figures = import.meta.glob<string>('../../math/media/glossary/*.png', {
  eager: true, import: 'default', query: '?url',
})

export function GlossaryFigure({ id }: { id: GlossaryFigureId }) {
  const src = figures[`../../math/media/glossary/${id}.png`]
  return src && <img className="glossary-figure" src={src} alt="" width={64} height={48} />
}
