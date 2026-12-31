import { familyRelations, treeIndex } from './tree-families'
import { series, checkGap } from '../comprehension/practice'
import { createRng, shuffle } from '@/math/rng'
import type { Word, Options } from './parcours'

export const treeTitles = { names:'Retrouver les prénoms dans l’arbre', links:'Compléter les liens de famille' }
export type TreeReading = keyof typeof treeTitles
type Row = [question:string, names:string, sentence:string]

const extended:Record<string,Row> = {
  'le cousin':['Qui est le cousin de Mila ?','Ali','Léo est le … d’Eva.'],
  'la cousine':['Qui est la cousine de Léo ?','Eva','Mila est la … d’Ali.'],
  'l’oncle':['Qui est l’oncle de Léo ?','Paul','Marc est l’… d’Ali.'],
  'le neveu':['Qui est le neveu de Nina ?','Ali','Léo est le … d’Emma.'],
  'la nièce':['Qui est la nièce de Nina ?','Eva','Inès est la … d’Emma.'],
  'la tante':['Qui est la tante d’Eva ?','Nina','Emma est la … d’Inès.'],
  'le beau-frère':['Qui est le beau-frère de Marc ?','Paul','Marc est le … de Paul.'],
  'la belle-sœur':['Qui est la belle-sœur d’Emma ?','Nina','Emma est la … de Nina.'],
  'le beau-père':['Qui est le beau-père d’Emma ?','Jean','Jean est le … de Marc.'],
  'le gendre':['Qui est le gendre de Rosa ?','Marc','Marc, le mari de Nina, est le … de Jean.'],
  'la belle-fille':['Qui est la belle-fille de Jean ?','Emma','Emma est la … de Rosa.'],
  'la belle-mère':['Qui est la belle-mère de Marc ?','Rosa','Rosa est la … d’Emma.'],
  'la belle-famille':['Dans la belle-famille d’Emma, qui est la sœur de Paul ?','Nina','La famille de Paul est la … d’Emma.'],
  'le parrain':['Quel oncle est aussi le parrain de Mila ?','Paul','À la naissance de Mila, Paul devient son ….'],
  'la marraine':['Quelle tante est aussi la marraine de Mila ?','Emma','À la naissance de Mila, Emma devient sa ….'],
}

export function treeQuestions(unit:string,words:Word[],kind:TreeReading,index=0) {
  if (unit==='a1-l02') {
    const enabled=new Set(words.map(w=>w.word))
    return familyRelations(treeIndex(index))[kind].filter(r=>enabled.has(r.word))
  }
  const bank = unit==='parente' ? extended : undefined
  if (!bank) return []
  return words.flatMap(({word})=>{
    if (!Object.hasOwn(bank,word)) return []
    const [question,names,sentence]=bank[word]
    return [{word,prompt:kind==='names'?question:sentence,answer:kind==='names'?names:word.replace(/^(?:le |la |les |l’)/,'')}]
  })
}

export function treePractice(unit:string,words:Word[],options:Options) {
  const kind=options.treeReading!
  const index=treeIndex(options.familyIndex)
  const questions=treeQuestions(unit,words,kind,index)
  const seen=new Set<string>()
  const first:typeof questions=[],rest:typeof questions=[]
  for(const q of shuffle(createRng(options.draw??0),questions)){
    const key=kind==='names'?q.answer:q.word
    if(seen.has(key))rest.push(q)
    else first.push(q)
    seen.add(key)
  }
  return series(['arbre',unit,index,kind,options.draw??0,words.map(w=>w.word).join('|')].join('/'),
    first.concat(rest),options.practiceQuantity??5,[kind==='names'?'Question':'Phrase avec …','Réponse'],
    r=>[r.prompt,r.answer],(r,[prompt,answer])=>({...r,prompt,answer}),1,kind==='links'?checkGap:undefined)
}
