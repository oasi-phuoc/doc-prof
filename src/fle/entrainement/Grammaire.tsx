import type { Lesson } from '../dossier/debut'
import { ordered } from '../dossier/worksheet'
import { objectives } from './plan'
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
export function Grammar({id, correction, draw, hints, chapter, unit}: ExerciseProps & {chapter:Lesson,unit:string}) {
  const { goal, changes: models } = objectives.get(unit)!
  const changes = ordered(models,draw)
  const key = (text:string) => correction ? text : undefined
  const rows = ordered(chapter.exercises,draw)
  const forms = (list:typeof rows) => <div className="ft-model">
    {mix([...new Set(list.map(r => r[1]))],draw+id).join('　·　')}
  </div>
  const half = Math.floor(rows.length/2)
  const list = [1,3,6,8].includes(id) ? rows.slice(0,half) : [2,4,7,9].includes(id) ? rows.slice(half) : rows
  if (id === 1) return <><div className="ft-model">{chapter.rule}</div>
    {list.map(([q,a],i) => <Line key={i}>{complete(q,a)}</Line>)}</>
  if (id === 10) return <>
    {changes.map(([a,,b],i) => <div className="ft-pair" key={i}>
      <p>{compare(a,b,correction)}</p><p>{compare(b,a,correction)}</p>
    </div>)}
  </>
  if (id === 11 || id === 12) {
    const [a,change,b] = changes[id-11]
    return <><div className="ft-model">{a}　→　<b>{change}</b></div>
      {hints && id === 11 && <p>Commence par « {b.split(' ')[0]}… »</p>}
      <Line long answer={key(b)}/><Line>Autre exemple</Line></>
  }
  if (id === 13) return <>{ordered(chapter.phrases,draw).slice(0,3).map(([q,a],i) =>
    <Line key={i} long answer={key(a)}>{q}</Line>)}</>
  if (id === 14) return <><p>{chapter.transfer}</p>{correction ?
    <div className="ft-model">Exemple · {chapter.model}</div> : <><Line/><Line/><Line/><Line/></>}</>
  if (id === 17) return <>
    <p>{goal}</p>
    <Line>□ seul　□ avec aide　□ à revoir</Line>
    <Line long answer={key(complete(rows[0][0],rows[0][1]))}>Une phrase que je sais faire</Line>
    <Line>À retravailler le</Line>
  </>
  return <>
    {(id === 2 || id === 4 || (id === 7 && hints)) && forms(list)}
    {list.map(([q,a,b],i) => {
      const sentence = complete(q,a)
      const good = (draw+i)%2 === 0
      const options = ordered([a,b],draw+i)
      switch (id) {
        case 2: return <Line key={i} answer={key(a)}>{sentence}</Line>
        case 3: return <Line key={i} answer={key(a)}>{q.replace('…','(' + options.join(' / ') + ')')}</Line>
        case 5: return <Line key={i} long answer={key(good ? 'Oui' : 'Non · ' + sentence)}>{good ? sentence : complete(q,b)}{q.match(cuePattern)?.[0]}</Line>
        case 6: return <Line key={i} long answer={key(sentence)}>{mix(sentence.split(' '),i+draw).join(' / ')}</Line>
        case 8: return <Line key={i} long answer={key(sentence)}>{q.split('…')[0]}<b>{b}</b>{q.split('…')[1]}</Line>
        case 9: return <Line key={i} long answer={key(sentence)}>{i+1}.</Line>
        case 15: return <Line key={i} long answer={key(sentence)}>{sentence}</Line>
        default: return <Line key={i} answer={key(a)}>{q.replace('…','________')}</Line>
      }
    })}
  </>
}
