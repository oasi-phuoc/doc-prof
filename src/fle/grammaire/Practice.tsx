import { Choices } from './Choices'
import type { GrammarBatch } from './questions'
import { reuse } from './b1/reemploi'
import { ordered } from '../dossier/worksheet'
import type { SituationBank, Situation } from './model'

function Answer({ correction, item, lines = 1, example = false }: {
  correction: boolean, item: Situation, lines?: number, example?: boolean
}) {
  if (!correction) return <>{Array.from({length:lines}, (_,i) => <div key={i} className="fle-line"/>)}</>
  return <p className="fd-key">{example && 'Exemple · '}{item.full}
    {!example && <><br/>{item.reason}</>}</p>
}

export function Practice({ bank, draw, correction, story = false, batch }: {
  batch?: GrammarBatch
  bank: SituationBank, draw: number, correction: boolean, story?: boolean
}) {
  const cases = ordered(bank.cases, draw)
  const {offset,length,total} = batch ?? {offset:0,length:story ? 1 : 3,total:story ? 1 : 3}
  const questions = cases.slice(offset,offset+length)
  const transform = cases[Math.max(3,total)]
  const production = cases[Math.max(3,total)+1]
  const brief = story ? reuse(production) : undefined
  return <>
    <div className="fd-questions">{questions.map((item, i) => {
      const choices = ordered([item.answer, item.wrong, item.other], draw+i+1)
      return <section key={item.id} data-case={item.id}>
        <h3><b className="fle-num">{offset+i+1}.</b> {story && <>{item.cue}<br/></>}{item.prompt}</h3>
        <Choices words={choices}/>
        <Answer correction={correction} item={item}/>
      </section>
    })}</div>
    {offset+length===total && <>
    <section data-case={transform.id}>
      <h3>Transformez la phrase</h3>
      {story && bank.unit === 'b1-l01-1' && <p>{transform.cue}</p>}
      <p>{transform.source}　<b>{transform.change}</b></p>
      <Answer correction={correction} item={transform} lines={2}/>
    </section>
    <section data-case={production.id}>
      <h3>À vous{brief && ' · '+brief.support}</h3>
      <p>{production.production}</p>
      <Answer correction={correction} item={production} lines={2} example/>
      {correction && brief && <p className="fd-key">Accepter aussi toute réponse qui garde le sens. {brief.criterion}</p>}
    </section>
    </>}
  </>
}
