import words from '../a2/words.json'
import pictures from './visuels.json'

// Les variantes orthographiques d’une même réponse partagent un seul fichier.
const images = new Map(Object.entries(pictures))
export function visual(answer:string):string|undefined {
  const file = images.get(answer.toLowerCase())
  return file ? '/lib/images/grammaire/fle/lectures/'+file : words[answer as keyof typeof words]?.[0]
}
