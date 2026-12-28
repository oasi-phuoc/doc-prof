import { pairs, pairedWith } from './blocs'
import { createRng, shuffle } from '@/math/rng'
import type { Step, Word } from '../dossier/parcours'
import type { Training } from './catalogue'
import { describe, type Card, vowel } from './lexique'

export const wordsPerPage = 15

// Identifiants stables pour conserver les anciennes fiches et les autres niveaux.
export const progression = [
  ['Je découvre', [[5,'Recopiez chaque mot à côté de son image.']]],
  ['Je prononce', [[3,'Répétez les syllabes.']]],
  ['Je reconstruis', [[17,'Remettez les syllabes dans l’ordre et écrivez le mot.']]],
  ['Je reconnais', [
    [7,'Reliez chaque mot à son image.'],
    [9,'Écoutez le professeur. Écrivez la lettre sous la bonne image.'],
    [11,'Retrouvez chaque mot à partir de sa définition.'],
  ]],
  ['Je complète', [
    [21,'Complétez les voyelles.'],
    [22,'Complétez les consonnes.'],
  ]],
  ['Les noms et les déterminants', [
    [27,'Remplacez l’article défini par un, une ou des.'],
    [28,'Remplacez l’article indéfini par le, la, les ou l’.'],
    [29,'Cochez la case M ou F pour chaque nom.'],
    [33,'Écrivez le groupe au pluriel.'],
    [34,'Écrivez le groupe au singulier.'],
  ]],
  ['Les accords', [
    [31,'Passez du masculin au féminin.'],
    [32,'Passez du féminin au masculin.'],
  ]],
  ['J’utilise les mots', [
    [49,'Complétez le texte avec les mots manquants.'],
    [36,'Complétez chaque phrase avec le bon mot.'],
    [38,'Remettez les mots dans l’ordre pour faire une phrase.'],
  ]],
  ['Je mémorise', [
    [48,'Écrivez les mots que le professeur prononce.'],
    [40,'Écrivez votre propre phrase avec chaque mot proposé.'],
  ]],
  ['Je vérifie', [[50,'Faites le point sur vos progrès.']]],
] as const

// L’article élidé se lit avec le noyau qui suit.
export function groups(c:Card) {
  const pieces = c.parts.length ? c.parts : [c.bare]
  return !c.prefix ? pieces : c.prefix.endsWith('’')
    ? [c.prefix + pieces[0], ...pieces.slice(1)] : [c.prefix.trim(), ...pieces]
}

export function eligible(c:Card,id:number) {
  switch (id) {
    case 5: case 7: case 9: return !!c.image
    case 11: return !!c.gloss
    case 17: return new Set(groups(c)).size > 1
    case 21: return vowel.test(c.bare)
    case 22: return [...c.bare].some(x=>/\p{L}/u.test(x) && !vowel.test(x))
    case 27: case 28: return !!c.indefinite && !!c.definite
    case 29: return !!c.gender
    case 33: case 34: return !!c.singular && !!c.plural
    case 31: case 32: return !!c.pair
    case 36: case 38: case 49: return !!c.phrase
    default: return true
  }
}

