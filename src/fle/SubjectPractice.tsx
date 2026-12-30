import { subjectPractice } from './greeting-practice'
import type {Picked} from './comprehension/questions'
import { createRng, shuffle } from '@/math/rng'
import { Consigne } from './entrainement/Consigne'

import {subjectChoices as choices} from './salutations-bank'

function names(text:string) {
  return text.replace(/(?<!\p{L})(Sami|Paul|Ali|Léo|Nina|Léa|Lina|Mia|Zoé|Sara)(?!\p{L})/gu,
    name=>name+' '+(['Sami','Paul','Ali','Léo'].includes(name)?'♂':'♀'))
}

export function SubjectPractice({replace,write,seed,quantity,correction,practice,offset=0}:{offset?:number,practice?:Picked,write:boolean,quantity?:number,replace:boolean,seed:number,correction:boolean}) {
  const rows = subjectPractice(seed,replace).select(practice).slice(offset,offset+(quantity ?? (replace ? 7 : choices.length)))
  if (replace) return <>
    <Consigne text="Remplacez les mots en gras par un pronom sujet. Réécrivez la phrase."/>
    <p className="fd-note">Nora ♀ arrive. → Elle arrive.</p>
    <div className="fd-questions">{rows.map(([name,end,answer],i)=>
      <section key={name}><p><b className="fle-num">{offset+i+1}.</b> <b>{names(name)}</b> {end}</p>
        {correction ? <p className="fd-key">{answer} {end}</p> : <div className="fle-line"/>}
      </section>)}</div>
  </>
  return <>
    <Consigne text={write?'Complétez chaque phrase avec le pronom sujet.':'Soulignez le pronom sujet qui convient.'}/>
    <div className="gs-subjects">{rows.map(([cue,sentence,answer],i)=>{
      const rng=createRng(seed+offset+i+1)
      const others=shuffle(rng,[...new Set(choices.map(c=>c[2]).filter(p=>p!==answer && p!=='J’' && !(p==='Je' && answer==='J’')))])
      const options=shuffle(rng,[answer,...others.slice(0,2)])
      return <section key={cue}>
        <b className="fle-num">{offset+i+1}.</b><span>{names(cue)}</span>
        <span>{write?<span className="fle-blank">{correction && <b className="fd-key">{answer}</b>}</span>:
          <span className="fd-verb-choices">{options.map((p,j)=><span key={p}>{j>0 && ' / '}{correction && p===answer?<u>{p}</u>:p}</span>)}</span>}
          {answer!=='J’' && ' '}{names(sentence)}</span>
      </section>
    })}</div>
  </>
}
