import type { ReactNode } from 'react'
import { createRng, shuffle } from '@/math/rng'
import { AnswerBox } from '../AnswerBox'
import { OrderedSentence } from '../entrainement/SentenceOrder'
import { grammarTokens } from '../entrainement/grammar-tokens'
import { Consigne } from '../entrainement/Consigne'
import type { Face } from '../dossier/parcours'
import { pronounModes, upper, type PronounMode } from './pronoms-possessifs'
import { pronounPractice } from './exercices-pronoms'
import './pronoms-possessifs.css'

export function PronomsPossessifs({mode,face,correction}:{mode:PronounMode,face:Face,correction:boolean}) {
  const {draw=0,practice,practiceQuantity}=face.options
  const bank=pronounPractice(mode,draw,practiceQuantity)
  const offset=face.grammarBatch?.offset ?? 0
  const length=face.grammarBatch?.length ?? bank.pool.defaults!.length
  const rows=bank.select(practice).slice(offset,offset+length)
  const num=(i:number)=><b className="fle-num">{offset+i+1}.</b>
  const line=(answer:string,long=false)=><span className={long?'pp-line pp-long':'pp-line'}>{correction && <b className="fd-key">{answer}</b>}</span>
  function gap(prompt:string,insert:ReactNode) {
    const [before,after]=prompt.split('…')
    return <>{before}{insert}{after}</>
  }
  function body() {
    if(!rows.length)return null
    if(mode==='ordre')return <div className="fd-identity-lines">{rows.map(({answer},i)=>
      <div key={i}>{num(i)}<OrderedSentence sentence={answer} tokens={grammarTokens(answer,'famille-possessifs')}
        seed={draw+offset+i} correction={correction}/></div>)}</div>
    if(mode==='texte')return rows.map(({prompt,answer},i)=>{
      const keys=answer.split('/').map(s=>s.trim())
      return <p className="pp-text" key={i}>{prompt.split('…').map((s,j)=>
        <span key={j}>{s}{j<keys.length && line(keys[j])}</span>)}</p>
    })
    if(mode==='relier'){
      const right=shuffle(createRng(draw+offset+37),rows)
      if(right.length>1 && right.every((r,i)=>r===rows[i]))right.push(right.shift()!)
      return <div className="pp-match">{rows.map((r,i)=><div key={i}>
        <span>{num(i)} {r.prompt}</span><i/><span/><i/><span>{right[i].answer}</span>
      </div>)}
        {correction && <svg viewBox={'0 0 100 '+rows.length*10} preserveAspectRatio="none" aria-hidden="true">
          {rows.map((r,i)=><line key={i} x1="0" x2="100" y1={5+i*10} y2={5+right.indexOf(r)*10}
            stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>)}
        </svg>}
      </div>
    }
    if(mode==='classer'){
      const headers=rows[0].choices!
      const columns=headers.map(label=>rows.filter(r=>r.answer===label))
      const count=Math.max(...columns.map(c=>c.length))
      return <>
        <div className="pp-bank fd-word-choices">{rows.map((r,i)=><span key={i}>{r.prompt}</span>)}</div>
        <table><thead><tr>{headers.map(h=><th key={h}>{upper(h)}</th>)}</tr></thead>
          <tbody>{Array.from({length:count},(_,i)=><tr key={i}>{columns.map((c,j)=>
            <td key={j}>{line(c[i]?.prompt??'',true)}</td>)}</tr>)}</tbody></table>
      </>
    }
    if(mode==='tableau')return <table className="fg-pronouns">
      <thead><tr><th>Personne</th><th>Masculin<br/>singulier</th><th>Féminin<br/>singulier</th><th>Masculin<br/>pluriel</th><th>Féminin<br/>pluriel</th></tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}><th>{r.prompt}</th>{r.answer.split('/').map((s,j)=>
        <td key={j}>{j===r.group?s.trim():line(s.trim(),true)}</td>)}</tr>)}</tbody>
    </table>
    if(mode==='accord')return <table className="pp-agreement">
      <thead><tr><th>Nom</th><th>Masculin</th><th>Féminin</th><th>Singulier</th><th>Pluriel</th><th>Pronom</th></tr></thead>
      <tbody>{rows.map(({prompt,answer,form=0},i)=><tr key={i}>
        <td>{prompt}</td>{[form%2===0,form%2===1,form<2,form>=2].map((ok,j)=>
          <td key={j}><AnswerBox checked={correction && ok}/></td>)}
        <td>{line(answer,true)}</td>
      </tr>)}</tbody>
    </table>
    if(mode==='pluriel'||mode==='singulier'||mode==='possession'){
      const titles=mode==='possession'?['Phrase de départ','Phrase à compléter']:
        mode==='pluriel'?['Singulier','Pluriel']:['Pluriel','Singulier']
      return <table className="pp-transform">
        <thead><tr><th>N°</th><th>{titles[0]}</th><th>{titles[1]}</th></tr></thead>
        <tbody>{rows.map((r,i)=><tr key={i}><td>{num(i)}</td><td>{r.prompt}</td>
          <td>{r.source?<>{r.source} {line(r.answer)}.</>:line(r.answer,true)}</td>
        </tr>)}</tbody>
      </table>
    }
    if(mode==='images'||mode==='proprietaire')return <div className="pp-pictures">{rows.map((r,i)=>
      <figure key={i}>{num(i)}<div className="pp-art">
        <img src={r.image} alt=""/>{r.plural && <img src={r.image} alt=""/>}
      </div><figcaption>
        <b>{r.person}</b><span>{r.noun && upper(r.noun)+' ? '}{gap(r.prompt,line(r.answer))}</span>
      </figcaption></figure>)}</div>
    const compact=['voyelles','remplacer','indice','phrases','choix','erreurs'].includes(mode) &&
      rows.every(r=>r.prompt.length+(r.source?.length??0)+(mode==='choix'?r.choices!.join(' / ').length:8)<=39)
    function item(r:typeof rows[number]) {
      switch(mode){
        case 'choix':return gap(r.prompt,<>({r.choices!.map((s,j)=><span key={j}>{j>0 && '　/　'}
          <span className={correction && r.answer===s?'fd-circled':undefined}>{s}</span></span>)})</>)
        case 'intrus':return <><b>{r.prompt}</b>　{r.choices!.map((s,j)=><span key={j}>{j>0 && '　–　'}
          {correction && s===r.answer?<del>{s}</del>:s}</span>)}</>
        case 'personne':return <>{r.prompt} → <b>{r.person}</b>{line(r.answer,true)}</>
        case 'remplacer':return <>{gap(r.prompt,<u>{r.source}</u>)}<br/>→ {gap(r.prompt,line(r.answer))}</>
        case 'erreurs':return <>{r.prompt}<div className="pp-fix">→ {line(r.answer,true)}</div></>
        case 'question':
        case 'repondre':return <>{r.prompt}{line(r.answer,true)}</>
        case 'voyelles':return <><b className="pp-who">({r.person})</b> {gap(r.prompt,line(r.answer))}</>
        default:return gap(r.prompt,line(r.answer))
      }
    }
    const split=compact?Math.ceil(rows.length/2):rows.length
    return <div className="pp-list" data-columns={compact?2:1}>
      {[0,split].filter(n=>n<rows.length).map(n=><div key={n}>
        {rows.slice(n,n+split).map((r,i)=><div className="pp-item" key={i}>
          {num(n+i)}<div>{item(r)}</div></div>)}
      </div>)}
    </div>
  }
  return <div className="pp-sheet" data-mode={mode}>
    <Consigne text={pronounModes[mode][1]}/>
    {body()}
  </div>
}
