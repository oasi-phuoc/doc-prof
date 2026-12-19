import { portrait, portraits, type Person } from './famille'
import { entourage, guestImage, pairs, type Guest } from './famille-cartes'

export function Photo({ id }: { id: Person | Guest }) {
  return id in entourage
    ? <img src={guestImage(id as Guest)} alt={entourage[id as Guest][0]} />
    : <img src={portrait(id as Person)} alt={portraits[id as Person]} />
}

// Pointe de la flèche dans le repère carré de chaque portrait.
const pointers: Record<string, [number, number]> = {
  'le nez': [54, 53], 'le chignon': [64, 13], 'la moustache': [60, 49], 'la barbe': [60, 61],
}

// Même rendu dans le lexique, les fiches à tirage et les deux QCM.
export function FamilyPicture({ word, image }: { word: string; image: string }) {
  const pictures = pairs[word as keyof typeof pairs]
  if (pictures) return <span className="fv-group">
    {pictures.map(src => <img key={src} src={src} alt="" />)}
  </span>
  if (word === 'le portrait') return <img src={image} className="fv-frame" alt="" />
  if (pointers[word] || word === 'le visage') {
    const target = pointers[word]
    return <span className="fv-pointer">
      <img src={image} alt="" />
      <svg aria-hidden="true" viewBox="0 0 100 100">
        {target ? <path transform={`translate(${target[0]} ${target[1]})`} d="M30 0 H0 M8 -6 L0 0 L8 6" />
          : <ellipse cx="50" cy="43" rx="21" ry="27" strokeDasharray="4 2" />}
      </svg>
    </span>
  }
  return <img src={image} alt="" />
}
