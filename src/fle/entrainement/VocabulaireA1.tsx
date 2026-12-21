import type { Face } from '../dossier/parcours'
import { SentenceOrder } from './SentenceOrder'
import { IllustratedClue } from '../dossier/WordCards'
import { a1Batches, eligible, groups, progression, wordsPerPage } from './progression'
import { type Card, vowel } from './lexique'
import { cloze, example, definition } from './textes'
import { mix } from './Exercices'
import './vocabulaire-a1.css'

const letters = 'ABCDEFGHIJKLMNO'
function picture(c:Card) {
  return c.clue ? <IllustratedClue card={c}/> : <img src={c.image} alt=""/>
}

function Pieces({parts}:{parts:string[]}) {
  return <span className="va-puzzle">{parts.map((part,i)=>
    <span key={i}>{part}</span>)}</span>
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

function Exercise({id,cards,correction,draw,face,offset}:{id:number,offset:number,cards:Card[],correction:boolean,draw:number,face:Face}) {
  const {help,textIndex,quantity,reconstruction,proposals} = face.options.training!
  const rows = cards
  const num = (i:number)=><b className="fle-num">{offset+i+1}.</b>
  const other = mix(rows,draw+171)
  const key = (s:string)=>correction ? <b className="fd-key">{s}</b> : null
  if (id===50) return <Review cards={rows}/>
  if (id===49) {
    const {title,opening,transition,paragraphs,answers,ending,bank} = cloze(face.unit,cards,draw,textIndex,quantity && Math.min(quantity,cards.length,8))
    return <div className="va-story">
      <p>Choisis les mots. Regarde les articles pour écrire le singulier ou le pluriel.</p>
      <div className="va-bank">{bank.map((word,i)=><b key={i}>{word}</b>)}</div>
      <h3>{title}</h3>
      <p>{opening}</p>
      {paragraphs.map((lines,i)=><p key={i}>{i===1 && transition && <>{transition} </>}{lines.map(({before,after,index},j)=>
        <span key={j}>{before}<span className="va-gap"><strong>({index+1})</strong> <span className="fle-blank" style={{width:Math.max(42,Math.min(92,answers[index].length*4.6))+'mm'}}>{key(answers[index])}</span></span>{after} </span>)}</p>)}
      <p>{ending}</p>
    </div>
  }
  if (id===5) return <div className="va-copy">{rows.map((c,i)=><div key={i}>
    {picture(c)}<span>{num(i)} {c.label}</span><span className="va-write">{key(c.label)}</span>
  </div>)}</div>
  if (id===9) return <>
    {correction && <p className="va-bank"><b>À dicter</b>　{other.map((c,i)=>letters[i]+'. '+c.label).join('　')}</p>}
    <div className="va-pictures">{rows.map((c,i)=><figure key={i}>
      {picture(c)}<div>{key(letters[other.indexOf(c)])}</div>
    </figure>)}</div>
  </>
  if (id===3) return <div className="va-voice">{rows.map((c,i)=><div key={i}>
    {num(i)}<Pieces parts={groups(c)}/><b>{c.label}</b>
  </div>)}</div>
  if (id===7) return <div className="va-match">{rows.map((c,i)=><div key={i}>
    <span>{num(i)} {c.label}</span>
    <strong>•</strong><span>{key(letters[other.indexOf(c)])}</span><strong>•</strong>
    <span><b className="fle-num">{letters[i]}.</b> {picture(other[i])}</span>
  </div>)}</div>
  if (id===29) return <table><thead><tr><th>Nom</th><th>M · masculin</th><th>F · féminin</th></tr></thead>
    <tbody>{rows.map((c,i)=><tr key={i}><td>{num(i)} {c.bare}</td>
      <td><Check checked={correction && c.gender==='masculin'}/></td>
      <td><Check checked={correction && c.gender==='féminin'}/></td>
    </tr>)}</tbody></table>
  if (id===48) return <div className="va-dictation">{rows.map((c,i)=><div key={i}>
    {num(i)}<span className="va-write">{key(c.label)}</span>
  </div>)}</div>
  return <div className="va-lines">{rows.map((c,i)=>{
    const {bare,label,pair} = c
    const seed = draw+offset+i
    const parts = groups(c)
    const phrase = example(c,seed)
    const sentence = id===38 ? phrase.split(/(?<=[.!?]) +/).find(s=>s.includes('~')) ?? phrase : phrase
    const answer = sentence.replace('~',bare)
    const at = seed % parts.length
    function line() {
      switch (id) {
        case 11: return <><span>{definition(c,seed)}{help==='guide' && <small>Je commence par « {bare[0]} ».</small>}</span>
          <span className="va-write">{key(bare)}</span></>
        case 17: return <>{reconstruction==='slashes' ? <span>{mix(parts,seed).join(' / ')}</span> : <Pieces parts={mix(parts,seed)}/>}<span className="va-write">{key(label)}</span></>
        case 18: if (!c.parts.length && bare.length>2 && !bare.includes('-')) {
          const offset = 1+seed%(bare.length-1)
          return <span>{c.prefix}{bare.slice(0,offset)}{key(bare.slice(offset)) ?? <span className="fle-blank"/>}</span>
        }
        return <span>{parts.map((p,j)=><span key={j}>{j>0 && ' · '}{j===at ? key(p) ?? <span className="fle-blank"/> : p}</span>)}</span>
        case 21: case 22: return <span className="va-mask">{c.prefix}{[...bare].map((x,j)=>
          /\p{L}/u.test(x) && vowel.test(x)===(id===21) ? <span key={j}>{key(x)}</span> : x)}</span>
        case 28: return <><span>{c.indefinite}{bare}</span><span className="va-write">{key(c.definite+bare)}</span></>
        case 27: return <><span>{c.definite}{bare}</span><span className="va-write">{key(c.indefinite+bare)}</span></>
        case 31: case 32: {
          const male = id===31
          return <><span>{male?'Il est '+pair!.masculine:'Elle est '+pair!.feminine}.</span>
            <span className="va-write">{male?'Elle':'Il'} est {key(male?pair!.feminine:pair!.masculine)}</span></>
        }
        case 33: return <><span>{c.singular}</span><span className="va-write">{key(c.plural)}</span></>
        case 36: return <>{help!=='autonome' && c.image && <img src={c.image} alt=""/>}
          <span>{phrase.split('~')[0]}{key(bare) ?? <span className="fle-blank"/>}{phrase.split('~')[1]}</span></>
        case 38: return <SentenceOrder sentence={answer} card={c} seed={seed} correction={correction} proposals={proposals}/>
        case 40: return <div>{label}<p className="va-write">{answer && key('Ex. '+answer)}</p></div>
      }
    }
    return <div className="va-row" key={i}>{num(i)}{line()}</div>
  })}</div>
}

export function VocabulaireA1({face,correction,cards,exerciseNo}:{exerciseNo?:number,face:Face,correction:boolean,cards:Card[]}) {
  const {tasks} = face.session!
  const training = face.options.training!
  const saved = face.options.step && !training.quantity
  const draw = face.options.draw ?? 0
  return <article className="fle-activity fle-dossier va-sheet" data-unit={face.unit} data-step="vocabulaire">
    {tasks.map(({id,batch},i)=>{
      const batches = saved
        ? [cards.slice(batch*wordsPerPage,(batch+1)*wordsPerPage).filter(card=>eligible(card,id))]
        : a1Batches(cards,id,training,draw)
      const offset = saved ? batch*wordsPerPage : batches.slice(0,batch).reduce((sum,b)=>sum+b.length,0)
      return <section key={id} data-format={id}>
        <h3>{exerciseNo && <span className="fle-exercise-no">Exercice {exerciseNo+i}</span>}{id===38 && training.proposals==='none' ? 'Écris les phrases dictées par le professeur.'
          : progression.flatMap(([,items])=>[...items]).find(t=>t[0]===id)?.[1]}</h3>
        <Exercise id={id} face={face} draw={draw+id*111} correction={correction} cards={batches[saved?0:batch] ?? []} offset={offset}/>
      </section>
    })}
  </article>
}
