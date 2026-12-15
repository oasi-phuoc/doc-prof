import { ANGLE_CLASSES, classificationAngleDrawing } from '@/math/geometry-practice'
import { FIGURE_PROPERTY_LABELS } from '@/math/figures-school'
import type { MathItem } from '@/math/types'
import { GeometryFigure } from '@/components/math/GeometryFigure'
import './classify-angles.css'

const savedAngles = import.meta.glob<string>('../../math/media/angles/*.png', { eager: true, query: '?url', import: 'default' })

export function ClassificationAngleImage({ id }: { id: string }) {
  const drawing = classificationAngleDrawing(id)
  if (!drawing) return <img className="math-exercise-image" src={savedAngles[`../../math/media/angles/${id}.png`]} alt="Angle à classer" />
  return <AngleDrawing drawing={drawing} />
}

export function AngleDrawing({ drawing: { degrees, rotation, lengths, color } }: {
  drawing: { degrees: number; rotation: number; lengths: readonly number[]; color: string }
}) {
  const point = (angle: number, length: number) => {
    const radians = angle * Math.PI / 180
    return [length * Math.cos(radians), length * Math.sin(radians)]
  }
  const a = point(rotation, lengths[0]!), b = point(rotation + degrees, lengths[1]!)
  const start = point(rotation, 13), end = point(rotation + degrees, 13)
  return <svg className="classification-angle-image" viewBox="-43 -43 86 86" role="img" aria-label="Angle à observer">
    <path d={`M 0 0 L ${start.join(' ')} A 13 13 0 0 1 ${end.join(' ')} Z`} fill={color} fillOpacity=".16" />
    <path d={`M ${start.join(' ')} A 13 13 0 0 1 ${end.join(' ')}`} stroke={color} strokeWidth="1.5" fill="none" />
    <path d={`M ${a.join(' ')} L 0 0 L ${b.join(' ')}`} stroke={color} strokeWidth="2.8" strokeLinecap="round" fill="none" />
    <circle r="2" fill={color} />
  </svg>
}

export function ClassifyAnglesTable({ items, show, offset }: { items: readonly MathItem[]; show: boolean; offset: number }) {
  return <table className="classify-angles-table" aria-label="Classement des angles">
    <thead><tr>
      <th scope="col">Angle</th>
      {ANGLE_CLASSES.map(label => <th scope="col" key={label}>{label[0]!.toUpperCase() + label.slice(1)}</th>)}
    </tr></thead>
    <tbody>{items.map((item, index) => <tr key={index}>
      <th scope="row"><span className="classify-angles-number">{offset + index + 1}.</span>
        {item.exerciseImage && <ClassificationAngleImage id={item.exerciseImage.id} />}
      </th>
      {ANGLE_CLASSES.map(label => {
        const checked = show && item.answer.toLowerCase() === label
        return <td key={label}><span className="classify-angles-check" role="img"
          aria-label={checked ? 'Case cochée' : 'Case vide'} data-worksheet-checked={checked || undefined} /></td>
      })}
    </tr>)}</tbody>
  </table>
}

export function FigurePropertiesTable({ items, show, offset }: { items: readonly MathItem[]; show: boolean; offset: number }) {
  return <table className="classify-angles-table figure-properties-table" aria-label="Propriétés des figures">
    <thead><tr><th scope="col">Figure</th>
      {FIGURE_PROPERTY_LABELS.map(label => <th scope="col" key={label}>{label}</th>)}
    </tr></thead>
    <tbody>{items.map((item, index) => <tr key={index}>
      <th scope="row"><span className="classify-angles-number">{offset + index + 1}.</span>
        <GeometryFigure type={item.figure} dims={{ ...item.dims, bare: true }} />
      </th>
      {FIGURE_PROPERTY_LABELS.map(label => <td key={label}>
        {show ? <strong>{item.propertyLines?.find(property => property.label === label)?.answer}</strong>
          : <span className="figure-properties-line" aria-label={`${label} de la figure ${offset + index + 1}`} />}
      </td>)}
    </tr>)}</tbody>
  </table>
}
