import { ReadingClock } from '@/components/ReadingClock'
import type { Face } from '../dossier/parcours'
import { Consigne } from '../entrainement/Consigne'
import { clockPractice } from './cadrans'
import './cadrans.css'

function Plannings({slots}:{slots:string[][]}){
  return <div className="fd-creneaux">{slots.map((paire,i)=>
    <div key={i}><b>{i?'B':'A'}</b>
      {paire.map(heure=><ReadingClock key={heure} clock={heure} digital={i===1}/>)}
    </div>)}
  </div>
}

export function CadransHeure({face,correction}:{face:Face,correction:boolean}) {
  const {options,vocabularyBatch}=face
  const meeting=options.clockReading==='meeting'
  const comparer=meeting && options.compareClocks
  const offset=vocabularyBatch?.offset ?? 0
  const bank=clockPractice(options)
  const rows=bank.select(options.practice).slice(offset,offset+(vocabularyBatch?.length ?? bank.pool.defaults!.length))
  return <div className="fd-clock-exercise" data-comparer={comparer || undefined}>
    <Consigne text={comparer
      ? 'Comparez les horaires de A et de B. Trouvez l’heure qui convient aux deux personnes. Écrivez la question et la réponse.'
      : meeting
      ? 'Observez chaque cadran. Écrivez une question et une réponse pour fixer l’heure du rendez-vous.'
      : 'Observez chaque cadran. Écrivez une question pour demander l’heure, puis répondez en lettres.'}/>
    {!offset && <div className="fd-clock-row fd-clock-model">
      {comparer?<Plannings slots={[['09:10','09:25'],['09:25','09:40']]}/>:<ReadingClock clock={meeting?'09:25':'08:25'}/>}
      <div>
        <b>Exemple · {meeting?'Devant l’école':'À l’arrêt de bus'}</b>
        <p>– {meeting?'On se retrouve à quelle heure ?':'Quelle heure est-il ?'}</p>
        <p>– {meeting?'On se retrouve à neuf heures vingt-cinq.':'Il est huit heures vingt-cinq.'}</p>
      </div>
    </div>}
    {rows.map(({context,clock,question,answer,slots},i)=><div className="fd-clock-row" key={clock}>
      {slots?<Plannings slots={slots}/>:<ReadingClock clock={clock}/>}
      <div>
        <p><b className="fle-num">{offset+i+1}.</b> {context}</p>
        {[question,answer].map((line,j)=><div className="fle-line" key={j}>– {correction && <b className="fd-key">{line}</b>}</div>)}
      </div>
    </div>)}
  </div>
}
