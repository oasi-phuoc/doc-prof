import { FrameNumber } from './math-frame-number'
import type { CSSProperties, ReactNode } from 'react'
import { COMPARISON_ASSETS } from '@/math/comparison'

export function PictureAnswer({ value, label = 'Réponse', className = '', objectIndex, numbered }: {
  value?: ReactNode; label?: string; className?: string; objectIndex?: number; numbered?: boolean
}) {
  return <span data-edit-object={objectIndex} className={`picture-answer ${className}`} aria-label={value == null ? label : undefined}>
    {numbered && <FrameNumber />}{value ?? '\u00a0'}
  </span>
}

export function PictureCalculationLines({ calculation, result, resultLabel = 'Total' }: {
  calculation?: string; result?: string | number; resultLabel?: string
}) {
  return <div className="picture-multiply-answers">
    <span>Calcul :</span><PictureAnswer label="Calcul" value={calculation} />
    <span>{resultLabel} :</span><PictureAnswer label={resultLabel} value={result} />
  </div>
}

export function PictureSprite({ file, index, columns = 3, rows = 1, className = '' }: {
  file: string; index: number; columns?: number; rows?: number; className?: string
}) {
  const style = { '--sprite-columns': columns, '--sprite-rows': rows,
    '--sprite-x': index % columns, '--sprite-y': Math.floor(index / columns) } as CSSProperties
  return <span className={`picture-sprite ${className}`} style={style} aria-hidden="true">
    <img src={COMPARISON_ASSETS + file + '.webp'} alt="" />
  </span>
}

export function ChoiceNumber({ value, selected, className = '' }: { value: number; selected: boolean; className?: string }) {
  return <span className={`picture-choice ${className}${selected ? ' is-solution' : ''}`}>{value}</span>
}

export function TileGrid({ rows, columns, className = '', covered = false }: {
  rows: number; columns: number; className?: string; covered?: boolean
}) {
  return <span role="img" aria-label={covered ? 'Quadrillage partiellement couvert par un parasol' : 'Quadrillage à compter'}
    className={`picture-tile-grid ${className}`}
    style={{ '--tile-columns': columns, '--tile-rows': rows } as CSSProperties}>
    {covered && <span className="picture-parasol" aria-hidden="true" />}
  </span>
}
