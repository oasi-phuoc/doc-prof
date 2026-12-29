import { AnswerBox } from '../AnswerBox'
import { GoodForm } from './GoodForm'
import { Consigne } from '../entrainement/Consigne'
import { identityVerbInstruction } from './expressions-identite'
import type { GrammarBatch } from './questions'
import { verbs } from './practice-bank'
import type { Picked } from '../comprehension/questions'
import { etreRange, type EtreFormat } from './etre'
import './etre.css'

function instructions(verb:string) { return {
  choix:<Consigne text={identityVerbInstruction}/>,
  trou:<><b>Complétez</b> chaque phrase avec le verbe {verb} au présent.</>,
  images:<><b>Lisez</b> chaque phrase. <b>Cochez</b> l’image qui correspond.</>,
  phrase:<><b>Écrivez</b> une phrase avec chaque mot. <b>Utilisez</b> le verbe {verb} au présent.</>,
}}

export function EtreExercise({format,jobs,seed,quantity,batch,correction,practice}:{
  practice?:Picked,
  format:EtreFormat,jobs:boolean,seed:number,quantity?:number,batch?:GrammarBatch,correction:boolean
}) {
  const {value}=etreRange(format,quantity)
  const offset=batch?.offset ?? 0
  const prompts=instructions(jobs ? 'avoir' : 'être')
  const rows=verbs(format,seed,jobs).select(practice).slice(offset,Math.min(value,offset+(batch?.length ?? value)))
  return <>
    {format==='choix' ? !offset && prompts.choix : <p className="fle-instruction">{prompts[format]}</p>}
    {correction && format==='phrase' && <p className="fd-note">Exemples de réponses. D’autres phrases sont possibles.</p>}
    <div className={format==='choix'?'fd-good-forms':'fd-etre'} data-format={format}>{rows.map((row,i)=>
      row.kind==='choix' ? <GoodForm key={i} number={offset+i+1} prompt={row.subject+(row.subject==='J’'?'… ':' … ')+row.end}
        words={row.choices} answer={row.verb} correction={correction}/> :
      <section key={i}>
        <b className="fle-num">{offset+i+1}.</b>
        {row.kind==='images' ? <div>
          <p>{row.sentence}</p>
          <div className="fe-scenes">{row.images.map(src=>
            <div key={src}>
              <img src={'/lib/images/grammaire/fle/roles/'+src+'.webp'} alt=""/>
              <AnswerBox checked={correction && row.file===src}/>
            </div>)}</div>
        </div> : row.kind==='phrase' ? <div>
          <b>{row.word}</b>
          <div className="fle-line">{correction && <span className="fd-key">{row.model}</span>}</div>
        </div> : <p>{row.subject}{row.subject!=='J’' && ' '}<span className="fle-blank">{correction &&
          <b className="fd-key">{row.verb}</b>}</span> {row.end}</p>}
      </section>)}</div>
  </>
}
