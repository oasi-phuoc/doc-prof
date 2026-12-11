import { subtractionObjects, type SubtractionObjectGroup } from '@/math/subtraction-objects'
import { createRng, shuffle } from '@/math/rng'
import { columnItem } from '@/math/column-arith'

const SHEPHERD_BREEDS = [
  { file: 'border-collie', name: 'Border collie' },
  { file: 'berger-allemand', name: 'Berger allemand' },
  { file: 'berger-australien', name: 'Berger australien' },
  { file: 'berger-des-shetland', name: 'Berger des Shetland' },
  { file: 'bobtail', name: 'Bobtail' },
]
const COLLECTION_IMAGES = `${import.meta.env.BASE_URL}lib/images/maths/collections`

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
  const shepherds = shuffle(createRng(seed), SHEPHERD_BREEDS).slice(0, dogs)
  const animals = shuffle(createRng(seed), [
    ...Array.from({ length: start }, (_, i) => ({ file: `mouton-${i % 4 + 1}`, alt: 'Mouton' })),
    ...shepherds.map(({ file, name }) => ({ file: `enclos-moutons/${file}`, alt: `Chien de berger (${name})` })),
    ...Array<undefined>(14 - start - shepherds.length).fill(undefined),
  ])
  const sleeping = number % 2 === 0
  return <div className="sheep-pen-exercise" data-pen-color={sleeping ? 'ochre' : 'green'} data-sleeping-wolf={sleeping || undefined}>
    <div className="sheep-pen">
      {animals.map((animal, index) => <span className="sheep-pen-slot" key={index}>
        {animal && <img src={`${COLLECTION_IMAGES}/${animal.file}.webp`} alt={animal.alt} />}
      </span>)}
    </div>
    <div className="sheep-pen-wolf">
      <strong aria-label={`${eaten} ${eaten === 1 ? 'mouton mangé' : 'moutons mangés'}`}>{eaten}</strong>
      <img src={`${COLLECTION_IMAGES}/enclos-moutons/loup-${sleeping ? 'endormi' : 'debout'}.webp`} alt={sleeping ? 'Loup endormi' : 'Loup debout'} />
    </div>
    <PictureSubtractionEquation values={[start, eaten, start - eaten]} show={show} />
  </div>
}

export function SubtractionColumn({ numbers }: { numbers: readonly [number, number] }) {
  const [start, removed] = numbers
  const { digitsA = [], digitsB = [], digitsResult = [], carries = [] } = columnItem('−', start, removed, start - removed, false)
  const headings = ['Milliers', 'Centaines', 'Dizaines', 'Unités'].slice(-digitsA.length)
  const changed = digitsA.map((digit, index) => carries[index] || carries[index + 1]
    ? Number(digit) + (carries[index] ? 10 : 0) - (carries[index + 1] ? 1 : 0)
    : undefined)
  return (
    <table className="subtraction-column" aria-label={`Soustraction posée de ${removed} à ${start}`}>
      <thead><tr><td />{headings.map(heading => <th scope="col" aria-label={heading} key={heading}>{heading[0]}</th>)}</tr></thead>
      <tbody>
        {carries.some(Boolean) && <tr className="subtraction-exchange" aria-label="Après échange">
          <td />{changed.map((value, index) => <td key={index}>{value}</td>)}
        </tr>}
        <tr data-math-role="given"><td />{digitsA.map((digit, index) => (
          <td key={index}>{changed[index] === undefined ? digit : <s>{digit}</s>}</td>
        ))}</tr>
        <tr data-math-role="step"><td data-math-role="operator">−</td>{digitsB.map((digit, index) => <td key={index}>{digit}</td>)}</tr>
        <tr className="subtraction-column-result" data-math-role="result">
          <td />{digitsResult.map((digit, index) => <td key={index}>{digit}</td>)}
        </tr>
      </tbody>
    </table>
  )
}
