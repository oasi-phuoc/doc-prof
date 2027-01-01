import { grammarTarget } from './cibles'
import { situationPractice } from './practice-bank'
import type { Picked } from '../comprehension/questions'
import { GoodForm } from './GoodForm'
import type { GrammarBatch } from './questions'
import { workshopFor } from './b1/WorkshopPage'
import { reuse } from './b1/reemploi'
import { ordered } from '../dossier/worksheet'
import type { SituationBank, Situation } from './model'

function Answer({ correction, item, lines = 1, example = false, question }: {
  correction: boolean, item: Situation, lines?: number, example?: boolean, question?:string
}) {
  const [unit,version]=item.id.split('/')
  const workshop=example && workshopFor(unit,Number(version))
  return <>
    {correction ? <p className="fd-key">{example && (workshop ? 'Réponse possible · ' : 'Exemple de réponse · ')}{item.full}</p>
      : Array.from({length:lines}, (_,i) => <div key={i} className="fle-line"/>)}
    {question && <p><b>Justifiez.</b> {question}</p>}
    {correction && !example && <p className="fd-key">{item.reason}</p>}
    {!correction && question && <><div className="fle-line"/><div className="fle-line"/></>}
  </>
}

export function Practice({ bank, draw, correction, story = false, batch,practice }: {
  practice?:Picked
  batch?: GrammarBatch
  bank: SituationBank, draw: number, correction: boolean, story?: boolean
}) {
  const cases = ordered(bank.cases, draw)
  if(practice) cases.splice(0,cases.length-2,...situationPractice(bank,0,draw).select(practice))
  const {offset,length,total} = batch ?? {offset:0,length:story ? 1 : 3,total:story ? 1 : 3}
  const questions = cases.slice(offset,offset+length)
  const transform = cases[Math.max(3,total)]
  const production = cases[Math.max(3,total)+1]
  const brief = story ? reuse(production) : undefined
  const criterion = brief?.criterion ?? grammarTarget(bank.unit,bank.revision)?.criterion
  return <>
    {questions.length>0 && <div className="fd-good-forms">{questions.map((item,i)=>
      <GoodForm key={item.id} caseId={item.id} number={offset+i+1} prompt={item.prompt} full={item.full}
        words={ordered([item.answer,item.wrong,item.other],draw+offset+i+1)} answer={item.answer}
        correction={correction} reason={item.reason} cue={story ? item.cue : undefined}/>)}</div>}
    {offset+length===total && batch?.followup!=='separate' && <>
    <section data-case={transform.id}>
      <h3>Transformez la phrase</h3>
      {story && bank.unit === 'b1-l01-1' && <p>{transform.cue}</p>}
      <p>{transform.source}　<b>{transform.change}</b></p>
      <Answer correction={correction} item={transform} lines={2} question={brief?.question}/>
    </section>
    <section data-case={production.id}>
      <h3>À vous{brief && ' · '+brief.support}</h3>
      <p>{production.production}</p>
      <Answer correction={correction} item={production} lines={2} example/>
      {correction && criterion && <p className="fd-key">Accepter aussi toute réponse qui garde le sens. {criterion}</p>}
    </section>
    </>}
  </>
}
