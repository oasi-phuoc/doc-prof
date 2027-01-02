import type { PhraseToken } from '@/math/types'
import { classes } from './SentenceOrder'
import patterns from './classes-grammaire.json'

// Une classe par mot, indexée par l’identifiant stable du cas de grammaire.
// Préannotation hors ligne (UDPipe, français GSD). Les élisions et inversions
// gardent deux couleurs, comme « vas » et « -tu » dans les salutations.
const byCase:Record<string,string>=patterns

// Les phrases de la famille sont composées à partir de groupes nominaux.
// La couleur dépend du mot et reste la même quand le tirage change.
function familyClass(word:string,next?:string) {
  if (/^(?:mien|tien|sien)(?:ne)?s?$|^(?:nôtre|vôtre)s?$/.test(word)) return 'p'
  if (/^(?:ce|cet|cette|ces)$/.test(word) && next!=='sont') return 'd'
  if (word==='ce' && next==='sont') return 'p'
  if (/^(?:je|tu|il|elle|nous|vous|ils|elles|on|y|c’)$/.test(word)) return 'p'
  if (/^(?:suis|es|est|sommes|êtes|sont|voit|(?:présent|cherch|retrouv)(?:e|es|ons|ez|ent)|invite|a)$/.test(word)) return 'v'
  if (/^(?:le|la|les|l’|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs)$/.test(word)) return 'd'
  if (/^(?:célibataires?|veufs?|veuves?|seule?s?|(?:fiancé|marié|divorcé|séparé)e?s?|ancienne|meilleure)$/.test(word)) return 'a'
  if (/^(?:aujourd|hui|aujourd’|ici|voici)$/.test(word)) return 'r'
  if (['devant','derrière','sous','entre','au-dessus','au-dessous','en'].includes(word)) return 's'
  if (/^(danse|joue|chante|voyage|marche|cuisine)$/.test(word)) return 'v'
  if (word==='et') return 'c'
  return 'n'
}
export function grammarTokens(sentence:string,id?:string):PhraseToken[] {
  const pattern=id ? byCase[id] : ''
  const words=sentence.replace(/[.!?…]+$/,'').match(/[^\s’']+[’']?/gu) ?? []
  // Le nom composé « rendez-vous » garde une seule couleur dans la phrase.
  const family=id?.startsWith('famille-') || id==='prepositions'
  return words.flatMap(word=>/^rendez-vous$/i.test(word) ? [word] : word.split(/(?=-(?:t-)?(?:il|elle|on|ils|elles|tu|vous|nous|je|ce)$)/i))
    .filter(text=>/[\p{L}\p{N}]/u.test(text)).map((text,i)=>{
      const word=text.toLowerCase().replace(/[,.!?]+$/,'')
      const category=['au','aux','du','à','de','d’','dans','sur','pour','avec','sans'].includes(word) ? 'preposition'
        : classes[family ? id==='famille-possessifs' && /^leurs?$/.test(word) ? 'p' : familyClass(word,words[i+1]) : pattern?.[i] ?? ''] ?? 'nom'
      return {text,category}
    })
}
