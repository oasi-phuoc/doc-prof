import pictures from './oral-art.json'

// Pour chaque personne, positions en pourcentage du centre du portrait
// et de l’extrémité du trait de légende sur l’illustration originale.
export type Person = [string, number, number, number, number]
type Art = { src: string, people: [Person, Person] }

export function oralArt(unit: string): Art | undefined {
  if (unit==='mois') unit='dateInvitation'
  if (unit==='descriptionLieu') unit='a1-l04'
  if (unit==='caractere') unit='devoirs'
  if (!Object.hasOwn(pictures, unit)) return
  const people = pictures[unit as keyof typeof pictures] as [Person, Person]
  return { src: '/lib/images/grammaire/fle/roles/' + unit + '.webp', people }
}
