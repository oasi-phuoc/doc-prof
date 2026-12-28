import { GoodForm } from './GoodForm'
import { Consigne } from '../entrainement/Consigne'
import { identityVerbInstruction } from './expressions-identite'
import type { GrammarBatch } from './questions'
import { etreRange, etreRows, type EtreFormat } from './etre'
import './etre.css'

const instructions = {
  choix:<Consigne text={identityVerbInstruction}/>,
  trou:<><b>Complétez</b> chaque phrase avec le verbe être au présent.</>,
  images:<><b>Lisez</b> chaque phrase. <b>Cochez</b> l’image qui correspond.</>,
  phrase:<><b>Écrivez</b> une phrase avec chaque mot. <b>Utilisez</b> le verbe être au présent.</>,
}

export function EtreExercise({format,seed,quantity,index,batch,correction}:{
  format:EtreFormat,seed:number,quantity?:number,index:number,batch?:GrammarBatch,correction:boolean
}) {
  const {value,capacity}=etreRange(format,quantity)
  const offset=batch?.offset ?? index*capacity
  const rows=etreRows(format,seed).slice(offset,Math.min(value,offset+(batch?.length ?? capacity)))
  return <>
    {format==='choix' ? !offset && instructions.choix : <p>{instructions[format]}</p>}
    {correction && format==='phrase' && <p className="fd-note">Exemples de réponses. D’autres phrases sont possibles.</p>}
    <div className={format==='choix'?'fd-good-forms':'fd-etre'} data-format={format}>{rows.map((row,i)=>
      row.kind==='choix' ? <GoodForm key={i} number={offset+i+1} prompt={row.subject+' … '+row.end}
        words={row.choices} answer={row.verb} correction={correction}/> :
      <section key={i}>
        <b className="fle-num">{offset+i+1}.</b>
        {row.kind==='images' ? <div>
          <p>{row.sentence}</p>
          <div className="fe-scenes">{row.images.map(src=>
            <div key={src}>
              <span>{correction && row.file===src?'✓':''}</span>
              <img src={'/lib/images/grammaire/fle/roles/'+src+'.webp'} alt=""/>
            </div>)}</div>
        </div> : row.kind==='phrase' ? <div>
          <b>{row.word}</b>
          <div className="fle-line">{correction && <span className="fd-key">{row.model}</span>}</div>
        </div> : <p>{row.subject} <span className="fle-blank">{correction &&
          <b className="fd-key">{row.verb}</b>}</span> {row.end}</p>}
      </section>)}</div>
  </>
}
