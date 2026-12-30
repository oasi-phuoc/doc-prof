import {ReadingClock} from '@/components/ReadingClock'
import type {Situation} from '../model'
import {ordered} from '../../dossier/worksheet'
import {Choices} from '../Choices'

interface Props {
  cases:Situation[]
  draw:number
  offset:number
  correction:boolean
  guide:boolean
}
export function Cadrans({cases,draw,offset,correction,guide}:Props) {
  const answers=[...new Set(cases.map(c=>c.answer))]
  return <>
    {guide && answers.length>1 && <Choices balanced words={ordered(answers,draw)}/>}
    <div className="ft-cadrans">
      {cases.map((item,i)=>{
        const [h,m]=item.hint!.split(' h').map(Number)
        const clock=String(h).padStart(2,'0')+':'+String(m||0).padStart(2,'0')
        return <div key={item.id} className="ft-cadran" data-case={item.id}>
          <div><ReadingClock clock={clock}/>
            {(h===12 || h===0) && <p>{h?'Le jour':'La nuit'}</p>}
          </div>
          <div>
            <p><b className="fle-num">{offset+i+1}.</b> {item.gap.slice(0,-2).trim()}</p>
            <div className="fle-line">{correction && <b className="fd-key">{item.answer}</b>}</div>
            {correction && <p>{item.reason}</p>}
          </div>
        </div>
      })}
    </div>
  </>
}
