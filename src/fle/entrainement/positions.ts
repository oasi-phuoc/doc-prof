import { createRng, shuffle } from '@/math/rng'
import type { Card } from './lexique'
import { positions } from '../vocabulaire/description'

// Deux positions peuvent décrire la même image. Éviter ces couples parmi les choix.
const sides=['à gauche de','à droite de','à côté de']
const high=['sur','au-dessus de']
const low=['sous','au-dessous de']
const adverbs=['ici','là-bas','en haut','en bas']
export function positionValues(c:Card,draw:number) {
  const word=c.word
  const rng=createRng(draw+positions.findIndex(p=>p.word===word)*337)
  const others=positions.map(p=>p.word).filter(w=>w!==word &&
    adverbs.includes(word)===adverbs.includes(w) &&
    ![sides,high,low].some(group=>group.includes(w)&&group.includes(word)) &&
    w!=='entre')
  const prompt=adverbs.includes(word) ? 'Le canari est ….' : 'Le canari est … '+(word==='entre'?'deux cages.':'la cage.')
  return [prompt,word,...shuffle(rng,[word,...shuffle(rng,others).slice(0,2)])]
}
export function positionSentence(c:Card) {
  return c.phrase!.replace('~',c.word).replace('L’oiseau','Le canari')
}
