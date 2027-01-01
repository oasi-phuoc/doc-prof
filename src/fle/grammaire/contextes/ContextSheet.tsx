import { Fragment } from 'react'
import { contextItems, contextTitle } from './index'
import type { Face } from '../../dossier/parcours'
import { CountryLine, WritingCard } from '../OriginePage'
import { countries, countryExample, profileExample, profileRows, type OriginProfile } from '../origine'
import './contextes.css'

const countriesToWrite=['Maroc','Italie','Suisse'].map(name=>countries.find(c=>c.country===name)!)
const luca=profileRows(0).find(person=>person.name==='Luca')!
// Ces quatre consignes décrivent aussi les aiguilles pour la lecture sans image.
const clocks = new Map([
  ['G023-3','8h15'], ['G023-4','2h30'], ['G023-5','9h45'], ['G023-6','5h10'],
])

function frenchSpacing(text:string) {
  return text.replace(/ (?=[?!;:»])/gu,'\u00a0').replace(/« /gu,'«\u00a0')
}

function Labels({labels}:{labels:string[]}) {
  return <span className="fc-labels" data-count={labels.length}>
    {labels.map((text,i)=><span key={i}>{text}</span>)}
  </span>
}

// Les groupes « [nom] [verbe] [ici ?] » gardent la ponctuation dans leur
// étiquette. Le reste de la phrase demeure intégralement modifiable.
function Prompt({text}:{text:string}) {
  const tokens=frenchSpacing(text).split(/((?:\[[^\]]+\][ \t]*)+|_{3,})/u)
  return <p className="fc-prompt">{tokens.map((part,i)=>{
    if (part.startsWith('___')) return <span className="fle-blank" key={i}/>
    if (part.startsWith('[')) {
      const labels=Array.from(part.matchAll(/\[([^\]]+)\]/g),m=>m[1])
      return <Labels key={i} labels={labels}/>
    }
    return <Fragment key={i}>{part}</Fragment>
  })}</p>
}

type Task=ReturnType<typeof contextItems>[number]

// G008 travaille la nationalité, alors que le portrait de provenance
// demande l’âge. Seule la présentation des cartes est partagée.
function NationalityCard({person,number,correction}:{person:OriginProfile,number?:number,correction:boolean}) {
  const {name,surname,image,subject,card}=person
  const nationality=subject==='Elle' ? card.female : card.male
  return <WritingCard {...{image,name,surname,number,correction}}
    details={[['Pays de provenance',card.country],['Nationalité',nationality]]}
    answers={[`${subject} s’appelle ${name}.`,`${subject} vient ${card.origin}.`,`${subject} est ${nationality}.`]}/>
}

function TaskBody({task,correction}:{task:Task,correction:boolean}) {
  const {id,prompt,answer,edited}=task
  if (!edited && id==='G005-A') return <>
    <p>Pour chaque pays, <b>écrivez</b> une phrase qui commence par « Je viens ».</p>
    <div className="fo-countries">
      <CountryLine card={countryExample} correction/>
      {countriesToWrite.map((card,i)=><CountryLine key={card.country} card={card} number={i+1} correction={correction}/>)}
    </div>
  </>
  if (!edited && id==='G008-A') return <>
    <p><b>Présentez</b> Luca en trois phrases comme dans l’exemple.</p>
    <div className="fo-profiles">
      <NationalityCard person={profileExample} correction/>
      <NationalityCard person={luca} number={1} correction={correction}/>
    </div>
  </>
  const inline=prompt.includes('___')
  const clock=!edited && clocks.get(id)
  const lines=answer.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ«])/u)
    .reduce((total,s)=>total+Math.ceil(s.length/52),0)
  return <>
    {!edited && id==='G003-A' ? <>
      <p>Lina vous montre sa carte. <b>Présentez-la</b> en deux phrases.</p>
      <dl className="fc-card">
        <dt>Prénom</dt><dd>Lina</dd><dt>Nom</dt><dd>Favre</dd><dt>Âge</dt><dd>24 ans</dd>
      </dl>
    </> : clock ? <div className="fc-clock">
      <img width="104" height="104" src={`/lib/images/grammaire/fle/supports/horloge-${clock}.webp`} alt=""/>
      <Prompt text={prompt}/>
    </div> : !edited && (id==='G106-A' || id==='G109-A')
      ? <Prompt text={prompt.replace(/« ([^»]+?) »/g,(_,groups:string)=>groups.split(' / ').map(s=>'['+s+']').join(' '))
        .replace('] et [',']\n[').replace(/\]\.$/,']')}/>
      : !edited && id==='G077-B'
      ? <Prompt text={prompt.replace('[reprendre].','[reprendre]')}/>
      : <Prompt text={prompt}/>}
    {correction ? <p className="fd-key">{frenchSpacing(answer)}</p> : !inline &&
      <div aria-hidden>{Array.from({length:lines},(_,i)=><div key={i} className="fle-line"/>)}</div>}
  </>
}

export function ContextSheet({face,correction}:{face:Face,correction:boolean}) {
  const rows=contextItems(face.options)
  const {offset=0,length=rows.length}=face.grammarBatch ?? {}
  return <article className="fle-activity fle-dossier fc-sheet" lang="fr" data-unit={face.unit} data-step="grammaire">
    <h2>{contextTitle(face.options.context!)}</h2>
    {rows.slice(offset,offset+length).map((task,i)=>
      <section key={task.id} className="fc-task" data-case={task.id}>
        <h3><b className="fle-num">{offset+i+1}.</b> {frenchSpacing(task.title)}</h3>
        <TaskBody task={task} correction={correction}/>
        {correction && <p className="fc-note"><b>À vérifier</b> · {frenchSpacing(task.note)}</p>}
      </section>)}
  </article>
}