export const questionDefaults:Record<number,number> = {
  3:15,5:15,7:10,9:12,11:10,17:6,21:6,22:6,27:6,28:6,29:15,31:6,32:6,33:6,34:6,36:10,38:7,40:4,48:10,49:8,
}
const capacities:Record<number,number> = {3:8,5:8,7:12,9:15,11:12,17:6,21:6,22:6,27:6,28:6,36:10,38:7,40:4}
function poolFor(cards:Card[],id:number,training:Training) {
  const {peer,ids} = training
  const pair = pairs.find(p=>p.includes(id) && p.every(n=>!ids || ids.includes(n) || peer?.id===n))
  let pool = cards.filter(c=>pair ? pair.every(n=>eligible(c,n)) : eligible(c,id))
  const min = id===7 || id===9 ? 2 : 1
  // Ne compter qu’une fois les deux formes d’un même groupe.
  if ([31,32,33,34].includes(id)) {
    const key = (c:Card)=>id===31 || id===32 ? c.pair!.masculine : c.singular
    pool = [...new Map(pool.map(c=>[key(c),c])).values()]
  }
  if (pair && pool.length>=2) {
    const [left,right]=pair
    const firstQty = peer?.id===left ? peer.quantity : training.quantity
    const secondQty = peer?.id===right ? peer.quantity : peer ? training.quantity : training.secondQuantity
    const half = Math.floor(pool.length/2)
    const reserve = Math.min(questionDefaults[right],half)
    const initial = left===48 ? Math.min(10,pool.length-reserve) : Math.min(questionDefaults[left],half)
    const first = Math.max(1,Math.min(pool.length-1,Math.round(firstQty ?? initial)))
    const second = Math.max(1,Math.min(pool.length-first,Math.round(secondQty ?? reserve)))
    return id===left
      ? {min,max:pool.length-second,value:first,pool,pair,start:0}
      : {min,max:pool.length-first,value:second,pool,pair,start:pool.length-second}
  }
  if (pair && id===pair[1]) return {min,max:0,value:0,pool,pair,start:0}
  const max = id===49 ? Math.min(8,pool.length) : id===17 ? Math.min(wordsPerPage,pool.length) : pool.length
  const value = Math.min(max,Math.max(min,Math.round(training.quantity || questionDefaults[id] || max)))
  return {min,max,value,pool,pair,start:0}
}

export function limits(cards:Card[], id:number, training:Training) {
  const {min,max,value} = poolFor(cards,id,training)
  return {min,max,value}
}

// Le tirage précède la pagination. Les deux parties utilisent la même permutation.
export function a1Batches(cards:Card[],id:number,training:Training={subject:'vocabulaire'},draw=0) {
  const {pool,pair,value,min,start} = poolFor(cards,id,training)
  if (value<min) return []
  if (id===50 || id===49) return [pool]
  // Les deux exercices partagent une répartition stable, chacun mélange ensuite ses propres mots.
  const seed = training.peer?.seed ?? draw
  const lot = shuffle(createRng(seed+(pair?.[0] ?? id)*111),pool).slice(start,start+value)
  const selected = training.peer ? shuffle(createRng(draw),lot) : lot
  const size = id===3 && training.syllableColumns===2 ? 2*capacities[3] : capacities[id] ?? wordsPerPage
  const count = Math.ceil(value/size)
  const split = (i:number)=>i*size
  return Array.from({length:count},(_,i)=>selected.slice(split(i),split(i+1)))
}

export function a1Plan(words:Word[],training:Training):Step[] {
  const cards = words.filter(w=>w.word.trim()).map(describe)
  const sessions = progression.flatMap(([,tasks],stage)=>{
    const active = tasks.flatMap(([id])=>training.ids && !training.ids.includes(id) ? [] : [{id,count:a1Batches(cards,id,training).length}]).filter(t=>t.count)
    return active.flatMap(({id,count})=>{
      if (active.some(t=>pairedWith(t.id)===id)) return []
      const second = active.find(t=>t.id===pairedWith(id))
      return Array.from({length:Math.max(count,second?.count ?? 0)},(_,batch)=>({
        stage,tasks:[{id,count},...(second ? [second] : [])].filter(t=>batch<t.count).map(t=>({id:t.id,batch})),
      }))
    })
  })
  const id=training.ids?.[0]
  const rows=id && training.ids?.length===1 && !training.peer && id!==49 && id!==50
    ? a1Batches(cards,id,training) : []
  const total=rows.flat().length
  let offset=0
  return sessions.map((session,index)=>{
    const length=rows[index]?.length
    const vocabularyBatch=length ? {offset,length,total} : undefined
    offset+=length ?? 0
    return {part:'vocabulaire',index,count:sessions.length,session,vocabularyBatch}
  })
}
