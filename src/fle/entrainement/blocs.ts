import type { Options } from '../dossier/parcours'
import type { Training } from './catalogue'
import type { ExerciseBlock, WorksheetBlock } from '@/math/types'

export const pairs = [[21,22],[27,28],[31,32],[33,34],[48,40]]
export function pairedWith(id:number) {
  return pairs.find(pair=>pair[0]===id)?.[1]
}
export function partnerId(id:number) {
  return pairs.find(p=>p.includes(id))?.find(other=>other!==id)
}

// Les anciennes fiches enregistraient deux consignes dans une seule activité.
export function splitVocabularyBlock(block:ExerciseBlock):ExerciseBlock[] {
  const options = block.fleDossier
  const training = options?.training
  const ids = training?.ids
  if (!options || !training?.sequence || ids?.length!==2 || pairedWith(ids[0])!==ids[1]) return [block]
  return ids.map((id,i)=>({
    ...block, fleDossier:{
      ...options,step:undefined,
      training:{...training,ids:[id],secondQuantity:undefined,
        quantity:i ? training.secondQuantity ?? ([21,27].includes(ids[0]) ? training.quantity : undefined) : training.quantity},
    },
  }))
}

function complementary(a?:Training,b?:Training) {
  return a?.sequence && a.sequence===b?.sequence && a.ids?.length===1 && b.ids?.length===1 &&
    pairedWith(a.ids[0])===b.ids[0]
}

// Les deux sens de la transformation ont chacun leur consigne et leur banque.
function pairedPossessives(first?:Options,second?:Options) {
  const a=first?.training,b=second?.training
  if(a?.subject==='grammaire' && b?.subject==='grammaire' && a.ids?.length===1 && b.ids?.length===1){
    return [1106,1126,1146].includes(a.ids[0]) && b.ids[0]===a.ids[0]+1
  }
  return first?.possessive==='pluriel' && second?.possessive==='singulier'
}

// Une paire assemblée garde ses deux blocs jusqu’à la mesure de la feuille.
export function vocabularyLayout(blocks:readonly WorksheetBlock[]) {
  const options=blocks.map(b=>b.items[0]?.flePage?.dossier?.options)
  return options.every(o=>o?.training?.sequence) || options.length===2 && pairedPossessives(options[0],options[1])
}

export function shareVocabularyPage(first:ExerciseBlock,second:ExerciseBlock) {
  return first.exerciseType===second.exerciseType && (complementary(first.fleDossier?.training,second.fleDossier?.training)
    || pairedPossessives(first.fleDossier,second.fleDossier))
}

// La répartition des mots est commune, les réglages et les tirages restent indépendants.
export function vocabularyDraws(blocks:readonly ExerciseBlock[]) {
  const result=blocks.slice()
  for (let i=0;i+1<blocks.length;i++) {
    if (!shareVocabularyPage(blocks[i],blocks[i+1])) continue
    const left=blocks[i].fleDossier!, right=blocks[i+1].fleDossier!
    if (!left.training?.sequence || !right.training?.sequence) continue
    if (left.words!==right.words && JSON.stringify(left.words)!==JSON.stringify(right.words)) continue
    for (const j of [i,i+1]) {
      const block=blocks[j], options=block.fleDossier!, training=options.training!
      const other=(j===i ? right : left).training!
      const peer={id:other.ids![0],quantity:other.quantity,seed:left.group ?? right.group ?? 0}
      result[j]={...block,fleDossier:{...options,training:{...training,peer}}}
    }
    i++
  }
  return result
}

// Une feuille de suite peut ne contenir qu’un seul des deux exercices.
export function vocabularySheets(blocks:WorksheetBlock[],index:number) {
  function paired(a?:WorksheetBlock,b?:WorksheetBlock) {
    const first=a?.items[0]?.flePage?.dossier?.options
    const second=b?.items[0]?.flePage?.dossier?.options
    return a && b && a.exerciseType===b.exerciseType && (complementary(first?.training,second?.training) || pairedPossessives(first,second))
  }
  const current=blocks[index]
  if (paired(blocks[index-1],current)) return []
  const next=blocks[index+1]
  const row=paired(current,next) ? [current,next] : [current]
  const length=Math.max(...row.map(b=>b.items.length))
  return Array.from({length},(_,itemOffset)=>row.flatMap((block,j)=>block.items[itemOffset] ? [{
    ...block,sourceBlockIndex:block.sourceBlockIndex ?? index+j,itemOffset,items:[block.items[itemOffset]],
  }] : []))
}
