import { ordered } from '../dossier/worksheet'
import type { Face } from '../dossier/parcours'
import { IllustratedClue } from '../dossier/WordCards'
import { a1Batches, groups, splitPairs, progression } from './progression'
import { type Card, vowel } from './lexique'
import { cloze, example, definition } from './textes'
import { mix } from './Exercices'
import './vocabulaire-a1.css'

const letters = 'ABCDEFGHIJKLMNO'
function picture(c:Card) {
  return c.clue ? <IllustratedClue card={c}/> : <img alt="" src={c.image}/>
}

function Check({checked=false}:{checked?:boolean}) {
  return <span className="va-check">{checked?'✓':''}</span>
}

function Review({cards}:{cards:Card[]}) {
  return <>
    <p>Pour chaque ligne, coche une case.</p>
    <table><thead><tr><th>Je peux…</th><th>Seul</th><th>Avec de l’aide</th><th>À revoir</th></tr></thead>
      <tbody>{['dire les mots à voix haute','retrouver les images','comprendre les définitions',
        'écrire les mots sous la dictée',...(cards.some(c=>c.definite)?['choisir les articles']:[]),
        ...(cards.some(c=>c.plural)?['mettre les noms au pluriel']:[]),
        ...(cards.some(c=>c.pair)?['faire les accords']:[]),'utiliser les mots dans une phrase'].map(skill=>
        <tr key={skill}><td>{skill}</td><td><Check/></td><td><Check/></td><td><Check/></td></tr>)}</tbody>
    </table>
    {['Deux mots que je sais écrire','Deux mots que je veux revoir','Une phrase que je peux dire dans la vie de tous les jours'].map(p=>
      <div className="va-review" key={p}><b>{p}</b><div/><div/></div>)}
  </>
}

