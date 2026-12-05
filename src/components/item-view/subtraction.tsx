import { subtractionObjects, type SubtractionObjectGroup } from '@/math/subtraction-objects'

export function SubtractionObjectRow({ object, start, removed, transparent }: SubtractionObjectGroup & { transparent?: boolean }) {
  const { src, singular, plural } = subtractionObjects[object]
  const label = `${start} ${start === 1 ? singular : plural} au départ, ${removed} à enlever.`
  return (
    <span className="subtraction-object-row" role="img" aria-label={label}>
      {Array.from({ length: start }, (_, index) => (
        <span key={index} className={index >= start - removed ? 'is-removed' : undefined}>
          <img src={transparent ? `${import.meta.env.BASE_URL}lib/images/maths/addition/${object}.png` : src} alt="" />
        </span>
      ))}
    </span>
  )
}

export function SubtractionColumn({ numbers }: { numbers: readonly [number, number] }) {
  const [start, removed] = numbers
  const units = start % 10
  const tens = Math.floor(start / 10)
  const exchange = units < removed % 10
  const difference = start - removed
  return (
    <table className="subtraction-column" aria-label={`Soustraction posée de ${removed} à ${start}`}>
      <thead><tr><td /><th scope="col" aria-label="Dizaines">D</th><th scope="col" aria-label="Unités">U</th></tr></thead>
      <tbody>
        {exchange && <tr className="subtraction-exchange" aria-label="Après échange">
          <td /><td>{tens - 1}</td><td>{units + 10}</td>
        </tr>}
        <tr data-math-role="given"><td /><td>{exchange ? <s>{tens}</s> : tens}</td><td>{exchange ? <s>{units}</s> : units}</td></tr>
        <tr data-math-role="step"><td data-math-role="operator">−</td><td>{Math.floor(removed / 10)}</td><td>{removed % 10}</td></tr>
        <tr className="subtraction-column-result" data-math-role="result"><td /><td>{Math.floor(difference / 10)}</td><td>{difference % 10}</td></tr>
      </tbody>
    </table>
  )
}
