import { Consigne } from '../entrainement/Consigne'
import { babyPortrait } from './FamilyPictures'
import { FamilyDiagram } from './FamilyTree'
import { extendedFamilies, ofName, treeIndex } from './tree-families'
import { treePractice } from './tree-reading'
import type { Face, Word } from './parcours'
import { ordered } from './worksheet'

// Viser deux rangées. Une grande réponse ou une feuille étroite peut en imposer une troisième.
function linkColumns(choices:{answer:string}[]) {
  const columns=choices.length<=2 ? Math.max(1,choices.length) : Math.ceil(choices.length/2)
  const longest=Math.max(1,...choices.map(r=>r.answer.length))
  const width=`max(calc((100% + 2mm) / ${columns} - 2mm), calc(${longest/2}em + 4mm))`
  return `repeat(auto-fit,minmax(min(100%,${width}),1fr))`
}

export function TreeExercise({face,words,correction}:{face:Face,words:Word[],correction:boolean}) {
  const {unit,options,vocabularyBatch}=face
  const names=options.treeReading==='names'
  const extended=unit==='parente'
  const offset=vocabularyBatch?.offset ?? 0
  const bank=treePractice(unit,words,options)
  const rows=bank.select(options.practice).slice(offset,offset+(vocabularyBatch?.length ?? bank.pool.defaults!.length))
  const baby=rows.some(r=>r.word==='le bébé') && babyPortrait(words)
  const sponsors=rows.some(r=>r.word==='le parrain' || r.word==='la marraine')
  const family=extendedFamilies[treeIndex(options.familyIndex)]
  const instruction=names ? 'Observez l’arbre. Écrivez le ou les prénoms.' :
    'Observez l’arbre. Complétez chaque phrase avec un mot de la liste.'
  const clue=sponsors ? ' À la naissance '+ofName(family[5])+', les parents choisissent '+family[7]+' et '+family[8]+' pour accompagner l’enfant.' : ''
  const choices=ordered(rows,(options.draw??0)+offset+137)
  if (choices.length>1 && choices.every((row,i)=>row===rows[i])) choices.push(choices.shift()!)
  return <div className="fd-family-tree ft-exercise" data-extended={extended}>
    <Consigne text={instruction+clue}/>
    <FamilyDiagram extended={extended} index={options.familyIndex} exercise/>
    {baby && <p className="ft-baby"><img src={baby} alt=""/>Sur cette photo, Mila a trois mois.</p>}
    {!names && <div className="fd-word-choices" style={{gridTemplateColumns:linkColumns(choices)}}>
      {choices.map((r,i)=><span key={i}>{r.answer}</span>)}
    </div>}
    <ol data-names={names}>{rows.map(({prompt,answer},i)=>{
      const [before,after]=prompt.split('…')
      const line=<span className="ft-write">{correction && <b className="fd-key">{answer}</b>}</span>
      return <li key={i}><b className="fle-num">{offset+i+1}.</b>
        {names ? <><span>{prompt}</span>{line}</> : <span>{before}{line}{after}</span>}
      </li>
    })}</ol>
  </div>
}
