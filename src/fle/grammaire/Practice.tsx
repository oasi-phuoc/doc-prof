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

export function Practice({ bank, draw, correction, story = false }: {
  bank: SituationBank, draw: number, correction: boolean, story?: boolean
}) {
  const cases = ordered(bank.cases, draw)
  const questions = cases.slice(0, story ? 1 : 3)
  const transform = cases[3]
  const production = cases[4]
  const brief = story ? reuse(production) : undefined
  return <>
    <div className="fd-questions">{questions.map((item, i) => {
      const choices = ordered([item.answer, item.wrong, item.other], draw+i+1)
      return <section key={item.id} data-case={item.id}>
        <h3><b className="fle-num">{i+1}.</b> {story && <>{item.cue}<br/></>}{item.prompt}</h3>
        <p>{choices.join('　/　')}</p>
        <Answer correction={correction} item={item}/>
      </section>
    })}</div>
    <section data-case={transform.id}>
      <h3>Transforme la phrase</h3>
      {story && bank.unit === 'b1-l01-1' && <p>{transform.cue}</p>}
      <p>{transform.source}　<b>{transform.change}</b></p>
      <Answer correction={correction} item={transform} lines={2}/>
    </section>
    <section data-case={production.id}>
      <h3>À toi{brief && ' · '+brief.support}</h3>
      <p>{production.production}</p>
      <Answer correction={correction} item={production} lines={2} example/>
      {correction && brief && <p className="fd-key">Accepter aussi toute réponse qui garde le sens. {brief.criterion}</p>}
    </section>
  </>
}
