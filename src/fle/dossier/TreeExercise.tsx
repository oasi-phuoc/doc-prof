import { Consigne } from '../entrainement/Consigne'
import { babyPortrait } from './FamilyPictures'
import { FamilyDiagram } from './FamilyTree'
import { treeQuestions } from './tree-reading'
import type { Face, Word } from './parcours'
import { ordered } from './worksheet'

export function TreeExercise({face,words,correction}:{face:Face,words:Word[],correction:boolean}) {
  const {unit,options}=face
  const kind=options.treeReading!
  const extended=unit==='parente'
  const seed=options.draw ?? 0
  const pool=treeQuestions(unit,words,kind)
  const rows=ordered(pool,seed).slice(0,Math.min(6,Math.max(1,options.practiceQuantity ?? 5)))
  const baby=rows.some(r=>r.word==='le bébé') && babyPortrait(words)
  const sponsors=rows.some(r=>r.word==='le parrain' || r.word==='la marraine')
  const choices=ordered(rows,seed+137)
  if (choices.length>1 && choices.every((row,i)=>row===rows[i])) choices.push(choices.shift()!)
  return <div className="fd-family-tree ft-exercise" data-extended={extended}>
    <h3>{extended ? 'La famille élargie de Mila' : 'La famille de Mila'}</h3>
    <Consigne text={kind==='names' ? 'Observez l’arbre. Écrivez le ou les prénoms.' :
      'Observez l’arbre. Complétez chaque phrase avec un mot de la liste.'}/>
    <FamilyDiagram extended={extended} exercise/>
    {extended && <div>
      <p>Marc est marié à Nina. Emma est mariée à Paul.</p>
      {sponsors && <p>À la naissance de Mila, ses parents ont choisi Paul et Emma pour l’accompagner toute sa vie.</p>}
    </div>}
    {baby && <p className="ft-baby"><img src={baby} alt=""/>Sur cette photo, Mila a trois mois.</p>}
    {kind==='links' && <p className="ft-wordlist">{choices.map(r=>r.answer).join('　·　')}</p>}
    <ol>{rows.map(({word,prompt,answer},i)=>{
      const [before,after]=prompt.split('…')
      return <li key={word}><b className="fle-num">{i+1}.</b>
        <span>{before}{kind==='names'?' ':null}<span className="ft-write">
          {correction && <b className="fd-key">{answer}</b>}</span>{after}</span>
      </li>
    })}</ol>
  </div>
}
