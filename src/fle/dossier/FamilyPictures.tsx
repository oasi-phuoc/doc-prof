import { portrait, portraits, type Person } from '../vocabulaire/famille'
import { entourage, guestImage } from '../vocabulaire/famille-cartes'
import { illustratedCard } from '../vocabulaire/dessins'
import banks from './banques.json'
import type { Word } from './parcours'

const folder = '/lib/images/grammaire/fle/'
const child = folder+'famille/mila-enfant.webp'
const guests = {
  emma: [entourage.emma[0], guestImage('emma')],
  paul: [entourage.paul[0], guestImage('paul')],
  ali: ['Ali', folder+'vocabulaire/cousin.webp'],
  eva: ['Eva', folder+'vocabulaire/cousine.webp'],
  claire: ['Claire', folder+'famille/claire.webp'],
  enfant: ['Mila à 6 ans', child],
  petite: ['Mila à 6 ans', child],
  bebe: ['Mila à 3 mois', folder+'famille/mila-bebe.webp'],
} as const

export type FamilyMember = Person | keyof typeof guests

export function member(id: FamilyMember): readonly [string, string] {
  if (id==='mila') return [portraits.mila,child]
  if (id in guests) return guests[id as keyof typeof guests]
  const person = id as Person
  return [portraits[person],portrait(person)]
}

// Le portrait identifie une personne. Le point de vue identifie son rôle.
// Dans les exercices sans légende, seul le repère est fourni à l’élève.
type Picture = { people: FamilyMember[], cue?: string }
const pictures: Record<string, Picture> = {
  'le père': {people:['marc']},
  'la mère': {people:['nina']},
  'les parents': {people:['marc','nina']},
  'le fils': {people:['leo'], cue:'Pour Nina'},
  'la fille': {people:['mila'], cue:'Pour Nina'},
  'l’enfant': {people:['enfant'], cue:'À 6 ans'},
  'le frère': {people:['leo'], cue:'Pour Mila'},
  'la sœur': {people:['ines']},
  'la famille': {people:['marc','nina','leo','mila','ines']},
  'le grand-père': {people:['jean']},
  'la grand-mère': {people:['rosa']},
  'les grands-parents': {people:['jean','rosa']},
  'le petit-fils': {people:['leo'], cue:'Pour Jean'},
  'la petite-fille': {people:['mila'], cue:'Pour Jean'},
  'les petits-enfants': {people:['leo','mila','ines']},
  'le bébé': {people:['bebe']},
  'le cousin': {people:['ali']},
  'la cousine': {people:['eva']},
  'l’oncle': {people:['paul'], cue:'Pour Mila'},
  'le neveu': {people:['leo']},
  'la nièce': {people:['mila']},
  'la tante': {people:['emma'], cue:'Pour Mila'},
  'le beau-frère': {people:['paul'], cue:'Pour Nina'},
  'la belle-sœur': {people:['nina']},
  'le beau-père': {people:['jean']},
  'le gendre': {people:['paul'], cue:'Pour Jean'},
  'la belle-fille': {people:['emma'], cue:'Pour Claire'},
  'la belle-mère': {people:['rosa']},
  'la belle-famille': {people:['jean','rosa','nina']},
  'le parrain': {people:['paul','petite']},
  'la marraine': {people:['emma','petite']},
}

// Une image remplacée par l’enseignant doit toujours rester prioritaire.
export function familyPicture(unit: string | undefined, card: Word) {
  if (unit !== 'a1-l02' && unit !== 'parente') return
  const original = banks[unit].find(w=>w.word===card.word)
  if (unit==='a1-l02' && card.word==='l’enfant' && card.image===folder+'famille/enfant.webp') return pictures[card.word]
  if (original && card.image===illustratedCard(original).image) return pictures[card.word]
}

export function babyPortrait(words: Word[]) {
  const card = words.find(w=>w.word==='le bébé')
  return card && familyPicture('a1-l02',card) ? member('bebe')[1] : card?.image
}

export function FamilyPicture({picture, hint=false}: {picture: Picture, hint?:boolean}) {
  return <span className="ft-picture">
    <span className="ft-people" data-count={picture.people.length}>
      {picture.people.map(id=>{
        const [name,src] = member(id)
        return <img key={id} data-member={id} src={src} alt={hint ? '' : name}/>
      })}
    </span>
    {hint && picture.cue && <small>{picture.cue}</small>}
  </span>
}
