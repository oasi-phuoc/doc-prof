import { portrait, portraits, type Person } from '../vocabulaire/famille'
import { entourage, guestImage } from '../vocabulaire/famille-cartes'
import { illustratedCard } from '../vocabulaire/dessins'
import banks from './banques.json'
import type { Word } from './parcours'

const folder = '/lib/images/grammaire/fle/'
const guests = {
  emma: [entourage.emma[0], guestImage('emma')],
  paul: [entourage.paul[0], guestImage('paul')],
  ali: ['Ali', folder+'vocabulaire/cousin.webp'],
  eva: ['Eva', folder+'vocabulaire/cousine.webp'],
  claire: ['Claire', folder+'famille/claire.webp'],
  enfant: ['Une fille et un garçon', folder+'famille/enfant-duo.webp'],
  petite: ['Mila à 6 ans', folder+'famille/mila-enfant.webp'],
  bebe: ['Mila à 3 mois', folder+'famille/mila-bebe.webp'],
} as const

export type FamilyMember = Person | keyof typeof guests

export function member(id: FamilyMember): readonly [string, string] {
  if (id in guests) return guests[id as keyof typeof guests]
  const person = id as Person
  return [portraits[person],portrait(person)]
}

// Le portrait identifie une personne. Le point de vue identifie son rôle.
// Dans les exercices sans légende, seul le repère est fourni à l’élève.
type Picture = { people: FamilyMember[], example: string, cue?: string }
const pictures: Record<string, Picture> = {
  'le père': {people:['marc'], example:'Marc, le père de Mila'},
  'la mère': {people:['nina'], example:'Nina, la mère de Mila'},
  'les parents': {people:['marc','nina'], example:'Les parents de Mila'},
  'le fils': {people:['leo'], example:'Léo, le fils de Nina', cue:'Pour Nina'},
  'la fille': {people:['mila'], example:'Mila, la fille de Nina', cue:'Pour Nina'},
  'l’enfant': {people:['enfant'], example:'Une fille ou un garçon'},
  'le frère': {people:['leo'], example:'Léo, le frère de Mila', cue:'Pour Mila'},
  'la sœur': {people:['ines'], example:'Inès, la sœur de Mila'},
  'la famille': {people:['marc','nina','leo','mila','ines'], example:'La famille de Mila'},
  'le grand-père': {people:['jean'], example:'Jean, le grand-père de Mila'},
  'la grand-mère': {people:['rosa'], example:'Rosa, la grand-mère de Mila'},
  'les grands-parents': {people:['jean','rosa'], example:'Les grands-parents de Mila'},
  'le petit-fils': {people:['leo'], example:'Léo, le petit-fils de Jean', cue:'Pour Jean'},
  'la petite-fille': {people:['mila'], example:'Mila, la petite-fille de Jean', cue:'Pour Jean'},
  'les petits-enfants': {people:['leo','mila','ines'], example:'Les petits-enfants de Jean'},
  'le bébé': {people:['bebe'], example:'Mila à 3 mois'},
  'le cousin': {people:['ali'], example:'Ali, le cousin de Mila'},
  'la cousine': {people:['eva'], example:'Eva, la cousine de Mila'},
  'l’oncle': {people:['paul'], example:'Paul, l’oncle de Mila', cue:'Pour Mila'},
  'le neveu': {people:['leo'], example:'Léo, le neveu d’Emma'},
  'la nièce': {people:['mila'], example:'Mila, la nièce d’Emma'},
  'la tante': {people:['emma'], example:'Emma, la tante de Mila', cue:'Pour Mila'},
  'le beau-frère': {people:['paul'], example:'Paul, le beau-frère de Nina', cue:'Pour Nina'},
  'la belle-sœur': {people:['nina'], example:'Nina, la belle-sœur de Paul'},
  'le beau-père': {people:['jean'], example:'Jean, le beau-père de Paul'},
  'le gendre': {people:['paul'], example:'Paul, le gendre de Jean', cue:'Pour Jean'},
  'la belle-fille': {people:['emma'], example:'Emma, la belle-fille de Claire', cue:'Pour Claire'},
  'la belle-mère': {people:['rosa'], example:'Rosa, la belle-mère de Paul'},
  'la belle-famille': {people:['jean','rosa','nina'], example:'La belle-famille de Paul'},
  'le parrain': {people:['paul','petite'], example:'Paul, le parrain de Mila'},
  'la marraine': {people:['emma','petite'], example:'Emma, la marraine de Mila'},
}

// Une image remplacée par l’enseignant doit toujours rester prioritaire.
export function familyPicture(unit: string | undefined, card: Word) {
  if (unit !== 'a1-l02' && unit !== 'parente') return
  const original = banks[unit].find(w=>w.word===card.word)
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
