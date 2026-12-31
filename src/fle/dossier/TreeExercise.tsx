import { Consigne } from '../entrainement/Consigne'
import { babyPortrait } from './FamilyPictures'
import { FamilyDiagram } from './FamilyTree'
import { treePractice } from './tree-reading'
import type { Face, Word } from './parcours'
import { ordered } from './worksheet'

export function TreeExercise({face,words,correction}:{face:Face,words:Word[],correction:boolean}) {
  const {unit,options,vocabularyBatch}=face
  const names=options.treeReading==='names'
  const extended=unit==='parente'
  const offset=vocabularyBatch?.offset ?? 0
  const bank=treePractice(unit,words,options)
  const rows=bank.select(options.practice).slice(offset,offset+(vocabularyBatch?.length ?? bank.pool.defaults!.length))
  const baby=rows.some(r=>r.word==='le bébé') && babyPortrait(words)
  const sponsors=rows.some(r=>r.word==='le parrain' || r.word==='la marraine')
  const choices=ordered(rows,(options.draw??0)+offset+137)
  if (choices.length>1 && choices.every((row,i)=>row===rows[i])) choices.push(choices.shift()!)
  return <div className="fd-family-tree ft-exercise" data-extended={extended}>
    <Consigne text={names ? 'Observez l’arbre. Écrivez le ou les prénoms.' :
      'Observez l’arbre. Complétez chaque phrase avec un mot de la liste.'}/>
    <FamilyDiagram extended={extended} index={options.familyIndex} exercise/>
    {extended && <div>
      <p>Nina est mariée à Marc. Paul est marié à Emma.</p>
      {sponsors && <p>À la naissance de Mila, ses parents ont choisi Paul et Emma pour l’accompagner toute sa vie.</p>}
    </div>}
    {baby && <p className="ft-baby"><img src={baby} alt=""/>Sur cette photo, Mila a trois mois.</p>}
    {!names && <div className="fd-word-choices">{choices.map((r,i)=><span key={i}>{r.answer}</span>)}</div>}
    <ol data-names={names}>{rows.map(({prompt,answer},i)=>{
      const [before,after]=prompt.split('…')
      const line=<span className="ft-write">{correction && <b className="fd-key">{answer}</b>}</span>
      return <li key={i}><b className="fle-num">{offset+i+1}.</b>
        {names ? <><span>{prompt}</span>{line}</> : <span>{before}{line}{after}</span>}
      </li>
    })}</ol>
  </div>
}
