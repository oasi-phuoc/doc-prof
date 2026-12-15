import type { CSSProperties } from 'react'
import { mathGlossaryFigureDescription, mathGlossaryFigureSource } from '@/math/glossary-banks'
import { glossaryTextExample } from '@/math/glossary-text-examples'
import { TheoryRichText } from '@/components/item-view/theory-marks'

import { MeasurementDrawing } from '@/components/item-view/measurement-workshop'
import { pythagorasGlossaryDiagrams } from '@/math/pythagoras-drawings'
import { volumeGlossaryDiagrams } from '@/math/volume-workshops'

const figures = import.meta.glob<string>([
  '../../math/media/glossary/*.png',
  '../../math/media/glossary/topics/*/*.webp',
  '../../math/media/theory/falc/*.png',
], {
  eager: true, import: 'default', query: '?url',
})

// End of the illustration in the 640 × 480 originals that include a separate caption below it.
const figureHeightWithoutCaption: Readonly<Record<string, number>> = {
  'addition/addition': 260, 'addition/signe-plus': 260, 'addition/somme': 270, 'addition/termes': 230,
  'aires/base': 388,
  'comparaison/egal': 245, 'comparaison/inferieur': 280, 'comparaison/superieur': 280,
  'compter/cardinal': 264, 'compter/paire': 340, 'compter/pointer': 277,
  'conversions/contenance': 345,
  'denombrement/compter-par': 340, 'denombrement/denombrer': 265, 'denombrement/deplacer': 340, 'denombrement/regrouper': 329,
  'division/division': 340, 'division/reste': 340,
  'expressions/variable': 230, 'figures/paralleles': 318, 'fonctions/image': 235, 'grandeurs-mesures/etalon': 355,
  'multiples/diviseur': 340, 'multiples/premier': 230, 'multiplication/facteur': 230, 'multiplication/multiplication': 340,
  'problemes/operation': 282, 'problemes/reponse': 260, 'relatifs/signe': 230,
  'soustraction/echange': 352, 'soustraction/quantite-depart': 260, 'soustraction/soustraction': 260,
  'volumes/unite-cubique': 393, 'vues-solides/vue-cote': 371, 'vues-solides/vue-dessus': 315, 'vues-solides/vue-face': 371,
}

export function GlossaryFigure({ id, legacyId }: { id: string; legacyId?: string }) {
  const example = glossaryTextExample(id, legacyId)
  if (example) return <div className="glossary-text-example"><TheoryRichText text={example} /></div>
  const source = mathGlossaryFigureSource(id)
  const alt = mathGlossaryFigureDescription(id)
  const diagram = volumeGlossaryDiagrams[source] ?? pythagorasGlossaryDiagrams[source]
  if (diagram) {
    return <div className="glossary-figure">
      <MeasurementDrawing activity={{ ...diagram, marks: diagram.marks.filter(mark => mark.kind !== 'text') }} show alt={alt} />
    </div>
  }
  const src = source.startsWith('theory/')
    ? figures[`../../math/media/theory/falc/${source.slice('theory/'.length)}.png`]
    : figures[`../../math/media/glossary/topics/${source}.webp`] ?? figures[`../../math/media/glossary/${source}.png`]
  const height = figureHeightWithoutCaption[source]
  const style = height ? { '--glossary-view-box': `inset(0 0 ${480 - height}px 0)` } as CSSProperties : undefined
  return src && <img className="glossary-figure" src={src} alt={alt} width={640} height={480} style={style} />
}
