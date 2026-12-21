import type { Lesson } from '../dossier/debut'
import { ordered } from '../dossier/worksheet'
import { situationBanks } from '../grammaire/banks'
import type { SituationBank } from '../grammaire/model'
import { objectives, grammarSizes as sizes } from './plan'
import { Line, mix, type ExerciseProps } from './Exercices'

function compare(text:string, other:string, correction:boolean) {
  const words = other.split(' ')
  return text.split(' ').map((word,i) => <span key={i}>
    {i > 0 && ' '}{correction && !words.includes(word) ? <u>{word}</u> : word}
  </span>)
}
const cuePattern = /\s+\([^()]+\)$/
function complete(q:string,a:string) {
  // L’indication de temps sert à choisir la forme, elle ne se dicte pas.
  const full = q.replace(cuePattern, '').replace('…',a).replaceAll('’ ','’')
  return /[.?!]$/.test(full) ? full : full + '.'
}
// Les cinq premiers cas sont réservés à la fiche courte. Un format garde
// sa position même quand le professeur ne sélectionne qu'une partie du parcours.
export function trainingCases(bank: SituationBank, draw: number, id: number) {
  const start = 5 + sizes.slice(0,id-1).reduce((total,n) => total+n,0)
  return ordered(bank.cases,draw).slice(start,start+sizes[id-1])
}

export function Grammar({id, correction, draw, hints, chapter, unit, revision,quantity}: ExerciseProps & {chapter:Lesson,unit:string,revision?:1,quantity?:number}) {
  const { goal, changes: models } = objectives.get(unit)!
  const bank = revision && situationBanks.get(unit)
  const cases = bank && trainingCases(bank,draw,id).slice(0,quantity)
  const changes = cases ? cases.map(c => [c.source, c.change, c.full]) : ordered(models,draw).slice(0,id===10 ? quantity : undefined)
  const key = (text:string) => correction ? text : undefined
  const rows = ordered(chapter.exercises,draw)
  const forms = (list:typeof rows) => <div className="ft-model">
    {mix([...new Set(list.map(r => r[1]))],draw+id).join('　·　')}
  </div>
  const half = Math.floor(rows.length/2)
  const rowsForExercise: typeof rows = cases ? cases.map(c => [c.prompt,c.answer,c.wrong])
    : [1,3,6,8].includes(id) ? rows.slice(0,half) : [2,4,7,9].includes(id) ? rows.slice(half) : rows
  const list = rowsForExercise.slice(0,quantity)
  if (id === 1) return <><div className="ft-model">{bank ? bank.rule : chapter.rule}</div>
    {list.map(([q,a],i) => <Line key={i}>{cases?.[i].full ?? complete(q,a)}</Line>)}</>
  if (id === 10) return <>
    {changes.map(([a,,b],i) => <div className="ft-pair" key={i}>
      <p>{compare(a,b,correction)}</p><p>{compare(b,a,correction)}</p>
    </div>)}
  </>
  if (id === 11 || id === 12) {
    const [a,change,b] = changes[cases ? 0 : id-11]
    return <><div className="ft-model">{a}　→　<b>{change}</b></div>
      {hints && id === 11 && !cases && <p>Commence par « {b.split(' ')[0]}… »</p>}
      <Line long answer={key(b)}/>{cases ? correction && <p>{cases[0].reason}</p> : <Line>Autre exemple</Line>}</>
  }
  if (id === 13 && cases && bank) return <>
    <p>{bank.action}</p>
    {cases.map(c => <Line key={c.id} long answer={key('Exemple · '+c.full)}>{c.cue}</Line>)}
  </>
  if (id === 13) return <>{ordered(chapter.phrases,draw).slice(0,quantity ?? 3).map(([q,a],i) =>
    <Line key={i} long answer={key(a)}>{q}</Line>)}</>
  if (id === 14) return <><p>{cases?.[0].production ?? chapter.transfer}</p>{correction ?
    <div className="ft-model">Exemple · {cases?.[0].full ?? chapter.model}</div> : <><Line/><Line/><Line/><Line/></>}</>
  if (id === 17) return <>
    <p>{goal}</p>
    <Line>□ seul　□ avec aide　□ à revoir</Line>
    <Line long answer={key(cases ? 'Exemple · '+cases[0].full : complete(rows[0][0],rows[0][1]))}>Une phrase que je sais faire</Line>
    <Line>À retravailler le</Line>
  </>
  return <>
    {(id === 2 || id === 4 || (id === 7 && hints)) && forms(list)}
    {list.map(([q,a,b],i) => {
      const item = cases?.[i]
      const sentence = item?.full ?? complete(q,a)
      const good = (draw+i)%2 === 0
      const options = ordered([a,b],draw+i)
      // Garder un espace après un distracteur non élidé devant une voyelle.
      const space = a.endsWith('’') && !b.endsWith('’') ? ' ' : ''
      switch (id) {
        case 2: return <Line key={i} answer={key(a)}>{sentence}</Line>
        case 3: return <Line key={i} answer={key(a)}>{q.replace('…','(' + options.join(' / ') + ')')}</Line>
        case 5: return <Line key={i} long answer={key((good ? 'Oui' : 'Non · ' + sentence) + (item ? ' · '+item.reason : ''))}>
          {item?.hint && item.hint + ' → '}
          {good ? sentence : complete(item?.gap ?? q,b + space)}{q.match(cuePattern)?.[0]}</Line>
        case 6: return <Line key={i} long answer={key(sentence)}>{mix(sentence.split(' '),i+draw).join(' / ')}</Line>
        case 8: return <Line key={i} long answer={key(sentence)}>{q.split('…')[0]}<b>{b}</b>{space}{q.split('…')[1]}</Line>
        case 9: return <Line key={i} long answer={key(sentence)}/>
        case 15: return <Line key={i} long answer={key(sentence)}>{sentence}</Line>
        default: return <Line key={i} answer={key(a)}><span>{q.split('…')[0]}<span className="fle-blank"/>{q.split('…')[1]}</span></Line>
      }
    })}
  </>
}
