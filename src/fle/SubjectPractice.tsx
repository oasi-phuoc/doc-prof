import { Choices } from './grammaire/Choices'
import { createRng, shuffle } from '@/math/rng'
import { Consigne } from './entrainement/Consigne'

import {subjectChoices as choices,subjectReplacements as replacements} from './salutations-bank'

export function SubjectPractice({replace,seed,quantity,correction}:{quantity?:number,replace:boolean,seed:number,correction:boolean}) {
  const rows = shuffle(createRng(seed),replace ? replacements : choices).slice(0,quantity ?? (replace ? 7 : choices.length))
  if (replace) return <>
    <Consigne text="Remplacez les mots en gras par un pronom sujet. Réécrivez la phrase."/>
    <p className="fd-note">Nora arrive. → Elle arrive.</p>
    <div className="fd-questions">{rows.map(([name,end,answer],i)=>
      <section key={name}><p><b className="fle-num">{i+1}.</b> <b>{name}</b> {end}</p>
        {correction ? <p className="fd-key">{answer} {end}</p> : <div className="fle-line"/>}
      </section>)}</div>
  </>
  return <>
    <Consigne text="Complétez les phrases. Utilisez chaque pronom une fois."/>
    <Choices words={choices.filter(c=>rows.includes(c)).map(([, ,word])=>word)}/>
    <div className="fd-questions">{rows.map(([cue,sentence,answer],i)=>
      <section key={cue}><p><b className="fle-num">{i+1}.</b> {cue}　<span className={correction ? undefined : 'fle-blank'}>
        {correction && <b className="fd-key">{answer}</b>}</span>{answer!=='J’' && ' '}{sentence}</p></section>)}</div>
  </>
}
