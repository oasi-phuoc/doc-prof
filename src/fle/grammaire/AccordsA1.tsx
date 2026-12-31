import { AnswerBox } from '../AnswerBox'
import type { Word } from '../dossier/parcours'
import { OrderedSentence } from '../entrainement/SentenceOrder'
import { classes } from '../entrainement/word-classes'
import { ProfileCard, WritingCard } from './OriginePage'
import { profileExample, profileRows, countries } from './origine'
import { accordRows, changeForm, jobProfiles, paired, subject, type AccordMode, type AccordRow } from './accords-a1'
import type { GrammarBatch } from './questions'
import './accords-a1.css'

const instructions={
  articles:['Remplacez l’article par un, une ou des.','Remplacez l’article par le, la, l’ ou les.'],
  genre:['Mettez la phrase au féminin.','Mettez la phrase au masculin.'],
  nombre:['Mettez la phrase au pluriel.','Mettez la phrase au singulier.'],
}

function Order({row,jobs,seed,correction}:{row:AccordRow,jobs:boolean,seed:number,correction:boolean}) {
  const lead=jobs ? ['Mon frère est','Ma sœur est','Mes amis sont','Mes amies sont'][row.form]
    : ['Ce film est','Cette chanson est','Ces livres sont','Ces voitures sont'][row.form]
  const phrase=lead+' '+row.answer
  const pattern=jobs ? 'dnvnsn' : 'dnva'
  const tokens=phrase.split(' ').map((text,i)=>({text,category:classes[pattern[i]]}))
  return <OrderedSentence sentence={phrase+'.'} tokens={tokens} seed={seed} correction={correction}/>
}

export function AccordsA1({mode,jobs,words,seed,batch,correction}:{
  mode:AccordMode,jobs:boolean,words:Word[],seed:number,batch:GrammarBatch,correction:boolean
}) {
  const {offset,length,total}=batch
  const num=(i:number)=><b className="fle-num">{offset+i+1}.</b>
  if (mode==='portrait') {
    if (jobs) {
      const people=jobProfiles(words,seed)
      return <>
        <p className="fle-instruction"><b>Présentez</b> chaque personne. Écrivez son nom, son métier et ce qu’elle a.</p>
        <div className="fo-profiles">{people.slice(offset ? offset+1 : 0,offset+length+1).map((p,i)=>{
          const number=offset ? offset+i+1 : i
          return <WritingCard key={i} {...p} number={number || undefined} correction={!number || correction}
            details={[['Métier',p.role],['Objet',p.object]]}/>
        })}</div>
      </>
    }
    const selected=countries.filter(c=>words.some(w=>w.word===c.word))
    const people=profileRows(seed).slice(offset,offset+length)
    return <>
      <p className="fle-instruction"><b>Imaginez</b> que vous êtes la personne. Saluez, demandez comment ça va, puis donnez votre nom, votre provenance et votre nationalité.</p>
      <div className="fo-profiles fo-self">
        {!offset && <ProfileCard person={profileExample} correction self formal/>}
        {people.map((person,i)=>{
          const card=selected.length ? selected[(offset+i+Math.abs(seed))%selected.length] : person.card
          return <ProfileCard key={i} person={{...person,card}} number={offset+i+1} correction={correction}
            self formal={(offset+i+seed)%2===0}/>
        })}
      </div>
    </>
  }
  const pairs=paired(mode)
  const all=accordRows(jobs,words,mode,seed,pairs?total*2:total)
  const rows=all.slice(offset,offset+length)
  if (mode==='tableau') return <>
    <p className="fle-instruction"><b>Cochez deux cases</b> sur chaque ligne. Indiquez le genre et le nombre {jobs?'du nom':'de l’adjectif'}.</p>
    <table className="fa-agreement">
      <thead><tr>{[jobs?'Métier':'Adjectif','Masculin','Féminin','Singulier','Pluriel'].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map((row,i)=><tr key={i}>
        <th scope="row">{num(i)} {row.hint && <small>{row.hint} </small>}{row.answer}</th>
        {[row.form%2===0,row.form%2===1,row.form<2,row.form>=2].map((correct,k)=>
          <td key={k}><AnswerBox checked={correction && correct}/></td>)}
      </tr>)}</tbody>
    </table>
  </>
  if (mode==='genre'||mode==='nombre'||mode==='articles') return <div className="fa-paired">
    {instructions[mode].map((instruction,part)=><section key={part}>
      <p className="fle-instruction"><b>{part?'B':'A'}.</b> {instruction}</p>
      {all.slice(part*total+offset,part*total+offset+length).map((row,i)=>{
        const [prompt,answer]=changeForm(row,mode,offset+i,!!part)
        return <div className="fa-transform" key={i}>{num(i)}<span>{prompt}</span>
          <span className="fle-line">{correction && <b className="fd-key">{answer}</b>}</span>
        </div>
      })}
    </section>)}
  </div>
  const instruction=mode==='ordre'?'Remettez les mots dans l’ordre et écrivez la phrase.'
    : mode==='choix'?'Soulignez la bonne forme dans chaque phrase.'
    : mode==='fin' ? 'Complétez la fin de chaque '+(jobs?'nom de métier.':'adjectif de nationalité.')
    : jobs ? 'Regardez l’image et écrivez le métier. Faites l’accord.' : 'Regardez le drapeau et écrivez la nationalité. Faites l’accord.'
  return <>
    <p className="fle-instruction">{instruction}</p>
    <div className="fa-items" data-mode={mode}>{rows.map((r,i)=>
      <section key={i}>{num(i)}
        {mode==='ordre' ? <Order row={r} jobs={jobs} seed={seed+offset+i} correction={correction}/>
          : mode==='image' ? <>
            <img src={r.image} alt={jobs?'Métier à identifier':r.word}/>
            <span>{subject(r.form)} <span className="fa-blank">{correction && <b className="fd-key">{r.answer}</b>}</span>.</span>
          </> : mode==='fin' ? <span>{r.lead} {r.stem}<span className="fa-blank fa-end">{correction && <b className="fd-key">{r.ending}</b>}</span>{r.tail}.</span>
          : <span>{r.lead} <span className="fd-verb-choices">{r.choices.map((choice,j)=>
            <span key={choice}>{j>0 && ' / '}{correction && choice===r.answer ? <u>{choice}</u> : choice}</span>)}</span>.</span>}
      </section>)}</div>
  </>
}
