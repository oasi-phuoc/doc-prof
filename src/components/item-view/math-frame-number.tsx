import { createContext, useContext, type ReactNode } from 'react'
import './math-frame-number.css'

// Un seul cadre principal par question. Les cases de chiffres, les cases à
// cocher et les champs de calcul intermédiaires restent disponibles en entier.
type Label = string | number | null
const MathFrameNumber = createContext<Label>(null)

export function ItemContent({ frameNumber, children }: { frameNumber: Label; children: ReactNode }) {
  return <div className="item-content">
    <MathFrameNumber.Provider value={frameNumber}>{children}</MathFrameNumber.Provider>
  </div>
}

export function FrameNumber() {
  const label = useContext(MathFrameNumber)
  return label === null ? null : <span className="item-number">{label}.</span>
}
