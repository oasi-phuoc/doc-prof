import type { ReactNode } from 'react'
import { createRng, shuffle } from '@/math/rng'
import { AnswerBox } from '../AnswerBox'
import { Consigne } from '../entrainement/Consigne'
import type { Face } from '../dossier/parcours'
import { formats, possessivePractice, sortingForms, story, upper, type PossessiveRow } from './possessifs'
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
  if(mode==='pluriel' || mode==='singulier')return <section data-format={mode==='pluriel'?33:34} data-kind={mode}>
    {instruction}
    <div className="va-lines">{rows.map((r,i)=><div className="va-row" key={i}>
      {num(i)}<span>{r.prompt}</span><span className="va-write">{key(r.answer)}</span>
    </div>)}</div>
  </section>
  const gap=(r:PossessiveRow,content:ReactNode=line(r.answer))=>{
    const [before,after]=r.prompt.split('…')
    return <>{before}{content}{after}</>
  }
  const table=(heads:string[],cells:(r:PossessiveRow,i:number)=>ReactNode)=>
    <table><thead><tr>{heads.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>{cells(r,i)}</tr>)}</tbody>
    </table>
  function body(){
    if(mode==='classer'){
      const heads=sortingForms(seed)
      const columns=heads.map(det=>rows.filter(r=>r.answer===det).map(r=>r.prompt))
      const words=shuffle(createRng(seed+34),rows.map(r=>r.prompt))
      // Six mots courts par ligne, trois pour les noms composés.
      const short=words.filter(w=>w.length<=7)
      const compact=short.slice(0,Math.floor(short.length/6)*6)
      const rest=words.filter(w=>!compact.includes(w))
      return <>
        {words.includes('fils') && <p className="fp-note">Ici, « fils » désigne un seul enfant.</p>}
        <div className="fd-word-choices fp-words">
          {compact.map((w,i)=><span key={i}>{w}</span>)}
          {rest.map((w,i)=><span className="fp-wide" key={'w'+i}>{w}</span>)}
        </div>
        <table><thead><tr>{heads.map(h=><th key={h} scope="col">{upper(h)}</th>)}</tr></thead>
          <tbody>{Array.from({length:Math.max(...columns.map(c=>c.length))},(_,i)=><tr key={i}>
            {columns.map((c,k)=><td key={k}>{line(c[i]??'',true)}</td>)}
          </tr>)}</tbody>
        </table>
      </>
    }
    if(mode==='tableau')return table(['Personne','Masculin','Féminin','Pluriel'],r=><>
      <th scope="row">{r.prompt}</th>
      {r.columns!.map((det,k)=><td key={k}>{r.wrong===k?det:line(det,true)}</td>)}
    </>)
    if(mode==='genre')return <>
      <p className="fp-note"><b>M</b> = masculin · <b>F</b> = féminin · <b>S</b> = singulier · <b>P</b> = pluriel</p>
      {table(['Nom','M','F','S','P','Réponse'],r=><>
        <td>{options.cahierA1&&(r.plural?'Des ':r.gender?'Une ':'Un ')}{options.cahierA1?r.prompt:upper(r.prompt)}</td>
        {[!r.gender,r.gender,!r.plural,r.plural].map((checked,k)=><td key={k}><AnswerBox checked={correction && checked}/></td>)}
        <td>{line(r.answer)} {r.prompt}</td>
      </>)}
    </>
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
        case 'choix':return gap(r,<span className="fd-verb-choices fp-choices">{r.choices!.map((choice,k)=><span key={k}>
          {k>0?' / ':''}{correction && choice===r.answer?<b className="fd-key">{choice}</b>:choice}
        </span>)}</span>)
        case 'indices':return gap(r,<><strong className="fp-hint">[ {r.cue} ]</strong> {line(r.answer)}</>)
        case 'personne':return <>{r.prompt} → <strong>{r.cue}</strong>{line(r.answer,true)}</>
        case 'remplacer':return <div className="fp-columns">
          <span>{gap(r.source==='l’'?{...r,prompt:r.prompt.replace('… ','…')}:r,<strong className="fp-article">{r.source}</strong>)}</span>
          <span>→ {gap(r)}</span>
        </div>
        case 'erreurs':return <>{r.prompt}{line(r.answer,true)}</>
        case 'voyelle':return <><strong className="fp-pronoun">({r.cue})</strong>{gap(r)}</>
        case 'intrus':return <>{r.choices!.map((part,k)=><span key={k}>{k>0?' – ':''}
          {correction && k===r.wrong?<s>{part}</s>:part}</span>)}{correction && <div>→ {key(r.answer)}</div>}</>
        case 'demander':case 'repondre':return <>{r.cue && (options.cahierA1?<div className="fp-carte">{r.cue}</div>:<strong>({r.cue}) </strong>)}{r.prompt}{line(r.answer,true)}</>
        default:return gap(r)
      }
    }
    const example={
      personne:<>Je présente ma sœur. → <strong>Nous</strong> présentons notre sœur.</>,
      remplacer:<>J’invite <strong className="fp-article">la</strong> tante. → J’invite <b>ma</b> tante.</>,
      repondre:<>Quel âge a ta sœur ? → Ma sœur a 26 ans.</>,
      demander:<>Ma sœur a 26 ans. → Quel âge a ta sœur ?</>,
    }
    const columns=mode==='voyelle' || mode==='phrases' && rows.every(r=>r.prompt.replace('…','______').length<=28)
    return <>
      {(mode==='personne'||mode==='remplacer'||mode==='repondre'||mode==='demander') && <div className="fp-example">
        <b>Exemple</b>　{example[mode]}
        {correction && (mode==='repondre'||mode==='demander') && <p>Réponses possibles. Acceptez toute réponse adaptée et correcte.</p>}
      </div>}
      <div className="fp-list" style={columns?{gridTemplateRows:'repeat('+Math.ceil(rows.length/2)+',auto)',gridAutoFlow:'column',gridTemplateColumns:'repeat(2,minmax(0,1fr))'}:undefined}>
        {rows.map((r,i)=><div key={i}>{num(i)}<div>{entry(r)}</div></div>)}
      </div>
    </>
  }
  return <div className="fp" data-kind={mode}>{instruction}{body()}</div>
}
