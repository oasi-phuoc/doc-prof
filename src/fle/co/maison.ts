import type { Question } from '../comprehension/questions'
import banks from '../dossier/banques.json'
import { illustratedCard } from '../vocabulaire/dessins'
import { timeChoices } from './temps'

// Les trois sous-thèmes partagent les mêmes objets et métiers. La réponse
// « un aspirateur » reprend la carte « l’aspirateur », quel que soit son rang.
const keys = ['a1-l05', 'reparateurs', 'pannes'] as const
const noun = (text:string) => text.toLowerCase().replace(/^(?:le |la |l’|un |une )/, '')
const pictures = new Map<string, string>()
for (const key of keys) {
  for (const card of banks[key]) {
    const {word,image} = illustratedCard(card)
    if (image) pictures.set(noun(word), image)
  }
}

export function householdChoices(unit:string, q:Question):Question {
  if (!keys.some(key=>key===unit) || q.images || q.choices.length!==3) return q
  if (/heure/i.test(q.prompt)) return timeChoices(q)
  const images = q.choices.map(c=>({...c,image:pictures.get(noun(c.text)) ?? c.image}))
  if (images.some(c=>!c.image) || new Set(images.map(c=>c.image)).size!==3) return q
  return {...q, images}
}
