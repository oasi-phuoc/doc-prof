import { etreRange, etreRows, type EtreFormat } from './etre'
import './etre.css'

const instructions = {
  choix:<><b>Souligne</b> la bonne forme du verbe être. <b>Réécris</b> la phrase.</>,
  trou:<><b>Complète</b> chaque phrase avec le verbe être au présent.</>,
  images:<><b>Lis</b> chaque phrase. <b>Coche</b> l’image qui correspond.</>,
  phrase:<><b>Écris</b> une phrase avec chaque mot. <b>Utilise</b> le verbe être au présent.</>,
}

export function EtreExercise({format,seed,quantity,index,correction}:{
  format:EtreFormat,seed:number,quantity?:number,index:number,correction:boolean
}) {
  const {value,capacity}=etreRange(format,quantity)
  const offset=index*capacity
  const rows=etreRows(format,seed).slice(offset,Math.min(value,offset+capacity))
  return <>
    <p>{instructions[format]}</p>
    {correction && format==='phrase' && <p className="fd-note">Exemples de réponses. D’autres phrases sont possibles.</p>}
    <div className="fd-etre" data-format={format}>{rows.map((row,i)=>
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
        </div> : row.kind==='trou' ? <p>{row.subject} <span className="fle-blank">{correction &&
          <b className="fd-key">{row.verb}</b>}</span> {row.end}</p> : <div>
          <p>{row.subject} <span className="fd-verb-choices">{row.choices.map((word,j)=>
            <span key={word}>{j>0 && ' / '}{correction && row.verb===word?<u>{word}</u>:word}</span>)}</span> {row.end}</p>
          <div className="fle-line">{correction && <span className="fd-key">{row.subject} {row.verb} {row.end}</span>}</div>
        </div>}
      </section>)}</div>
  </>
}
