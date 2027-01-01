import type { ReactNode } from 'react'
import { createRng, shuffle } from '@/math/rng'
import { AnswerBox } from '../AnswerBox'
import { Consigne } from '../entrainement/Consigne'
import type { Face } from '../dossier/parcours'
import { formats, possessivePractice, story, upper, type PossessiveRow } from './possessifs'
import './possessifs.css'

export function Possessifs({face,correction}:{face:Face,correction:boolean}) {
  const {options,grammarBatch}=face
  const mode=options.possessive!
  const seed=Math.abs(options.draw??0)
  const offset=grammarBatch?.offset??0
  const num=(i:number)=><b className="fle-num">{offset+i+1}.</b>
  const key=(answer:string)=>correction && <b className="fd-key">{answer}</b>
  const line=(answer:string,full=false)=><span className={full?'fp-line':'fp-gap'}>{key(answer)}</span>
  const consignes:Partial<Record<typeof mode,string>>={
    choix:'Entourez le déterminant qui correspond au sujet.',
    repondre:'Répondez au nom de Sara avec un déterminant possessif.',
    demander:'Interrogez un ami avec un déterminant possessif. Utilisez « tu ».',
    images:'Complétez selon le pronom et la légende.',
    personne:'Les personnes parlent de la même famille. Réécrivez avec le nouveau sujet.',
    erreurs:'Chaque groupe parle de sa famille. Corrigez le déterminant incorrect.',
  }
  const instruction=<Consigne text={options.cahierA1&&consignes[mode] || formats[mode][1]}/>
  if(mode==='texte')return <div className="fp" data-kind={mode}>{instruction}
    {story(seed).map((paragraph,i)=><p key={i} className="fp-text">
      {paragraph.split(/(\{[^}]+\}\s+[^\s]+)/).map((part,k)=>{
        const match=part.match(/^\{([^}]+)\}\s+(.+)$/)
        return match?<span key={k}>{line(match[1])} {match[2]}</span>:part
      })}
    </p>)}
  </div>
  const bank=possessivePractice(mode,options)
  const rows=bank.select(options.practice).slice(offset,offset+(grammarBatch?.length??bank.pool.defaults!.length))
  const gap=(r:PossessiveRow,content:ReactNode=line(r.answer))=>{
    const [before,after]=r.prompt.split('…')
    return <>{before}{content}{after}</>
  }
  const table=(heads:string[],cells:(r:PossessiveRow,i:number)=>ReactNode)=>
    <table><thead><tr>{heads.map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>{cells(r,i)}</tr>)}</tbody>
    </table>
  function body(){
    if(mode==='classer'){
      const words=shuffle(createRng(seed+34),rows.flatMap(r=>r.columns!))
      return <><p className="fp-words">{words.join(' – ')}</p>
        {table(['Mon','Ma','Mes'],r=>r.columns!.map((n,i)=><td key={i}>{line(n,true)}</td>))}</>
    }
    if(mode==='tableau')return table(['Personne','Masculin','Féminin','Pluriel'],r=><>
      <th scope="row">{r.prompt}</th>
      {r.columns!.map((det,k)=><td key={k}>{r.wrong===k?det:line(det)}</td>)}
    </>)
    if(mode==='genre')return table(['Nom','Masculin','Féminin','Singulier','Pluriel','Réponse'],r=><>
      <td>{options.cahierA1&&(r.plural?'Des ':r.gender?'Une ':'Un ')}{options.cahierA1?r.prompt:upper(r.prompt)}</td>
      {[!r.gender,r.gender,!r.plural,r.plural].map((checked,k)=><td key={k}><AnswerBox checked={correction && checked}/></td>)}
      <td>{line(r.answer)} {r.prompt}</td>
    </>)
    if(mode==='pluriel'||mode==='singulier'){
      const labels=['Singulier','Pluriel']
      return table(['N°',...(mode==='pluriel'?labels:labels.reverse())],(r,i)=><>
        <td>{num(i)}</td><td>{r.prompt}</td><td>{line(r.answer,true)}</td>
      </>)
    }
    if(mode==='possession')return table(['Phrase de départ','Phrase à compléter'],(r,i)=><>
      <td>{num(i)} {r.source}</td><td>{gap(r)}</td>
    </>)
    if(mode==='relier'){
      const right=shuffle(createRng(seed+311),rows)
      if(right.length>1 && right.every((r,i)=>r===rows[i]))right.push(right.shift()!)
      return <div className="fp-connect">{rows.map((r,i)=><div key={i}>
        {num(i)}<span>{r.prompt}</span><i/><span/><i/>
        <span>{right[i].answer} {key('('+String(rows.indexOf(right[i])+offset+1)+')')}</span>
      </div>)}</div>
    }
    if(mode==='images'||mode==='proprietaire')return <div className="fp-images">
      {rows.map((r,i)=><div key={i}>{num(i)}<img src={r.image} alt={r.legende??''}/>{r.legende&&<span>{r.legende}</span>}<strong>{r.cue}</strong><span>{gap(r)}</span></div>)}
    </div>
    function entry(r:PossessiveRow) {
      switch(mode){
        case 'choix':return gap(r,<span className="fp-choices">({r.choices!.map((choice,k)=><span key={k}>
          {k>0?' / ':''}{correction && choice===r.answer?<b className="fd-key">{choice}</b>:choice}
        </span>)})</span>)
        case 'indices':return gap(r,<><span className="fp-hint">[ {r.cue} ]</span> {line(r.answer)}</>)
        case 'personne':return <>{r.prompt} → <strong>{r.cue}</strong>{line(r.answer,true)}</>
        case 'remplacer':return <>{gap(r.source==='l’'?{...r,prompt:r.prompt.replace('… ','…')}:r,<u>{r.source}</u>)}<div>→ {gap(r)}</div></>
        case 'erreurs':return <>{r.prompt}<div className="fp-rewrite">→ {line(r.answer,true)}</div></>
        case 'voyelle':return <><strong className="fp-pronoun">({r.cue})</strong>{gap(r)}</>
        case 'intrus':return <>{r.choices!.map((part,k)=><span key={k}>{k>0?' – ':''}
          {correction && k===r.wrong?<s>{part}</s>:part}</span>)}{correction && <div>→ {key(r.answer)}</div>}</>
        case 'demander':case 'repondre':return <>{r.cue&&<div className="fp-carte">{r.cue}</div>}{r.prompt}{line(r.answer,true)}</>
        default:return gap(r)
      }
    }
    const example=mode==='repondre' || mode==='demander'
    const columns=mode==='voyelle' || (['phrases','choix','remplacer','erreurs'].includes(mode) &&
      rows.every(r=>r.prompt.replace('…',r.choices?.join(' / ')??'______').length<=(mode==='phrases'?28:25)))
    return <>
      {example && <div className="fp-example">
        <b>Exemple</b> {mode==='repondre'?'Où est ta sœur ? → Ma sœur est à la maison.':'Ma sœur est à la maison. → Où est ta sœur ?'}
        {correction && <p>Réponses possibles. Acceptez toute réponse adaptée et correcte.</p>}
      </div>}
      <div className="fp-list" style={columns?{gridTemplateRows:'repeat('+Math.ceil(rows.length/2)+',auto)',gridAutoFlow:'column',gridTemplateColumns:'repeat(2,minmax(0,1fr))'}:undefined}>
        {rows.map((r,i)=><div key={i}>{num(i)}<div>{entry(r)}</div></div>)}
      </div>
    </>
  }
  return <div className="fp" data-kind={mode}>{instruction}{body()}</div>
}