function Exercise({id,cards,correction,draw,face}:{id:number,cards:Card[],correction:boolean,draw:number,face:Face}) {
  const {help,textIndex} = face.options.training!
  const rows = ordered(cards,draw)
  const other = mix(rows,draw+171)
  const key = (s:string)=>correction ? <b className="fd-key">{s}</b> : null
  if (id===50) return <Review cards={rows}/>
  if (id===49) {
    const {title,opening,transition,paragraphs,answers,ending,bank} = cloze(face.unit,cards,draw,textIndex)
    return <div className="va-story">
      <p>Choisis les mots. Regarde les articles pour écrire le singulier ou le pluriel.</p>
      <div className="va-bank">{bank.join('　·　')}</div>
      <h3>{title}</h3>
      <p>{opening}</p>
      {paragraphs.map((lines,i)=><p key={i}>{i===1 && transition && <>{transition} </>}{lines.map(({before,after,index},j)=>
        <span key={j}>{before}<strong>({index+1})</strong> {key(answers[index]) ?? '________'}{after} </span>)}</p>)}
      <p>{ending}</p>
      <div className="va-two">{answers.map((a,i)=><div className="va-row" key={i}>{i+1}. {key(a)}</div>)}</div>
    </div>
  }
  if (id===5 || id===9) return <>
    {id===9 && correction && <p className="va-bank"><b>À dicter</b>　{other.map((c,i)=>letters[i]+'. '+c.label).join('　')}</p>}
    <div className="va-pictures">{rows.map((c,i)=><figure key={i}>
      {picture(c)}
      {id===5 && <b>{c.label}</b>}
      <div>{key(id===5?c.label:letters[other.indexOf(c)])}</div>
    </figure>)}</div>
  </>
  if (id===3) return <div className="va-voice va-two">{rows.map((c,i)=><p key={i}>{groups(c).map((part,j)=>
    <span key={j}>{j>0 && ' · '}{part}</span>)}</p>)}</div>
  if (id===7 || id===16) {
    const pairs = id===16 ? splitPairs(cards) : undefined
    return <div className="va-match">{rows.map((c,i)=>{
    const b = other[i]
    return <div key={i}>
      <span>{i+1}. {id===7?c.label:pairs!.get(c)![0]}</span>
      <strong>•</strong><span>{key(letters[other.indexOf(c)])}</span><strong>•</strong>
      <span>{letters[i]}. {id===7?picture(b):pairs!.get(b)![1]}</span>
    </div>
  })}</div>
  }
  if (id===29) return <table><thead><tr><th>Nom</th><th>M · masculin</th><th>F · féminin</th></tr></thead>
    <tbody>{rows.map((c,i)=><tr key={i}><td>{c.bare}</td>
      <td><Check checked={correction && c.gender==='masculin'}/></td>
      <td><Check checked={correction && c.gender==='féminin'}/></td>
    </tr>)}</tbody></table>
  if (id===25 || id===48) return <>
    {id===48 && face.session!.tasks.length>1 && <p>Cache toute la partie du haut.</p>}
    <div className="va-two va-dictation">{rows.map((c,i)=><div key={i} className="va-row">
      <span>{i+1}. {id===25 && c.label}</span><span>{key(c.label)}</span>
    </div>)}</div>
  </>
  return <div className="va-lines">{rows.map((c,i)=>{
    const {bare,label,pair} = c
    const seed = draw+i
    const parts = groups(c)
    const phrase = example(c,seed)
    const sentence = id===38 ? phrase.split(/(?<=[.!?]) +/).find(s=>s.includes('~')) ?? phrase : phrase
    const answer = sentence.replace('~',bare)
    const at = seed % parts.length
    function line() {
      switch (id) {
        case 11: return <><span>{definition(c,seed)}{help==='guide' && <small>Je commence par « {bare[0]} ».</small>}</span>
          <span className="va-write">{key(bare)}</span></>
        case 17: return <><span>{mix(parts,seed).join(' / ')}</span><span className="va-write">{key(label)}</span></>
        case 18: if (!c.parts.length && bare.length>2 && !bare.includes('-')) {
          const offset = 1+seed%(bare.length-1)
          return <span>{c.prefix}{bare.slice(0,offset)}{key(bare.slice(offset)) ?? '______'}</span>
        }
        return <span>{parts.map((p,j)=><span key={j}>{j>0 && ' · '}{j===at ? key(p) ?? '________' : p}</span>)}</span>
        case 21: case 22: return <span className="va-mask">{c.prefix}{[...bare].map((x,j)=>
          /\p{L}/u.test(x) && vowel.test(x)===(id===21) ? <span key={j}>{key(x) ?? '_'}</span> : x)}</span>
        case 26: return <span>{key(c.definite) ?? '_____ '}{bare}</span>
        case 27: return <><span>{c.definite}{bare}</span><span className="va-write">{key(c.indefinite+bare)}</span></>
        case 31: case 32: {
          const male = id===31
          return <><span>{male?'Il est '+pair!.masculine:'Elle est '+pair!.feminine}.</span>
            <span className="va-write">{male?'Elle':'Il'} est {key(male?pair!.feminine:pair!.masculine)}</span></>
        }
        case 33: return <><span>{c.singular}</span><span className="va-write">{key(c.plural)}</span></>
        case 36: return <>{help!=='autonome' && c.image && <img alt="" src={c.image}/>}
          <span>{phrase.split('~')[0]}{key(bare) ?? '____________'}{phrase.split('~')[1]}</span></>
        case 38: return <div>{mix(answer.split(' '),seed).join(' / ')}<p className="va-write">{key(answer)}</p></div>
        case 40: return <div>{label}<p className="va-write">{answer && key('Ex. '+answer)}</p></div>
      }
    }
    return <div className="va-row" key={i}><b>{i+1}.</b>{line()}</div>
  })}</div>
}

export function VocabulaireA1({level,face,correction,cards,title}:{level:string,face:Face,correction:boolean,cards:Card[],title:string}) {
  const {stage,tasks} = face.session!
  const [heading,definitions] = progression[stage]
  const draw = face.options.draw ?? 0
  return <article className="fle-activity fle-dossier va-sheet" data-unit={face.unit} data-step="vocabulaire">
    <header><b>{level} · Vocabulaire · {title}</b><span>{correction && 'Corrigé'} {face.count>1 && (face.index+1)+' / '+face.count}</span></header>
    <h2>{heading}</h2>
    {tasks.map(({id,batch})=><section key={id} data-format={id}>
      <h3>{definitions.find(t=>t[0]===id)?.[1]}</h3>
      <Exercise id={id} face={face} draw={draw+id*111} correction={correction} cards={a1Batches(cards,id)[batch]}/>
    </section>)}
  </article>
}
