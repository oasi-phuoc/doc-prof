import type { Step, Word } from '../dossier/parcours'
import type { Training } from './catalogue'
import { describe, type Card, vowel } from './lexique'

export const wordsPerPage = 15

// Identifiants stables pour conserver les anciennes fiches et les autres niveaux.
export const progression = [
  ['Je découvre', [[5,'Recopie chaque mot sous son image.']]],
  ['Je prononce et je relie', [
    [3,'Répète les syllabes ou les groupes de mots.'],
    [16,'Relie les deux parties de chaque mot ou groupe de mots.'],
  ]],
  ['Je reconnais', [
    [7,'Relie chaque mot à son image.'],
    [9,'Écoute le professeur. Écris la lettre sous la bonne image.'],
    [11,'Retrouve chaque mot à partir de sa définition.'],
  ]],
  ['Je reconstruis', [
    [17,'Remets les syllabes ou les groupes de mots dans l’ordre.'],
    [18,'Retrouve la partie manquante.'],
    [21,'Complète les voyelles.'],
    [22,'Complète les consonnes.'],
  ]],
  ['Je mémorise', [
    [25,'Lis le mot. Cache le modèle et écris le mot.'],
    [48,'Dictée. Écris les mots que le professeur prononce.'],
  ]],
  ['Les noms et les déterminants', [
    [27,'Remplace l’article défini par un, une ou des.'],
    [29,'Coche ou colorie la case M ou F pour chaque nom.'],
    [26,'Ajoute le, la, les ou l’.'],
    [33,'Écris le groupe au pluriel.'],
  ]],
  ['Les accords', [
    [31,'Passe du masculin au féminin.'],
    [32,'Passe du féminin au masculin.'],
  ]],
  ['J’utilise les mots', [
    [36,'Complète chaque phrase avec le bon mot.'],
    [38,'Remets les mots dans l’ordre pour faire une phrase.'],
    [40,'Écris ta propre phrase avec chaque mot proposé.'],
    [49,'Complète le texte avec les mots manquants.'],
  ]],
  ['Je vérifie', [[50,'Fais le point sur tes progrès.']]],
] as const

// L’article reste attaché à la première syllabe. Pour les mots d’une syllabe,
// l’article et le nom forment deux groupes. Ne jamais inventer de syllabe orale.
export function groups(c:Card) {
  if (c.parts.length) return [c.prefix+c.parts[0],...c.parts.slice(1)]
  if (c.bare.includes('-')) return [c.prefix+c.bare.slice(0,c.bare.indexOf('-')+1),c.bare.slice(c.bare.indexOf('-')+1)]
  return c.prefix ? [c.prefix.trim(),c.bare] : [c.label]
}

// Préférer les frontières de groupes, puis les découpes écrites. Éviter des
// colonnes où plusieurs mots commenceraient seulement par le même article.
export function splitPairs(cards:Card[]) {
  const pairs = new Map<Card,string[]>()
  const left = new Set<string>(), right = new Set<string>()
  for (const c of cards.slice().sort((a,b)=>a.label.length-b.label.length)) {
    const parts = groups(c)
    const boundaries = parts.slice(0,-1).map((_,i)=>parts.slice(0,i+1)
      .join(c.bare.includes(' ') ? ' ' : '').length)
    const middle = Math.ceil(c.bare.length/2)
    const cuts = Array.from({length:c.bare.length-1},(_,i)=>i+1)
      .sort((a,b)=>Math.abs(a-middle)-Math.abs(b-middle))
    const candidates = [...boundaries,...cuts.map(n=>n+c.prefix.length)].map(n=>
      [c.label.slice(0,n).trim(),c.label.slice(n).trim()])
    const pair = candidates.find(([a,b])=>a && b && !left.has(a) && !right.has(b)) ?? candidates[0]
    left.add(pair[0])
    right.add(pair[1])
    pairs.set(c,pair)
  }
  return pairs
}

export function eligible(c:Card,id:number) {
  switch (id) {
    case 5: case 7: case 9: return !!c.image
    case 11: return !!c.gloss
    case 16: return c.bare.length > 1
    case 17: case 18: return new Set(groups(c)).size > 1
    case 21: return vowel.test(c.bare)
    case 22: return [...c.bare].some(x=>/\p{L}/u.test(x) && !vowel.test(x))
    case 27: return !!c.indefinite && !!c.definite
    case 29: return !!c.gender
    case 26: return !!c.definite
    case 33: return !!c.singular && !!c.plural
    case 31: case 32: return !!c.pair
    case 36: case 38: case 49: return !!c.phrase
    default: return true
  }
}

export function a1Batches(cards:Card[],id:number) {
  const pool = cards.filter(c=>eligible(c,id))
  if (!pool.length) return []
  if (id === 50 || id === 49) return [pool]
  if ([7,9,16].includes(id) && pool.length < 2) return []
  const count = Math.ceil(pool.length/wordsPerPage)
  // Répartir un surplus de cartes pour éviter une page de reliage avec un seul mot.
  return Array.from({length:count},(_,i)=>pool.slice(Math.ceil(i*pool.length/count),Math.ceil((i+1)*pool.length/count)))
}

export const pairedTasks = new Map([[3,16],[25,48]])

export function a1Plan(words:Word[],training:Training):Step[] {
  const cards = words.filter(w=>w.word.trim()).map(describe)
  const sessions = progression.flatMap(([,tasks],stage)=>{
    const active = tasks.flatMap(([id])=>training.ids && !training.ids.includes(id) ? [] : [{id,count:a1Batches(cards,id).length}])
    return Array.from({length:Math.max(0,...active.map(t=>t.count))},(_,batch)=>
      active.filter(t=>t.count>batch).map(({id})=>({id,batch}))).flatMap(batch=>{
        if (batch.length===2 && pairedTasks.get(batch[0].id)===batch[1].id) return [{stage,tasks:batch}]
        return batch.map(task=>({stage,tasks:[task]}))
      })
  })
  return sessions.map((session,index)=>({part:'vocabulaire',index,count:sessions.length,session}))
}
