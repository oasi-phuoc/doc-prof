import { libelleMot } from '../vocabulaire/articles'
import type { ReactNode } from 'react'
import { IllustratedClue } from '../dossier/WordCards'
import { ordered } from '../dossier/worksheet'
import { initial } from './plan'
import { vowel, type Card } from './lexique'

export type ExerciseProps = { id:number, correction:boolean, draw:number, hints:boolean }
const letters = 'ABCDEF'
export function mix<T>(a:T[], seed:number) {
  const b = ordered(a, seed || 7)
  if (b.length>1 && b.every((v,i) => v === a[i])) b.push(b.shift()!)
  return b
}
export function Line({answer, children, long}: {answer?:string, children?:ReactNode, long?:boolean}) {
  return <div className={'ft-line' + (long ? ' ft-long' : '')}>{children}<span className="ft-key">{answer}</span></div>
}
function blankLines(text:string) {
  return text.split(/(_+)/).map((part,i)=>part.startsWith('_')
    ? <span className="fle-blank" key={i} style={{minWidth:part.length+'em'}}/> : part)
}
function imageOf(card:Card, key:number) {
  const alt = 'Illustration ' + (key+1)
  return card.clue ? <IllustratedClue card={card} alt={alt}/> : <img src={card.image} alt={alt}/>
}
function wrong(word:string) {
  const i = [...word].findIndex((x,i) => i > 0 && word[i-1] !== x)
  return word.slice(0,i-1) + word[i] + word[i-1] + word.slice(i+1)
}
function agreement(c: Card) {
  if (c.pair) return ['Elle est (' + c.pair.masculine + ').', c.pair.feminine]
  const adjective = 'petit' + (c.gender === 'féminin' ? 'e' : '') + (c.definite === 'les ' ? 's' : '')
  const article = c.definite === 'l’' ? c.gender === 'féminin' ? 'la ' : 'le ' : c.definite
  return [article + '(petit) ' + c.bare, adjective]
}
export function Vocabulary({id, cards, correction, hints, draw}: ExerciseProps & {cards:Card[]}) {
  const rows = ordered(cards,draw)
  const other = mix(rows, draw + id)
  const key = (text:string) => correction ? text : undefined
  const models = (list:string[]) => <div className="ft-model">{list.join('　·　')}</div>
  const names = rows.map(c => c.label)
  const numbered = (c:Card,i:number) => (i+1) + '. ' + c.label
  if (id === 13) {
    const odd = cards[2]
    return <>{models(other.map(c => c.label))}<Line answer={key(odd.label + ' (' + initial(odd) + ')')}>Intrus</Line></>
  }
  if (id === 20) return <>{models(rows.map(c => c.label.replaceAll(' ','')))}{names.map((name,i) => <Line key={i} answer={key(name)}><b className="fle-num">{i+1}.</b></Line>)}</>
  if (id === 44 || id === 45) return <>
    {id === 44 && models(names)}
    {names.map((name,i) => <Line key={i} answer={key(name)}><b className="fle-num">{i+1}.</b></Line>)}
  </>
  if (id === 49) return <>
    <p className="ft-text">{blankLines(rows.map((c,i) => c.phrase!.replace('~','('+ (i+1) +') ________')).join(' '))}</p>
    {rows.map((c,i) => <Line key={i} answer={key(c.bare)}><b className="fle-num">{i+1}.</b></Line>)}
  </>
  if (id === 50) return <>
    {['Je reconnais les images.', 'Je comprends les mots.', 'Je peux les écrire.', 'Je les utilise dans une phrase.'].map(q =>
      <Line key={q} answer="□ seul　□ avec aide　□ à revoir">{q}</Line>)}
    <Line answer={key('Exemple possible · ' + names.slice(0,2).join(', '))}>Deux mots à revoir</Line>
  </>
  if ([1,5,6,8,10,41,46].includes(id)) return <>
    {id === 6 && models(other.map(numbered))}
    {id === 46 && correction && models(other.map(numbered))}
    <div className="ft-grid">{rows.map((c,i) => {
      const distractor = rows[(i+1)%rows.length]
      const exact = (i+draw)%3 === 1
      return <figure key={i}><div>
        {imageOf(c,i)}
      </div>
      {(id === 1 || id === 5) && <b>{libelleMot(c.word)}</b>}
      {id === 8 && <span>{ordered([c.label,distractor.label],i+draw).map((label,j) =>
        <span key={j} className={correction && label === c.label ? 'ft-correct' : ''}>{j ? ' / ' : ''}{label}</span>)}</span>}
      {id === 10 && <span>{exact ? c.label : distractor.label}<br/>{key(exact ? 'Vrai' : 'Faux') || 'Vrai / Faux'}</span>}
      {![1,8,10].includes(id) && <div className="ft-key">{key(id === 6 || id === 46 ? String(other.indexOf(c)+1) : c.label)}</div>}
      </figure>
    })}</div>
  </>
  if ([7,9,15,16].includes(id)) return <div className="ft-connect">{rows.map((c,i) => {
    const b = other[i]
    return <div key={i}>
      <span><b className="fle-num">{i+1}.</b> {id === 9 ? key(c.label) || <span className="fle-blank"/> : id === 16 ? c.parts[0] : c.label}</span>
      <b>{key(letters[other.indexOf(c)]) || '•　　　•'}</b>
      <span><b className="fle-num">{letters[i]}.</b> {id === 15 ? b.gloss : id === 16 ? b.parts.slice(1).join(b.bare.includes(' ') ? ' ' : '') : imageOf(b,i)}</span>
    </div>
  })}</div>
  return <>
    {hints && [11,12,17,18,21,22,23,36,37].includes(id) && models(other.map(c => c.bare))}
    {rows.map((c,i) => {
      const { bare, label, parts, pair } = c
      const salt = draw + i + id
      const at = salt % (parts.length || 1)
      const text = c.phrase?.replace('~',bare) || ''
      let prompt: ReactNode
      let answer = bare
      switch (id) {
        case 2: prompt = label; answer = '□ lu'; break
        case 3: prompt = parts.join(' · '); answer = bare; break
        case 4: {
          const letter = bare.replaceAll(' ','')[0]
          prompt = '« ' + letter + ' »　' + label
          answer = label.toLowerCase().split(letter.toLowerCase()).length-1 + ' fois'; break
        }
        case 11: case 47: prompt = c.gloss; break
        case 12: prompt = c.gloss + ' · Je commence par « ' + bare[0] + ' ».'; break
        case 14: prompt = label; answer = vowel.test(initial(c)) ? 'voyelle' : 'consonne'; break
        case 17: prompt = mix(parts,salt).join(' / '); break
        case 18: prompt = parts.map((p,j) => j === at ? '____' : p).join(' · '); answer = parts[at]; break
        case 19: prompt = mix([...bare],salt).join(' · '); break
        case 21: case 22: case 23:
          prompt = [...bare].map((x,j) => /\p{L}/u.test(x) && (id === 23 ? (j+salt)%2 === 0 : vowel.test(x) === (id === 21)) ? '_ ' : x).join(''); break
        case 24: prompt = ordered([bare,wrong(bare)],salt).join(' / '); break
        case 25: prompt = label; answer = label; break
        case 26: case 27: prompt = '_____ ' + bare; answer = (id === 26 ? c.definite : c.indefinite) + bare; break
        case 28: prompt = c.indefinite + bare; answer = c.definite + bare; break
        case 29: prompt = label; answer = c.gender; break
        case 30: prompt = '_____ ' + bare; answer = c.partitive + bare; break
        case 31: prompt = 'Il est ' + pair!.masculine + '. → Elle est…'; answer = pair!.feminine; break
        case 32: prompt = 'Elle est ' + pair!.feminine + '. → Il est…'; answer = pair!.masculine; break
        case 33: prompt = c.singular; answer = c.plural; break
        case 34: prompt = c.plural; answer = c.singular; break
        case 35: [prompt,answer] = agreement(c); break
        case 36: case 37: prompt = <>{id === 37 && imageOf(c,i)} {blankLines(c.phrase!.replace('~','________'))}</>; break
        case 38: prompt = mix(text.split(' '),salt).join(' / '); answer = text; break
        case 39: prompt = 'Quel mot correspond à « ' + c.gloss + ' » ?'; answer = 'Le mot est « ' + bare + ' ».'; break
        case 40: prompt = label; answer = text ? 'Ex. ' + text : 'Une phrase correcte avec « ' + bare + ' ».'; break
        case 43: answer = c.prefix ? label : c.indefinite + bare; break
        case 42: prompt = bare[0] + '…'; break
        case 48: break
      }
      return <Line key={i} answer={key(answer)} long={[38,39,40].includes(id)}><b className="fle-num">{i+1}.</b> {typeof prompt==='string' ? blankLines(prompt) : prompt}</Line>
    })}
  </>
}
