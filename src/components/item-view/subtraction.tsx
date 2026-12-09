import { subtractionObjects, type SubtractionObjectGroup } from '@/math/subtraction-objects'
import { createRng, shuffle } from '@/math/rng'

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

export function PictureSubtractionEquation({ values, show }: { values: readonly [number, number, number]; show: boolean }) {
  const labels = ['Nombre au départ', 'Nombre retiré', 'Résultat']
  return <div className="picture-subtraction-equation" aria-label="Soustraction">
    {values.map((value, index) => <span className="picture-subtraction-term" key={index}>
      {index > 0 && <span>{index === 1 ? '−' : '='}</span>}
      <span className={`answer-line-field compact${show ? ' filled' : ''}`} aria-label={labels[index]}>
        {show ? value : '\u00a0'}
      </span>
    </span>)}
  </div>
}

export function SheepPenView({ start, eaten, dogs, seed, number, show }: {
  start: number; eaten: number; dogs: number; seed: number; number: number; show: boolean
}) {
  const animals = shuffle(createRng(seed), [
    ...Array.from({ length: start }, (_, i) => `mouton-${i % 4 + 1}`),
    ...Array.from({ length: dogs }, () => 'chien'),
    ...Array<string | undefined>(14 - start - dogs).fill(undefined),
  ])
  return <div className="sheep-pen-exercise" data-pen-color={number % 2 ? 'green' : 'ochre'}>
    <div className="sheep-pen">
      {animals.map((animal, index) => <span className="sheep-pen-slot" key={index}>
        {animal === 'chien'
          ? <span className="sheep-pen-dog"><img src="/lib/images/tcf/qcm-audit/vocab-chiens.webp" alt="Chien de berger" /></span>
          : animal && <img src={`/lib/images/maths/collections/${animal}.webp`} alt="Mouton" />}
      </span>)}
    </div>
    <div className="sheep-pen-wolf">
      <img src="/lib/images/vocabulaire/animaux-sauvages/loup.webp" alt="Loup" />
      <strong aria-label={`${eaten} ${eaten === 1 ? 'mouton mangé' : 'moutons mangés'}`}>{eaten}</strong>
    </div>
    <PictureSubtractionEquation values={[start, eaten, start - eaten]} show={show} />
  </div>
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
