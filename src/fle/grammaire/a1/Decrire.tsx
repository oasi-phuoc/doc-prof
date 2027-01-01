import { GoodForm } from '../GoodForm'
import type { Situation } from '../model'
import { ordered } from '../../dossier/worksheet'
import { positions } from '../../vocabulaire/description'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

const modeles:Record<string,string>={
  descriptionLieu:'Que vois-tu sur le bureau ? → Il y a un livre sur le bureau.',
  portrait:'Mon frère est blond. → Mes sœurs sont blondes.',
  caractere:'Mon ami est patient. → Mes amies sont patientes.',
}

export function Decrire({unit,cases,offset,id,hints,correction,draw}:Props) {
  const lieu=unit==='descriptionLieu'
  const caractere=unit==='caractere'
  const exemple=!offset && hints && [7,11].includes(id)
  return <div data-serie="description-temps" className={id===4?'fd-good-forms':'ft-guichet'}>
    {exemple && <div className="ft-model">Exemple · {modeles[unit]}</div>}
    {cases.map((c,i)=>{
      const numero=offset+i+1
      const [debut,fin]=c.gap.split('…')
      const [mot,question]=c.hint!.split(' • ')
      const geste=caractere?c.cue.split(' Comment décrire')[0]:undefined
      if (id===4) return <GoodForm key={c.id} caseId={c.id} number={numero} prompt={c.gap}
        cue={question && lieu?question:geste} words={ordered(lieu?[c.answer,c.wrong]:[c.answer,c.wrong,c.other],draw+numero)}
        answer={c.answer} correction={correction} full={c.full} reason={c.reason}/>
      const carte=lieu && positions.find(v=>v.word===mot)
      const motFinal=c.answer.split(' ').at(-1)!
      const avant=lieu?'':debut+c.answer.slice(0,-motFinal.length)
      const adjectif=c.hint!.split(' • ').at(-1)!
      const indice=debut.trim()+' • '+(caractere?mot+' • '+fin.trim().slice(0,-1):c.hint)
      return <div key={c.id} className={lieu?'ft-reception':'ft-pair'} data-case={c.id}>
        {carte?<div className="ft-outil">
          <img src={carte.image} alt={'Repère de lieu · '+mot}/>
          <div>Repère · <b>{mot}</b><br/><b className="fle-num">{numero}.</b> {question}</div>
        </div>:<div><b className="fle-num">{numero}.</b> {id===11?c.source:caractere?geste:id===16?'Fiche de la personne':'Portrait · '+debut.trim()}</div>}
        {id===7 && <div>{avant}<span className="fle-blank">{correction && <b className="fd-key">{lieu?c.answer:motFinal}</b>}</span>{fin}
          {!lieu && <>　({adjectif})</>}
        </div>}
        {id===8 && <div>{debut}<b>{!lieu && (draw+numero)%2?c.other:c.wrong}</b>{fin}</div>}
        {id===11 && <div>{lieu?fin.trim().slice(0,-1):c.change}</div>}
        {id===16 && !lieu && <div>Indices · {indice}</div>}
        {id!==7 && <>
          <div className="fle-line">{correction && <b className="fd-key">{id===16 && lieu && 'Exemple · '}{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </div>
}
