import { FRISE_PALETTES, type Frise, type FrisePalette } from '@/logique/frise'
import type { PreviewMode } from '@/math/types'
import './logic-frieze.css'

export function LogicFrieze({ frise, mode, palette = 'primaire' }: { frise: Frise; mode: PreviewMode; palette?: FrisePalette }) {
  const { colors, names } = FRISE_PALETTES[palette] ?? FRISE_PALETTES.primaire
  return (
    <ol className="logic-frieze" aria-label="Frise à compléter">
      {frise.cells.map(({ shape, size, color }, index) => {
        const blank = frise.blanks.includes(index)
        const shown = !blank || mode === 'answers'
        return <li key={index} data-solution={blank && shown || undefined}
          aria-label={shown ? `${size} ${shape} ${names[color]}` : 'Case à compléter'}>
          {shown && <span className="logic-frieze-shape" data-shape={shape} data-size={size}
            style={{ backgroundColor: colors[color] }} aria-hidden="true" />}
        </li>
      })}
    </ol>
  )
}
