import { coiffuresLecture } from '../comprehension/coiffures'
import { pictures } from '../comprehension/images.json'
import type { Question } from '../comprehension/questions'

const couleurs: Record<string,string> = {
  bleue:pictures.bleu, bleus:pictures.bleu, verts:pictures.vert,
  noirs:pictures.noir, jaune:pictures.jaune, rouge:pictures.rouge,
}
const coupes = Object.values(coiffuresLecture)

// Sélectionner un trio complet par ses libellés, indépendamment de l’ordre du QCM.
// Ne pas montrer la scène de lecture qui pourrait révéler les autres réponses.
export function portraitChoices(q:Question):Question {
  if (q.images || q.choices.length!==3) return q
  const labels=q.choices.map(c=>c.text.toLowerCase())
  const trio=/cheveux|coiffure/i.test(q.prompt)
    ? coupes.find(group=>labels.every(label=>Object.hasOwn(group,label))) : undefined
  const paths=labels.map(label=>trio
    ? '/lib/images/grammaire/fle/lectures/a1/'+trio[label]+'.webp'
    : couleurs[label])
  if (!paths.every(Boolean) || new Set(paths).size!==3) return q
  return {...q,images:q.choices.map((choice,i)=>({...choice,image:paths[i]}))}
}
