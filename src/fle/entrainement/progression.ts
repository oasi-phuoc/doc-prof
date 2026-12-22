import { createRng, shuffle } from '@/math/rng'
import type { Step, Word } from '../dossier/parcours'
import type { Training } from './catalogue'
import { describe, type Card, vowel } from './lexique'

export const wordsPerPage = 15

// Identifiants stables pour conserver les anciennes fiches et les autres niveaux.
export const progression = [
  ['Je découvre', [[5,'Recopie chaque mot à côté de son image.']]],
  ['Je prononce', [[3,'Répète les syllabes.']]],
  ['Je reconstruis', [[17,'Remets les syllabes dans l’ordre et écris le mot.']]],
  ['Je reconnais', [
    [7,'Relie chaque mot à son image.'],
    [9,'Écoute le professeur. Écris la lettre sous la bonne image.'],
    [11,'Retrouve chaque mot à partir de sa définition.'],
  ]],
  ['Je complète', [
    [21,'Complète les voyelles.'],
    [22,'Complète les consonnes.'],
  ]],
  ['Les noms et les déterminants', [
    [27,'Remplace l’article défini par un, une ou des.'],
    [28,'Remplace l’article indéfini par le, la, les ou l’.'],
    [29,'Coche la case M ou F pour chaque nom.'],
    [33,'Écris le groupe au pluriel.'],
    [34,'Écris le groupe au singulier.'],
  ]],
  ['Les accords', [
    [31,'Passe du masculin au féminin.'],
    [32,'Passe du féminin au masculin.'],
  ]],
  ['J’utilise les mots', [
    [49,'Complète le texte avec les mots manquants.'],
    [36,'Complète chaque phrase avec le bon mot.'],
    [38,'Remets les mots dans l’ordre pour faire une phrase.'],
  ]],
  ['Je mémorise', [
    [48,'Écris les mots que le professeur prononce.'],
    [40,'Écris ta propre phrase avec chaque mot proposé.'],
  ]],
  ['Je vérifie', [[50,'Fais le point sur tes progrès.']]],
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
  3:15,5:15,7:10,9:12,11:10,17:6,21:6,22:6,27:6,28:6,29:15,31:6,32:6,33:6,34:6,36:10,38:7,40:3,48:10,49:8,
}
const capacities:Record<number,number> = {3:8,5:8,7:12,9:15,11:12,17:6,21:6,22:6,27:6,28:6,36:10,38:7,40:3}
const pairs = [[21,22],[27,28],[31,32],[33,34],[48,40]]
export function pairedWith(id:number) {
  return pairs.find(pair=>pair[0]===id)?.[1]
}
function poolFor(cards:Card[],id:number,training:Training) {
  const pair = pairs.find(p=>p.includes(id) && p.every(n=>!training.ids || training.ids.includes(n)))
  const pool = cards.filter(c=>pair ? pair.every(n=>eligible(c,n)) : eligible(c,id))
  const min = id===7 || id===9 ? 2 : 1
  if (pair?.[0]===48) {
    // Les mots visibles sous la dictée ne doivent pas en révéler les réponses.
    const prompts = Math.max(0,Math.min(questionDefaults[40],pool.length-1))
    const max = Math.min(12,pool.length-prompts)
    const count = Math.min(max,Math.max(min,Math.round(training.quantity ?? questionDefaults[48])))
    return id===48
      ? {min,max,value:count,pool,pair,start:0}
      : {min,max:prompts,value:prompts,pool,pair,start:count}
  }
  if (pair && (pair[0]===31 || pair[0]===33)) {
    // Une seule entrée par paire de formes, quel que soit le sens du mot de départ.
    const key = (c:Card)=>pair[0]===31 ? c.pair!.masculine : c.singular
    const unique = [...new Map(pool.map(c=>[key(c),c])).values()]
    const half = Math.floor(unique.length/2)
    if (!half) return {min,max:0,value:0,pool:unique,pair,start:0}
    const amount = (id:number,n?:number)=>Math.max(min,Math.round(n ?? Math.min(questionDefaults[id],half)))
    const first = Math.min(unique.length-1,amount(pair[0],training.quantity))
    const second = Math.min(unique.length-first,amount(pair[1],training.secondQuantity))
    return id===pair[0]
      ? {min,max:unique.length-second,value:first,pool:unique,pair,start:0}
      : {min,max:unique.length-first,value:second,pool:unique,pair,start:first}
  }
  const max = id===49 ? Math.min(8,pool.length) : id===17 ? Math.min(wordsPerPage,pool.length) : pair ? Math.floor(pool.length/2) : pool.length
  const value = Math.min(max,Math.max(min,Math.round(training.quantity || questionDefaults[id] || max)))
  return {min,max,value,pool,pair,start:pair?.[1]===id ? value : 0}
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
  const selected = shuffle(createRng(draw+(pair?.[0] ?? id)*111),pool).slice(start,start+value)
  const size = capacities[id] ?? wordsPerPage
  const count = Math.ceil(value/size)
  // Garder les lignes de lecture et de copie équilibrées sur les deux feuilles.
  const split = (i:number)=>[3,5,7,9].includes(id) ? Math.ceil(i*value/count) : i*size
  return Array.from({length:count},(_,i)=>selected.slice(split(i),split(i+1)))
}

export function a1Plan(words:Word[],training:Training):Step[] {
  const cards = words.filter(w=>w.word.trim()).map(describe)
  const sessions = progression.flatMap(([,tasks],stage)=>{
    const active = tasks.flatMap(([id])=>training.ids && !training.ids.includes(id) ? [] : [{id,count:a1Batches(cards,id,training).length}]).filter(t=>t.count)
    return active.flatMap(({id,count})=>{
      if (active.some(t=>pairedWith(t.id)===id)) return []
      const second = active.find(t=>t.id===pairedWith(id))
      return Array.from({length:count},(_,batch)=>({
        stage,tasks:second ? [{id,batch},{id:second.id,batch}] : [{id,batch}],
      }))
    })
  })
  return sessions.map((session,index)=>({part:'vocabulaire',index,count:sessions.length,session}))
}
