import { coiffuresLecture } from '../comprehension/coiffures'
import { pictures } from '../comprehension/images.json'
import type { Question } from '../comprehension/questions'

const mot=(name:string)=>'/lib/images/grammaire/fle/parcours/a2-mot-'+name+'.webp'
const moustache='/lib/images/grammaire/fle/vocabulaire/moustache.webp'
const dessins: Record<string,string> = {
  bleue:pictures.bleu, bleus:pictures.bleu, verts:pictures.vert, vertes:pictures.vert,
  noirs:pictures.noir, noire:pictures.noir, noires:pictures.noir, jaunes:pictures.jaune,
  blanche:pictures.blanc, grise:'/lib/images/vocabulaire/couleurs/gris.webp',
  marron:'/lib/images/vocabulaire/couleurs/marron.webp',
  front:'/lib/images/vocabulaire/corps/front.webp', épaules:mot('epaule'),
  mains:pictures['la main'], pieds:pictures['le pied'], chaussures:pictures['une paire de chaussures'],
  'un casque':mot('casque'), 'une casquette':mot('casquette'), gants:mot('gants'),
  'des lunettes':mot('lunettes'), lunettes:mot('lunettes'),
  'une moustache':moustache, 'une petite moustache':moustache,
  'un vieux billet':mot('billet-de-banque'), 'une pièce':mot('piece-de-monnaie'), 'un timbre':mot('timbre'),
}
const cheveux:Record<string,string>={
  blonds:'blond', bruns:'brun', roux:'roux', 'le roux':'roux', 'le blond':'blond', 'le brun':'brun',
}
const coupes = Object.values(coiffuresLecture)

// Sélectionner un trio complet par ses libellés, indépendamment de l’ordre du QCM.
// Ne pas montrer la scène de lecture qui pourrait révéler les autres réponses.
export function portraitChoices(q:Question):Question {
  if (q.images || q.choices.length!==3) return q
  const labels=q.choices.map(c=>c.text.toLowerCase())
  const coiffure=/cheveux|coiffure/i.test(q.prompt)
  const trio=coiffure && coupes.find(group=>labels.every(label=>Object.hasOwn(group,label)))
  const paths=labels.map((label,i)=>{
    if (trio) return '/lib/images/grammaire/fle/lectures/a1/'+trio[label]+'.webp'
    if (coiffure && label==='noirs') return '/lib/images/vocabulaire/corps/cheveux.webp'
    if (coiffure && cheveux[label]) return '/lib/images/grammaire/fle/lexique/'+cheveux[label]+'.webp'
    return q.choices[i].image ?? dessins[label]
  })
  if (!paths.every(Boolean) || new Set(paths).size!==3) return q
  return {...q,images:q.choices.map((choice,i)=>({...choice,image:paths[i]}))}
}
