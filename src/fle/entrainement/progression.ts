import { nounInstruction, nounValues } from './genre-nombre'
import { greetingSituations } from '../salutations'
import { kinshipPairs, kinshipWords, partnerWord } from './famille'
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
    [29,nounInstruction],
    [33,'Écrivez le groupe au pluriel.'],
    [34,'Écrivez le groupe au singulier.'],
  ]],
  ['Les accords', [
    [31,'Passez du masculin au féminin.'],
    [32,'Passez du féminin au masculin.'],
  ]],
  ['J’utilise les mots', [
    [51,'Cochez la bonne réponse pour chaque situation.'],
    [52,'Observez chaque dessin. Soulignez le bon mot ou groupe de mots et réécrivez la phrase.'],
    [53,'Reliez chaque dessin à la phrase qui décrit la position du canari.'],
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
    case 52: case 53: return !!c.image && !!c.phrase?.includes('~') && (id===52 || c.word!=='à côté de')
    case 51: return !!c.literal && Object.hasOwn(greetingSituations,c.word)
    case 5: case 7: case 9: return !!c.image
    case 11: return !!c.gloss
    case 17: return new Set(groups(c)).size > 1
    case 21: return vowel.test(c.bare)
    case 22: return [...c.bare].some(x=>/\p{L}/u.test(x) && !vowel.test(x))
    case 27: case 28: return !!c.indefinite && !!c.definite
    case 29: return !!nounValues(c)
    case 33: case 34: return !!c.singular && !!c.plural
    case 31: case 32: return !!c.pair
    case 36: case 38: case 49: return !!c.phrase
    default: return true
  }
}

export const questionDefaults:Record<number,number> = {
  3:15,5:15,7:10,9:12,11:10,17:6,21:6,22:6,27:6,28:6,29:15,31:6,32:6,33:6,34:6,36:10,38:7,40:4,48:10,49:8,51:5,52:6,53:7,
}
function poolFor(cards:Card[],id:number,training:Training) {
  const {peer,ids} = training
  const pair = pairs.find(p=>(p[0]!==48 || cards.length>12) && p.includes(id) && p.every(n=>!ids || ids.includes(n) || peer?.id===n))
  // Ici, une formule de politesse change de destinataire. N’utiliser
  // Monsieur et Madame que si les deux figurent dans le lexique choisi.
  if ((id===31 || id===32) && ['monsieur','madame'].every(w=>cards.some(c=>c.literal && c.word===w))) {
    cards=cards.map(c=>{
      if (!c.literal || !['bonjour','bonsoir','au revoir','merci'].includes(c.word)) return c
      const start=c.word[0].toUpperCase()+c.word.slice(1)+', '
      return {...c,pair:{masculine:start+'Monsieur !',feminine:start+'Madame !'}}
    })
  }
  let pool = cards.filter(c=>pair ? pair.every(n=>eligible(c,n)) : eligible(c,id))
  const min = id===7 || id===9 || id===53 ? 2 : 1
  // Pour la parenté, chaque sens reprend toutes les paires sélectionnées.
  // Le tirage change l’ordre sans réserver la moitié des noms à l’autre sens.
  if ((id===31 || id===32) && cards.every(c=>kinshipWords.has(c.word))) {
    const selected=new Map(cards.map(c=>[c.word,c]))
    const source=id===31?'masculine':'feminine'
    const nouns=[...selected.values()].flatMap(c=>{
      const names=kinshipPairs.get(c.word)
      return names && names[source]===c.word && selected.has(names.masculine) && selected.has(names.feminine)
        ? [{...c,pair:names}] : []
    })
    const max=nouns.length
    const requested=id===32 && ids?.includes(31) ? training.secondQuantity : training.quantity
    const value=Math.min(max,Math.max(1,Math.round(requested??max)))
    return {min,max,value,pool:nouns,pair:undefined,start:0}
  }
  // Ne compter qu’une fois les deux formes d’un même groupe.
  if ([31,32,33,34].includes(id)) {
    if (id===31 || id===32) {
      const checked = new Set(cards.map(c=>c.word))
      pool = pool.filter(c=>!partnerWord.has(c.word) || checked.has(partnerWord.get(c.word)!))
    }
    const key = (c:Card)=>id===31 || id===32 ? c.pair!.masculine : c.singular
    pool = [...new Map(pool.map(c=>[key(c),c])).values()]
  }
  if (pair && pool.length>=2) {
    const [left,right]=pair
    const firstQty = peer?.id===left ? peer.quantity : training.quantity
    const secondQty = peer?.id===right ? peer.quantity : peer ? training.quantity : training.secondQuantity
    const half = Math.floor(pool.length/2)
    const reserve = Math.min(questionDefaults[right],half)
    const ceiling = left===48 ? Math.min(12,pool.length-1) : pool.length-1
    const initial = left===48 ? Math.min(10,ceiling) : Math.min(questionDefaults[left],half)
    const first = Math.max(1,Math.min(ceiling,Math.round(firstQty ?? initial)))
    const second = Math.max(1,Math.min(pool.length-first,Math.round(secondQty ?? reserve)))
    return id===left
      ? {min,max:left===48 ? ceiling : pool.length-second,value:first,pool,pair,start:0}
      : {min,max:pool.length-first,value:second,pool,pair,start:pool.length-second}
  }
  if (pair && id===pair[1]) return {min,max:0,value:0,pool,pair,start:0}
  const max = id===48 ? Math.min(12,pool.length) : id===49 ? Math.min(8,pool.length) : pool.length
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
  return [selected]
}

export function a1Plan(words:Word[],training:Training,unit?:string):Step[] {
  const cards = words.filter(w=>w.word.trim()).map(describe)
  const sessions = progression.flatMap(([,tasks],stage)=>{
    const active = tasks.flatMap(([id])=>{
      if (training.ids && !training.ids.includes(id)) return []
      if ((id===52 || id===53) && unit!=='descriptionLieu') return []
      if (id===29 && unit==='descriptionLieu' && !training.ids) return []
      const count=a1Batches(cards,id,training).length
      return count ? [{id,count}] : []
    })
    return active.flatMap(({id,count})=>{
      if (active.some(t=>pairedWith(t.id)===id)) return []
      const second = active.find(t=>t.id===pairedWith(id))
      return Array.from({length:Math.max(count,second?.count ?? 0)},(_,batch)=>({
        stage,tasks:[{id,count},...(second ? [second] : [])].filter(t=>batch<t.count).map(t=>({id:t.id,batch})),
      }))
    })
  })
  return sessions.map((session,index)=>{
    const id=session.tasks[0].id
    const total=session.tasks.length===1 && id!==50 ? limits(cards,id,training).value : 0
    const vocabularyBatch=total ? {offset:0,length:total,total} : undefined
    return {part:'vocabulaire',index,count:sessions.length,session,vocabularyBatch}
  })
}
