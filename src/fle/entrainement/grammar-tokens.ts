import type { PhraseToken } from '@/math/types'
import { classes } from './SentenceOrder'
import patterns from './classes-grammaire.json'

// Une classe par mot, indexée par l’identifiant stable du cas de grammaire.
// Préannotation hors ligne (UDPipe, français GSD). Les élisions et inversions
// gardent deux couleurs, comme « vas » et « -tu » dans les salutations.
const byCase:Record<string,string>=patterns
export function grammarTokens(sentence:string,id?:string):PhraseToken[] {
  const pattern=id ? byCase[id] : ''
  const words=sentence.replace(/[.!?…]+$/,'').match(/[^\s’']+[’']?/gu) ?? []
  // Le nom composé « rendez-vous » garde une seule couleur dans la phrase.
  return words.flatMap(word=>/^rendez-vous$/i.test(word) ? [word] : word.split(/(?=-(?:t-)?(?:il|elle|on|ils|elles|tu|vous|nous|je|ce)$)/i))
    .filter(text=>/[\p{L}\p{N}]/u.test(text)).map((text,i)=>{
      const word=text.toLowerCase().replace(/[,.!?]+$/,'')
      const category=['au','aux','du','à','de','d’','dans','sur','pour','avec','sans'].includes(word) ? 'preposition'
        : classes[pattern?.[i] ?? ''] ?? 'nom'
      return {text,category}
    })
}
